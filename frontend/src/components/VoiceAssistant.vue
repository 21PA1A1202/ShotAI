<template>
  <div class="fixed bottom-4 right-4 bg-white rounded-xl shadow-lg p-4 w-96 text-black">
    <h2 class="text-lg font-bold mb-2">Voice Assistant</h2>
    <button
      class="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded mb-2"
      @click="startRecording"
      :disabled="isListening"
    >
      {{ isListening ? "Listening..." : "Start Voice Recording" }}
    </button>
    <div class="bg-gray-100 p-2 rounded h-24 overflow-y-auto text-gray-800">
      <p v-if="!transcript" class="italic text-gray-400">Press the button and speak...</p>
      <p v-else>{{ transcript }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "VoiceAssistant",
  data() {
    return {
      recognition: null,
      transcript: "",
      isListening: false,
    };
  },
  methods: {
    startRecording() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Web Speech API not supported in this browser.");
    return;
  }

  this.recognition = new SpeechRecognition();
  this.recognition.continuous = true;        // single-shot recording
  this.recognition.interimResults = false;    // final result only
  this.recognition.lang = "en-US";

  this.recognition.onstart = () => {
    console.log("Speech recognition started");
    this.isListening = true;
  };

  this.recognition.onresult = (event) => {
    const finalTranscript = event.results[0][0].transcript;
    console.log("Final transcript:", finalTranscript);
    this.transcript = finalTranscript;
  };

  this.recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
    alert("Error during speech recognition: " + event.error);
    this.isListening = false;
  };

  this.recognition.onend = () => {
    console.log("Speech recognition ended");
    this.isListening = false;
  };

  try {
    console.log("Requesting microphone access...");
    this.recognition.start();
  } catch (error) {
    console.error("Could not start recognition:", error);
    alert("Could not start speech recognition: " + error.message);
    this.isListening = false;
  }
},

  },
};
</script>

<style scoped>
/* Optional styling adjustments */
</style>
