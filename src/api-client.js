// =============================================
// src/api-client.js
// Практика 19: ES-модуль (import/export) вместо глобальной переменной
// Практика 10: interceptors, auto-refresh
// =============================================

import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    'accept': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const refreshToken = localStorage.getItem('refreshToken');
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry && refreshToken) {
      originalRequest._retry = true;
      try {
        const res = await axios.post('/api/auth/refresh', { refreshToken });
        localStorage.setItem('accessToken', res.data.accessToken);
        localStorage.setItem('refreshToken', res.data.refreshToken);
        originalRequest.headers.Authorization = `Bearer ${res.data.accessToken}`;
        return apiClient(originalRequest);
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }
    return Promise.reject(error);
  }
);

export const api = {
  register: async (email, password, first_name, last_name, role = 'user') => {
    const res = await apiClient.post('/auth/register', { email, password, first_name, last_name, role });
    return res.data;
  },
  login: async (email, password) => {
    const res = await apiClient.post('/auth/login', { email, password });
    return res.data;
  },
  me: async () => {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },
  getProducts: async () => {
    const res = await apiClient.get('/products');
    return res.data;
  },
  createProduct: async (product) => {
    const res = await apiClient.post('/products', product);
    return res.data;
  },
  updateProduct: async (id, product) => {
    const res = await apiClient.put(`/products/${id}`, product);
    return res.data;
  },
  deleteProduct: async (id) => {
    await apiClient.delete(`/products/${id}`);
  },
  getUsers: async () => {
    const res = await apiClient.get('/users');
    return res.data;
  },
  blockUser: async (id) => {
    const res = await apiClient.delete(`/users/${id}`);
    return res.data;
  },
};
