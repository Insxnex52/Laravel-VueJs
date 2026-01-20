<script setup lang="ts">
import { useAuthStore } from '@/store/auth';
import { onMounted, computed, watch } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { 
  ChartBarIcon, 
  DocumentTextIcon, 
  UserGroupIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/vue/24/outline';

const auth = useAuthStore();   
const router = useRouter();

const checkAndRedirect = () => {
    if (auth.isAdmin()) {
        router.push('/dashboard');
    }
};

onMounted(() => {
    auth.getUser();
    checkAndRedirect();
});

// Watch for user changes and redirect if user becomes admin
watch(() => auth.user, (newUser) => {
    if (newUser && newUser.role === 'admin') {
        router.push('/dashboard');
    }
});

const stats = computed(() => ({
  totalPosts: 12,
  publishedPosts: 8,
  draftPosts: 4,
  totalViews: 1234
}));
</script>
<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
    <!-- Header -->
    <header class="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-white">Dashboard</h1>
            <span 
              :class="[
                'ml-3 px-2 py-1 text-xs rounded-full font-medium',
                auth.user?.role === 'admin' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-green-600 text-white'
              ]"
            >
              {{ auth.user?.role?.toUpperCase() }}
            </span>
          </div>
          <div class="flex items-center space-x-4">
            <div class="text-right">
              <p class="text-sm font-medium text-white">{{ auth.user?.name }}</p>
              <p class="text-xs text-gray-400">{{ auth.user?.email }}</p>
            </div>
            <button 
              @click="auth.logout" 
              class="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowRightOnRectangleIcon class="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Welcome Section -->
      <div class="mb-8">
        <h2 class="text-3xl font-bold text-white mb-2">Welcome back, {{ auth.user?.name }}! 👋</h2>
        <p class="text-gray-400">Here's what's happening with your content today.</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <DocumentTextIcon class="w-6 h-6 text-white" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-400">Total Posts</p>
              <p class="text-2xl font-bold text-white">{{ stats.totalPosts }}</p>
            </div>
          </div>
        </div>

        <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <ChartBarIcon class="w-6 h-6 text-white" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-400">Published</p>
              <p class="text-2xl font-bold text-white">{{ stats.publishedPosts }}</p>
            </div>
          </div>
        </div>

        <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center">
                <DocumentTextIcon class="w-6 h-6 text-white" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-400">Drafts</p>
              <p class="text-2xl font-bold text-white">{{ stats.draftPosts }}</p>
            </div>
          </div>
        </div>

        <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                <UserGroupIcon class="w-6 h-6 text-white" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-400">Total Views</p>
              <p class="text-2xl font-bold text-white">{{ stats.totalViews.toLocaleString() }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <h3 class="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RouterLink 
            :to="{name: 'PostCreate'}"
            class="flex items-center space-x-3 p-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors group"
          >
            <DocumentTextIcon class="w-6 h-6 text-white" />
            <span class="text-white font-medium">Create New Post</span>
          </RouterLink>
          
          <RouterLink 
            :to="{name: 'PostIndex'}"
            class="flex items-center space-x-3 p-4 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors group"
          >
            <ChartBarIcon class="w-6 h-6 text-white" />
            <span class="text-white font-medium">Manage Posts</span>
          </RouterLink>
          
          <RouterLink 
            to="/settings"
            class="flex items-center space-x-3 p-4 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors group"
          >
            <Cog6ToothIcon class="w-6 h-6 text-white" />
            <span class="text-white font-medium">Settings</span>
          </RouterLink>
        </div>
      </div>
    </main>
  </div>
</template>