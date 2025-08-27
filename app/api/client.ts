import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000', // Twój backend NestJS
});

// interceptor dodający token do nagłówków
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  console.log(token, " token from api")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
