// Made by pwa-kit/build.mjs: do not edit by hand. Run it again after adding, removing or renaming files.
// Online, the site always wins and the stored copy is refreshed. Offline, or when a page takes over 4 s, the stored copy opens.
const PREFIX = "game-paradise-offline-", CACHE = PREFIX + "a7bff37c4df3";
const FILES = [
 "css/style.css",
 "fonts/archivo-400-latin-ext.woff2",
 "fonts/archivo-400-latin.woff2",
 "fonts/fonts.css",
 "fonts/marquee.woff",
 "fonts/precinct.woff",
 "icons/180.png",
 "icons/192.png",
 "icons/512.png",
 "icons/mask.png",
 "img/box/big-gloves-back.webp",
 "img/box/big-gloves-spine.webp",
 "img/box/big-gloves.webp",
 "img/box/big-helmets-back.webp",
 "img/box/big-helmets-spine.webp",
 "img/box/big-helmets.webp",
 "img/box/big-skates-back.webp",
 "img/box/big-skates-spine.webp",
 "img/box/big-skates.webp",
 "img/box/big-sneakers-back.webp",
 "img/box/big-sneakers-spine.webp",
 "img/box/big-sneakers.webp",
 "img/box/bury-me-twice-back.webp",
 "img/box/bury-me-twice-spine.webp",
 "img/box/bury-me-twice.webp",
 "img/box/cold-deck-back.webp",
 "img/box/cold-deck-spine.webp",
 "img/box/cold-deck.webp",
 "img/box/fox-three-back.webp",
 "img/box/fox-three-spine.webp",
 "img/box/fox-three.webp",
 "img/box/high-water-back.webp",
 "img/box/high-water-spine.webp",
 "img/box/high-water.webp",
 "img/box/hound-exe-back.webp",
 "img/box/hound-exe-spine.webp",
 "img/box/hound-exe.webp",
 "img/box/house-money-back.webp",
 "img/box/house-money-spine.webp",
 "img/box/house-money.webp",
 "img/box/learn-to-fly-back.webp",
 "img/box/learn-to-fly-spine.webp",
 "img/box/learn-to-fly.webp",
 "img/box/longer-dog-back.webp",
 "img/box/longer-dog-spine.webp",
 "img/box/longer-dog.webp",
 "img/box/match-point-back.webp",
 "img/box/match-point-spine.webp",
 "img/box/match-point.webp",
 "img/box/megavolley-back.webp",
 "img/box/megavolley-spine.webp",
 "img/box/megavolley.webp",
 "img/box/mesa-de-lata-back.webp",
 "img/box/mesa-de-lata-spine.webp",
 "img/box/mesa-de-lata.webp",
 "img/box/nobody-jumped-back.webp",
 "img/box/nobody-jumped-spine.webp",
 "img/box/nobody-jumped.webp",
 "img/box/oss-back.webp",
 "img/box/oss-spine.webp",
 "img/box/oss.webp",
 "img/box/paper-dog-back.webp",
 "img/box/paper-dog-spine.webp",
 "img/box/paper-dog.webp",
 "img/box/the-files-back.webp",
 "img/box/the-files-spine.webp",
 "img/box/the-files.webp",
 "img/box/tilt-back.webp",
 "img/box/tilt-spine.webp",
 "img/box/tilt.webp",
 "img/icon.svg",
 "./",
 "js/app.js",
 "js/counter.js",
 "js/formats.js",
 "js/games.js",
 "js/lettering.js",
 "js/pen.js",
 "js/shop.js",
 "manifest.webmanifest",
 "pwa.js",
 "tv/big-gloves.mp4",
 "tv/big-helmets.mp4",
 "tv/big-skates.mp4",
 "tv/big-sneakers.mp4",
 "tv/bury-me-twice.mp4",
 "tv/cold-deck.mp4",
 "tv/fox-three.mp4",
 "tv/high-water.mp4",
 "tv/hound-exe.mp4",
 "tv/house-money.mp4",
 "tv/learn-to-fly.mp4",
 "tv/longer-dog.mp4",
 "tv/match-point.mp4",
 "tv/megavolley.mp4",
 "tv/mesa-de-lata.mp4",
 "tv/nobody-jumped.mp4",
 "tv/oss.mp4",
 "tv/paper-dog.mp4",
 "tv/the-files.mp4",
 "tv/tilt.mp4"
];
const ours = new Set(FILES.map((f) => new URL(f, self.registration.scope).href));
const stored = new Set(); // pages opened from the stored copy keep using it, so two versions never mix

self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE)
  .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
  .then(() => self.skipWaiting())));

// Other projects share this address: only delete old copies of this one.
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((names) => Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n))))
  .then(() => self.clients.claim())));

self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url), key = u.origin + u.pathname.replace(/index\.html$/, "");
  if (e.request.method === "GET" && ours.has(key)) e.respondWith(answer(e, key));
});

async function answer(e, key) {
  const cache = await caches.open(CACHE), copy = async () => piece(e.request, await cache.match(key, { ignoreVary: true }));
  if (stored.has(e.clientId)) { const r = await copy(); if (r) return r; }
  const net = fetch(e.request).then((r) => {
    if (r.status === 200) { const c = r.clone(); e.waitUntil(cache.put(key, c).catch(() => {})); }
    return r;
  });
  const page = e.request.mode === "navigate";
  try {
    return await (page ? Promise.race([net, new Promise((_, no) => setTimeout(no, 4000, new Error("slow")))]) : net);
  } catch (err) {
    const r = await copy();
    if (!r) return net;
    net.catch(() => {});
    if (page && e.resultingClientId) stored.add(e.resultingClientId);
    return r;
  }
}

// video and audio ask for a piece of the file
async function piece(request, r) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get("range") ?? ""); if (!r || !m) return r;
  const b = await r.arrayBuffer(), from = +m[1], to = Math.min(m[2] ? +m[2] : Infinity, b.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${b.byteLength}` } });
  return new Response(b.slice(from, to + 1), { status: 206, headers: { "Content-Type": r.headers.get("content-type") ?? "", "Content-Range": `bytes ${from}-${to}/${b.byteLength}`, "Accept-Ranges": "bytes" } });
}
