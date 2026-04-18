import axios from 'axios';
import { toast } from 'sonner';

/**
 * Reusable Axios instance with base configuration.
 */
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://api.example.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Interceptor to attach auth token from localStorage if available.
 */
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Global error response handler.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || 'An unexpected error occurred.';

    if (status === 401) {
      // Handle unauthorized (e.g., logout user or redirect to login)
      console.error('Unauthorized access - redirecting to login...');
      if (typeof window !== 'undefined') {
        // localStorage.removeItem('auth_token');
        // window.location.href = '/login';
      }
    } else if (status === 500) {
      toast.error('Server error. Please try again later.');
    } else {
      toast.error(message);
    }

    return Promise.reject(error);
  }
);

export default api;

/**
 * Example product API call
 */
export const fetchProductsApi = async () => {
  const response = await api.get('/products');
  return response.data;
};
