export function isLocalStorageAvailable() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getLocalStorageItem<T>(key: string): T | null {
  if (!isLocalStorageAvailable()) return null;

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function setLocalStorageItem<T>(key: string, value: T) {
  if (!isLocalStorageAvailable()) return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore write errors in placeholder implementation
  }
}

export function removeLocalStorageItem(key: string) {
  if (!isLocalStorageAvailable()) return;

  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore errors
  }
}
