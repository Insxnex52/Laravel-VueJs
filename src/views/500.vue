<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goHome = () => {
  router.push('/');
};

const refreshPage = () => {
  window.location.reload();
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="text-center">
      <div class="mb-8">
        <h1 class="text-9xl font-bold text-red-300">500</h1>
      </div>
      <div class="mb-8">
        <h2 class="text-3xl font-semibold text-gray-800 mb-2">Server Error</h2>
        <p class="text-gray-600">Something went wrong on our end. Please try again later.</p>
      </div>
      <div class="space-x-4">
        <button 
          @click="refreshPage" 
          class="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
        <button 
          @click="goHome" 
          class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go Home
        </button>
      </div>
    </div>
  </div>
</template>