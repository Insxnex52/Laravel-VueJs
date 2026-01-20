import axios from 'axios';
import router from '@/router';
import { useAuthStore } from '@/store/auth';
import { useToast } from 'vue-toast-notification';  
const axiosInstance = axios.create({
    baseURL: 'http://localhost:8000/api',
    withCredentials: true,
    withXSRFToken: true,
});

axiosInstance.interceptors.response.use(
    (Response) => {
        return Response;
    },
    async (error) => {
        const authStore = useAuthStore();
        const $toast = useToast();
        switch (error.response.status) {
            case 401:
                $toast.error('Unauthorized');
            authStore.cleanState();
            router.push('/login');
            break;
            case 404:
                $toast.error('Not Found');
            router.push('/404');
            break;    
            case 419:
                $toast.error('Page Expired');
            authStore.cleanState();
            router.push('/login');
            break;    
            case 500:
                $toast.error('Server Error');
            router.push('/500');
            break;    
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;