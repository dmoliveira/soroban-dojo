import { STORAGE_KEYS } from './storage.js';

// Accessing the property itself can throw in restricted browser contexts.
// Keep reads empty and writes visibly unsuccessful, using the normal read-only UI.
const blocked = () => { throw new DOMException('Storage unavailable', 'SecurityError'); };
const unavailable = Object.freeze({ getItem: () => null, setItem: blocked, removeItem: blocked });

export const browserStorage = (() => {
  try {
    const storage = window.localStorage;
    storage.getItem(STORAGE_KEYS.stateSchema);
    return storage;
  } catch {
    return unavailable;
  }
})();

export const storageUnavailable = browserStorage === unavailable;
