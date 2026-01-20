<script setup lang="ts">
    import axiosInstance from '@/lib/axios';
import {useRoute} from 'vue-router';
import {watch, ref, onMounted} from 'vue';
import type { Product } from '@/types';
import {useProductStore} from '@/store/product';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'vue-router';
    
    const route = useRoute();
    const productStore = useProductStore();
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
        (slug) => productStore.getProduct(String(slug)), {immediate: true});

</script>
<template>
    
</template>