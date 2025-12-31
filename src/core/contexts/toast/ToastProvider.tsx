import { useState, useCallback } from 'react';
import { ToastContext } from './useToast';

// mui
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Slide from '@mui/material/Slide';

import type { ReactNode } from 'react';
import type { ToastType, ToastData } from './toast.interface';

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Date.now();

    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <Box
        sx={{
          position: 'fixed',
          top: (theme) => theme.spacing(3),
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: (theme) => theme.zIndex.snackbar,
        }}
      >
        <Stack spacing={1} alignItems="center">
          {toasts.map((toast) => (
            <Slide
              key={toast.id}
              direction="down"
              in
              mountOnEnter
              unmountOnExit
            >
              <Alert
                severity={toast.type}
                variant="filled"
                onClose={() => removeToast(toast.id)}
                sx={{ minWidth: 320 }}
              >
                {toast.message}
              </Alert>
            </Slide>
          ))}
        </Stack>
      </Box>
    </ToastContext.Provider>
  );
}
