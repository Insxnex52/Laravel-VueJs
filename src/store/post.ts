import type { postForm } from "@/types";
import { defineStore } from 'pinia';
import { ref } from 'vue';
import axiosInstance from '@/lib/axios';
import router from '@/router';
import type { FormKitNode } from '@formkit/core';
import { AxiosError } from 'axios';
import type { Post } from '@/types';
import type { laravelResponseCollection } from '@/types';

export const usePostStore = defineStore("post", () => {
    const postsCollection =ref<laravelResponseCollection<Post> | null>(null)
    const post = ref<Post | null>(null)
    const isLoading = ref<boolean>(false)

    const getPosts = async (page: number) => {
        isLoading.value = true;
        try {
            const {data} = await axiosInstance.get(`/dashboard/posts?page=${page}`)
            postsCollection.value = data;
        } catch (error) {
            console.error(error);
        } finally {
            isLoading.value = false;
        }
    }

    const getPost = async (slug: string) => {
        isLoading.value = true;
        try {
            const {data} = await axiosInstance.get(`/dashboard/posts/${slug}`)
            post.value = data.data;
        } catch (error) {
            console.error(error);
        } finally {
            isLoading.value = false;
        }
    }

    const createPost = async (payload: postForm, node?: FormKitNode) => {
        isLoading.value = true;
        try {
            await axiosInstance.post('/dashboard/posts', payload);
            await router.push('/dashboard/posts');
        } catch (e) {
            if (e instanceof AxiosError && e.response?.status === 422) {
                node?.setErrors([], e.response?.data.errors);
            }
        }
    }

    const updatePost = async (slug: string, payload : postForm, node?: FormKitNode) => {
        isLoading.value = true;
        try {
            await axiosInstance.put(`/dashboard/posts/${slug}`, payload);
            await router.push('/dashboard/posts');
        } catch (e) {
            if (e instanceof AxiosError && e.response?.status === 422) {
                node?.setErrors([], e.response?.data.errors);
            }
        }
    }

    const deletePost = async (slug: string) => {
        isLoading.value = true;
        try {
            await axiosInstance.delete(`/dashboard/posts/${slug}`);
        } catch (error) {
            console.error(error);
        } finally {
            isLoading.value = false;
        }
    }

    return {
        postsCollection,
        post,
        isLoading,
        getPosts,
        getPost,
        createPost,
        updatePost,
        deletePost,
    }

},
{
    persist: {
        storage: sessionStorage,
        pick: ["user", "isLoggedIn"],
    },
  }
);