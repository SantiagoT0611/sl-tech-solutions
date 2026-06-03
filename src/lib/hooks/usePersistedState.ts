"use client";

import { useEffect, useState } from "react";
import { getLocalStorageItem, setLocalStorageItem } from "@/lib/storage/local-storage";

export function usePersistedState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    const stored = getLocalStorageItem<T>(key);
    if (stored !== null) {
      setValue(stored);
    }
  }, [key]);

  useEffect(() => {
    setLocalStorageItem(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}
