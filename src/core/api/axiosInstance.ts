import { useMemo } from 'react';
import axios from 'axios';
import { useToast } from '@/core/contexts/toast/useToast';

export function useAxios() {
  const { showToast } = useToast();

  const axiosInstance = useMemo(() => {
    const instance = axios.create({
      withCredentials: true,
      headers: { 'Content-Type': 'application/json' },
    });

    instance.interceptors.request.use((config) => {
      const csrfToken = localStorage.getItem('csrfToken');
      if (csrfToken) {
        config.headers['X-CSRF-Token'] = csrfToken;
      }

      if (config.disableToast === undefined) {
        config.disableToast = false;
      }

      return config;
    });

    instance.interceptors.response.use(
      (response) => {
        if (!response.config.disableToast && response.data?.message) {
          showToast(response.data.message, 'success');
        }
        return response;
      },
      (error) => {
        const message = error.response?.data?.message || error.message || 'Unknown error occurred!';

        if (!error.config?.disableToast) {
          showToast(message, 'error');
        }

        return Promise.reject(error);
      },
    );

    return instance;
  }, [showToast]);

  return axiosInstance;
}
