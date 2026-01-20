<script setup lang="ts">
    import axiosInstance from '@/lib/axios';
import {useRoute} from 'vue-router';
import {watch, ref, onMounted} from 'vue';
import type { Post } from '@/types';
import {usePostStore} from '@/store/post';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'vue-router';
    
    const route = useRoute();
    const postStore = usePostStore();
    const auth = useAuthStore();
    const router = useRouter();

    onMounted(() => {
        // Check if user is admin, otherwise redirect
        if (!auth.isAdmin()) {
            router.push('/');
            return;
        }
    });

    watch (
        () => route.params.slug,
        (slug) => postStore.getPost(String(slug)), {immediate: true});

</script>
<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Animated Background Elements -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
    </div>

    <!-- Post Container -->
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

      <!-- Post Header -->
      <header class="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-8 mb-8 shadow-xl">
        <div class="flex items-start justify-between mb-6">
          <div class="flex-1">
            <h1 class="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              {{ postStore.post?.title }}
            </h1>
            <div class="flex items-center space-x-6 text-sm text-purple-300">
              <div class="flex items-center space-x-2">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7a1 1 0 00-1 1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>
                </svg>
                <span>Created: {{ postStore.post?.createdAt }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <span class="w-2 h-2 rounded-full" :class="postStore.post?.published ? 'bg-green-400' : 'bg-yellow-400'"></span>
                <span>{{ postStore.post?.published ? 'Published' : 'Draft' }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Action Buttons -->
        <div class="flex items-center space-x-4">
          <RouterLink 
            :to="{ name: 'PostEdit', params: { slug: postStore.post?.slug } }"
            class="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 0L21 8m-9 9h6m-6 4h6"/>
            </svg>
            <span>Edit Post</span>
          </RouterLink>
        </div>
      </header>

      <!-- Post Content -->
      <main class="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-8 shadow-xl">
        <div class="prose prose-invert prose-lg max-w-none">
          <div class="text-purple-100 leading-relaxed whitespace-pre-wrap">
            {{ postStore.post?.body }}
          </div>
        </div>
      </main>

      <!-- Post Footer -->
      <footer class="mt-8 text-center">
        <div class="inline-flex items-center space-x-2 px-4 py-2 bg-slate-800/60 backdrop-blur-xl rounded-full border border-purple-500/20">
          <svg class="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
          </svg>
          <span class="text-purple-300 text-sm">Post ID: #{{ postStore.post?.id }}</span>
        </div>
      </footer>
    </div>
  </div>
</template>