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

/**
 * Authentication APIs
 */
export const loginApi = async (data: any) => {
  // Mocking API call
  // const response = await api.post('/auth/login', data);
  // return response.data;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: { id: '1', name: 'John Doe', email: data.identifier, phone: '1234567890' },
        token: 'mock-jwt-token',
      });
    }, 1000);
  });
};

export const signupApi = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: { id: '2', name: data.name, email: data.email, phone: data.phone },
        token: 'mock-jwt-token-new',
      });
    }, 1000);
  });
};

export const forgotPasswordApi = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: 'OTP sent successfully' });
    }, 1000);
  });
};

export const verifyOtpApi = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: 'OTP verified successfully' });
    }, 1000);
  });
};

export const updatePasswordApi = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: 'Password updated successfully' });
    }, 1000);
  });
};

export const fetchProfileApi = async () => {
  // const response = await api.get('/auth/profile');
  // return response.data;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        avatar: 'https://github.com/shadcn.png',
      });
    }, 500);
  });
};
