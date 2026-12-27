# Third-party notices

Retro Attic is a static web app that bundles third-party emulation software and fonts. The original app shell, demo programs and icons were written for this project. The components below remain under their own licences.

## EmulatorJS 4.2.3

- **Files:** `emulatorjs/data/loader.js`, `emulatorjs/data/emulator.min.js`, `emulatorjs/data/emulator.min.css`, `emulatorjs/data/localization/en-US.json`, `emulatorjs/data/compression/*`, `emulatorjs/data/cores/reports/*`
- **Project:** <https://github.com/EmulatorJS/EmulatorJS> (release v4.2.3)
- **Runtime data source:** EmulatorJS stable data distribution (`emulator.min.js`, compression helpers, localisation and core reports)
- **Licence:** GNU General Public License v3.0 — full text in `licenses/gpl-3.0.txt`
- **Source:** the corresponding source is available from the EmulatorJS project and the upstream core repositories listed below.

## VICE — Commodore emulation

- **Cores bundled:** `vice_x64sc` (Commodore 64), `vice_x128` (Commodore 128), `vice_xvic` (VIC-20), `vice_xplus4` (Commodore 16, using the C16 PAL profile)
- **Files:** `emulatorjs/data/cores/vice_x64sc-legacy-wasm.data`, `vice_x128-legacy-wasm.data`, `vice_xvic-legacy-wasm.data`, `vice_xplus4-legacy-wasm.data` and their reports in `emulatorjs/data/cores/reports/`
- **Project:** VICE — Versatile Commodore Emulator, <https://vice-emu.sourceforge.io/>; libretro core: <https://github.com/libretro/vice-libretro>
- **Licence:** GNU General Public License v2.0 or later — full text of v2.0 in `licenses/gpl-2.0.txt`; v3.0 in `licenses/gpl-3.0.txt`

## Fuse — ZX Spectrum emulation

- **Core bundled:** `fuse`
- **Files:** `emulatorjs/data/cores/fuse-legacy-wasm.data`, `emulatorjs/data/cores/reports/fuse.json`
- **Project:** Fuse, the Free Unix Spectrum Emulator, <https://fuse-emulator.sourceforge.net/>; libretro core: <https://github.com/libretro/fuse-libretro>
- **Licence:** GNU General Public License v3.0 or later — full text in `licenses/gpl-3.0.txt`

## CroCoDS — Amstrad CPC emulation

- **Core bundled:** `crocods`
- **Files:** `emulatorjs/data/cores/crocods-legacy-wasm.data`, `emulatorjs/data/cores/reports/crocods.json`
- **Author:** RedBug
- **Project:** <https://github.com/libretro/libretro-crocods> (upstream: <https://github.com/redbug26/crocods-core>)
- **Licence:** MIT — full text in `licenses/crocods-MIT.txt`

## Fonts — SIL Open Font License 1.1

- **Instrument Serif** — Copyright 2022 The Instrument Serif Project Authors (<https://github.com/Instrument/instrument-serif>)
  - Files: `fonts/InstrumentSerif-Regular.ttf`, `fonts/InstrumentSerif-Italic.ttf`, licence in `fonts/instrumentserif-OFL.txt`
- **IBM Plex Mono** — Copyright © 2017 IBM Corp., with Reserved Font Name "Plex" (<https://github.com/IBM/plex>)
  - Files: `fonts/IBMPlexMono-Regular.ttf`, `fonts/IBMPlexMono-Medium.ttf`, `fonts/IBMPlexMono-SemiBold.ttf`, licence in `fonts/ibmplexmono-OFL.txt`
- **Silkscreen** — Copyright 2001 The Silkscreen Project Authors (<https://github.com/googlefonts/silkscreen>)
  - Files: `fonts/Silkscreen-Regular.ttf`, `fonts/Silkscreen-Bold.ttf`, licence in `fonts/silkscreen-OFL.txt`

## Built-in demo programs

The six files in `demo/` are original programs written for Retro Attic:

- `c64-demo.prg`, `c128-demo.prg`, `vic20-demo.prg`, `c16-demo.prg` — tokenised Commodore BASIC programs.
- `cpc464-demo.dsk` — an AMSDOS DSK image containing the original Locomotive BASIC poster `RETRO.BAS`.
- `spectrum-demo.tap` — a ZX Spectrum TAP file containing an original Sinclair BASIC program.

No commercial games, ROM images or operating systems are included with Retro Attic. The emulator cores embed the open-source firmware needed to boot their machines.

## No warranty

The emulation cores and fonts are provided "as is", without warranty of any kind, as stated in their respective licences.
