const currentCache = "v1";

// install event
const addResourcesToCache = async (resources) => {
  const cache = await caches.open(currentCache);
  await cache.addAll(resources);
};

self.addEventListener("install", (event) => {
  event.waitUntil(
    addResourcesToCache([
      "/",
      "offline-caching.html",
      "offline-caching.css",
      "offline-caching.js",
      "main.js",
      "assets/view.jpg",
      "icons/icon-192px.png",
      "icons/icon-512px.png",
    ]),
  );
});

// fetch event
const putInCache = async (request, response) => {
  const cache = await caches.open("v1");
  await cache.put(request, response);
};

const cacheFirst = async (request, event) => {
  const cacheResponce = await caches.match(request);
  if (cacheResponce) return cacheResponce;
  const responseFromNetwork = await fetch(request);
  event.waitUntil(putInCache(request, responseFromNetwork.clone()));
  return responseFromNetwork;
};

const networkFirst = async (request, event) => {
  try {
    const networkResponce = await fetch(request);
    if (networkResponce) {
      event.waitUntil(putInCache(request, networkResponce.clone()));
      return networkResponce;
    }
  } catch (error) {
    return caches.match(request);
  }
};

self.addEventListener("fetch", async (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.match(/\.(html|css|js|jpg|png)/)) {
    event.respondWith(cacheFirst(event.request, event));
  } else {
    event.respondWith(networkFirst(event.request, event));
  }
});

const deleteCache = async (key) => {
  await caches.delete(key);
  console.log("Old cache deleted");
};
const deleteOldCaches = async () => {
  const keyList = await caches.keys();
  const cacheToDelete = keyList.filter((key) => key != currentCache);
  await Promise.all(cacheToDelete.map(deleteCache));
};
self.addEventListener("activate", (event) => {
  event.waitUntil(deleteOldCaches());
});
