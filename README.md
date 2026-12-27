# Retro Attic

An offline-ready **progressive web app (PWA)** that emulates six 8-bit home computers in the browser:

| # | Machine | Emulator core | Built-in demo |
|---|---------|---------------|---------------|
| 01 | Commodore 64 | VICE x64sc | `demo/c64-demo.prg` |
| 02 | Commodore 128 | VICE x128 | `demo/c128-demo.prg` |
| 03 | VIC-20 | VICE xvic | `demo/vic20-demo.prg` |
| 04 | Commodore 16 | VICE xplus4, set to the C16 PAL profile | `demo/c16-demo.prg` |
| 05 | Amstrad CPC 464 | CroCoDS | `demo/cpc464-demo.dsk` |
| 06 | ZX Spectrum | Fuse | `demo/spectrum-demo.tap` |

Each machine boots an original BASIC demo. You can also drop in your own program, disk, tape or snapshot files. Files are read in the browser and are never uploaded.

## Features

- Six machines in one retro desktop-style app, with specs and file-format hints for each one.
- Self-hosted EmulatorJS 4.2.3 runtime and cores. No CDN, no API keys and no account.
- Installable PWA with an app icon, install button and offline use. The service worker caches the app, fonts, demos and all six cores (about 10 MB) on the first visit.
- CRT-styled screen with a custom control deck: EJECT, RESET, PAUSE/RESUME, SAVE, LOAD, SETUP, PAD and FULL.
- Drag and drop: dropping a file for another machine switches to that machine automatically.
- Responsive layout for desktop, tablet and phone. On phones and tablets the on-screen PAD gives joystick controls.
- A field manual, credits and install help inside the app.

## Run it locally

There is no build step. Serve the folder over HTTP:

```bash
python3 -m http.server 3000
# open http://localhost:3000
```

Use `localhost` or HTTPS. Browsers only allow service workers and PWA install on those origins. Opening `index.html` with `file://` will load the UI, but offline caching and install will not work.

## Where to publish it

Retro Attic is a plain static site: HTML, CSS, JavaScript, fonts, images and core data. Publish the **contents of this folder** (so `index.html` is at the site root). No build command, environment variables or server code are needed.

| Host | How to publish | Notes |
|------|----------------|-------|
| **Cloudflare Pages** | Dashboard → Workers & Pages → Create → Pages → Upload assets, then upload this folder. Or connect a Git repo with no build command and `/` as the output directory. | Free HTTPS, custom domains and a global CDN. Every file here is well under the 25 MiB per-file limit. |
| **Netlify** | Drag this folder onto the Netlify Drop page, or connect a Git repo with no build command and `.` as the publish directory. | Free HTTPS and custom domains. Drag-and-drop deploys in seconds. |
| **GitHub Pages** | Push this repo to GitHub → Settings → Pages → Deploy from a branch → choose `main` and `/ (root)`. | Free HTTPS. All paths are relative, so a project site such as `https://name.github.io/retrocomputing/` works. |
| **Vercel** | Import the Git repo, choose the "Other" framework preset, leave the build command empty and set the output directory to `.`. | Free HTTPS and preview deployments for branches. |
| **Any other HTTPS static host** | Upload the folder to Firebase Hosting, Surge, an S3 bucket with CloudFront, or your own nginx/web server. | The server only needs to serve static files over HTTPS. No SPA rewrite rules are needed. |

Whichever host you choose:

1. Deploy the folder contents, not its parent folder, so `index.html`, `manifest.webmanifest`, `sw.js` and `emulatorjs/` sit at the site root.
2. Open the site once over HTTPS. The status card should change from "Preparing offline…" to "Offline ready".
3. Use the browser's install option, or the in-app **INSTALL APP** button, to add it to your home screen or desktop.
4. If you put the site under a subpath, the relative URLs still work, but you must serve it from the HTTPS URL (not `file://`).

You can also deploy from Freebuff Sites if your Freebuff plan offers that option.

## Using the emulators

- **Boot a demo:** select a machine and press **BOOT DEMO**. The app scrolls the monitor into view and starts the built-in program.
- **Load your own files:** press **LOAD YOUR OWN FILE**, or drop a file on the window. The app checks the extension and switches machines when needed.
- **Keyboard:** click the screen to give it focus. Typing goes straight to the emulated computer, so you can write BASIC.
- **Joystick games:** press **PAD** to show the on-screen joystick, or connect a gamepad. Open **SETUP** to change input and control options. If you set "Keyboard Input" to Disabled, Z/X are fire and Enter is start.
- **Save states:** **SAVE** and **LOAD** store snapshots in this browser. **RESET** restarts the current program. **EJECT** stops the machine and returns to standby.
- **Settings:** **SETUP** opens the EmulatorJS settings panel (core options, controls, speed and display) and its toolbar inside the screen. Press **SETUP** again to close both.
- **Full screen:** **FULL** expands the monitor and control deck to fill the screen.

### Supported file formats

| Machine | Formats |
|---------|---------|
| Commodore 64 | `.prg .d64 .t64 .tap .crt .bin .zip .gz .d71 .d81 .g64 .p00` |
| Commodore 128 | `.prg .d64 .d71 .d81 .d82 .g64 .t64 .tap .crt .bin .zip .gz` |
| VIC-20 | `.prg .d64 .t64 .tap .crt .bin .zip .gz` |
| Commodore 16 | `.prg .d64 .t64 .tap .crt .bin .zip .gz` |
| Amstrad CPC 464 | `.dsk .sna .kcr` |
| ZX Spectrum | `.tap .tzx .z80 .rzx .scl .trd .zip` |

### Amstrad CPC 464 note

The CPC machine uses the **CroCoDS** core. CroCoDS runs CPC 6128-compatible firmware (128K, BASIC 1.1), so its boot banner says "128K", but it runs CPC 464 disk software. The built-in demo is an original Locomotive BASIC poster on a DSK image and starts automatically.

Your own CPC disk images open in CroCoDS's file picker. Press **PAD** (the app turns it on automatically after a CPC disk loads): drag the red stick to move the highlight, then click or tap **A** to run the selected file. Typed BASIC works as well, but the picker itself is joystick-driven.

> Why not a 464-only core? In the tested EmulatorJS 4.2.3 build, the Caprice32 (cap32) core with `model=464` boots the genuine CPC 464 BASIC 1.0 screen but does not mount disk images. CroCoDS mounts disks and runs them, so it is used instead. This trade-off is stated in the app's technical notes and manual.

## PWA and offline details

- `manifest.webmanifest` defines the name, theme, start URL and icons (192, 512 and maskable 512). `icons/apple-touch-icon.png` covers iOS home screens.
- `sw.js` precaches the app shell, fonts, icons, six demo files, the EmulatorJS runtime, the compression helpers, six cores and their reports: 45 files in total.
- Navigation requests fall back to the cached app shell when offline. Same-origin assets are served cache-first.
- The first visit downloads about 10 MB in the background. After the cache is ready, the status card reads "Offline ready", and all six machines boot without a network connection.
- Bump `VERSION` in `sw.js` whenever you change app assets, so returning visitors get the new cache.
- Uploaded files and save states never leave the browser. Save states are stored per title in browser storage (EmulatorJS `save-state-location: 'browser'`).

## Project layout

```
index.html               App shell: rail, hero, CRT console, deck, dialogs
styles.css               Full design system and responsive rules
app.js                   Machine data, routing, sessions, files, PWA glue
machine.html             Same-origin iframe that hosts one EmulatorJS instance
machine.js               Reads query settings, boots EJS, reports readiness
manifest.webmanifest     PWA manifest
sw.js                    Service worker and precache list
icons/                   App icons drawn from scratch
fonts/                   Instrument Serif, IBM Plex Mono, Silkscreen + OFL texts
demo/                    Six original demo programs (Commodore, CPC, Spectrum)
emulatorjs/data/         Self-hosted EmulatorJS 4.2.3 runtime, cores and reports
licenses/                GPL-3.0, GPL-2.0 and CroCoDS MIT texts
scripts/make-icons.py    Redraws the app icons (needs Python + Pillow)
THIRD_PARTY_NOTICES.md   Component credits and licence details
```

### Rebuilding icons (optional)

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install pillow
python scripts/make-icons.py
```

## Customising machine data

Machine names, specs, blurbs, accents, boot colours, formats and core mappings live in the `MACHINES` array at the top of `app.js`. The layout reads those fields, so adding a machine or editing text does not require HTML changes. If you add or rename a precached file, update `PRECACHE` in `sw.js` and bump `VERSION`.

## Credits and licences

Retro Attic bundles open-source emulation cores and fonts. Details are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and the `licenses/` and `fonts/` folders.

- **EmulatorJS 4.2.3** — GPL-3.0
- **VICE** (x64sc, x128, xvic, xplus4) — GPL-2.0-or-later
- **Fuse** — GPL-3.0-or-later
- **CroCoDS** — MIT
- **Instrument Serif**, **IBM Plex Mono**, **Silkscreen** — SIL Open Font License 1.1

The six built-in demo programs were written for this project. No commercial ROMs, games or operating systems are included; the emulator cores bring their own open-source firmware.
