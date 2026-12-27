/* Retro Attic machine iframe.
   Reads its settings from the query string, boots EmulatorJS and reports back
   to the parent app with postMessage. Runs same-origin inside machine.html. */
(function () {
  'use strict';

  var q = new URLSearchParams(location.search);
  var core = q.get('core') || 'c64';
  var game = q.get('game') || '';
  var name = q.get('name') || 'retro-attic-demo';
  var preset = q.get('preset') || '';
  var autorun = q.get('autorun') === '1';
  var accent = q.get('accent') || '#8c9bff';

  var state = { started: false, ready: false };
  window.__retroAttic = state;

  function post(event, detail) {
    try {
      window.parent.postMessage({ source: 'retro-attic-machine', event: event, detail: detail || null }, location.origin);
    } catch (_) { /* parent is gone */ }
  }

  window.EJS_player = '#game';
  window.EJS_core = core;
  window.EJS_gameUrl = game;
  window.EJS_gameName = name;
  window.EJS_pathtodata = 'emulatorjs/data/';
  window.EJS_color = accent;
  window.EJS_backgroundColor = '#060907';
  window.EJS_startButtonName = 'BOOT';
  window.EJS_startOnLoaded = true;
  window.EJS_disableAutoLang = true;
  window.EJS_language = 'en-US';
  window.EJS_volume = 0.35;

  var options = {
    'save-state-location': 'browser',
    'keyboardInput': 'enabled'
  };
  if (preset === 'c16') options['vice_plus4_model'] = 'C16 PAL';
  window.EJS_defaultOptions = options;

  window.EJS_ready = function () {
    state.ready = true;
    post('ready');
    // Safety net if EJS_startOnLoaded is ignored by a particular core.
    setTimeout(function () {
      if (state.started) return;
      var btn = document.querySelector('.ejs_start_button');
      if (btn) btn.click();
    }, 500);
  };

  window.EJS_onGameStart = function () {
    if (state.started) return;
    state.started = true;
    post('started');
    // EJS builds its virtual pad when the game starts; bind it once it exists.
    setTimeout(enableMouseGamepad, 250);
    setTimeout(enableMouseGamepad, 1500);
    if (autorun && core === 'crocods') runCpcDemo();
  };

  /* RetroPad button ids used by EJS virtual gamepad buttons. */
  var PAD_BUTTONS = {
    a: 8, b: 0, x: 9, y: 1, start: 3, select: 2,
    speed_fast: 27, speed_slow: 29, l: 10, r: 11, l2: 12, r2: 13, l3: 14, r3: 15
  };

  /* EJS virtual pad buttons only listen for touch events. Add mouse and pen
     support so desktop users can use PAD (pick CPC disks, press fire, etc.). */
  function enableMouseGamepad() {
    var emu, gm, pad;
    try {
      emu = window.EJS_emulator;
      gm = emu && emu.gameManager;
      pad = emu && emu.virtualGamepad;
    } catch (_) { return; }
    if (!gm || !pad || typeof gm.simulateInput !== 'function') return;

    var buttons = pad.querySelectorAll('.ejs_virtualGamepad_button');
    Array.prototype.forEach.call(buttons, function (el) {
      if (el.getAttribute('data-ra-mouse') === '1') return;
      var id = null;
      for (var key in PAD_BUTTONS) {
        if (el.classList.contains('b_' + key)) { id = PAD_BUTTONS[key]; break; }
      }
      if (id === null) return;
      el.setAttribute('data-ra-mouse', '1');

      var active = false;
      var downAt = 0;
      var releaseTimer = 0;
      function pulseOff() {
        releaseTimer = 0;
        try { gm.simulateInput(0, id, 0); } catch (_) {}
      }
      function release() {
        if (!active) return;
        active = false;
        el.classList.remove('ejs_virtualGamepad_button_down');
        clearTimeout(releaseTimer);
        // A click can be shorter than one emulated frame, so keep it held briefly.
        var wait = Math.max(0, 180 - (Date.now() - downAt));
        releaseTimer = setTimeout(pulseOff, wait);
      }
      el.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'touch' || (ev.button !== undefined && ev.button !== 0)) return;
        ev.preventDefault();
        clearTimeout(releaseTimer);
        releaseTimer = 0;
        downAt = Date.now();
        try { if (el.setPointerCapture) el.setPointerCapture(ev.pointerId); } catch (_) {}
        if (active) return;
        active = true;
        el.classList.add('ejs_virtualGamepad_button_down');
        try { gm.simulateInput(0, id, 1); } catch (_) {}
      });
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('lostpointercapture', release);
    });
  }

  /* CroCoDS opens disks in its own file picker. The built-in demo disk runs
     itself when we tap the fire button for the first file. Extra taps after
     the program starts are harmless: BASIC ignores the joystick. */
  function runCpcDemo() {
    var gm;
    try { gm = window.EJS_emulator && window.EJS_emulator.gameManager; } catch (_) { gm = null; }
    if (!gm || typeof gm.simulateInput !== 'function') { post('error', { message: 'Game engine was not ready.' }); return; }

    function tapFire() {
      try {
        gm.simulateInput(0, 8, 1);
        setTimeout(function () {
          try { gm.simulateInput(0, 8, 0); } catch (_) {}
        }, 240);
      } catch (_) {}
    }

    var tries = 0;
    var timer = setInterval(function () {
      tapFire();
      tries += 1;
      if (tries >= 9) clearInterval(timer);
    }, 1100);
    setTimeout(tapFire, 900);
  }

  window.addEventListener('error', function (ev) {
    if (state.started) return;
    post('error', { message: ev && ev.message ? String(ev.message) : 'The emulator script failed.' });
  });

  window.addEventListener('unhandledrejection', function (ev) {
    if (state.started) return;
    var msg = ev && ev.reason ? String(ev.reason.message || ev.reason) : 'The emulator failed to load.';
    post('error', { message: msg });
  });
})();
