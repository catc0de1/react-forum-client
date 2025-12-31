import { useRoutes } from 'react-router-dom';

import MainLayout from '@/core/layouts/MainLayout';
import AuthGuard from '@/core/guards/auth.guard';

import { homeRoutes } from './home/home.route';
import { exceptionRoutes } from './exception/exception.route';

export default function App() {
  return useRoutes([
    {
      element: (
        <AuthGuard>
          <MainLayout />
        </AuthGuard>
      ),
      children: [
        ...homeRoutes,
        ...exceptionRoutes,
      ],
    },
  ]);
}
