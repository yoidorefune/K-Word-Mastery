"use client";

import { useState, useEffect, useCallback } from 'react';

// A custom hook that detects if the component is mounted on the client
const useIsClient = () => {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);
  return isClient;
};


export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const isClient = useIsClient();

  const [storedValue, setStoredValue] = useState<T>(() => {
    // This function now only runs on the initial state setup.
    // We can't use localStorage here directly on the server.
    return initialValue;
  });

  useEffect(() => {
    // This effect runs only on the client, after the component has mounted.
    if (isClient) {
      try {
        const item = window.localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item));
        } else {
          window.localStorage.setItem(key, JSON.stringify(initialValue));
          setStoredValue(initialValue);
        }
      } catch (error) {
        console.log("Error reading from localStorage", error);
        setStoredValue(initialValue);
      }
    }
  }, [key, initialValue, isClient]);

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    if (!isClient) {
      return; // Don't do anything if we're on the server.
    }
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log("Error writing to localStorage", error);
    }
  }, [key, storedValue, isClient]);
  
  // Return the value from state, which is now safely synchronized with the client.
  return [storedValue, setValue];
}
