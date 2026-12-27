/* Retro Attic service worker: precaches the whole museum so every computer
   boots offline after the first visit. Bump VERSION when shipping new assets. */
'use strict';

const VERSION = 'v1.1.1';
const CACHE = `retro-attic-${VERSION}`;

const PRECACHE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './machine.html',
  './machine.js',
  './manifest.webmanifest',

  './icons/favicon-32.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',

  './fonts/InstrumentSerif-Regular.ttf',
  './fonts/InstrumentSerif-Italic.ttf',
  './fonts/IBMPlexMono-Regular.ttf',
  './fonts/IBMPlexMono-Medium.ttf',
  './fonts/IBMPlexMono-SemiBold.ttf',
  './fonts/Silkscreen-Regular.ttf',
  './fonts/Silkscreen-Bold.ttf',

  './demo/c64-demo.prg',
  './demo/c128-demo.prg',
  './demo/vic20-demo.prg',
  './demo/c16-demo.prg',
  './demo/cpc464-demo.dsk',
  './demo/spectrum-demo.tap',

  './emulatorjs/data/loader.js',
  './emulatorjs/data/emulator.min.js',
  './emulatorjs/data/emulator.min.css',
  './emulatorjs/data/localization/en-US.json',
  './emulatorjs/data/compression/extract7z.js',
  './emulatorjs/data/compression/extractzip.js',
  './emulatorjs/data/compression/libunrar.js',
  './emulatorjs/data/compression/libunrar.wasm',

  './emulatorjs/data/cores/vice_x64sc-legacy-wasm.data',
  './emulatorjs/data/cores/vice_x128-legacy-wasm.data',
  './emulatorjs/data/cores/vice_xvic-legacy-wasm.data',
  './emulatorjs/data/cores/vice_xplus4-legacy-wasm.data',
  './emulatorjs/data/cores/fuse-legacy-wasm.data',
  './emulatorjs/data/cores/crocods-legacy-wasm.data',
  './emulatorjs/data/cores/reports/vice_x64sc.json',
  './emulatorjs/data/cores/reports/vice_x128.json',
  './emulatorjs/data/cores/reports/vice_xvic.json',
  './emulatorjs/data/cores/reports/vice_xplus4.json',
  './emulatorjs/data/cores/reports/fuse.json',
  './emulatorjs/data/cores/reports/crocods.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((key) => key.startsWith('retro-attic-') && key !== CACHE).map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (_) { return; }
  if (!url.protocol.startsWith('http') || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(request, { ignoreSearch: true });
      if (hit) return hit;
      try {
        return await fetch(request);
      } catch (_) {
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(request);
    } catch (_) {
      return new Response('Offline and not cached.', {
        status: 503,
        statusText: 'Offline',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
