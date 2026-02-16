/**
 * Service Worker for TikTok Trend Decoder
 * Provides offline support and caching
 */

const CACHE_VERSION = 'v1';
const CACHE_NAME = `tiktok-trend-decoder-${CACHE_VERSION}`;

// Static assets to cache on install
const STATIC_CACHE_URLS = [
  '/',
  '/manifest.json',
];

// API routes to cache with network-first strategy
const API_CACHE_ROUTES = [
  '/api/trends',
  '/api/search',
];

// Install event
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Caching static assets');
      return cache.addAll(STATIC_CACHE_URLS);
    })
  );
  self.skipWaiting();
});

// Activate event
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName.startsWith('tiktok-trend-decoder-')) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// Fetch event
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip chrome extensions and other protocols
  if (!url.protocol.startsWith('http')) return;

  // API routes - use network-first strategy
  if (url.pathname.startsWith('/api/')) {
    if (API_CACHE_ROUTES.some((route) => url.pathname.startsWith(route))) {
      event.respondWith(networkFirst(request));
    } else {
      event.respondWith(networkOnly(request));
    }
    return;
  }

  // Static assets - use cache-first strategy
  if (
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'image'
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // HTML pages - use stale-while-revalidate strategy
  if (request.mode === 'navigate') {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  // Default: network-first
  event.respondWith(networkFirst(request));
});

// Network-first cache strategy
async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);

  try {
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }

    return networkResponse;
  } catch (error) {
    console.log('[Service Worker] Network failed, trying cache:', request.url);

    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    return new Response(
      JSON.stringify({
        error: 'Offline',
        message: 'No network connection and no cached data available',
      }),
      {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

// Cache-first cache strategy
async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);

  if (cachedResponse) {
    fetch(request).then((networkResponse) => {
      if (networkResponse.ok) {
        cache.put(request, networkResponse);
      }
    });
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }

    return networkResponse;
  } catch (error) {
    console.log('[Service Worker] Cache and network failed:', request.url);
    return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
  }
}

// Network-only strategy
async function networkOnly(request) {
  try {
    return await fetch(request);
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: 'Offline',
        message: 'Network connection required',
      }),
      {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

// Stale-while-revalidate cache strategy
async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);

  const fetchPromise = fetch(request).then((networkResponse) => {
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  });

  return cachedResponse || fetchPromise;
}

// Message handler for cache management
self.addEventListener('message', (event) => {
  const { action, data } = event.data;

  switch (action) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;

    case 'CLEAR_CACHE':
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => caches.delete(cacheName))
        );
      }).then(() => {
        event.ports[0].postMessage({ success: true });
      });
      break;

    case 'GET_CACHE_SIZE':
      caches.open(CACHE_NAME).then((cache) => {
        return cache.keys();
      }).then((keys) => {
        let totalSize = 0;
        return Promise.all(
          keys.map((request) => {
            return cache.match(request).then((response) => {
              if (response) {
                return response.clone().blob().then((blob) => blob.size);
              }
              return 0;
            });
          })
        ).then((sizes) => {
          totalSize = sizes.reduce((sum, size) => sum + size, 0);
          event.ports[0].postMessage({ size: totalSize });
        });
      });
      break;

    case 'CACHE_URLS':
      if (data && data.urls) {
        caches.open(CACHE_NAME).then((cache) => {
          return cache.addAll(data.urls);
        }).then(() => {
          event.ports[0].postMessage({ success: true });
        });
      }
      break;

    default:
      console.warn('[Service Worker] Unknown message action:', action);
  }
});
