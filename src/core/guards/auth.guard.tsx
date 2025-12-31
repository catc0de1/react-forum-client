// import { useEffect, useState } from 'react';
// import { Navigate, useNavigate } from 'react-router-dom';
// import { AxiosError } from 'axios';
// import { useAxios } from '@/core/api/axiosInstance';

import type { ReactNode } from 'react';

export default function AuthGuard({ children }: { children: ReactNode }) {
  // const navigate = useNavigate();
  // const axios = useAxios();
  // const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  // useEffect(() => {
  //   const storedUser = localStorage.getItem('user');

  //   if (!storedUser) {
  //     setIsAuthenticated(false);
  //     return;
  //   }

  //   const checkSession = async () => {
  //     try {
  //       await axios.get('/api/auth/session', { disableToast: true });
  //       setIsAuthenticated(true);
  //     } catch (error) {
  //       if (error instanceof AxiosError && error.response?.status === 401) {
  //         localStorage.removeItem('user');
  //         setIsAuthenticated(false);
  //       }
  //     }
  //   };

  //   checkSession();
  //   const timer = setInterval(checkSession, 30000);

  //   return () => clearInterval(timer);
  // }, [axios, navigate]);

  // if (isAuthenticated === null) return null;

  // if (isAuthenticated === false) {
  //   return <Navigate to="/auth" replace />;
  // }

  return children;
}
