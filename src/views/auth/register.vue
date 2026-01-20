<script setup lang="ts">
import { useAuthStore } from '@/store/auth';
const { register } = useAuthStore();


</script>


<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Animated Background Elements -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div></div>
      <div></div>
    </div>

    <!-- Registration Container -->
    <div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8">
        <!-- Header -->
        <div class="text-center">
          <div class="inline-flex items-center justify-center w-20 h-20 mb-8">
            <div></div>
            <svg class="w-10 h-10 text-purple-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0 0h3m-3 4h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <h1 class="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Create Account
          </h1>
          <p class="text-purple-300 text-center">
            Join our community and start your journey
          </p>
        </div>

        <!-- Form Container -->
        <div class="bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-8 shadow-2xl">
          <FormKit 
            type="form" 
            submit-label="Register" 
            @submit="register"
            class="space-y-6"
          >
            <FormKit 
            type="date"
            label="Date"
            name="tanggal_lahir"
            placeholder="Enter your date of birth"
            class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
            />
            <FormKit 
              type="text" 
              label="Full Name" 
              name="name" 
              placeholder="Enter your full name"
              class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
            />
            <FormKit 
              type="email" 
              label="Email Address" 
              name="email" 
              placeholder="Enter your email"
              class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
            />
            <FormKit 
              type="text"
              label="No HP"
              name="no_hp"
              placeholder="Enter your phone number"
              class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
            />
            <FormKit 
              type="password" 
              label="Password" 
              name="password" 
              placeholder="Create a strong password"
              class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
            />
            <FormKit 
              type="password" 
              label="Confirm Password" 
              name="password_confirmation" 
              placeholder="Confirm your password"
              class="bg-slate-700/50 border-purple-500/30 text-white placeholder-purple-400 focus:border-purple-500 focus:ring-purple-500"
            />
          </FormKit>
        </div>

        <!-- Login Link -->
        <div class="text-center">
          <p class="text-purple-300">
            Already have an account? 
            <RouterLink 
              to="/login" 
              class="font-medium text-purple-400 hover:text-white transition-colors duration-200"
            >
              Sign in
            </RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>