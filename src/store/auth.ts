import type { RegisterForm, User } from "@/types";
import { defineStore } from 'pinia';
import { ref } from 'vue';
import axiosInstance from '@/lib/axios';
import type { LoginForm } from '@/types';
import router from '@/router';
import type { FormKitNode } from '@formkit/core';
import { AxiosError } from 'axios';

export const useAuthStore = defineStore("auth", () => {
    const user = ref<User | null>(null);
    const isLoggedIn = ref<boolean>(false);

    const register = async (payload: RegisterForm, node?: FormKitNode) => {
        await axiosInstance.get('/sanctum/csrf-cookie',{
            baseURL: 'http://localhost:8000',
            });
        
        try {
            await axiosInstance.post('/register', payload);
            await getUser();
            // Redirect based on user role
            if (user.value?.role === 'admin') {
                router.push('/dashboard');
            } else {
                router.push('/');
            }
        } catch (e) {
            if (e instanceof AxiosError && e.response?.status === 422) {
                node?.setErrors([], e.response?.data.errors);
            }
        }
    };

    const login = async (payload: LoginForm, node?: FormKitNode) => {
        await axiosInstance.get('/sanctum/csrf-cookie',{
            baseURL: 'http://localhost:8000',
            });
        
        try {
            await axiosInstance.post('/login', payload);
            await getUser();
            // Redirect based on user role
            if (user.value?.role === 'admin') {
                router.push('/dashboard');
            } else if (user.value?.role === 'customer') {
                router.push('/');
            } else {
                router.push('/'); // Changed from '/login' to '/' for consistency
            }
        } catch (e) {
            if (e instanceof AxiosError && e.response?.status === 422) {
                node?.setErrors([], e.response?.data.errors);
            }
        }
    };

        const getUser = async () => {
        try {
            const response = await axiosInstance.get('/user');
            user.value = response.data;
            isLoggedIn.value = true;
        } catch (error: any) {
            console.error(error);
            // If we get an unauthorized error, clear the auth state
            if (error.response?.status === 401) {
                cleanState();
            }
        }
    };

        const cleanState = () => {
            user.value = null;
            isLoggedIn.value = false;
        };

    const logout = async () => {
        try {
            const response = await axiosInstance.post('/logout');
            user.value = null;
            isLoggedIn.value = false;
            router.push('/login');
        } catch (error) {
            console.error(error);
        }
    };

    return {
        user,
        isLoggedIn,
        register,
        login,
        getUser,
        cleanState,
        logout,
        isAdmin: () => user.value?.role === 'admin',
        isCustomer: () => user.value?.role === 'customer',
    }
},
{
    persist: {
        storage: sessionStorage,
        pick: ["user", "isLoggedIn"],
    },
    }
);