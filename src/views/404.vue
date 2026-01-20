<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="text-center">
      <div class="mb-8">
        <h1 class="text-9xl font-bold text-gray-300">404</h1>
      </div>
      <div class="mb-8">
        <h2 class="text-3xl font-semibold text-gray-800 mb-2">Page Not Found</h2>
        <p class="text-gray-600">The page you're looking for doesn't exist or has been moved.</p>
      </div>
      <div class="space-x-4">
        <button 
          @click="goHome" 
          class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go Home
        </button>
        <button 
          @click="router.back()" 
          class="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goHome = () => {
  router.push('/');
};
</script>