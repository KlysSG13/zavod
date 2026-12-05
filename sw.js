/* ============================================================================
   ЗАВОДЬ · Backwater — сервис-воркер (PWA-слой).
   / Backwater — service worker (the PWA layer).

   Философия приложения — тишина и приватность, поэтому воркер:
   / The app's philosophy is quiet and private, so the worker:
     1) кэширует ТОЛЬКО собственную оболочку: index.html, манифест,
        иконки — ничего чужого;
        / caches ONLY its own shell: index.html, the manifest, icons;
     2) запросы к другим origin (LLM-endpoint режимов 1/2) и любые
        не-GET запросы не перехватываются и не логируются вовсе;
        / requests to other origins (the LLM endpoints of modes 1/2)
        and any non-GET requests are never intercepted or logged;
     3) офлайн-данные заметок живут в IndexedDB — воркер их не касается.
        / the note data lives in IndexedDB — the worker never touches it.

   Обновления: navigation-запросы идут в сеть первыми (свежая версия),
   офлайн — из кэша; статическая оболочка — cache-first.
   / Updates: navigations hit the network first (fresh version), offline
   falls back to the cache; the static shell is cache-first.
   ============================================================================ */
"use strict";

const VERSION = "1.1.0";
const CACHE = "zavod-" + VERSION;
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
].map((u) => new URL(u, self.location.href).href);

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* страница просит применить скачанное обновление */
self.addEventListener("message", (e) => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;                    /* LLM и мутации — мимо */
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;     /* чужие origin — мимо */

  if (req.mode === "navigate") {
    /* network-first: живая версия, офлайн — кэшированная оболочка */
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("./index.html"))
      )
    );
    return;
  }

  if (SHELL.includes(req.url)) {
    /* cache-first для собственной оболочки */
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
  }
  /* всё остальное (например, картинки docs/) — пусть ходит мимо воркера */
});
