import axios, { InternalAxiosRequestConfig } from 'axios';
import { storage } from '../bridge/modules/all';
import { useAppStore } from '../store/useAppStore';

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/',
  timeout: 10000,
});

// 请求拦截器
request.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    let token = useAppStore.getState().token;

    // 如果内存中没有 token，尝试从原生存储中获取
    if (!token) {
      try {
        token = await storage.get('token');
        if (token) {
          useAppStore.getState().setToken(token);
        }
      } catch (e) {
        console.error('Failed to get token from native storage');
      }
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const res = response.data;
    // 根据业务协议处理错误
    if (res.code !== 0 && res.code !== 200) {
      return Promise.reject(new Error(res.message || 'Error'));
    }
    return res.data;
  },
  (error) => {
    // 处理 HTTP 错误
    return Promise.reject(error);
  }
);

export default request;
