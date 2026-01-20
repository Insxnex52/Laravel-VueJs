<script setup lang="ts">
import axiosInstance from '@/lib/axios';
import { onMounted, ref } from 'vue';
import { TailwindPagination } from 'laravel-vue-pagination';
import {EyeIcon, PencilSquareIcon} from '@heroicons/vue/24/solid';
import { useProductStore } from '@/store/product';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'vue-router';
import type { Product } from '@/types';

type laravelData = {
    data: Product[];
    links: any[];
    meta: any[];
}

const auth = useAuthStore();
const router = useRouter();
const laravelData = ref<laravelData>({data: [], links: [], meta: []});

const getResults = async (page = 1) => {
    const { data } = await axiosInstance.get(`/dashboard/products?page=${page}`);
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
    
</template>