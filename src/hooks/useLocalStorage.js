import { useState } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const savedValue = localStorage.getItem(key);

      return savedValue !== null ? JSON.parse(savedValue) : initialValue;
    } catch (error) {
      console.error("Gagal membaca localStorage:", error);
      return initialValue;
    }
  });

  const updateValue = (newValue) => {
    try {
      const valueToStore =
        typeof newValue === "function" ? newValue(value) : newValue;

      setValue(valueToStore);
      localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error("Gagal menyimpan localStorage:", error);
    }
  };

  return [value, updateValue];
}

export default useLocalStorage;
