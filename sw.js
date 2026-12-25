/* 앱으로 깔기용. 늘 새 페이지를 먼저 받고, 인터넷이 없을 때만 마지막으로 받은 페이지를 보여 줌 */
const C = "econ-share-v1";
self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, { cache: "no-store" }).then((res) => {
    if (res.ok) { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r).then((m) => m || caches.match("./"))));
});
