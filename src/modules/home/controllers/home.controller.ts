import { useState } from 'react';

export function useHomeController() {
  const [count, setCount] = useState(0);

  const handleCount = () => setCount((count) => count + 1);

  return { count, handleCount };
}
