<script setup lang="ts">
import {useRoute} from 'vue-router';
import {watch, onMounted} from 'vue';
import type { ProductForm } from '@/types';
import type { FormKitNode } from '@formkit/core';
import { useProductStore } from '@/store/product.ts';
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

    const handleUpdate = (payload : ProductForm, node?: FormKitNode) => {
        productStore.updateProduct(String(route.params.slug), payload, node);
    }

    watch (
        () => route.params.slug,
        (slug) => productStore.getProduct(String(slug)), {immediate: true});    

</script>
<template>
    
</template>