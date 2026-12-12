import axios from 'axios';
import UnauthorizedError from '../errors/unauthorized.error';

const axiosService = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});
axiosService.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.set('Authorization', `Bearer ${token}`);

  return config;
});
axiosService.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) throw new UnauthorizedError();
    
    throw error;
  },
);

export default axiosService;
