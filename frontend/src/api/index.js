import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
  if (localStorage.getItem('token')) {
    req.headers['x-auth-token'] = localStorage.getItem('token');
  }
  return req;
});

// --- Auth & User routes ---
export const register = (formData) => API.post('/auth/register', formData);
export const login = (formData) => API.post('/auth/login', formData);

// ADD THIS LINE - This is the missing function
export const fetchCurrentUser = () => API.get('/users/me');

// --- Habit routes ---
export const fetchHabits = () => API.get('/habits');
export const createHabit = (newHabit) => API.post('/habits', newHabit);
export const deleteHabit = (id) => API.delete(`/habits/${id}`);
export const trackHabit = (id, payload) => API.put(`/habits/track/${id}`, payload);
export const updateReminder = (id, payload) => API.put(`/habits/${id}/reminder`, payload);