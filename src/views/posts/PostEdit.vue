<script setup lang="ts">
import {useRoute} from 'vue-router';
import {watch, onMounted} from 'vue';
import type { postForm } from '@/types';
import type { FormKitNode } from '@formkit/core';
import { usePostStore } from '@/store/post.ts';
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

    const handleUpdate = (payload : postForm, node?: FormKitNode) => {
        postStore.updatePost(String(route.params.slug), payload, node);
    }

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

    <!-- Edit Container -->
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      <!-- Back Navigation -->
      <div class="mb-8">
        <RouterLink 
          :to="{name: 'PostView', params: { slug: postStore.post?.slug } }" 
          class="inline-flex items-center space-x-2 text-purple-400 hover:text-white transition-colors duration-200 group"
        >
          <svg class="w-5 h-5 transition-transform group-hover:-translate-x-1 duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          <span>Back to Post</span>
        </RouterLink>
      </div>

      <!-- Edit Header -->
      <header class="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-8 mb-8 shadow-xl">
        <div class="flex items-center space-x-4 mb-6">
          <div class="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 0L21 8m-9 9h6m-6 4h6"/>
            </svg>
          </div>
          <div>
            <h1 class="text-2xl font-bold text-white mb-1">
              Edit Post
            </h1>
            <p class="text-purple-300 text-sm">
              "{{ postStore.post?.title }}"
            </p>
          </div>
        </div>
        
        <!-- Post Info -->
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
      </header>

      <!-- Edit Form -->
      <main v-if="postStore.post" class="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-8 shadow-xl">
        <FormKit 
          type="form" 
          submit-label="Update Post" 
          @submit="handleUpdate"
          class="space-y-6"
        >
          <FormKit 
            type="text" 
            label="Post Title" 
            name="title" 
            :value="postStore.post.title" 
            placeholder="Enter your post title"
            class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
          />
          <FormKit 
            type="textarea" 
            label="Post Content" 
            name="body" 
            :value="postStore.post.body" 
            placeholder="Write your post content here..."
            rows="12"
            class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
          />
        </FormKit>
      </main>
    </div>
  </div>
</template>