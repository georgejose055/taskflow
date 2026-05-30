import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  try {
    const user = JSON.parse(localStorage.getItem('tf-user'));
    if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  } catch {}
  return config;
});

export const loginUser    = (data) => api.post('/auth/login', data);
export const registerUser = (data) => api.post('/auth/register', data);
export const fetchTasks   = ()     => api.get('/tasks');
export const createTask   = (data) => api.post('/tasks', data);
export const updateTask   = (id, data) => api.put(`/tasks/${id}`, data);
export const deleteTask   = (id)   => api.delete(`/tasks/${id}`);