import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const url = error.config?.url || '';
      const protectedPaths = ['/api/customer/profile', '/api/customer/orders', '/api/checkout'];
      const isProtected = protectedPaths.some(p => url.includes(p));
      if (isProtected) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('customerDetails');
        window.location.href = '/home';
      }
    }
    return Promise.reject(error);
  }
);

export { API_URL };
export default api;
