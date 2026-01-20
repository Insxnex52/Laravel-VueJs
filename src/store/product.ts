import type { ProductForm } from "@/types";
import { defineStore } from 'pinia';
import { ref } from 'vue';
import axiosInstance from '@/lib/axios';
import router from '@/router';
import type { FormKitNode } from '@formkit/core';
import { AxiosError } from 'axios';
import type { Product } from '@/types';
import type { laravelResponseCollection } from '@/types';

export const useProductStore = defineStore("product", () => {
    const productsCollection =ref<laravelResponseCollection<Product> | null>(null)
    const product = ref<Product | null>(null)
    const isLoading = ref<boolean>(false)

    const getProducts = async (page: number) => {
        isLoading.value = true;
        try {
            const {data} = await axiosInstance.get(`/dashboard/products?page=${page}`)
            productsCollection.value = data;
        } catch (error) {
            console.error(error);
        } finally {
            isLoading.value = false;
        }
    }

    const getProduct = async (id_product: string) => {
        isLoading.value = true;
        try {
            const {data} = await axiosInstance.get(`/dashboard/products/${id_product}`)
            product.value = data.data;
        } catch (error) {
            console.error(error);
        } finally {
            isLoading.value = false;
        }
    }

    const createProduct = async (payload: ProductForm, node?: FormKitNode) => {
        isLoading.value = true;
        try {
            await axiosInstance.post('/dashboard/products', payload);
            await router.push('/dashboard/products');
        } catch (e) {
            if (e instanceof AxiosError && e.response?.status === 422) {
                node?.setErrors([], e.response?.data.errors);
            }
        }
    }

    const updateProduct = async (id_product: string, payload : ProductForm, node?: FormKitNode) => {
        isLoading.value = true;
        try {
            await axiosInstance.put(`/dashboard/products/${id_product}`, payload);
            await router.push('/dashboard/products');
        } catch (e) {
            if (e instanceof AxiosError && e.response?.status === 422) {
                node?.setErrors([], e.response?.data.errors);
            }
        }
    }

    const deleteProduct = async (id_product: string) => {
        isLoading.value = true;
        try {
            await axiosInstance.delete(`/dashboard/products/${id_product}`);
        } catch (error) {
            console.error(error);
        } finally {
            isLoading.value = false;
        }
    }

    return {
        productsCollection,
        product,
        isLoading,
        getProducts,
        getProduct,
        createProduct,
        updateProduct,
        deleteProduct,
    }

},
{
    persist: {
        storage: sessionStorage,
        pick: ["user", "isLoggedIn"],
    },
  }
);