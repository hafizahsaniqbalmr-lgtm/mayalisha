import { useEffect, useState } from 'react';

// Browser-only persistence for the demo storefront. Firebase sync will replace this later.
export function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const saved = window.localStorage.getItem(key);
      return saved === null ? initialValue : JSON.parse(saved);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be unavailable in private browsing or when quota is reached.
    }
  }, [key, value]);

  return [value, setValue];
}
