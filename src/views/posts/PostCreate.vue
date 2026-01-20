<script setup lang="ts">
import { usePostStore } from '@/store/post.ts';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';

const {createPost} = usePostStore();
const auth = useAuthStore();
const router = useRouter();

onMounted(() => {
  // Check if user is admin, otherwise redirect
  if (!auth.isAdmin()) {
    router.push('/');
    return;
  }
});
</script>
<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Animated Background Elements -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
    </div>

    <!-- Create Container -->
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      <!-- Back Navigation -->
      <div class="mb-8">
        <RouterLink 
          :to="{name: 'PostIndex'}" 
          class="inline-flex items-center space-x-2 text-purple-400 hover:text-white transition-colors duration-200 group"
        >
          <svg class="w-5 h-5 transition-transform group-hover:-translate-x-1 duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          <span>Back to Posts</span>
        </RouterLink>
      </div>

      <!-- Create Header -->
      <header class="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-8 mb-8 shadow-xl">
        <div class="flex items-center space-x-4">
          <div class="w-12 h-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
          </div>
          <div>
            <h1 class="text-2xl font-bold text-white mb-1">
              Create New Post
            </h1>
            <p class="text-purple-300 text-sm">
              Share your thoughts with the community
            </p>
          </div>
        </div>
      </header>

      <!-- Create Form -->
      <main class="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-8 shadow-xl">
        <FormKit 
          type="form" 
          submit-label="Publish Post" 
          @submit="createPost"
          class="space-y-6"
        >
          <FormKit 
            type="text" 
            label="Post Title" 
            name="title" 
            placeholder="Enter your post title"
            class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
          />
          <FormKit 
            type="textarea" 
            label="Post Content" 
            name="body" 
            placeholder="Write your post content here..."
            rows="12"
            class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
          />
          <div class="flex items-center justify-between pt-4">
            <div class="text-sm text-purple-400">
              <svg class="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
              </svg>
              Your post will be visible to everyone
            </div>
          </div>
        </FormKit>
      </main>
    </div>
  </div>
</template>