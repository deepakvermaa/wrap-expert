import axios from 'axios';

const rawApiBase = import.meta.env.VITE_API_BASE_URL || '/api';
const normalizedApiBase = rawApiBase.replace(/\/+$/, '');

export const apiOrigin = normalizedApiBase.startsWith('http')
  ? normalizedApiBase.replace(/\/api$/, '')
  : '';

export const resolveMediaUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads/') && apiOrigin) {
    return `${apiOrigin}${url}`;
  }
  return url;
};

const api = axios.create({
  baseURL: normalizedApiBase,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token to admin requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('wrap_expert_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor to handle 401 unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('wrap_expert_token');
        localStorage.removeItem('wrap_expert_user');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
