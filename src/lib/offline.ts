// Offline support utilities with localStorage caching
const CACHE_KEY = 'tiktok-trend-decoder-cache';
const CACHE_TIMESTAMP_KEY = 'tiktok-trend-decoder-cache-timestamp';

export interface CachedData<T> {
  data: T;
  timestamp: number;
}

export const cacheData = <T>(data: T): void => {
  if (typeof window === 'undefined') return;

  try {
    const cachedData: CachedData<T> = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cachedData));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
  } catch (error) {
    console.error('Error caching data:', error);
  }
};

export const getCachedData = <T>(ttl: number = 24 * 60 * 60 * 1000): T | null => {
  if (typeof window === 'undefined') return null;

  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;

    const cachedData: CachedData<T> = JSON.parse(cached);
    const age = Date.now() - cachedData.timestamp;

    if (age > ttl) {
      // Cache expired
      localStorage.removeItem(CACHE_KEY);
      localStorage.removeItem(CACHE_TIMESTAMP_KEY);
      return null;
    }

    return cachedData.data;
  } catch (error) {
    console.error('Error retrieving cached data:', error);
    return null;
  }
};

export const clearCache = (): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(CACHE_TIMESTAMP_KEY);
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};

export const getCacheAge = (): number | null => {
  if (typeof window === 'undefined') return null;

  try {
    const timestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);
    if (!timestamp) return null;

    return Date.now() - parseInt(timestamp);
  } catch (error) {
    console.error('Error getting cache age:', error);
    return null;
  }
};

export const isCacheValid = (ttl: number): boolean => {
  const age = getCacheAge();
  if (age === null) return false;
  return age <= ttl;
};

// Online/offline detection
export const isOnline = (): boolean => {
  if (typeof window === 'undefined') return true;
  return navigator.onLine;
};

export const addNetworkStatusListener = (callback: (online: boolean) => void): (() => void) => {
  if (typeof window === 'undefined') return () => {};

  const handleOnline = () => callback(true);
  const handleOffline = () => callback(false);

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
};
