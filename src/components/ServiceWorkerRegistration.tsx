/**
 * Service worker registration component
 * Registers and manages service worker lifecycle
 */

'use client';

import { useEffect, useState } from 'react';

interface ServiceWorkerRegistrationProps {
  onUpdate?: (registration: ServiceWorkerRegistration) => void;
  onWaiting?: (registration: ServiceWorkerRegistration) => void;
}

export function ServiceWorkerRegistration({
  onUpdate,
  onWaiting,
}: ServiceWorkerRegistrationProps) {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    // Register service worker
    registerServiceWorker();

    return () => {
      // Cleanup if needed
    };
  }, []);

  const registerServiceWorker = async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js', {
        scope: '/',
      });

      console.log('[Service Worker] Registered successfully:', reg);
      setRegistration(reg);

      // Listen for updates
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;

        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New service worker is available
              if (onUpdate) {
                onUpdate(reg);
              }
            }
          });
        }
      });

      // Check if waiting service worker exists
      if (reg.waiting && onWaiting) {
        onWaiting(reg);
      }

      // Request permission for notifications
      if ('Notification' in window && Notification.permission === 'default') {
        await Notification.requestPermission();
      }
    } catch (error) {
      console.error('[Service Worker] Registration failed:', error);
    }
  };

  return null; // This component doesn't render anything
}

/**
 * Hook to access service worker registration
 */
export function useServiceWorker() {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [cacheSize, setCacheSize] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    // Get registration
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (reg) {
        setRegistration(reg);
      }
    });

    // Listen for online/offline events
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  /**
   * Clear all caches
   */
  const clearCache = async (): Promise<void> => {
    if (!registration) {
      throw new Error('Service worker not registered');
    }

    return new Promise((resolve, reject) => {
      const messageChannel = new MessageChannel();

      messageChannel.port1.onmessage = (event) => {
        if (event.data.success) {
          resolve();
        } else {
          reject(new Error('Failed to clear cache'));
        }
      };

      registration.active?.postMessage(
        { action: 'CLEAR_CACHE' },
        [messageChannel.port2]
      );
    });
  };

  /**
   * Get cache size
   */
  const getCacheSize = async (): Promise<number> => {
    if (!registration) {
      return 0;
    }

    return new Promise((resolve) => {
      const messageChannel = new MessageChannel();

      messageChannel.port1.onmessage = (event) => {
        resolve(event.data.size || 0);
      };

      registration.active?.postMessage(
        { action: 'GET_CACHE_SIZE' },
        [messageChannel.port2]
      );
    });
  };

  /**
   * Skip waiting and activate new service worker
   */
  const skipWaiting = () => {
    if (registration && registration.waiting) {
      registration.waiting.postMessage({ action: 'SKIP_WAITING' });
    }
  };

  /**
   * Cache specific URLs
   */
  const cacheUrls = async (urls: string[]): Promise<void> => {
    if (!registration) {
      throw new Error('Service worker not registered');
    }

    return new Promise((resolve, reject) => {
      const messageChannel = new MessageChannel();

      messageChannel.port1.onmessage = (event) => {
        if (event.data.success) {
          resolve();
        } else {
          reject(new Error('Failed to cache URLs'));
        }
      };

      registration.active?.postMessage(
        { action: 'CACHE_URLS', data: { urls } },
        [messageChannel.port2]
      );
    });
  };

  return {
    registration,
    isOnline,
    clearCache,
    getCacheSize,
    skipWaiting,
    cacheUrls,
  };
}

/**
 * Format cache size to human-readable format
 */
export function formatCacheSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${Math.round(bytes / (1024 * 1024) * 10) / 10} MB`;
}
