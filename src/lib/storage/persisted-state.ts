import { useEffect, useState } from "react";
import { getLocalStorageItem, setLocalStorageItem } from "@/lib/storage/local-storage";

type UsePersistedStateOptions<T> = {
  key: string;
  initialValue: T;
};

export function usePersistedState<T>({ key, initialValue }: UsePersistedStateOptions<T>) {
  const [state, setState] = useState<T>(initialValue);

  useEffect(() => {
    const stored = getLocalStorageItem<T>(key);
    if (stored !== null) {
      setState(stored);
    }
  }, [key]);

  useEffect(() => {
    setLocalStorageItem(key, state);
  }, [key, state]);

  return [state, setState] as const;
}
