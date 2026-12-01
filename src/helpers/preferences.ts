/**
 * Per-browser UI preferences in localStorage (column visibility, page size...).
 * Storage can be unavailable (private mode, blocked site data), so every access is guarded
 * and callers always get a usable default.
 */
const PREFIX = "calculadora-deleite:";

export function readPreference<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function writePreference(key: string, value: unknown): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // ignore: preferences are a convenience
  }
}
