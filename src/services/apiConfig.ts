/**
 * API Configuration Service - TypeScript
 * Centralized API client with interceptors and error handling
 */

import axios from 'axios';
import { supabase } from './supabaseClient';

// API configuration — Backend: Python FastAPI (port 8000)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';
const API_TIMEOUT = 30000; // 30 seconds

// Create axios instance 
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: API_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
apiClient.interceptors.request.use(
    async (config: any) => {
        // Get token from Supabase session
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token;
        
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        if (import.meta.env.MODE === 'development') {
            console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
        }

        return config;
    },
    (error: any) => {
        console.error('[API Request Error]', error);
        return Promise.reject(error);
    }
);

// Response interceptor
apiClient.interceptors.response.use(
    (response: any) => {
        if (import.meta.env.MODE === 'development') {
            console.log(`[API Response] ${response.config.url}`, response.data);
        }
        return response;
    },
    async (error: any) => {
        // Handle 401 Unauthorized - Redirect to login if needed
        if (error.response?.status === 401) {
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// API Service
const apiService = {
    // Check if authenticated
    isAuthenticated: async (): Promise<boolean> => {
        const { data: { session } } = await supabase.auth.getSession();
        return !!session;
    },

    // Generic GET request
    get: async <T = any>(url: string, config?: any): Promise<T> => {
        const response = await apiClient.get(url, config);
        return response.data as T;
    },

    // Generic POST request
    post: async <T = any>(url: string, data?: any, config?: any): Promise<T> => {
        const response = await apiClient.post(url, data, config);
        return response.data as T;
    },

    // Generic PUT request
    put: async <T = any>(url: string, data?: any, config?: any): Promise<T> => {
        const response = await apiClient.put(url, data, config);
        return response.data as T;
    },

    // Generic PATCH request
    patch: async <T = any>(url: string, data?: any, config?: any): Promise<T> => {
        const response = await apiClient.patch(url, data, config);
        return response.data as T;
    },

    // Generic DELETE request
    delete: async <T = any>(url: string, config?: any): Promise<T> => {
        const response = await apiClient.delete(url, config);
        return response.data as T;
    },
};

export default apiService;
export { apiClient };
