"use client";

import { useState, useEffect, useCallback, Dispatch, SetStateAction } from 'react';

// A custom hook for persisting state to local storage.
// It ensures that the value is only read from local storage on the client-side
// after the component has mounted, to avoid hydration mismatches.
export function useLocalStorage<T>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>] {
  // We use a state to hold the value from local storage.
  // We initialize it with the initialValue to ensure the first render on the server and client are the same.
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  // We use this effect to read the value from local storage only on the client side.
  useEffect(() => {
    try {
      // Accessing window.localStorage will only happen on the client.
      const item = window.localStorage.getItem(key);
      // If a value exists in local storage, we parse it and update our state.
      // Otherwise, we use the initial value.
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      // If there's an error (e.g., in private browsing mode), we log it and proceed with the initial value.
      console.log("Error reading from localStorage", error);
    }
  }, [key]);

  // This function allows updating the value.
  const setValue: Dispatch<SetStateAction<T>> = useCallback((value) => {
    try {
      // We allow the value to be set directly or via a function, similar to useState's setter.
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // We update the state, which will cause the component to re-render.
      setStoredValue(valueToStore);
      // We also persist the new value to local storage.
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log("Error writing to localStorage", error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
