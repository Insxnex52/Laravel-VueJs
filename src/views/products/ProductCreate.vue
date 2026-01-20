<script setup lang="ts">
import { useProductStore } from '@/store/product.ts';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';

const {createProduct} = useProductStore();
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
    
</template>