/* Smart Meal — offline shell cache.
   Bump CACHE when app files change so clients pick up the new build. */
const CACHE = "smartmeal-v13";
const ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/data.js",
  "./js/i18n-data.js",
  "./js/i18n.js",
  "./js/core.js",
  "./js/views.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./assets/salad.webp",
  "./assets/logo.svg",
  "./assets/campus-qr.svg",
  "./assets/Smart_Meal_Company_Overview.pdf",
  "./assets/recipes/paneer-bowl.jpg",
  "./assets/recipes/veg-pasta.jpg",
  "./assets/recipes/egg-fried-rice.jpg",
  "./assets/recipes/chana-chaat.jpg",
  "./assets/recipes/banana-oats.jpg",
  "./assets/recipes/spinach-dal.jpg",
  "./assets/recipes/soya-chilli.jpg",
  "./assets/recipes/curd-rice.jpg",
  "./assets/recipes/pb-toast.jpg",
  "./assets/recipes/aloo-toast.jpg",
  "./assets/recipes/tomato-noodles.jpg",
  "./assets/recipes/chicken-stirfry.jpg",
  "./assets/recipes/mushroom-omelette.jpg",
  "./assets/recipes/lemon-rice.jpg",
  "./assets/videos/paneer-bowl.mp4",
  "./assets/videos/veg-pasta.mp4",
  "./assets/videos/egg-fried-rice.mp4",
  "./assets/videos/chana-chaat.mp4",
  "./assets/videos/banana-oats.mp4",
  "./assets/videos/spinach-dal.mp4",
  "./assets/videos/soya-chilli.mp4",
  "./assets/videos/curd-rice.mp4",
  "./assets/videos/pb-toast.mp4",
  "./assets/videos/aloo-toast.mp4",
  "./assets/videos/tomato-noodles.mp4",
  "./assets/videos/chicken-stirfry.mp4",
  "./assets/videos/mushroom-omelette.mp4",
  "./assets/videos/lemon-rice.mp4",
  "./assets/fonts/inter-400.woff2",
  "./assets/fonts/inter-500.woff2",
  "./assets/fonts/inter-600.woff2",
  "./assets/fonts/inter-700.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(self.location.origin)) return;
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(() => caches.match("./index.html"))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (!res || res.status !== 200 || res.type !== "basic") return res;
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      });
    })
  );
});
