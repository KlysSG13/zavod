<div align="center">

# Заводь · Backwater

**A quiet memory — say it, snap it, type it. It becomes structure and stays on your device.**

[![Live on GitHub Pages](https://img.shields.io/badge/live-GitHub%20Pages-22D3EE?style=flat-square&labelColor=0A1B1E)](https://klyssg13.github.io/zavod/)
[![PWA: installable](https://img.shields.io/badge/PWA-installable-38BDF8?style=flat-square&labelColor=0A1B1E)](#run-it)
[![License: MIT](https://img.shields.io/badge/license-MIT-F5A524?style=flat-square&labelColor=0A1B1E)](LICENSE)
[![Languages](https://img.shields.io/badge/UI-RU%20%2F%20EN-A3E635?style=flat-square&labelColor=0A1B1E)](#languages)
[![Offline-first](https://img.shields.io/badge/privacy-offline--first-155E6B?style=flat-square&labelColor=0A1B1E)](#privacy-first)

[Live app](https://klyssg13.github.io/zavod/) · [Русская версия README](README.ru.md) · [Screenshots](#screenshots)

*One `index.html` + a PWA layer (manifest · service worker · icons) · zero dependencies · zero network calls by default*

</div>

<p align="center">
  <img src="docs/feed-dark-ru.png" alt="Backwater — the feed: notes grouped by day, pinned notes, structure chips" width="820">
</p>

## Say it — it becomes structure

Open capture, speak or type one sentence — the parser extracts dates, money amounts, topics and links **while you type**. One Enter, and the note lands in the feed as structure, not just text.

<p align="center">
  <img src="docs/capture-live-parse-ru.png" alt="Capture panel with live parse preview: date, amount and topic chips appear as you type" width="820">
</p>

> «Записался к стоматологу в пятницу, отдать 1500 рублей» → `Dec 4, 2026` · `1500 ₽` · `health` · `money`

## Why “quiet”

This is **memory, not productivity**: one feed, one mic button, search instead of folders. No streaks, no counters, no red badges. The interface is water-quiet — the data is the hero.

- **Capture → structure** — voice, photo or text; a deterministic local parser extracts dates (including “завтра” / “tomorrow”), amounts (`₽ $ €`), 12 topic tags and URLs. An optional LLM refines the parse — bring your own endpoint, and the app marks exactly which fields it touched.
- **Honest ε everywhere** — every uncertain or missing field carries an ε badge and a provenance label (`LOCAL` / `LLM` / `MANUAL`). Nothing pretends to be smarter than it is.
- **Search that understands you** — full morphology (RU/EN) + BM25 ranking, snippet highlighting, saved views.
- **Patterns, gently** — a passive digest of weekly topics, best capture window and similar notes appears only when there is enough data (n ≥ 5); until then it honestly says *“accumulating”*.
- **Human speed** — `N` capture · `/` search · `Enter` save · `Shift+Enter` newline · every destructive action has a 5-second undo with a visible countdown.

## Privacy first

| Mode | What happens |
| --- | --- |
| **0 · Deterministic** | Zero network. Parsing is local and deterministic. |
| **1 · Local LLM** | Optional LLM at your own endpoint; text only, attachments never leave. |
| **2 · Cloud LLM** | Like 1, but photos can be parsed by a vision model. |

Speech recognition uses the browser's engine (Chrome's engine may use its cloud — the app says so plainly). Storage is **IndexedDB** (metadata + photo attachments), with an honest localStorage fallback. Export everything to MD/JSON anytime; import it back; wipe it all in one click. **No analytics, no telemetry, no fonts from CDNs.**

## Languages

The UI ships in **English and Russian** and auto-detects your browser language on first run. Switch anytime with the `RU / EN` button in the header — titles, chips, toasts, charts, date formats and plurals all follow. This README also exists [in Russian](README.ru.md).

## Run it

- **Online** — open <https://klyssg13.github.io/zavod/> (GitHub Pages).
- **Install as an app (PWA)** — open the site in Chrome / Edge / Samsung Internet (Android or desktop) and press the download button in the header (or browser menu → *Install app*); on iOS: Safari → *Share* → *Add to Home Screen*. It then starts standalone, without a browser bar, and works fully offline — the service worker caches the shell, the data stays in IndexedDB on your device. Long-press the icon for launch shortcuts: **Capture** and **Search**.
- **Offline** — download [`index.html`](index.html) and double-click it. Everything works over `file://`, data stays on disk.
- **Self-host** — a handful of static files (`index.html`, `manifest.webmanifest`, `sw.js`, `icons/`): drop them on any static host, no build step.

First run offers a 24-note demo corpus (respects your language choice) or a clean start — your own notes, your data.

## Tech facts

- The core is a single self-contained `index.html` (~290 KB): all CSS, JS, icons (inline SVG) and sounds (WebAudio) inside.
- Since 1.1 it is an installable **PWA**: `manifest.webmanifest`, `sw.js` (cache-first shell, network-first navigations, updates offered with a one-tap restart) and PNG icons rendered from the app's own logo — still no build step, still zero runtime dependencies. Over `file://` the worker simply doesn't register, everything else works as before. The worker never touches LLM requests or other origins.
- Vanilla JavaScript, zero dependencies, zero build tooling.
- Custom blocks: store (actions + validation + IndexedDB persistence, debounced 300 ms), capture, feed, search, patterns, settings — talking over a tiny event bus.
- 101 automated logic tests (parsing, search, patterns, actions, seed) run green before every release.
- Responsive 360 px → desktop, dark and light themes, `aria` on overlays, keyboard-first capture.

## Screenshots

<p align="center">
  <img src="docs/feed-light-en.png" alt="Backwater — light theme, English UI" width="820">
</p>

<p align="center">
  <img src="docs/mobile-feed-dark-ru.png" alt="Backwater as an installed PWA on a phone — dark feed (RU)" width="260">
  <img src="docs/mobile-capture-ru.png" alt="Capture with live parse on a phone (RU)" width="260">
  <img src="docs/mobile-feed-light-en.png" alt="Backwater on a phone — light theme (EN)" width="260">
</p>

*On a phone: install once — and it behaves like a native app: offline, no browser bar.*

*Left to its own devices, the water remembers.* · [Русская версия](README.ru.md)

## License

[MIT](LICENSE) © 2026 KlysSG13
