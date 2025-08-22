const CACHE_NAME = 'dg-gallery-cache-v1';
const APP_SHELL_URLS = [
  '/',
  '/index.html',
  'https://cdn.tailwindcss.com',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        // AddAll can fail if one of the resources fails.
        // It's a good practice to handle this.
        return cache.addAll(APP_SHELL_URLS).catch(err => {
          console.error('Failed to cache app shell', err);
        });
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', event => {
  // We only want to cache GET requests.
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // If the resource is in the cache, serve it from there.
        if (cachedResponse) {
          return cachedResponse;
        }

        // Otherwise, fetch the resource from the network.
        return fetch(event.request).then(
          networkResponse => {
            // If the fetch is successful, clone the response and cache it.
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME)
                .then(cache => {
                  cache.put(event.request, responseToCache);
                });
            }
            
            // Return the network response.
            return networkResponse;
          }
        ).catch(error => {
            // This is a fallback for when the network request fails.
            // You could return a custom offline page here if you have one cached.
            console.error('Fetching failed:', error);
            throw error;
        });
      })
  );
});
