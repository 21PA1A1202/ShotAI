<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-black text-white relative">
    <div class="text-4xl font-bold mb-4">ShotsAI</div>

    <button
      class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white mb-4"
      @click="isChatBoxVisible = true"
    >
      Open Chat
    </button>

    <ChatBox v-if="isChatBoxVisible" @close="isChatBoxVisible = false" />

    <!--<VoiceAssistant />-->

    <div class="w-full max-w-2xl mt-8">
      <OnboardingForm />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ChatBox from './components/ChatBox.vue'
import VoiceAssistant from './components/VoiceAssistant.vue'
import OnboardingForm from './components/OnboardingForm.vue'

const isChatBoxVisible = ref(false)
</script>
