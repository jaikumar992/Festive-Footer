import { useState, useCallback, useEffect } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

/**
 * React state synchronized safely with LocalStorage.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => readStorage(key, initialValue));
  const [storageError, setStorageError] = useState(null);

  const setValue = useCallback(
    (valueOrUpdater) => {
      setStoredValue((prev) => {
        const nextValue = typeof valueOrUpdater === 'function' ? valueOrUpdater(prev) : valueOrUpdater;
        const result = writeStorage(key, nextValue);
        if (!result.ok) {
          setStorageError(result.error);
        } else {
          setStorageError(null);
        }
        return nextValue;
      });
    },
    [key]
  );

  // Keep synced across browser tabs
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === key) {
        setStoredValue(readStorage(key, initialValue));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, initialValue]);

  return [storedValue, setValue, storageError, () => setStorageError(null)];
}
