<script setup lang="ts">
import axiosInstance from '@/lib/axios';
import { onMounted, ref } from 'vue';
import { TailwindPagination } from 'laravel-vue-pagination';
import {EyeIcon, PencilSquareIcon} from '@heroicons/vue/24/solid';
import { usePostStore } from '@/store/post';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'vue-router';
import type { Post } from '@/types';

type laravelData = {
    data: Post[];
    links: any[];
    meta: any[];
}

const auth = useAuthStore();
const router = useRouter();
const laravelData = ref<laravelData>({data: [], links: [], meta: []});

const getResults = async (page = 1) => {
    const { data } = await axiosInstance.get(`/dashboard/posts?page=${page}`);
    laravelData.value = await data;
}

onMounted( async () => {
   // Check if user is admin, otherwise redirect
   if (!auth.isAdmin()) {
       router.push('/');
       return;
   }
   await getResults();
})



</script>
<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
    <!-- Animated Background Elements -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
    </div>

    <!-- Header -->
    <header class="bg-slate-800 backdrop-blur-md border-b border-indigo-100 relative z-10 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center space-x-4">
            <div class="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
            <h1 class="text-2xl font-bold text-white">
              Posts Management
            </h1>
          </div>
          <RouterLink 
            :to="{name: 'PostCreate'}"
            class="group relative flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-indigo-500/25"
          >
            <svg class="w-5 h-5 transition-transform group-hover:rotate-90 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            <span class="font-medium">Create Post</span>
            <div class="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </RouterLink>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      <!-- Enhanced Table Container -->
      <div class="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-indigo-100 overflow-hidden">
        <div class="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
          <h2 class="text-xl font-semibold text-white flex items-center">
            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            Content Library
          </h2>
        </div>

        <div class="p-6">
          <div class="relative overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="border-b border-gray-200">
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50">
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
                      </svg>
                      ID
                    </div>
                  </th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50">
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                        <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 0112 0h6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
                      </svg>
                      Title
                    </div>
                  </th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50">
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828a1 1 0 00-1.414 1.414l.793.793zM8.586 8L6 10.586 3.414 13.172a1 1 0 101.414 1.414L7.414 12l1.172 1.172a1 1 0 001.414-1.414L9.586 8z"/>
                      </svg>
                      Slug
                    </div>
                  </th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50">
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 00016zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 13.293a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L9 7.586l2.293-2.293z" clip-rule="evenodd"/>
                      </svg>
                      Status
                    </div>
                  </th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50">
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2zM4 8h12v8H4V8z" clip-rule="evenodd"/>
                      </svg>
                      Created
                    </div>
                  </th>
                  <th class="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50">
                    <div class="flex items-center justify-center">
                      <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828a1 1 0 00-1.414 1.414l.793.793zM8.586 8L6 10.586 3.414 13.172a1 1 0 101.414 1.414L7.414 12l1.172 1.172a1 1 0 001.414-1.414L9.586 8z"/>
                      </svg>
                      Actions
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <template v-if="laravelData.data?.length > 0">
                  <tr v-for="(post, index) in laravelData.data" :key="post.id" class="hover:bg-indigo-50 transition-colors duration-200 group">
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                        #{{ post.id }}
                      </span>
                    </td>
                    <td class="px-6 py-4">
                      <div class="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                        {{ post.title }}
                      </div>
                    </td>
                    <td class="px-6 py-4">
                      <code class="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded font-mono">
                        {{ post.slug }}
                      </code>
                    </td>
                    <td class="px-6 py-4">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
                            :class="post.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'">
                        <span class="w-2 h-2 rounded-full mr-1.5" :class="post.published ? 'bg-green-400' : 'bg-yellow-400'"></span>
                        {{ post.published ? 'Published' : 'Draft' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-500">
                      {{ post.createdAt }}
                    </td>
                    <td class="px-6 py-4">
                      <div class="flex items-center justify-center space-x-2">
                        <RouterLink 
                          :to="{ name: 'PostView', params: { slug: post.slug } }"
                          class="p-2 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-100 rounded-lg transition-all duration-200 group/btn:relative"
                          title="View Post"
                        >
                          <EyeIcon class="w-5 h-5 transition-transform group-hover/btn:scale-110 duration-200" />
                        </RouterLink>
                        
                        <RouterLink 
                          :to="{ name: 'PostEdit', params: { slug: post.slug } }"
                          class="p-2 text-green-600 hover:text-green-900 hover:bg-green-100 rounded-lg transition-all duration-200 group/btn:relative"
                          title="Edit Post"
                        >
                          <PencilSquareIcon class="w-5 h-5 transition-transform group-hover/btn:rotate-12 duration-200" />
                        </RouterLink>
                      </div>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Enhanced Pagination -->
        <div class="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <TailwindPagination 
            :data="laravelData" 
            @pagination-change-page="getResults" 
          />
        </div>
      </div>
    </main>
  </div>
</template>