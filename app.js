/* ==========================================================================
   Retro Attic — app logic
   Static, offline-first PWA. No backend, no analytics, no uploads.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     The collection
     ------------------------------------------------------------------------ */

  const MACHINES = [
    {
      id: 'c64',
      index: '01',
      name: 'Commodore 64',
      maker: 'Commodore',
      makerUpper: 'COMMODORE',
      year: '1982',
      chip: 'C64',
      heroHtml: 'Commodore <em>64</em>',
      lede: 'The blue-screen icon of the home computer boom. A three-voice SID chip, hardware sprites and a library of games that outlived the machine.',
      accent: '#8c9bff',
      accentRgb: '140, 155, 255',
      bootBg: '#4b5bd6',
      bootFg: '#d7deff',
      bootFgRgb: '215, 222, 255',
      bootDim: '#a9b6f5',
      bootLine: 'rgba(215, 222, 255, 0.26)',
      chipBg: '#4b5bd6',
      chipFg: '#d7deff',
      bootTitle: 'Boot the built-in <em>BASIC</em> demo.',
      bootText: 'Or drop a program, disk or tape image here. Everything runs on this device — no uploads, no cables.',
      demoLabel: 'BOOT DEMO',
      uploadLabel: 'LOAD YOUR OWN FILE',
      specs: [
        ['PROCESSOR', 'MOS 6510 · 0.985 MHz (PAL)'],
        ['MEMORY', '64 KB RAM · 20 KB ROM'],
        ['DISPLAY', 'VIC-II · 320×200 · 16 colours · 8 sprites'],
        ['SOUND', 'SID · 3 voices · 4 waveforms'],
        ['STORAGE', 'Cassette · 1541 floppy drive']
      ],
      formats: ['PRG', 'D64', 'T64', 'TAP', 'CRT', 'ZIP'],
      accept: 'prg,d64,t64,tap,crt,bin,zip,gz,d71,d81,g64,p00',
      ejsCore: 'c64',
      preset: '',
      coreLabel: 'VICE x64sc',
      demoUrl: 'demo/c64-demo.prg',
      demoName: 'retro-attic-c64-demo.prg',
      autorunDemo: false,
      coreNote: 'Emulation by <strong>VICE x64sc</strong> through EmulatorJS. Commodore ROMs are built into the core. All six machines are cached for offline use.'
    },
    {
      id: 'c128',
      index: '02',
      name: 'Commodore 128',
      maker: 'Commodore',
      makerUpper: 'COMMODORE',
      year: '1985',
      chip: 'C128',
      heroHtml: 'Commodore <em>128</em>',
      lede: 'Three computers in one beige case: a Commodore 64, a 128K BASIC 7.0 machine, and a CP/M workstation with an 80-column display.',
      accent: '#84f0a8',
      accentRgb: '132, 240, 168',
      bootBg: '#0b1b12',
      bootFg: '#b8ffd0',
      bootFgRgb: '184, 255, 208',
      bootDim: '#72b78e',
      bootLine: 'rgba(184, 255, 208, 0.24)',
      chipBg: '#0b1b12',
      chipFg: '#84f0a8',
      bootTitle: 'Boot into <em>BASIC 7.0</em>.',
      bootText: 'Or drop a program, disk or tape image here. The C128 starts in its native 128 mode — BASIC 7.0 on a 40-column screen.',
      demoLabel: 'BOOT DEMO',
      uploadLabel: 'LOAD YOUR OWN FILE',
      specs: [
        ['PROCESSOR', 'MOS 8502 · 2.05 MHz + Z80A · 4 MHz'],
        ['MEMORY', '128 KB RAM + VDC video RAM'],
        ['DISPLAY', 'VIC-IIe 40-col + VDC 80-col · 16 colours'],
        ['SOUND', 'SID · 3 voices'],
        ['STORAGE', 'Cassette · 1571 floppy drive']
      ],
      formats: ['PRG', 'D64', 'D71', 'D81', 'TAP', 'CRT', 'ZIP'],
      accept: 'prg,d64,d71,d81,d82,g64,t64,tap,crt,bin,zip,gz',
      ejsCore: 'c128',
      preset: '',
      coreLabel: 'VICE x128',
      demoUrl: 'demo/c128-demo.prg',
      demoName: 'retro-attic-c128-demo.prg',
      autorunDemo: false,
      coreNote: 'Emulation by <strong>VICE x128</strong>. It boots into native 128 mode with BASIC 7.0; Commodore ROMs are built in.'
    },
    {
      id: 'vic20',
      index: '03',
      name: 'VIC-20',
      maker: 'Commodore',
      makerUpper: 'COMMODORE',
      year: '1981',
      chip: 'VIC',
      heroHtml: 'VIC<em>-20</em>',
      lede: 'The friendly wedge that proved home computing could be cheap. A full-travel keyboard, colour graphics and four channels of sound.',
      accent: '#ff9b54',
      accentRgb: '255, 155, 84',
      bootBg: '#2a1408',
      bootFg: '#ffcf9e',
      bootFgRgb: '255, 207, 158',
      bootDim: '#c98f5f',
      bootLine: 'rgba(255, 207, 158, 0.26)',
      chipBg: '#2a1408',
      chipFg: '#ffb26b',
      bootTitle: 'Boot the built-in <em>BASIC</em> demo.',
      bootText: 'Or drop a cartridge, program, disk or tape image here. Everything runs on this device — no uploads, no cables.',
      demoLabel: 'BOOT DEMO',
      uploadLabel: 'LOAD YOUR OWN FILE',
      specs: [
        ['PROCESSOR', 'MOS 6502 · 1.02 MHz'],
        ['MEMORY', '5 KB RAM (expandable)'],
        ['DISPLAY', 'VIC chip · 176×184 · 8 colours'],
        ['SOUND', '3 square voices + noise'],
        ['STORAGE', 'Cassette · VIC-1540 floppy drive']
      ],
      formats: ['PRG', 'D64', 'T64', 'TAP', 'CRT', 'ZIP'],
      accept: 'prg,d64,t64,tap,crt,bin,zip,gz',
      ejsCore: 'vic20',
      preset: '',
      coreLabel: 'VICE xvic',
      demoUrl: 'demo/vic20-demo.prg',
      demoName: 'retro-attic-vic20-demo.prg',
      autorunDemo: false,
      coreNote: 'Emulation by <strong>VICE xvic</strong>. VIC-20 ROMs are built into the core, so nothing extra is needed to boot.'
    },
    {
      id: 'c16',
      index: '04',
      name: 'Commodore 16',
      maker: 'Commodore',
      makerUpper: 'COMMODORE',
      year: '1984',
      chip: 'C16',
      heroHtml: 'Commodore <em>16</em>',
      lede: 'Commodore’s cut-price successor to the VIC-20, with a 121-colour TED chip and built-in BASIC 3.5.',
      accent: '#5fe3b6',
      accentRgb: '95, 227, 182',
      bootBg: '#0f2019',
      bootFg: '#c3f5dc',
      bootFgRgb: '195, 245, 220',
      bootDim: '#7fb8a2',
      bootLine: 'rgba(195, 245, 220, 0.24)',
      chipBg: '#0f2019',
      chipFg: '#9be8c8',
      bootTitle: 'Boot the built-in <em>BASIC 3.5</em> demo.',
      bootText: 'Or drop a program, disk or tape image here. The emulator is set to the C16 PAL profile: 12,277 bytes free.',
      demoLabel: 'BOOT DEMO',
      uploadLabel: 'LOAD YOUR OWN FILE',
      specs: [
        ['PROCESSOR', 'MOS 7501 · 0.89 MHz (PAL)'],
        ['MEMORY', '16 KB RAM'],
        ['DISPLAY', 'TED · 320×200 · 121 colours'],
        ['SOUND', 'TED · 2 channels'],
        ['STORAGE', 'Cassette · 1551 floppy drive']
      ],
      formats: ['PRG', 'D64', 'T64', 'TAP', 'CRT', 'ZIP'],
      accept: 'prg,d64,t64,tap,crt,bin,zip,gz',
      ejsCore: 'plus4',
      preset: 'c16',
      coreLabel: 'VICE xplus4 · C16 PAL',
      demoUrl: 'demo/c16-demo.prg',
      demoName: 'retro-attic-c16-demo.prg',
      autorunDemo: false,
      coreNote: 'Emulation by <strong>VICE xplus4</strong>, set to the <strong>C16 PAL</strong> profile: BASIC 3.5 with 12,277 bytes free, not the Plus/4’s larger memory.'
    },
    {
      id: 'cpc464',
      index: '05',
      name: 'Amstrad CPC 464',
      maker: 'Amstrad',
      makerUpper: 'AMSTRAD',
      year: '1984',
      chip: 'CPC',
      heroHtml: 'Amstrad CPC <em>464</em>',
      lede: 'Britain’s all-in-one: a built-in tape deck, a bright 27-colour palette, three video modes and Locomotive BASIC.',
      accent: '#ffd23f',
      accentRgb: '255, 210, 63',
      bootBg: '#1a2286',
      bootFg: '#ffe36a',
      bootFgRgb: '255, 227, 106',
      bootDim: '#c8b64b',
      bootLine: 'rgba(255, 227, 106, 0.3)',
      chipBg: '#1a2286',
      chipFg: '#ffe14a',
      bootTitle: 'Run the built-in <em>demo disk</em>.',
      bootText: 'Or drop a CPC disk image (.dsk, .sna, .kcr). Your own disks open in CroCoDS’s file picker.',
      demoLabel: 'RUN DEMO DISK',
      uploadLabel: 'LOAD A DISK IMAGE',
      specs: [
        ['PROCESSOR', 'Zilog Z80A · 4 MHz'],
        ['MEMORY', '64 KB RAM · 32 KB ROM'],
        ['DISPLAY', '6845 CRTC + gate array · 27 colours · 3 video modes'],
        ['SOUND', 'AY-3-8912 · 3 channels + noise'],
        ['STORAGE', 'Built-in cassette · DDI-1 floppy (optional)']
      ],
      formats: ['DSK', 'SNA', 'KCR'],
      accept: 'dsk,sna,kcr',
      ejsCore: 'crocods',
      preset: '',
      coreLabel: 'CroCoDS · CPC 6128 ROM',
      demoUrl: 'demo/cpc464-demo.dsk',
      demoName: 'retro-attic-cpc464-demo.dsk',
      autorunDemo: true,
      coreNote: 'Emulation by <strong>CroCoDS</strong>. It uses CPC 6128-compatible firmware and runs CPC 464 disk software in 128K mode. The built-in poster is an original Locomotive BASIC program. Your own disks open in CroCoDS’s file picker: use PAD (drag the stick to move, click or tap A to run).'
    },
    {
      id: 'spectrum',
      index: '06',
      name: 'ZX Spectrum',
      maker: 'Sinclair',
      makerUpper: 'SINCLAIR RESEARCH',
      year: '1982',
      chip: 'ZX',
      heroHtml: 'ZX <em>Spectrum</em>',
      lede: 'The rubber-keyed everyman. A 1-bit beeper, a vivid screen and a price that put programming within reach.',
      accent: '#ff6477',
      accentRgb: '255, 100, 119',
      bootBg: '#eae7de',
      bootFg: '#151515',
      bootFgRgb: '21, 21, 21',
      bootDim: '#55534e',
      bootLine: 'rgba(21, 21, 21, 0.24)',
      chipBg: '#ece9e0',
      chipFg: '#151515',
      bootTitle: 'Boot the built-in <em>Sinclair BASIC</em> demo.',
      bootText: 'Or drop a tape, snapshot or disk image here. Everything runs on this device — no uploads, no cables.',
      demoLabel: 'BOOT DEMO',
      uploadLabel: 'LOAD YOUR OWN FILE',
      specs: [
        ['PROCESSOR', 'Zilog Z80A · 3.5 MHz'],
        ['MEMORY', '48 KB RAM · 16 KB ROM'],
        ['DISPLAY', 'ULA · 256×192 · 15 colours (8×2 attributes)'],
        ['SOUND', '1-bit beeper'],
        ['STORAGE', 'Cassette']
      ],
      formats: ['TAP', 'TZX', 'Z80', 'RZX', 'SCL', 'TRD', 'ZIP'],
      accept: 'tap,tzx,z80,rzx,scl,trd,zip',
      ejsCore: 'fuse',
      preset: '',
      coreLabel: 'Fuse',
      demoUrl: 'demo/spectrum-demo.tap',
      demoName: 'retro-attic-spectrum-demo.tap',
      autorunDemo: false,
      coreNote: 'Emulation by <strong>Fuse</strong>. Sinclair ROMs are built into the core, and the built-in demo is an original Sinclair BASIC program.'
    }
  ];

  const MACHINE_BY_ID = new Map(MACHINES.map((m) => [m.id, m]));
  const HASH_ALIASES = { cpc: 'cpc464', zx: 'spectrum', zxspectrum: 'spectrum', plus4: 'c16', vic: 'vic20' };
  const LOAD_TIMEOUT_MS = 35000;

  /* ------------------------------------------------------------------------
     DOM & state
     ------------------------------------------------------------------------ */

  const $ = (id) => document.getElementById(id);

  const els = {
    machineList: $('machineList'),
    hero: $('hero'),
    heroIndex: $('heroIndex'),
    heroMakerYear: $('heroMakerYear'),
    heroTitle: $('heroTitle'),
    heroLede: $('heroLede'),
    heroYear: $('heroYear'),
    crumbYear: $('crumbYear'),
    console: $('console'),
    stageShell: $('stageShell'),
    stageLed: $('stageLed'),
    stageLabel: $('stageLabel'),
    stageStatus: $('stageStatus'),
    screenWrap: $('screenWrap'),
    screen: $('screen'),
    screenState: $('screenState'),
    dropSub: $('dropSub'),
    chinModel: $('chinModel'),
    chinCore: $('chinCore'),
    powerLed: $('powerLed'),
    powerText: $('powerText'),
    deck: $('deck'),
    deckHint: $('deckHint'),
    pauseLabel: $('pauseLabel'),
    padBtn: document.querySelector('[data-action="pad"]'),
    formatChips: $('formatChips'),
    specGrid: $('specGrid'),
    coreNote: $('coreNote'),
    fileInput: $('fileInput'),
    toast: $('toast'),
    offlineCard: $('offlineCard'),
    offlineLed: $('offlineLed'),
    offlineTitle: $('offlineTitle'),
    offlineSub: $('offlineSub'),
    topOffline: $('topOffline'),
    topOfflineText: $('topOfflineText'),
    installBtn: $('installBtn'),
    installLabel: $('installLabel')
  };

  const state = {
    currentId: 'c64',
    status: 'boot', // boot | loading | live | paused | error
    session: null, // { token, source, file, fileName, isDemo, iframe, objectUrl, timeout }
    paused: false,
    padVisible: false,
    launchSeq: 0,
    lastError: '',
    dragDepth: 0,
    toastTimer: null
  };

  const sw = { supported: 'serviceWorker' in navigator, ready: false, failed: false };
  let deferredInstallPrompt = null;

  const currentMachine = () => MACHINE_BY_ID.get(state.currentId) || MACHINES[0];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  const fileExt = (name) => {
    const i = String(name).lastIndexOf('.');
    return i >= 0 ? String(name).slice(i + 1).toLowerCase() : '';
  };

  /* ------------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------------ */

  function showToast(message, tone = 'info', duration = 3200) {
    window.clearTimeout(state.toastTimer);
    els.toast.textContent = message;
    els.toast.dataset.tone = tone;
    els.toast.classList.add('is-visible');
    state.toastTimer = window.setTimeout(() => {
      els.toast.classList.remove('is-visible');
    }, duration);
  }

  /* ------------------------------------------------------------------------
     Machine tabs & theme
     ------------------------------------------------------------------------ */

  function renderMachineList() {
    els.machineList.innerHTML = MACHINES.map((m) => `
      <button type="button" class="machine-tab" data-id="${m.id}">
        <span class="tab-no">${m.index}</span>
        <span class="tab-glyph" style="--chip-bg:${m.chipBg};--chip-fg:${m.chipFg}" aria-hidden="true">${m.chip}</span>
        <span class="tab-main">
          <span class="tab-name">${m.name}</span>
          <span class="tab-meta">${m.maker} · ${m.year}</span>
        </span>
      </button>
    `).join('');
  }

  function syncTabs() {
    els.machineList.querySelectorAll('.machine-tab').forEach((tab) => {
      const active = tab.dataset.id === state.currentId;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
    const activeTab = els.machineList.querySelector('.machine-tab.is-active');
    if (activeTab && els.machineList.scrollWidth > els.machineList.clientWidth + 8) {
      // On the horizontal mobile shelf, keep the active machine in view.
      const left = activeTab.offsetLeft - 14;
      const right = activeTab.offsetLeft + activeTab.offsetWidth + 14;
      if (left < els.machineList.scrollLeft) els.machineList.scrollTo({ left, behavior: 'smooth' });
      else if (right > els.machineList.scrollLeft + els.machineList.clientWidth) {
        els.machineList.scrollTo({ left: right - els.machineList.clientWidth, behavior: 'smooth' });
      }
    }
  }

  function applyTheme(m) {
    const root = document.documentElement;
    root.style.setProperty('--accent', m.accent);
    root.style.setProperty('--accent-rgb', m.accentRgb);
    root.style.setProperty('--boot-bg', m.bootBg);
    root.style.setProperty('--boot-fg', m.bootFg);
    root.style.setProperty('--boot-fg-rgb', m.bootFgRgb);
    root.style.setProperty('--boot-dim', m.bootDim);
    root.style.setProperty('--boot-line', m.bootLine);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#0b100d');
  }

  /* ------------------------------------------------------------------------
     Rendering the selected machine
     ------------------------------------------------------------------------ */

  function renderBoot() {
    const m = currentMachine();
    const formats = 'READS ' + m.formats.map((f) => '.' + f).join(' ');
    els.screen.dataset.state = 'boot';
    els.screenState.innerHTML = `
      <div class="boot">
        <div class="boot-bar">
          <span>RETRO ATTIC BIOS · 1.0</span>
          <span>MEMORY OK · READY</span>
        </div>
        <div class="boot-body">
          <span class="boot-badge">${m.chip} · ${m.year}</span>
          <p class="boot-prompt">READY<span class="caret" aria-hidden="true"></span></p>
          <h2 class="boot-title">${m.bootTitle}</h2>
          <p class="boot-text">${m.bootText}</p>
          <div class="boot-actions">
            <button type="button" class="btn btn-primary" data-action="demo">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4a.7.7 0 0 0 1.1.6l11-7.2a.7.7 0 0 0 0-1.2l-11-7.2A.7.7 0 0 0 7 4.8Z"/></svg>
              ${m.demoLabel}
            </button>
            <button type="button" class="btn btn-ghost" data-action="upload">+ ${m.uploadLabel}</button>
          </div>
        </div>
        <div class="boot-foot">
          <span>${formats}</span>
          <span class="boot-drop">DROP A FILE ANYWHERE</span>
        </div>
      </div>
    `;
  }

  function renderLoading() {
    const m = currentMachine();
    const s = state.session;
    const label = s && s.fileName ? `<strong>${escapeHtml(s.fileName)}</strong>` : 'the built-in program';
    els.screen.dataset.state = 'loading';
    els.screenState.innerHTML = `
      <div class="loading" role="status" aria-live="polite">
        <span class="load-kicker">RETRO ATTIC // ${escapeHtml(m.coreLabel.toUpperCase())} // LOADING</span>
        <h2 class="load-title">Warming the <em>tube</em>...</h2>
        <div class="load-bar" aria-hidden="true"><span></span></div>
        <p class="load-tip">Unpacking the core and loading ${label}. The first boot takes a few seconds; later boots are nearly instant.</p>
      </div>
    `;
  }

  function renderError(message) {
    els.screen.dataset.state = 'error';
    els.screenState.innerHTML = `
      <div class="error-view" role="alert">
        <span class="error-code">NO SIGNAL</span>
        <h3>The tube did not warm up.</h3>
        <p>${escapeHtml(message || 'The emulator did not start. Try again.')}</p>
        <div class="error-actions">
          ${state.session ? '<button type="button" class="btn btn-primary" data-action="retry">TRY AGAIN</button>' : ''}
          <button type="button" class="btn btn-ghost" data-action="upload">CHOOSE A FILE</button>
        </div>
      </div>
    `;
  }

  function updateStaticContent(m) {
    els.heroIndex.textContent = `SYSTEM ${m.index} / 06`;
    els.heroMakerYear.textContent = `${m.makerUpper} · ${m.year}`;
    els.heroTitle.innerHTML = m.heroHtml;
    els.heroLede.textContent = m.lede;
    els.heroYear.textContent = m.year;
    els.crumbYear.textContent = m.year;
    els.chinModel.textContent = `MODEL ${m.index}`;
    els.chinCore.textContent = m.coreLabel;
    els.stageLabel.textContent = 'CRT DISPLAY · 4:3';
    els.formatChips.innerHTML = m.formats.map((f) => `<span class="chip">.${f}</span>`).join('');
    els.specGrid.innerHTML = m.specs.map(([label, value]) => (
      `<div class="spec"><dt>${label}</dt><dd>${value}</dd></div>`
    )).join('');
    els.coreNote.innerHTML = m.coreNote;
    els.dropSub.textContent = `${m.name} formats: ${m.formats.join(', ')}`;
    els.fileInput.accept = m.accept.split(',').map((ext) => '.' + ext).join(',');
    document.title = `${m.name} · Retro Attic`;
  }

  function updateChrome() {
    const m = currentMachine();
    const S = state.status;
    const visual = S === 'boot' ? 'standby' : S === 'paused' ? 'live' : S;
    els.stageShell.dataset.status = visual;
    els.screen.dataset.state = S === 'boot' ? 'boot' : S === 'paused' ? 'live' : S;

    const ledClass = (ledEl) => {
      ledEl.classList.remove('is-on', 'is-loading', 'is-error');
      if (S === 'loading') ledEl.classList.add('is-loading');
      else if (S === 'live' || S === 'paused') ledEl.classList.add('is-on');
      else if (S === 'error') ledEl.classList.add('is-error');
    };
    ledClass(els.stageLed);
    ledClass(els.powerLed);

    const labels = {
      boot: ['STANDBY', 'STANDBY'],
      loading: ['LOADING CORE', 'LOADING'],
      live: ['RUNNING', 'RUNNING'],
      paused: ['PAUSED', 'PAUSED'],
      error: ['NO SIGNAL', 'NO SIGNAL']
    };
    const [stageText, powerText] = labels[S] || labels.boot;
    els.stageStatus.textContent = stageText;
    els.powerText.textContent = powerText;
    els.chinCore.textContent = m.coreLabel;

    const running = S === 'live' || S === 'paused';
    const hasSession = !!state.session;
    const setDisabled = (action, disabled) => {
      const btn = els.deck.querySelector(`[data-action="${action}"]`);
      if (btn) btn.disabled = disabled;
    };
    setDisabled('eject', !hasSession);
    ['restart', 'pause', 'save', 'load', 'settings', 'pad', 'fullscreen'].forEach((action) => setDisabled(action, !running));

    els.pauseLabel.textContent = S === 'paused' ? 'RESUME' : 'PAUSE';
    const pauseBtn = els.deck.querySelector('[data-action="pause"]');
    if (pauseBtn) pauseBtn.classList.toggle('is-paused', S === 'paused');
    if (els.padBtn) {
      els.padBtn.classList.toggle('is-active', state.padVisible);
      els.padBtn.setAttribute('aria-pressed', state.padVisible ? 'true' : 'false');
    }
    const fsBtn = els.deck.querySelector('[data-action="fullscreen"]');
    if (fsBtn) fsBtn.classList.toggle('is-active', !!document.fullscreenElement);

    const hints = {
      boot: 'Pick a machine, boot the demo, or drop a file on the screen.',
      loading: `Warming up ${m.name}. First boot unpacks the core; later boots are faster.`,
      live: m.id === 'cpc464' && state.session && !state.session.isDemo
        ? 'Disk ready. Use PAD: drag the stick to pick a file, then click or tap A.'
        : 'Click the screen, then type. PAD or a gamepad works for joystick games.',
      paused: 'Paused. Press RESUME to carry on.',
      error: 'No signal. Try again or choose another file.'
    };
    els.deckHint.textContent = hints[S] || hints.boot;
  }

  function applyMachine(id, animate) {
    const m = MACHINE_BY_ID.get(id) || MACHINES[0];
    applyTheme(m);
    updateStaticContent(m);
    syncTabs();
    if (animate) {
      els.hero.classList.remove('is-swapping');
      void els.hero.offsetWidth; // restart the reveal animation
      els.hero.classList.add('is-swapping');
    }
    state.status = 'boot';
    state.lastError = '';
    state.paused = false;
    state.padVisible = false;
    renderBoot();
    updateChrome();
  }

  /* ------------------------------------------------------------------------
     Routing
     ------------------------------------------------------------------------ */

  function idFromHash() {
    const raw = decodeURIComponent(location.hash.replace(/^#\/?/, '')).toLowerCase();
    if (MACHINE_BY_ID.has(raw)) return raw;
    return HASH_ALIASES[raw] || null;
  }

  function selectMachine(id, { updateHash = true, animate = true } = {}) {
    if (!MACHINE_BY_ID.has(id) || id === state.currentId) {
      if (updateHash && MACHINE_BY_ID.has(id) && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
      return;
    }
    leaveSession();
    state.currentId = id;
    if (updateHash && location.hash !== '#' + id) location.hash = id;
    applyMachine(id, animate);
  }

  function onHashChange() {
    const id = idFromHash() || 'c64';
    if (id === state.currentId) return;
    selectMachine(id, { updateHash: false, animate: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ------------------------------------------------------------------------
     Emulator session lifecycle
     ------------------------------------------------------------------------ */

  function getEmu() {
    try {
      const s = state.session;
      return (s && s.iframe && s.iframe.contentWindow && s.iframe.contentWindow.EJS_emulator) || null;
    } catch (_) {
      return null;
    }
  }

  function clearSession() {
    const s = state.session;
    state.session = null;
    if (!s) return;
    window.clearTimeout(s.timeout);
    if (s.iframe) {
      try { s.iframe.src = 'about:blank'; } catch (_) {}
      if (s.iframe.parentNode) s.iframe.parentNode.removeChild(s.iframe);
    }
    if (s.objectUrl) {
      try { URL.revokeObjectURL(s.objectUrl); } catch (_) {}
    }
    state.paused = false;
    state.padVisible = false;
  }

  function leaveSession() {
    clearSession();
    state.status = 'boot';
  }

  function acceptsExt(m, ext) {
    return m.accept.split(',').includes(ext);
  }

  function machineForExt(ext) {
    const cur = currentMachine();
    if (acceptsExt(cur, ext)) return { machine: cur, switched: false };
    const alt = MACHINES.find((m) => acceptsExt(m, ext));
    return alt ? { machine: alt, switched: true } : null;
  }

  function revealConsole() {
    const topbar = document.querySelector('.topbar');
    const barHeight = topbar ? topbar.getBoundingClientRect().height : 0;
    const rect = els.console.getBoundingClientRect();
    const fullyVisible = rect.top >= barHeight - 2 && rect.bottom <= window.innerHeight - 4;
    if (fullyVisible) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    els.console.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function launchSession({ source, file }) {
    const m = currentMachine();
    if (!m) return;

    if (source === 'file') {
      if (!file) return;
      const ext = fileExt(file.name);
      if (!acceptsExt(m, ext)) {
        showToast(`.${ext || 'file'} is not a ${m.name} format. Supported: ${m.formats.map((f) => '.' + f).join(' ')}`, 'error', 5200);
        return;
      }
    }
    if (state.status === 'loading') return;

    clearSession();
    const token = ++state.launchSeq;
    const iframe = document.createElement('iframe');

    let gameUrl, fileName, objectUrl = null;
    if (source === 'demo') {
      gameUrl = m.demoUrl;
      fileName = m.demoName;
    } else {
      objectUrl = URL.createObjectURL(file);
      gameUrl = objectUrl;
      fileName = file.name;
    }

    const session = {
      token,
      source,
      file: source === 'file' ? file : null,
      fileName,
      isDemo: source === 'demo',
      iframe,
      objectUrl,
      timeout: null
    };
    state.session = session;
    state.status = 'loading';
    state.paused = false;
    state.padVisible = false;
    state.lastError = '';

    renderLoading();
    updateChrome();

    const params = new URLSearchParams();
    params.set('core', m.ejsCore);
    params.set('game', gameUrl);
    params.set('name', fileName);
    params.set('accent', m.accent);
    if (m.preset) params.set('preset', m.preset);
    if (session.isDemo && m.autorunDemo) params.set('autorun', '1');

    iframe.className = 'emulator-frame';
    iframe.title = `${m.name} emulator`;
    iframe.allow = 'autoplay; fullscreen';
    iframe.src = 'machine.html?' + params.toString();

    iframe.addEventListener('error', () => {
      if (state.session === session) failSession('The emulator page could not be loaded. Check your connection and try again.');
    });

    // The loading screen sits above the iframe until the core reports that it started.
    els.screen.insertBefore(iframe, els.screenState);
    revealConsole();

    session.timeout = window.setTimeout(() => {
      if (state.session === session && state.status === 'loading') {
        failSession('The emulator took too long to start. On the first visit it needs a moment to unpack; check your connection and try again.');
      }
    }, LOAD_TIMEOUT_MS);

    updateChrome();
  }

  function failSession(message) {    const s = state.session;
    if (!s) return;
    window.clearTimeout(s.timeout);
    if (s.iframe) {
      try { s.iframe.src = 'about:blank'; } catch (_) {}
      if (s.iframe.parentNode) s.iframe.parentNode.removeChild(s.iframe);
    }
    state.status = 'error';
    state.lastError = message;
    state.paused = false;
    state.padVisible = false;
    renderError(message);
    updateChrome();
  }

  function onSessionStarted(session) {
    window.clearTimeout(session.timeout);
    state.status = 'live';
    state.paused = false;
    els.screen.dataset.state = 'live';
    updateChrome();

    // Give the display keyboard focus so typing works straight away. EJS may
    // also focus its canvas, which can scroll the iframe into view; after that
    // settles, put the whole monitor and control deck back in view.
    try { session.iframe.focus({ preventScroll: true }); } catch (_) {}
    window.setTimeout(() => {
      if (state.session === session && state.status === 'live') revealConsole();
    }, 220);

    const m = currentMachine();
    if (m.id === 'cpc464' && !session.isDemo) {
      window.setTimeout(() => {
        if (state.session !== session || state.status !== 'live') return;
        setPad(true);
        showToast('Disk ready. Use PAD to pick a file, then click or tap A.', 'info', 5200);
      }, 400);
    }
  }

  function retrySession() {
    const s = state.session;
    if (!s || state.status === 'loading') return;
    if (s.source === 'demo') launchSession({ source: 'demo' });
    else launchSession({ source: 'file', file: s.file });
  }

  function ejectSession() {
    if (!state.session) return;
    clearSession();
    state.status = 'boot';
    state.lastError = '';
    renderBoot();
    updateChrome();
    if (document.fullscreenElement === els.console) {
      document.exitFullscreen().catch(() => {});
    }
    showToast('Ejected. The tube is on standby.');
  }

  window.addEventListener('message', (event) => {
    if (event.origin !== location.origin) return;
    const data = event.data;
    if (!data || data.source !== 'retro-attic-machine') return;
    const s = state.session;
    if (!s || !s.iframe || event.source !== s.iframe.contentWindow) return;

    if (data.event === 'started') {
      if (state.status === 'loading') onSessionStarted(s);
    } else if (data.event === 'error') {
      if (state.status === 'loading') {
        failSession((data.detail && data.detail.message) || 'The emulator script failed to start.');
      }
    }
  });

  /* ------------------------------------------------------------------------
     EJS controls
     ------------------------------------------------------------------------ */

  function findEjsButton(label) {
    try {
      const doc = state.session && state.session.iframe && state.session.iframe.contentDocument;
      if (!doc) return null;
      const wanted = label.toLowerCase();
      const buttons = Array.from(doc.querySelectorAll('.ejs_menu_button'));
      const labelOf = (btn) => (btn.textContent || '').trim().toLowerCase();
      return buttons.find((btn) => labelOf(btn) === wanted)
        || buttons.find((btn) => labelOf(btn).includes(wanted))
        || null;
    } catch (_) {
      return null;
    }
  }

  function triggerEjs(label) {
    const btn = findEjsButton(label);
    if (!btn) return false;
    btn.click();
    return true;
  }

  function togglePause() {
    if (state.status !== 'live' && state.status !== 'paused') return;
    const emu = getEmu();
    if (!emu || typeof emu.togglePlaying !== 'function') {
      showToast('The emulator is not ready yet.', 'error');
      return;
    }
    try {
      emu.togglePlaying();
    } catch (_) {
      showToast('Could not pause the machine.', 'error');
      return;
    }
    state.paused = typeof emu.paused === 'boolean' ? emu.paused : !state.paused;
    state.status = state.paused ? 'paused' : 'live';
    els.screen.dataset.state = 'live';
    updateChrome();
    showToast(state.paused ? 'Paused.' : 'Running.');
  }

  function setPad(show) {
    const emu = getEmu();
    if (!emu || typeof emu.toggleVirtualGamepad !== 'function') return;
    try {
      emu.toggleVirtualGamepad(!!show);
    } catch (_) {
      return;
    }
    state.padVisible = !!show;
    updateChrome();
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (els.console.requestFullscreen) {
        await els.console.requestFullscreen();
      } else {
        showToast('Fullscreen is not supported by this browser.', 'error');
      }
    } catch (_) {
      showToast('Fullscreen was blocked by the browser.', 'error');
    }
  }

  function runDeckAction(action) {
    const running = state.status === 'live' || state.status === 'paused';
    if (action === 'eject') {
      ejectSession();
      return;
    }
    if (!running) return;

    switch (action) {
      case 'restart':
        if (!triggerEjs('restart')) {
          showToast('Restart is not available for this core.', 'error');
          return;
        }
        state.paused = false;
        state.status = 'live';
        updateChrome();
        showToast('Program restarted.');
        break;
      case 'pause':
        togglePause();
        break;
      case 'save':
        if (triggerEjs('save state')) showToast('Save state stored in this browser.');
        else showToast('Save State is not available for this core.', 'error');
        break;
      case 'load':
        if (triggerEjs('load state')) showToast('Loading the last save state…');
        else showToast('Load State is not available for this core.', 'error');
        break;
      case 'settings': {
        let wasOpen = false;
        try {
          const win = state.session && state.session.iframe && state.session.iframe.contentWindow;
          wasOpen = !!(win && win.EJS_emulator && win.EJS_emulator.settingsMenuOpen);
        } catch (_) { wasOpen = false; }
        if (!triggerEjs('settings')) {
          showToast('Settings are not available for this core.', 'error');
          break;
        }
        if (wasOpen) {
          // SETUP toggled the panel closed; tuck the EJS toolbar away again.
          setTimeout(() => {
            try {
              const win = state.session && state.session.iframe && state.session.iframe.contentWindow;
              const emu = win && win.EJS_emulator;
              if (!emu || emu.settingsMenuOpen) return;
              const bar = win.document.querySelector('.ejs_menu_bar');
              if (bar) bar.classList.add('ejs_menu_bar_hidden');
            } catch (_) {}
          }, 120);
        }
        break;
      }
      case 'pad':
        setPad(!state.padVisible);
        break;
      case 'fullscreen':
        toggleFullscreen();
        break;
      default:
        break;
    }
  }

  /* ------------------------------------------------------------------------
     Files
     ------------------------------------------------------------------------ */

  function handleFile(file) {
    if (!file) return;
    if (state.status === 'loading') {
      showToast('Hold on — the current machine is still warming up.', 'error');
      return;
    }
    const ext = fileExt(file.name);
    const match = machineForExt(ext);
    if (!match) {
      const known = [...new Set(MACHINES.flatMap((m) => m.accept.split(',')))].map((e) => '.' + e).join(' ');
      showToast(`Unsupported file type${ext ? ' .' + ext : ''}. This attic reads: ${known}`, 'error', 5600);
      return;
    }
    if (match.switched) {
      selectMachine(match.machine.id, { updateHash: true, animate: true });
      showToast(`Switched to ${match.machine.name} for .${ext}.`);
    }
    launchSession({ source: 'file', file });
  }

  /* ------------------------------------------------------------------------
     Drag & drop
     ------------------------------------------------------------------------ */

  function dragHasFiles(event) {
    const dt = event.dataTransfer;
    if (!dt) return false;
    const types = Array.from(dt.types || []);
    return types.includes('Files');
  }

  function showDrop() { els.screenWrap.classList.add('is-dragging'); }
  function hideDrop() {
    state.dragDepth = 0;
    els.screenWrap.classList.remove('is-dragging');
  }

  window.addEventListener('dragenter', (event) => {
    if (!dragHasFiles(event)) return;
    event.preventDefault();
    state.dragDepth += 1;
    showDrop();
  });
  window.addEventListener('dragover', (event) => {
    if (!dragHasFiles(event)) return;
    event.preventDefault();
    try { event.dataTransfer.dropEffect = 'copy'; } catch (_) {}
    showDrop();
  });
  window.addEventListener('dragleave', (event) => {
    if (!dragHasFiles(event)) return;
    state.dragDepth = Math.max(0, state.dragDepth - 1);
    if (state.dragDepth === 0) hideDrop();
  });
  window.addEventListener('drop', (event) => {
    if (!dragHasFiles(event)) return;
    event.preventDefault();
    hideDrop();
    const file = event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) handleFile(file);
  });

  /* ------------------------------------------------------------------------
     Dialogs & install
     ------------------------------------------------------------------------ */

  function openDialog(id) {
    const dialog = document.getElementById(id);
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function syncInstalledState() {
    if (isStandalone()) {
      els.installBtn.classList.add('is-installed');
      els.installLabel.textContent = 'INSTALLED';
      els.installBtn.title = 'Retro Attic is installed on this device.';
    } else if (deferredInstallPrompt) {
      els.installBtn.classList.remove('is-installed');
      els.installLabel.textContent = 'INSTALL APP';
      els.installBtn.title = 'Install Retro Attic on this device';
    }
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    syncInstalledState();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    els.installBtn.classList.add('is-installed');
    els.installLabel.textContent = 'INSTALLED';
    showToast('Retro Attic is installed. You can open it from your home screen or app list.');
  });

  async function onInstallClick() {
    if (isStandalone()) {
      showToast('Retro Attic is already installed.');
      return;
    }
    if (!deferredInstallPrompt) {
      openDialog('installDialog');
      return;
    }
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') showToast('Installing Retro Attic…');
      else showToast('Install cancelled. You can install any time.');
    } catch (_) {
      openDialog('installDialog');
    }
    syncInstalledState();
  }

  /* ------------------------------------------------------------------------
     Service worker / offline status
     ------------------------------------------------------------------------ */

  function setOfflineUi(kind, title, sub, topText) {
    els.offlineCard.dataset.state = kind;
    els.offlineTitle.textContent = title;
    els.offlineSub.textContent = sub;
    els.offlineLed.classList.remove('is-on', 'is-loading', 'is-error');
    const topLed = els.topOffline.querySelector('.led');
    if (topLed) topLed.classList.remove('is-on', 'is-loading', 'is-error');
    if (kind === 'ready') {
      els.offlineLed.classList.add('is-on');
      if (topLed) topLed.classList.add('is-on');
    } else if (kind === 'pending') {
      els.offlineLed.classList.add('is-loading');
      if (topLed) topLed.classList.add('is-loading');
    } else if (kind === 'error') {
      els.offlineLed.classList.add('is-error');
      if (topLed) topLed.classList.add('is-error');
    }
    els.topOfflineText.textContent = topText;
    els.topOffline.title = topText;
  }

  function refreshOfflineUi() {
    if (!sw.supported || location.protocol === 'file:') {
      setOfflineUi('error', 'Offline mode unavailable', 'Open the app over HTTPS or localhost to cache the cores.', 'ONLINE ONLY');
      return;
    }
    if (sw.failed) {
      setOfflineUi('error', 'Offline cache failed', 'Machines still run while online. Reload to try caching again.', 'ONLINE ONLY');
      return;
    }
    if (!sw.ready) {
      setOfflineUi('pending', 'Preparing offline…', 'Caching six open-source cores in this browser.', 'CACHING…');
      return;
    }
    if (!navigator.onLine) {
      setOfflineUi('ready', 'Offline mode', 'No network. All six machines boot from this browser.', 'OFFLINE MODE');
    } else {
      setOfflineUi('ready', 'Offline ready', 'All six machines are cached. Boot them without a network.', 'OFFLINE READY');
    }
  }

  async function initServiceWorker() {
    if (!sw.supported || location.protocol === 'file:') {
      refreshOfflineUi();
      return;
    }
    refreshOfflineUi();
    try {
      const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
      if (reg.installing) reg.installing.addEventListener('statechange', () => {
        // no-op hook kept for debugging updates
      });
      await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) => window.setTimeout(() => reject(new Error('Service worker timeout')), 30000))
      ]);
      sw.ready = true;
      refreshOfflineUi();
    } catch (error) {
      sw.failed = true;
      refreshOfflineUi();
      if (window.console && console.warn) console.warn('Retro Attic: offline cache unavailable.', error);
    }
  }

  window.addEventListener('online', () => {
    refreshOfflineUi();
    if (sw.ready) showToast('Back online.');
  });
  window.addEventListener('offline', () => {
    refreshOfflineUi();
    if (sw.ready) showToast('No network. Retro Attic keeps working from its offline cache.', 'info', 4200);
  });

  /* ------------------------------------------------------------------------
     Events
     ------------------------------------------------------------------------ */

  function bindEvents() {
    els.machineList.addEventListener('click', (event) => {
      const tab = event.target.closest('.machine-tab');
      if (!tab) return;
      selectMachine(tab.dataset.id, { updateHash: true, animate: true });
    });

    document.addEventListener('click', (event) => {
      const dialogOpener = event.target.closest('[data-dialog]');
      if (dialogOpener) {
        openDialog(dialogOpener.dataset.dialog);
        return;
      }

      const closer = event.target.closest('[data-close-dialog]');
      if (closer) {
        closeDialog(closer.closest('dialog'));
        return;
      }

      const installBtn = event.target.closest('#installBtn');
      if (installBtn) {
        onInstallClick();
        return;
      }

      const actionEl = event.target.closest('[data-action]');
      if (actionEl && !actionEl.disabled) {
        const action = actionEl.dataset.action;
        if (action === 'demo') launchSession({ source: 'demo' });
        else if (action === 'upload') {
          if (state.status === 'loading') {
            showToast('Hold on — the current machine is still warming up.', 'error');
            return;
          }
          els.fileInput.value = '';
          els.fileInput.click();
        } else if (action === 'retry') retrySession();
        else runDeckAction(action);
      }
    });

    document.querySelectorAll('dialog.sheet').forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) closeDialog(dialog);
      });
    });

    els.fileInput.addEventListener('change', () => {
      const file = els.fileInput.files && els.fileInput.files[0];
      els.fileInput.value = '';
      if (file) handleFile(file);
    });

    document.addEventListener('fullscreenchange', () => {
      updateChrome();
    });

    window.addEventListener('hashchange', onHashChange);
  }

  /* ------------------------------------------------------------------------
     Boot the app
     ------------------------------------------------------------------------ */

  function init() {
    renderMachineList();
    bindEvents();
    syncInstalledState();

    const initial = idFromHash() || 'c64';
    state.currentId = initial;
    applyMachine(initial, false);

    refreshOfflineUi();
    if (document.readyState === 'complete') initServiceWorker();
    else window.addEventListener('load', initServiceWorker, { once: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
