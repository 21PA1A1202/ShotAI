<template>
  <div class="max-w-xl mx-auto p-6 bg-grey shadow rounded mt-10">
    <h1 class="text-2xl font-bold mb-4">Create Your Business Website</h1>
    <form @submit.prevent="submitForm">
      <input v-model="chat" class="input" placeholder="Chat"  />
      <button type="submit" class="btn mt-4 w-full">Create Website</button>
    </form>
    <div v-if="siteUrl" class="mt-4 p-4 bg-grey-100 rounded">
      Website created! <a :href="siteUrl" target="_blank" class="text-blue-600 underline">View Site</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const name = ref('');
const description = ref('');
const contactNumber = ref('');
const whatsappNumber = ref('');
const photos = ref<string[]>(['']);
const siteUrl = ref('');
const chat = ref('');

const submitForm = async () => {
  const response = await fetch('http://localhost:3001/api/business/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: name.value,
      description: description.value,
      contactNumber: contactNumber.value,
      whatsappNumber: whatsappNumber.value,
      photos: photos.value,
        chat: chat.value,
    }),
  });

  const data = await response.json();
  siteUrl.value = data.siteUrl;
};
</script>

<style scoped>

.input { @apply w-full p-2 border mb-2 rounded text-black; }
.btn { @apply px-4 py-2 bg-blue-600 text-white rounded; }
</style>
