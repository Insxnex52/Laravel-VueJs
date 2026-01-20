<script setup lang="ts">
import { useAuthStore } from '@/store/auth';
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { 
  ChartBarIcon, 
  DocumentTextIcon, 
  UserGroupIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/vue/24/outline';

const auth = useAuthStore();

const isAuthenticated = computed(() => auth.isLoggedIn && auth.user);
</script>
<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Header -->
    <header class="bg-slate-900 backdrop-blur-sm border-b border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-white">Marvel App</h1>
          </div>
          <div class="flex items-center space-x-4">
            <!-- Show user info when authenticated -->
            <div v-if="isAuthenticated" class="flex items-center space-x-4">
              <div class="text-right">
                <p class="text-sm font-medium text-white">{{ auth.user?.name }}</p>
                <p class="text-xs text-gray-400">{{ auth.user?.email }}</p>
              </div>
              <span 
                class="px-2 py-1 text-xs rounded-full font-medium"
                :class="auth.user?.role === 'admin' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-green-600 text-white'"
              >
                {{ auth.user?.role?.toUpperCase() }}
              </span>
              <button 
                @click="auth.logout" 
                class="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <ArrowRightOnRectangleIcon class="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
            
            <!-- Show login/register when not authenticated -->
            <div v-else class="flex items-center space-x-4">
              <RouterLink 
                to="/login" 
                class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                Login
              </RouterLink>
              <RouterLink 
                to="/register" 
                class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Sign Up
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Welcome Section -->
      <div class="text-center mb-16">
        <h2 v-if="isAuthenticated" class="text-5xl font-bold text-white mb-4">
          Welcome back, {{ auth.user?.name }}! 👋
        </h2>
        <h2 v-else class="text-5xl font-bold text-white mb-4">Welcome to Marvel App</h2>
        
        <p v-if="isAuthenticated" class="text-xl text-gray-400 mb-8">
          Here's what's happening with your content today.
        </p>
        <p v-else class="text-xl text-gray-400 mb-8">Your amazing content management platform</p>
        
        <div v-if="!isAuthenticated" class="space-x-4">
          <RouterLink 
            to="/register" 
            class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium inline-block"
          >
            Get Started
          </RouterLink>
          <RouterLink 
            to="/login" 
            class="border border-gray-600 text-gray-300 hover:text-white hover:border-gray-500 px-8 py-3 rounded-lg text-lg font-medium inline-block"
          >
            Sign In
          </RouterLink>
        </div>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <DocumentTextIcon class="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 class="text-xl font-semibold text-white mb-2">Content Management</h3>
          <p class="text-gray-400">Create and manage your content with ease</p>
        </div>

        <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <ChartBarIcon class="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 class="text-xl font-semibold text-white mb-2">Analytics</h3>
          <p class="text-gray-400">Track your performance with detailed insights</p>
        </div>

        <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
              <UserGroupIcon class="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 class="text-xl font-semibold text-white mb-2">User Management</h3>
          <p class="text-gray-400">Manage users and permissions efficiently</p>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="bg-gray-800/30 backdrop-blur-sm rounded-xl p-8 border border-gray-700 text-center">
        <h3 class="text-2xl font-bold text-white mb-4">Ready to get started?</h3>
        <p class="text-gray-400 mb-6">Join thousands of users already using our platform</p>
        <RouterLink 
          to="/register" 
          class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium inline-block"
        >
          Create Your Account
        </RouterLink>
      </div>
    </main>
  </div>
</template>