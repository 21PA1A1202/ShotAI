<template>
  <div
    class="fixed z-50 bg-gray-900 text-white border border-gray-700 shadow-xl rounded-xl overflow-hidden"
    ref="chatboxRef"
    :style="{
      top: position.top + 'px',
      left: position.left + 'px',
      width: size.width + 'px',
      height: size.height + 'px',
      minWidth: '260px',
      minHeight: '280px',
    }"
  >
    <!-- Header with close button -->
    <div
      class="relative cursor-move bg-gray-800 px-4 py-2 text-sm font-semibold border-b border-gray-700 select-none flex justify-between items-center"
      @mousedown.stop="startDrag"
    >
      <span>ShotsAI Chat</span>
      <button
        class="text-white hover:text-red-400 ml-2"
        @click.stop="emitClose"
        aria-label="Close Chat"
      >
        <X class="w-5 h-5" />
      </button>
    </div>

    <!-- Messages -->
    <div
      ref="messagesContainer"
      class="overflow-y-auto scroll-smooth p-2 space-y-2 text-sm"
      :style="{ height: `calc(${size.height - 132}px)` }"
    >
      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="flex"
        :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
      >
        <div
          class="max-w-[75%] p-2 rounded-lg break-words font-normal leading-snug"
          :class="msg.role === 'user' ? 'bg-blue-600' : 'bg-gray-700'"
        >
          {{ msg.content }}
        </div>
      </div>
    </div>

    <!-- Input + Send -->
    <div class="border-t border-gray-700 px-2 py-4 flex items-center gap-2 text-sm">
      <textarea
        v-model="input"
        @keydown.enter.exact.prevent="run"
        placeholder="Type..."
        class="flex-1 resize-none bg-gray-800 text-white p-2 rounded-md focus:outline-none text-sm"
        rows="2"
      ></textarea>
      <button
        @click="run"
        :disabled="loading || input.trim() === ''"
        class="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center"
      >
        <svg
          v-if="loading"
          class="animate-spin w-4 h-4 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path class="opacity-75" fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
        <Play v-else class="text-white w-4 h-4" />
      </button>
    </div>

    <!-- Resize handles on edges -->
    <div class="absolute top-0 left-0 w-full h-2 cursor-ns-resize" @mousedown.stop.prevent="startEdgeResize('top', $event)"></div>
    <div class="absolute bottom-0 left-0 w-full h-2 cursor-ns-resize" @mousedown.stop.prevent="startEdgeResize('bottom', $event)"></div>
    <div class="absolute top-0 left-0 h-full w-2 cursor-ew-resize" @mousedown.stop.prevent="startEdgeResize('left', $event)"></div>
    <div class="absolute top-0 right-0 h-full w-2 cursor-ew-resize" @mousedown.stop.prevent="startEdgeResize('right', $event)"></div>

    <!-- Corner resize (bottom-right) -->
    <div
      class="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
      @mousedown.stop.prevent="startResize"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount, defineEmits } from 'vue'
import { Play, X } from 'lucide-vue-next'

const emit = defineEmits(['close'])
const emitClose = () => emit('close')

interface Message {
  role: 'user' | 'system'
  content: string
}

const input = ref('')
const loading = ref(false)
const messages = ref<Message[]>([])

const chatboxRef = ref<HTMLElement | null>(null)
const messagesContainer = ref<HTMLElement | null>(null)

const position = ref({ top: 100, left: 100 })
const size = ref({ width: 320, height: 420 })

const scrollToBottom = () => {
  const el = messagesContainer.value
  if (el) el.scrollTop = el.scrollHeight
}

const run = async () => {
  const trimmed = input.value.trim()
  if (!trimmed) return
  messages.value.push({ role: 'user', content: trimmed })
  requestAnimationFrame(scrollToBottom)
  input.value = ''
  loading.value = true
  try {
    const res = await fetch('http://localhost:3001/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: trimmed }),
    })
    const data = await res.json()
    messages.value.push({ role: 'system', content: data.reply })
    requestAnimationFrame(scrollToBottom)
  } catch (e) {
    messages.value.push({ role: 'system', content: 'Error getting response' })
    requestAnimationFrame(scrollToBottom)
  } finally {
    loading.value = false
  }
}

// Drag logic
let dragging = false
let dragOffset = { x: 0, y: 0 }

const startDrag = (e: MouseEvent) => {
  dragging = true
  dragOffset = {
    x: e.clientX - position.value.left,
    y: e.clientY - position.value.top,
  }
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
}

const onDrag = (e: MouseEvent) => {
  if (!dragging) return
  const maxLeft = window.innerWidth - size.value.width
  const maxTop = window.innerHeight - size.value.height
  position.value.left = Math.max(0, Math.min(e.clientX - dragOffset.x, maxLeft))
  position.value.top = Math.max(0, Math.min(e.clientY - dragOffset.y, maxTop))
}

const stopDrag = () => {
  dragging = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
}

// Corner resize logic (bottom-right)
let resizing = false
let initialSize = { width: 0, height: 0 }
let startPos = { x: 0, y: 0 }
const startResize = (e: MouseEvent) => {
  resizing = true
  startPos = { x: e.clientX, y: e.clientY }
  initialSize = { ...size.value }
  document.addEventListener('mousemove', onResize)
  document.addEventListener('mouseup', stopResize)
  requestAnimationFrame(scrollToBottom)
}

const onResize = (e: MouseEvent) => {
  if (!resizing) return
  size.value.width = Math.max(260, initialSize.width + (e.clientX - startPos.x))
  size.value.height = Math.max(280, initialSize.height + (e.clientY - startPos.y))
  requestAnimationFrame(scrollToBottom)
}

const stopResize = () => {
  resizing = false
  document.removeEventListener('mousemove', onResize)
  document.removeEventListener('mouseup', stopResize)
  requestAnimationFrame(scrollToBottom)
}

// Edge resize logic
let resizingEdge: 'top' | 'bottom' | 'left' | 'right' | null = null
let startEdgePos = { x: 0, y: 0 }
let startEdgeSize = { width: 0, height: 0 }
let startEdgePosition = { top: 0, left: 0 }

const startEdgeResize = (edge: typeof resizingEdge, e: MouseEvent) => {
  resizingEdge = edge
  startEdgePos = { x: e.clientX, y: e.clientY }
  startEdgeSize = { ...size.value }
  startEdgePosition = { ...position.value }
  document.addEventListener('mousemove', onEdgeResize)
  document.addEventListener('mouseup', stopEdgeResize)
}

const onEdgeResize = (e: MouseEvent) => {
  if (!resizingEdge) return
  const dx = e.clientX - startEdgePos.x
  const dy = e.clientY - startEdgePos.y

  switch (resizingEdge) {
    case 'right':
      size.value.width = Math.max(260, startEdgeSize.width + dx)
      break
    case 'bottom':
      size.value.height = Math.max(280, startEdgeSize.height + dy)
      break
    case 'left': {
      const newWidth = Math.max(260, startEdgeSize.width - dx)
      const diff = startEdgeSize.width - newWidth
      size.value.width = newWidth
      position.value.left = startEdgePosition.left + diff
      break
    }
    case 'top': {
      const newHeight = Math.max(280, startEdgeSize.height - dy)
      const diff = startEdgeSize.height - newHeight
      size.value.height = newHeight
      position.value.top = startEdgePosition.top + diff
      break
    }
  }
  requestAnimationFrame(scrollToBottom)
}

const stopEdgeResize = () => {
  resizingEdge = null
  document.removeEventListener('mousemove', onEdgeResize)
  document.removeEventListener('mouseup', stopEdgeResize)
  requestAnimationFrame(scrollToBottom)
}

onBeforeUnmount(() => {
  stopDrag()
  stopResize()
  stopEdgeResize()
})
</script>

<style scoped>
.scroll-smooth {
  scroll-behavior: smooth;
}

/* Corner visual (optional) */
div[ref="chatboxRef"]::after {
  content: '';
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 16px;
  height: 16px;
  border-right: 2px solid #666;
  border-bottom: 2px solid #666;
  cursor: se-resize;
}
</style>
