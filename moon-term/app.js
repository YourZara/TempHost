/* ============================================================
   moon·term — a terminal for the almost-said
   app.js
   Built from a poem about the moon, the wall, and the door
   we didn’t lean on.
   ============================================================ */
(() => {
  'use strict';

  // ---------------------------------------------------------------
  // the poem
  // ---------------------------------------------------------------
  const POEM = [
    {
      id: 'i', roman: 'I.', file: 'i_the_wall.txt', title: 'the wall',
      note: 'a wall thin enough to hear a life through',
      aliases: ['1', 'i', 'wall', 'the wall', 'i_the_wall'],
      lines: [
        'A wall thin enough to hear a life through,',
        'thick enough to keep me guessing.',
        'A borrowed story on a glowing screen',
        'told me how this was supposed to go,',
        'so I cast us both before you knew',
        'there was a script.'
      ]
    },
    {
      id: 'ii', roman: 'II.', file: 'ii_lit_side.txt', title: 'the lit side',
      note: 'you gave me the lit side',
      aliases: ['2', 'ii', 'lit', 'lit side', 'the lit side', 'light', 'moon', 'ii_lit_side'],
      lines: [
        'You gave me the lit side:',
        'polite, quiet, careful with your light.',
        'I called you moon.',
        'I filled your dark with guesses',
        'and forgot the moon has a back',
        'I had never seen.'
      ]
    },
    {
      id: 'iii', roman: 'III.', file: 'iii_rough_draft.txt', title: 'the rough draft',
      note: 'the kind and the ugly, raw, unedited',
      aliases: ['3', 'iii', 'draft', 'rough', 'rough draft', 'rough_draft', 'window', 'weather', 'iii_rough_draft'],
      lines: [
        'I gave you the whole rough draft —',
        'the kind and the ugly, raw, unedited.',
        'You know the weather of me.',
        'I don’t even know yours.',
        'I called that honesty.',
        'Maybe it was just a window',
        'open on one side.'
      ]
    },
    {
      id: 'iv', roman: 'IV.', file: 'iv_the_wait.txt', title: 'the wait',
      note: 'the rooms changed. the risk stayed.',
      aliases: ['4', 'iv', 'wait', 'the wait', 'rooms', 'risk', 'door', 'doors', 'iv_the_wait'],
      lines: [
        'I was brave about every edge but this.',
        'A cautious voice said wait:',
        'wait until the rooms change,',
        'wait until the risk is smaller.',
        'The rooms changed.',
        'The risk stayed.',
        'Now we meet mostly by accident',
        'and say hi like a hand half-raised,',
        'how are you,',
        'where are you going,',
        'each sentence a door we don’t lean on.'
      ]
    },
    {
      id: 'v', roman: 'V.', file: 'v_evidence.txt', title: 'the evidence',
      note: 'neither checked the evidence',
      aliases: ['5', 'v', 'evidence', 'the evidence', 'keys', 'cathedral', 'exit', 'handles', 'v_evidence'],
      lines: [
        'This semester you spoke first',
        'whenever our paths crossed.',
        'My heart built a cathedral from it.',
        'My brain built an exit.',
        'Neither checked the evidence.',
        'I can read almost anyone,',
        'know where the handles are —',
        'with you I put the keys down.',
        'I don’t want to steer you.',
        'I want you to walk over',
        'because you want to.'
      ]
    },
    {
      id: 'vi', roman: 'VI.', file: 'vi_come_closer.txt', title: 'come closer',
      note: 'if you ever want to be a person instead',
      aliases: ['6', 'vi', 'destiny', 'come closer', 'closer', 'person', 'end', 'last', 'vi_come_closer'],
      lines: [
        'So I let you be the moon:',
        'a light over there,',
        'not a promise, not a plan.',
        'If you ever want to be a person instead,',
        'come closer.',
        'If not, I will stop calling the distance destiny.'
      ]
    }
  ];

  const THEME_ORDER = ['moonlight', 'ember', 'phosphor'];
  const THEMES = {
    moonlight: { label: 'moonlight', blurb: 'silver on midnight' },
    ember: { label: 'ember', blurb: 'rose and candlelight' },
    phosphor: { label: 'phosphor', blurb: 'green on black, for old souls' }
  };

  const PALETTES = {
    moonlight: { star: [222, 235, 255], warm: [255, 230, 190], glow: [125, 175, 255], light: '#ffffff', mid: '#d7e4fb', dark: '#8aa2d2', line: [190, 220, 255] },
    ember: { star: [255, 230, 215], warm: [255, 205, 160], glow: [255, 140, 110], light: '#fff8f0', mid: '#ffd9c4', dark: '#c98a86', line: [255, 220, 200] },
    phosphor: { star: [190, 255, 210], warm: [240, 255, 190], glow: [90, 255, 150], light: '#f5ffe9', mid: '#cdf2bd', dark: '#6fa87d', line: [190, 255, 210] }
  };

  const TAU = Math.PI * 2;
  const REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const STATE_KEY = 'moon-term.v1';
  const LETTERS_KEY = 'moon-term.letters.v1';
  const DEFAULT_STATUS = 'a terminal for the almost-said';

  // ---------------------------------------------------------------
  // tiny storage helpers
  // ---------------------------------------------------------------
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* private mode, maybe */ }
  }

  // ---------------------------------------------------------------
  // DOM
  // ---------------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const sky = $('sky');
  const sctx = sky.getContext('2d');

  const dom = {
    screen: $('screen'),
    output: $('output'),
    promptPrefix: $('promptPrefix'),
    input: $('cmd'),
    chips: $('chips'),
    soundBtn: $('soundBtn'),
    soundLabel: $('soundLabel'),
    themeBtn: $('themeBtn'),
    themeLabel: $('themeLabel'),
    closerBtnTop: $('closerBtnTop'),
    statusMode: $('statusMode'),
    statusText: $('statusText'),
    statusSections: $('statusSections'),
    statusClock: $('statusClock'),
    closerVeil: $('closerVeil'),
    closerBack: $('closerBack'),
    closerOrb: document.querySelector('.closer-orb'),
    motes: $('motes'),
    distanceNum: $('distanceNum'),
    distanceUnit: $('distanceUnit'),
    skyVeil: $('skyVeil'),
    constellationCanvas: $('constellationCanvas'),
    constellationCaption: document.querySelector('.constellation-caption')
  };

  // ---------------------------------------------------------------
  // state
  // ---------------------------------------------------------------
  const savedState = readJSON(STATE_KEY, {});
  const savedLetters = readJSON(LETTERS_KEY, []);

  const state = {
    theme: (savedState && THEMES[savedState.theme]) ? savedState.theme : 'moonlight',
    soundOn: false,
    mode: 'command',          // 'command' | 'draft'
    busy: false,
    skip: false,
    pending: null,
    pinned: true,
    history: [],
    histIndex: -1,
    histDraft: '',
    letters: Array.isArray(savedLetters) ? savedLetters.filter(l => l && typeof l.t === 'string').slice(-40) : [],
    visited: new Set(),
    moonTurn: 0,
    tabState: null,
    overlayOpen: false,
    closerResolve: null,
    closerRaf: 0,
    closerArrivedTimer: 0,
    constellation: null,
    constellationHideTimer: 0
  };

  function saveState() { writeJSON(STATE_KEY, { theme: state.theme }); }
  function saveLetters() { writeJSON(LETTERS_KEY, state.letters); }

  // ---------------------------------------------------------------
  // small utilities
  // ---------------------------------------------------------------
  function padEnd(str, width) {
    str = String(str);
    return str.length >= width ? str : str + ' '.repeat(width - str.length);
  }
  function two(n) { return String(n).padStart(2, '0'); }
  function dateStamp(d) {
    return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}`;
  }
  function prettyDate(d) {
    return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function palette() { return PALETTES[state.theme] || PALETTES.moonlight; }
  function plain(text) { return String(text == null ? '' : text); }

  // ---------------------------------------------------------------
  // screens & scrolling
  // ---------------------------------------------------------------
  function scrollBottom(force) {
    if (force) state.pinned = true;
    if (!state.pinned) return;
    dom.screen.scrollTop = dom.screen.scrollHeight;
  }

  dom.screen.addEventListener('scroll', () => {
    const gap = dom.screen.scrollHeight - dom.screen.scrollTop - dom.screen.clientHeight;
    state.pinned = gap < 40;
  }, { passive: true });

  // ---------------------------------------------------------------
  // typing engine
  // ---------------------------------------------------------------
  async function pause(ms) {
    if (REDUCED || !ms || ms <= 0) return;
    const end = performance.now() + ms;
    while (true) {
      if (state.skip) return;
      const left = end - performance.now();
      if (left <= 0) return;
      await new Promise(resolve => setTimeout(resolve, Math.min(28, Math.ceil(left))));
    }
  }

  async function typeInto(span, text, cps) {
    text = plain(text);
    if (!text) return;
    if (REDUCED) { span.textContent += text; return; }
    const msPerChar = 1000 / Math.max(1, cps || 70);
    let shown = 0;
    const started = performance.now();
    while (shown < text.length) {
      if (state.skip) { span.textContent += text.slice(shown); return; }
      const target = Math.min(text.length, Math.floor((performance.now() - started) / msPerChar) + 1);
      if (target > shown) {
        span.textContent += text.slice(shown, target);
        shown = target;
        scrollBottom();
      }
      if (shown >= text.length) return;
      await pause(Math.min(30, msPerChar));
    }
  }

  function normalizeParts(parts) {
    if (typeof parts === 'string') return [{ t: parts }];
    return (Array.isArray(parts) ? parts : []).map(p => typeof p === 'string' ? { t: p } : p);
  }

  function buildLine(parts, cls) {
    const line = document.createElement('div');
    line.className = 'line' + (cls ? ' ' + cls : '');
    for (const part of normalizeParts(parts)) {
      const span = document.createElement('span');
      if (part.c) span.className = part.c;
      span.textContent = plain(part.t);
      line.append(span);
    }
    return line;
  }

  function appendLine(parts, cls) {
    const line = buildLine(parts, cls);
    dom.output.append(line);
    scrollBottom();
    return line;
  }

  async function say(parts, cls, after) {
    const line = appendLine(parts, cls || '');
    if (after == null) after = 16;
    if (after > 0) await pause(after);
    return line;
  }

  async function typeLine(parts, cls, opts) {
    opts = opts || {};
    const cps = opts.cps || 72;
    const after = opts.after == null ? 26 : opts.after;
    const line = document.createElement('div');
    line.className = 'line' + (cls ? ' ' + cls : '');
    const arr = normalizeParts(parts);
    dom.output.append(line);
    for (const part of arr) {
      const span = document.createElement('span');
      if (part.c) span.className = part.c;
      line.append(span);
      scrollBottom();
      await typeInto(span, part.t, part.cps || cps);
    }
    scrollBottom();
    if (after > 0) await pause(after);
    return line;
  }

  function appendGap() {
    const gap = document.createElement('div');
    gap.className = 'line gap';
    dom.output.append(gap);
    scrollBottom();
    return gap;
  }

  function clearOutput() {
    dom.output.textContent = '';
    state.pinned = true;
    state.tabState = null;
  }

  // ---------------------------------------------------------------
  // the sky behind the terminal
  // ---------------------------------------------------------------
  let SW = 0, SH = 0, stars = [], shoot = null, nextShoot = 0;
  let closerAmt = 0, closerTarget = 0, lastSkyNow = 0, lastSkyDraw = 0;

  function resizeSky() {
    SW = window.innerWidth;
    SH = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sky.width = Math.round(SW * dpr);
    sky.height = Math.round(SH * dpr);
    sky.style.width = SW + 'px';
    sky.style.height = SH + 'px';
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.round(clamp((SW * SH) / 6800, 70, 240));
    stars = [];
    for (let i = 0; i < count; i++) {
      const big = Math.random() < 0.075;
      stars.push({
        x: Math.random() * SW,
        y: Math.random() * SH,
        r: big ? 1.25 + Math.random() * 1.1 : 0.45 + Math.random() * 1.0,
        a: 0.25 + Math.random() * 0.62,
        sp: 0.35 + Math.random() * 1.55,
        ph: Math.random() * TAU,
        hot: Math.random() < 0.13
      });
    }
    nextShoot = performance.now() + rand(2200, 5200);
    shoot = null;
    lastSkyNow = 0;
  }

  function drawMoon(now, amt) {
    const pal = palette();
    const panelW = Math.min(1080, SW - 56);
    const margin = Math.max(0, (SW - panelW) / 2);
    const wide = SW >= 1000 && margin > 55;
    const baseR = Math.max(36, Math.min(SW, SH) * (wide ? 0.082 : 0.095));
    let x = wide ? margin * 0.62 : SW * 0.82;
    let y = wide ? SH * 0.19 : SH * 0.12;
    if (!REDUCED) y += Math.sin(now * 0.00016) * 5;
    x = lerp(x, SW * 0.5, amt);
    y = lerp(y, SH * 0.46, amt);
    const r = baseR * (1 + amt * 2.4);
    const glowRGB = pal.glow.join(',');

    // halo
    const halo = sctx.createRadialGradient(x, y, r * 0.35, x, y, r * 3.6);
    halo.addColorStop(0, 'rgba(' + glowRGB + ',' + (0.18 + amt * 0.22) + ')');
    halo.addColorStop(0.45, 'rgba(' + glowRGB + ',' + (0.06 + amt * 0.09) + ')');
    halo.addColorStop(1, 'rgba(' + glowRGB + ',0)');
    sctx.fillStyle = halo;
    sctx.beginPath();
    sctx.arc(x, y, r * 3.6, 0, TAU);
    sctx.fill();

    // sphere
    const body = sctx.createRadialGradient(x - r * 0.36, y - r * 0.4, r * 0.05, x, y, r * 1.02);
    body.addColorStop(0, pal.light);
    body.addColorStop(0.42, pal.mid);
    body.addColorStop(0.82, pal.dark);
    body.addColorStop(1, 'rgba(' + glowRGB + ',.28)');
    sctx.save();
    sctx.shadowColor = 'rgba(' + glowRGB + ',' + (0.5 + amt * 0.3) + ')';
    sctx.shadowBlur = r * 0.9;
    sctx.fillStyle = body;
    sctx.beginPath();
    sctx.arc(x, y, r, 0, TAU);
    sctx.fill();
    sctx.restore();

    // craters, clipped to the moon
    sctx.save();
    sctx.beginPath();
    sctx.arc(x, y, r, 0, TAU);
    sctx.clip();
    const craters = [
      [-0.34, -0.2, 0.18], [0.19, 0.1, 0.24], [-0.08, 0.36, 0.13],
      [0.4, -0.34, 0.1], [-0.46, 0.26, 0.09], [0.06, -0.44, 0.08]
    ];
    for (const cr of craters) {
      const cx = x + cr[0] * r, cy = y + cr[1] * r, rad = cr[2] * r;
      const cg = sctx.createRadialGradient(cx - rad * 0.3, cy - rad * 0.3, rad * 0.08, cx, cy, rad);
      cg.addColorStop(0, 'rgba(28,42,82,.15)');
      cg.addColorStop(0.7, 'rgba(28,42,82,.09)');
      cg.addColorStop(1, 'rgba(255,255,255,.05)');
      sctx.fillStyle = cg;
      sctx.beginPath();
      sctx.ellipse(cx, cy, rad, rad * 0.92, 0, 0, TAU);
      sctx.fill();
    }
    const shade = sctx.createRadialGradient(x - r * 0.35, y - r * 0.38, r * 0.2, x, y, r * 1.05);
    shade.addColorStop(0, 'rgba(255,255,255,.05)');
    shade.addColorStop(0.55, 'rgba(10,20,50,0)');
    shade.addColorStop(1, 'rgba(10,20,50,.3)');
    sctx.fillStyle = shade;
    sctx.beginPath();
    sctx.arc(x, y, r, 0, TAU);
    sctx.fill();
    sctx.restore();
  }

  function drawSky(now, force) {
    if (!SW || !SH) return;
    // ~30fps is plenty for a slow sky, and leaves the CPU to the typing
    if (!force && now - lastSkyDraw < 30) {
      if (!REDUCED) requestAnimationFrame(drawSky);
      return;
    }
    lastSkyDraw = now;
    const pal = palette();
    const dt = lastSkyNow ? Math.min(0.05, (now - lastSkyNow) / 1000) : 0.016;
    lastSkyNow = now;
    closerAmt += (closerTarget - closerAmt) * Math.min(1, dt * 5.5);

    sctx.clearRect(0, 0, SW, SH);

    // stars
    for (const s of stars) {
      const tw = REDUCED ? 1 : (0.66 + 0.34 * Math.sin(now * 0.001 * s.sp + s.ph));
      const col = s.hot ? pal.warm : pal.star;
      const alpha = clamp(s.a * tw, 0, 1);
      sctx.fillStyle = 'rgba(' + col.join(',') + ',' + alpha.toFixed(3) + ')';
      sctx.beginPath();
      sctx.arc(s.x, s.y, s.r, 0, TAU);
      sctx.fill();
      if (s.r > 1.72) {
        const len = s.r * 3.1;
        sctx.strokeStyle = 'rgba(' + col.join(',') + ',' + (alpha * 0.42).toFixed(3) + ')';
        sctx.lineWidth = 0.7;
        sctx.beginPath();
        sctx.moveTo(s.x - len, s.y); sctx.lineTo(s.x + len, s.y);
        sctx.moveTo(s.x, s.y - len); sctx.lineTo(s.x, s.y + len);
        sctx.stroke();
      }
    }

    // shooting stars
    if (!REDUCED) {
      if (!shoot && now > nextShoot) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        const speed = rand(520, 900);
        const angle = rand(0.28, 0.44);
        shoot = {
          x: dir > 0 ? rand(-SW * 0.05, SW * 0.5) : rand(SW * 0.5, SW * 1.05),
          y: rand(0, SH * 0.34),
          vx: Math.cos(angle) * speed * dir,
          vy: Math.sin(angle) * speed,
          life: 0,
          max: rand(0.85, 1.25)
        };
      }
      if (shoot) {
        shoot.life += dt;
        const t = shoot.life;
        const hx = shoot.x + shoot.vx * t;
        const hy = shoot.y + shoot.vy * t;
        const tailT = Math.max(0, t - 0.19);
        const tx = shoot.x + shoot.vx * tailT;
        const ty = shoot.y + shoot.vy * tailT;
        const alpha = Math.sin(clamp(t / shoot.max, 0, 1) * Math.PI);
        if (alpha > 0.01) {
          const grad = sctx.createLinearGradient(hx, hy, tx, ty);
          grad.addColorStop(0, 'rgba(' + pal.star.join(',') + ',' + (alpha * 0.95) + ')');
          grad.addColorStop(0.35, 'rgba(' + pal.star.join(',') + ',' + (alpha * 0.38) + ')');
          grad.addColorStop(1, 'rgba(' + pal.star.join(',') + ',0)');
          sctx.strokeStyle = grad;
          sctx.lineWidth = 1.6;
          sctx.lineCap = 'round';
          sctx.beginPath();
          sctx.moveTo(hx, hy);
          sctx.lineTo(tx, ty);
          sctx.stroke();
          sctx.fillStyle = 'rgba(255,255,255,' + alpha + ')';
          sctx.beginPath();
          sctx.arc(hx, hy, 1.5, 0, TAU);
          sctx.fill();
        }
        if (t >= shoot.max) {
          shoot = null;
          nextShoot = now + rand(4500, 10500);
        }
      }
    }

    drawMoon(now, closerAmt);
    if (!REDUCED) requestAnimationFrame(drawSky);
  }

  // ---------------------------------------------------------------
  // ascii moon (for the `moon` command)
  // ---------------------------------------------------------------
  const MOON_RAMP = ' .·:+*#%@';
  const MOON_CRATERS = [
    [-0.34, -0.22, 0.19], [0.19, 0.12, 0.24], [-0.08, 0.36, 0.13],
    [0.40, -0.36, 0.10], [-0.48, 0.26, 0.09], [0.06, -0.44, 0.08]
  ];

  function moonArt(litFraction, cols, rows) {
    cols = cols || 42;
    rows = rows || Math.round(cols / 2.05);
    const theta = (1 - clamp(litFraction, 0, 1)) * Math.PI;
    const lx = Math.sin(theta), lz = Math.cos(theta);
    const grid = [];
    for (let r = 0; r < rows; r++) {
      let line = '';
      const v = ((r + 0.5) / rows) * 2 - 1;
      for (let c = 0; c < cols; c++) {
        const u = ((c + 0.5) / cols) * 2 - 1;
        const d2 = u * u + v * v;
        if (d2 > 1) { line += ' '; continue; }
        const z = Math.sqrt(Math.max(0, 1 - d2));
        const illum = u * lx + z * lz;
        if (illum <= 0.015) { line += ' '; continue; }
        let b = Math.pow(clamp(illum, 0, 1), 0.62);
        let shade = 0;
        for (const cr of MOON_CRATERS) {
          const dx = u - cr[0], dy = v - cr[1];
          const dist = Math.sqrt(dx * dx + dy * dy * 0.9) / cr[2];
          if (dist < 1) shade += (1 - dist) * (1 - dist) * 0.5;
        }
        b *= 1 - Math.min(0.45, shade);
        b *= 0.86 + 0.14 * z;
        let idx = Math.round(b * (MOON_RAMP.length - 1));
        idx = clamp(idx, 1, MOON_RAMP.length - 1);
        line += MOON_RAMP[idx];
      }
      grid.push(line.replace(/\s+$/, ''));
    }
    while (grid.length && !grid[0].trim()) grid.shift();
    while (grid.length && !grid[grid.length - 1].trim()) grid.pop();
    let indent = Infinity;
    for (const ln of grid) {
      if (!ln.trim()) continue;
      const m = ln.match(/^ */);
      indent = Math.min(indent, m ? m[0].length : 0);
    }
    if (!isFinite(indent)) indent = 0;
    return grid.map(ln => ln.slice(indent)).join('\n');
  }

  // ---------------------------------------------------------------
  // constellation overlay (the `sky` command)
  // ---------------------------------------------------------------
  let cctx = null;

  function showConstellation() {
    const W = window.innerWidth, H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = dom.constellationCanvas;
    if (!cctx) cctx = canvas.getContext('2d');
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    clearTimeout(state.constellationHideTimer);
    if (state.constellation && state.constellation.raf) cancelAnimationFrame(state.constellation.raf);

    // heart curve: x = 16 sin^3 t, y = -(13 cos t - 5 cos 2t - 2 cos 3t - cos 4t)
    const mobile = W < 640;
    const count = mobile ? 24 : 30;
    const beats = [];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * TAU;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const jx = hx + rand(-0.35, 0.35);
      const jy = hy + rand(-0.35, 0.35);
      beats.push({ x: jx, y: jy, size: rand(1.1, 2.5), ph: rand(0, TAU), big: i % 5 === 0 });
      minX = Math.min(minX, jx); maxX = Math.max(maxX, jx);
      minY = Math.min(minY, jy); maxY = Math.max(maxY, jy);
    }
    const padX = W * (mobile ? 0.11 : 0.2);
    const padTop = H * (mobile ? 0.10 : 0.11);
    const padBottom = H * (mobile ? 0.25 : 0.22);
    const availW = W - padX * 2;
    const availH = H - padTop - padBottom;
    const scale = Math.min(availW / (maxX - minX), availH / (maxY - minY));
    const cx = W / 2;
    const cy = padTop + availH / 2;
    const midX = (minX + maxX) / 2, midY = (minY + maxY) / 2;
    const pts = beats.map(b => ({
      x: cx + (b.x - midX) * scale,
      y: cy + (b.y - midY) * scale,
      size: b.size + (mobile ? 0.15 : 0.35),
      ph: b.ph,
      big: b.big
    }));

    const bg = [];
    for (let i = 0; i < (mobile ? 55 : 100); i++) {
      bg.push({
        x: Math.random() * W, y: Math.random() * H,
        r: rand(0.5, 1.3), a: rand(0.18, 0.65),
        sp: rand(0.4, 1.5), ph: rand(0, TAU),
        hot: Math.random() < 0.12
      });
    }

    state.constellation = {
      W: W, H: H, pts: pts, bg: bg,
      start: performance.now(),
      duration: 5600,
      raf: 0
    };

    dom.skyVeil.hidden = false;
    // force a reflow so the fade-in transition always starts cleanly
    void dom.skyVeil.offsetWidth;
    dom.skyVeil.classList.add('show');

    state.constellation.raf = requestAnimationFrame(drawConstellation);
  }

  function drawConstellation(now) {
    const st = state.constellation;
    if (!st) return;
    const pal = palette();
    const t = clamp((now - st.start) / st.duration, 0, 1);
    const fadeIn = Math.min(1, t / 0.07);
    const fadeOut = t > 0.86 ? Math.max(0, 1 - (t - 0.86) / 0.14) : 1;
    const fade = fadeIn * fadeOut;
    const prog = clamp((t - 0.045) / 0.44, 0, 1);
    const pts = st.pts;
    const n = pts.length;
    const drawn = prog * n;

    cctx.clearRect(0, 0, st.W, st.H);

    // background stars
    for (const s of st.bg) {
      const tw = REDUCED ? 1 : (0.5 + 0.5 * Math.pow(Math.sin(now * 0.001 * s.sp + s.ph), 2));
      const col = s.hot ? pal.warm : pal.star;
      cctx.fillStyle = 'rgba(' + col.join(',') + ',' + (s.a * tw * fade).toFixed(3) + ')';
      cctx.beginPath();
      cctx.arc(s.x, s.y, s.r, 0, TAU);
      cctx.fill();
    }

    // soft inner warmth once the heart is drawn
    if (prog > 0.75) {
      const inner = (prog - 0.75) / 0.25;
      const cx = st.W / 2, cy = st.H * (st.W < 640 ? 0.425 : 0.45);
      const rad = Math.min(st.W, st.H) * 0.24;
      const glow = cctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      glow.addColorStop(0, 'rgba(255,170,200,' + (0.10 * inner * fade) + ')');
      glow.addColorStop(1, 'rgba(255,170,200,0)');
      cctx.fillStyle = glow;
      cctx.beginPath();
      cctx.arc(cx, cy, rad, 0, TAU);
      cctx.fill();
    }

    // constellation lines
    cctx.lineCap = 'round';
    cctx.lineJoin = 'round';
    cctx.lineWidth = 1;
    for (let i = 0; i < n; i++) {
      const f = clamp(drawn - i, 0, 1);
      if (f <= 0) break;
      const a = pts[i], b = pts[(i + 1) % n];
      const bx = a.x + (b.x - a.x) * f;
      const by = a.y + (b.y - a.y) * f;
      cctx.strokeStyle = 'rgba(' + pal.star.join(',') + ',' + (0.34 * fade).toFixed(3) + ')';
      cctx.beginPath();
      cctx.moveTo(a.x, a.y);
      cctx.lineTo(bx, by);
      cctx.stroke();
    }

    // star nodes
    for (let i = 0; i < n; i++) {
      const a = clamp(drawn - i, 0, 1);
      if (a <= 0) continue;
      const p = pts[i];
      const tw = REDUCED ? 1 : (0.78 + 0.22 * Math.sin(now * 0.002 + p.ph));
      const alpha = a * fade * tw;

      cctx.fillStyle = 'rgba(' + pal.line.join(',') + ',' + (0.11 * alpha).toFixed(3) + ')';
      cctx.beginPath();
      cctx.arc(p.x, p.y, p.size * 4.6, 0, TAU);
      cctx.fill();

      cctx.fillStyle = 'rgba(255,255,255,' + (0.94 * alpha).toFixed(3) + ')';
      cctx.beginPath();
      cctx.arc(p.x, p.y, p.size, 0, TAU);
      cctx.fill();

      if (p.big) {
        const len = p.size * 3.8;
        cctx.strokeStyle = 'rgba(' + pal.star.join(',') + ',' + (0.5 * alpha).toFixed(3) + ')';
        cctx.lineWidth = 0.8;
        cctx.beginPath();
        cctx.moveTo(p.x - len, p.y); cctx.lineTo(p.x + len, p.y);
        cctx.moveTo(p.x, p.y - len); cctx.lineTo(p.x, p.y + len);
        cctx.stroke();
      }
    }

    if (t < 1) {
      st.raf = requestAnimationFrame(drawConstellation);
    } else {
      st.raf = 0;
    }
  }

  function hideConstellation() {
    dom.skyVeil.classList.remove('show');
    if (state.constellation && state.constellation.raf) {
      cancelAnimationFrame(state.constellation.raf);
    }
    state.constellation = null;
    clearTimeout(state.constellationHideTimer);
    state.constellationHideTimer = setTimeout(() => { dom.skyVeil.hidden = true; }, 520);
  }

  // ---------------------------------------------------------------
  // prompt, echo, status, clock
  // ---------------------------------------------------------------
  const PROMPT_CMD = '<span class="p-user">you</span><span class="p-at">@</span><span class="p-host">moon</span><span class="p-dim">:</span><span class="p-path">~</span><span class="sigil">$</span>&nbsp;';
  const PROMPT_DRAFT = '<span class="p-draft">draft</span><span class="p-dim"> › </span><span class="sigil">❯</span>&nbsp;';
  const COARSE = !!(window.matchMedia && window.matchMedia('(hover: none)').matches);

  function setPromptMode(mode) {
    if (mode === 'draft') {
      dom.promptPrefix.innerHTML = PROMPT_DRAFT;
      dom.input.placeholder = 'a few words you haven’t sent…';
      dom.input.setAttribute('aria-label', 'unsent draft');
    } else {
      dom.promptPrefix.innerHTML = PROMPT_CMD;
      dom.input.placeholder = 'type help …';
      dom.input.setAttribute('aria-label', 'terminal command');
    }
  }

  function focusInput(force) {
    if (state.overlayOpen) return;
    if (COARSE && !force) return;
    if (window.getSelection && String(window.getSelection())) return;
    try { dom.input.focus({ preventScroll: true }); } catch (err) { dom.input.focus(); }
  }

  function echoLine(prefixHTML, text, extraCls) {
    const line = document.createElement('div');
    line.className = 'line cmd-echo fade-in' + (extraCls ? ' ' + extraCls : '');
    const pre = document.createElement('span');
    pre.innerHTML = prefixHTML;
    const txt = document.createElement('span');
    txt.className = 'cmd-text';
    txt.textContent = plain(text);
    line.append(pre, txt);
    dom.output.append(line);
    scrollBottom(true);
    return line;
  }
  function echoCommand(raw) { return echoLine(PROMPT_CMD, raw); }
  function echoDraft(raw) { return echoLine(PROMPT_DRAFT, raw); }

  function refreshStatus() {
    dom.statusMode.classList.remove('is-draft', 'is-busy');
    if (state.busy) {
      dom.statusMode.textContent = 'READING';
      dom.statusMode.classList.add('is-busy');
      dom.statusText.textContent = 'typing — press enter or click to skip';
    } else if (state.mode === 'draft') {
      dom.statusMode.textContent = 'DRAFT';
      dom.statusMode.classList.add('is-draft');
      dom.statusText.textContent = 'what would you say, if the wall were thinner?';
    } else {
      dom.statusMode.textContent = 'NORMAL';
      dom.statusText.textContent = DEFAULT_STATUS;
    }
  }

  function updateSectionsStatus() {
    const n = state.visited.size;
    dom.statusSections.textContent = n >= POEM.length ? 'sections 6/6 · full' : `sections ${n}/${POEM.length}`;
  }

  function tickClock() {
    const d = new Date();
    dom.statusClock.textContent = two(d.getHours()) + ':' + two(d.getMinutes());
  }

  // ---------------------------------------------------------------
  // theme
  // ---------------------------------------------------------------
  function applyTheme(name, persist) {
    if (!THEMES[name]) name = 'moonlight';
    state.theme = name;
    root.dataset.theme = name;
    dom.themeLabel.textContent = THEMES[name].label;
    dom.themeBtn.setAttribute('aria-label', `theme: ${name}. click to cycle.`);
    dom.themeBtn.title = `theme: ${name} — ${THEMES[name].blurb}`;
    if (persist !== false) saveState();
    if (REDUCED && SW && SH) drawSky(performance.now(), true);
  }

  function cycleTheme() {
    const i = THEME_ORDER.indexOf(state.theme);
    applyTheme(THEME_ORDER[(i + 1) % THEME_ORDER.length]);
  }

  // ---------------------------------------------------------------
  // ambient sound: a low, breathing pad (off until asked)
  // ---------------------------------------------------------------
  let audio = null;

  function ensureAudio() {
    if (audio) return audio;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      const ctx = new AC();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      const breath = ctx.createGain();
      breath.gain.value = 0.72;
      breath.connect(master);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 560;
      filter.Q.value = 0.4;
      filter.connect(breath);

      const voices = [
        [55.00, 0.140, 'sine', -3],
        [82.41, 0.095, 'sine', 4],
        [110.00, 0.070, 'triangle', -5],
        [164.81, 0.045, 'sine', 3],
        [220.00, 0.022, 'sine', -2],
        [329.63, 0.011, 'sine', 5]
      ];
      for (const v of voices) {
        const osc = ctx.createOscillator();
        osc.type = v[2];
        osc.frequency.value = v[0];
        osc.detune.value = v[3];
        const g = ctx.createGain();
        g.gain.value = v[1];
        osc.connect(g);
        g.connect(filter);
        osc.start();
      }

      // slow breathing of the room
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.065;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.12;
      lfo.connect(lfoGain);
      lfoGain.connect(breath.gain);
      lfo.start();

      audio = { ctx: ctx, master: master };
      return audio;
    } catch (err) {
      return null;
    }
  }

  function updateSoundButton() {
    dom.soundLabel.textContent = state.soundOn ? 'on' : 'off';
    dom.soundBtn.classList.toggle('on', state.soundOn);
    dom.soundBtn.setAttribute('aria-pressed', String(state.soundOn));
    dom.soundBtn.setAttribute('aria-label', state.soundOn ? 'ambient sound is on. click to hush it.' : 'ambient sound is off. click to play a soft pad.');
  }

  function setSound(on) {
    if (on) {
      const a = ensureAudio();
      if (!a) return null;
      if (a.ctx.state === 'suspended') {
        try { a.ctx.resume(); } catch (err) { /* noop */ }
      }
      const t = a.ctx.currentTime;
      a.master.gain.cancelScheduledValues(t);
      a.master.gain.setValueAtTime(Math.max(0.0001, a.master.gain.value), t);
      a.master.gain.linearRampToValueAtTime(0.08, t + 1.5);
      state.soundOn = true;
    } else {
      state.soundOn = false;
      if (audio) {
        const t = audio.ctx.currentTime;
        audio.master.gain.cancelScheduledValues(t);
        audio.master.gain.setValueAtTime(Math.max(0.0001, audio.master.gain.value), t);
        audio.master.gain.linearRampToValueAtTime(0.0001, t + 0.45);
      }
    }
    updateSoundButton();
    return state.soundOn;
  }

  // ---------------------------------------------------------------
  // come closer overlay
  // ---------------------------------------------------------------
  function buildMotes() {
    const count = SW < 640 ? 14 : 26;
    const glyphs = ['✦', '·', '✧', '♡', '⋆', '·', '✧'];
    const colors = ['var(--accent)', 'var(--gold)', 'var(--rose)', 'var(--moon)', 'var(--accent2)'];
    dom.motes.textContent = '';
    for (let i = 0; i < count; i++) {
      const m = document.createElement('span');
      m.className = 'mote';
      m.textContent = glyphs[i % glyphs.length];
      m.style.setProperty('--x', rand(4, 96).toFixed(1) + '%');
      m.style.setProperty('--size', rand(9, 24).toFixed(1) + 'px');
      m.style.setProperty('--dur', rand(7.5, 13).toFixed(2) + 's');
      m.style.setProperty('--delay', rand(0.2, 4.2).toFixed(2) + 's');
      m.style.setProperty('--drift', rand(-70, 70).toFixed(0) + 'px');
      m.style.setProperty('--rot', rand(-140, 140).toFixed(0) + 'deg');
      m.style.setProperty('--c', colors[i % colors.length]);
      dom.motes.append(m);
    }
  }

  function setStageInert(flag) {
    try { dom.stage.inert = flag; } catch (err) { /* older browsers */ }
  }

  function openCloserOverlay() {
    state.overlayOpen = true;
    closerTarget = 1;
    clearTimeout(state.closerArrivedTimer);
    cancelAnimationFrame(state.closerRaf);

    dom.closerVeil.hidden = false;
    dom.closerVeil.classList.remove('open', 'arrived');
    dom.closerVeil.setAttribute('aria-hidden', 'false');
    dom.distanceNum.textContent = '384,400';
    dom.distanceUnit.textContent = 'km between us';
    buildMotes();

    // restart CSS animations cleanly
    void dom.closerVeil.offsetWidth;
    dom.closerVeil.classList.add('open');

    setStageInert(true);
    dom.input.blur();
    try { dom.closerVeil.focus({ preventScroll: true }); } catch (err) { dom.closerVeil.focus(); }

    const start = performance.now();
    const duration = 2800;
    const from = 384400;

    if (REDUCED) {
      dom.distanceNum.textContent = '0';
      dom.distanceUnit.textContent = 'km · you are here';
      dom.closerVeil.classList.add('arrived');
    } else {
      const tick = (now) => {
        if (!state.overlayOpen) return;
        const p = clamp((now - start) / duration, 0, 1);
        const e = 1 - Math.pow(1 - p, 3); // easeOutCubic
        const value = Math.round(from * (1 - e));
        dom.distanceNum.textContent = value.toLocaleString('en-US');
        if (p >= 1) {
          dom.distanceNum.textContent = '0';
          dom.distanceUnit.textContent = 'km · you are here';
          state.closerRaf = 0;
        } else {
          state.closerRaf = requestAnimationFrame(tick);
        }
      };
      state.closerRaf = requestAnimationFrame(tick);
      state.closerArrivedTimer = setTimeout(() => {
        if (!state.overlayOpen) return;
        dom.closerVeil.classList.add('arrived');
        try { dom.closerBack.focus({ preventScroll: true }); } catch (err) { /* noop */ }
      }, 3650);
    }
  }

  function closeCloserOverlay() {
    if (!state.overlayOpen) return;
    state.overlayOpen = false;
    closerTarget = 0;
    cancelAnimationFrame(state.closerRaf);
    clearTimeout(state.closerArrivedTimer);
    dom.closerVeil.classList.remove('open', 'arrived');
    dom.closerVeil.setAttribute('aria-hidden', 'true');
    setStageInert(false);
    const veil = dom.closerVeil;
    setTimeout(() => { if (!state.overlayOpen) veil.hidden = true; }, 480);
    const resolve = state.closerResolve;
    state.closerResolve = null;
    if (resolve) resolve();
  }

  function runCloserOverlay() {
    return new Promise(resolve => {
      state.closerResolve = resolve;
      openCloserOverlay();
    });
  }

  dom.closerBack.addEventListener('click', closeCloserOverlay);
  dom.closerVeil.addEventListener('click', (e) => {
    if (e.target === dom.closerVeil) closeCloserOverlay();
  });
  dom.skyVeil.addEventListener('click', () => {
    if (state.busy) triggerSkip();
  });

  // ---------------------------------------------------------------
  // actions & command plumbing
  // ---------------------------------------------------------------
  function triggerSkip() {
    if (state.busy) state.skip = true;
  }

  function runAction(fn) {
    if (state.busy) return;
    state.busy = true;
    state.skip = false;
    refreshStatus();
    dom.input.setAttribute('aria-busy', 'true');
    Promise.resolve()
      .then(fn)
      .catch(err => {
        appendLine([{ t: 'something in the wall went quiet: ' + (err && err.message ? err.message : err), c: 'c-err' }], 'mt-sm');
      })
      .then(() => {
        state.busy = false;
        state.skip = false;
        dom.input.removeAttribute('aria-busy');
        refreshStatus();
        scrollBottom();
        if (state.pending) {
          const next = state.pending;
          state.pending = null;
          execute(next);
        } else if (!state.overlayOpen) {
          if (state.mode === 'draft') {
            try { dom.input.focus({ preventScroll: true }); } catch (err) { dom.input.focus(); }
          } else {
            focusInput();
          }
        }
      });
  }

  // ---------------------------------------------------------------
  // poem playback
  // ---------------------------------------------------------------
  function findSection(token) {
    let raw = plain(token).trim().toLowerCase().replace(/^\.\//, '').replace(/^["'`]|["'`]$/g, '');
    raw = raw.replace(/\s+/g, ' ');
    const base = raw.split('/').pop();
    const bare = base.replace(/\.txt$/, '');
    for (const sec of POEM) {
      if (sec.file === base || sec.aliases.includes(raw) || sec.aliases.includes(base) || sec.aliases.includes(bare) || sec.title === raw) return sec;
    }
    const partial = POEM.filter(sec => bare.length > 1 && (sec.file.startsWith(bare) || sec.title.startsWith(raw) || sec.file.includes(bare)));
    return partial.length === 1 ? partial[0] : null;
  }

  async function playSection(sec) {
    const staggerMs = 85;
    const settleMs = 580;
    const block = document.createElement('section');
    block.className = 'poem-block fade-in' + (state.skip ? ' instant' : '');

    const head = document.createElement('div');
    head.className = 'poem-head';
    head.innerHTML = `<span class="roman">${sec.roman}</span><span class="poem-title">${sec.title}</span><span class="poem-rule"></span>`;

    const lines = document.createElement('div');
    lines.className = 'poem-lines';
    sec.lines.forEach((text, i) => {
      const p = document.createElement('p');
      p.className = 'poem-line';
      p.textContent = text;
      p.style.setProperty('--i', i);
      if (sec.id === 'ii' && text === 'I called you moon.') p.classList.add('tone-accent');
      if (sec.id === 'v' && text === 'because you want to.') p.classList.add('tone-gold');
      if (sec.id === 'vi' && text === 'come closer.') p.classList.add('tone-rose');
      if (sec.id === 'vi' && text.indexOf('stop calling') !== -1) p.classList.add('tone-gold');
      lines.append(p);
    });

    block.append(head, lines);
    dom.output.append(block);
    if (!state.visited.has(sec.id)) {
      state.visited.add(sec.id);
      updateSectionsStatus();
    }
    scrollBottom();
    await pause(staggerMs * sec.lines.length + settleMs);
  }

  async function cmdAll() {
    await say([{ t: 'the moon has a back', c: 'c-gold c-italic' }, { t: '   ·   all six sections', c: 'c-dim' }], 'mt-sm fade-in', 140);
    for (let i = 0; i < POEM.length; i++) {
      await playSection(POEM[i]);
      if (i < POEM.length - 1) await pause(280);
    }
    await pause(240);
  }

  async function cmdOpen(token) {
    const sec = findSection(token);
    if (!sec) {
      await say([{ t: `open: ‘${plain(token).trim()}’ is not one of the six.`, c: 'c-err' }], 'mt-sm', 60);
      await say([{ t: 'try `ls` to see the files — or `open i` through `open vi`.', c: 'c-dim' }]);
      return;
    }
    await pause(50);
    await playSection(sec);
  }

  // ---------------------------------------------------------------
  // help & readme
  // ---------------------------------------------------------------
  async function cmdHelp() {
    await say([{ t: '  commands', c: 'c-gold c-bold' }], 'mt-sm', 40);
    await say([{ t: '  ' + '─'.repeat(34), c: 'c-dim' }], '', 50);
    const rows = [
      ['all, poem', 'read all six sections'],
      ['open <i–vi>, cat <file>', 'read one section'],
      ['ls [-a]', 'what is on this side of the wall'],
      ['moon [phase]', 'let the moon turn'],
      ['sky', 'connect a few stars'],
      ['write', 'seal a few words in ./unsent'],
      ['letters, burn <n>', 'visit / release what you never sent'],
      ['come closer', 'shorten the distance'],
      ['theme [name]', 'moonlight · ember · phosphor'],
      ['sound', 'toggle the weather of this room'],
      ['weather, ping you', 'small checks on the heart'],
      ['whoami, date, history', 'small facts'],
      ['clear, exit', 'clear the screen / close the lid']
    ];
    for (const r of rows) {
      await say([{ t: '  ' + padEnd(r[0], 25), c: 'c-accent' }, { t: r[1], c: 'c-muted' }], 'help-row', 22);
    }
    await say([{ t: '  ' + '─'.repeat(34), c: 'c-dim' }], 'mt-sm', 40);
    await say([{ t: '  tab completes · ↑ ↓ remember · enter skips the typing', c: 'c-dim' }], '', 35);
    await say([{ t: '  nothing here is a promise. nothing here is a plan.', c: 'c-gold c-italic' }], '', 15);
  }

  async function cmdReadme() {
    await say([{ t: '# moon-term', c: 'c-gold c-bold' }, { t: '   a terminal for the almost-said', c: 'c-dim' }], 'mt-sm', 50);
    await say([{ t: 'built from a poem about the moon, the wall, and the door we didn’t lean on.', c: 'c-muted c-italic' }], '', 100);
    const rows = [
      ['read all', 'the whole poem, slowly'],
      ['open <i–vi>', 'one of the six files'],
      ['moon [phase]', 'let the moon turn'],
      ['sky', 'connect a few stars'],
      ['write', 'seal a few words in ./unsent'],
      ['letters', 'visit what you never sent'],
      ['come closer', 'shorten the distance'],
      ['theme', 'moonlight · ember · phosphor'],
      ['help', 'every command']
    ];
    for (let i = 0; i < rows.length; i++) {
      await say([{ t: '  ' + padEnd(rows[i][0], 18), c: 'c-accent' }, { t: rows[i][1], c: 'c-muted' }], i === 0 ? 'mt' : '', 28);
    }
    await say([{ t: 'nothing here is a promise. nothing here is a plan.', c: 'c-gold c-italic' }], 'mt', 15);
  }

  // ---------------------------------------------------------------
  // ls
  // ---------------------------------------------------------------
  async function cmdLs(args) {
    const tokens = plain(args).trim().toLowerCase().split(/\s+/).filter(Boolean);
    const showHidden = tokens.some(t => t === '-a' || t === '-la' || t === '-al' || t === '-all');
    const target = tokens.find(t => !t.startsWith('-')) || '';
    if (target === 'unsent' || target === 'unsent/' || target === './unsent') {
      await cmdLetters();
      return;
    }
    if (target && target !== '.' && target !== '~') {
      await say([{ t: `ls: cannot access ‘${target}’: no such file or directory`, c: 'c-err' }], 'mt-sm', 10);
      return;
    }
    const width = 21;
    const row = async (name, desc, nameCls, descCls) => {
      await say([{ t: '  ' + padEnd(name, width), c: nameCls || 'c-accent' }, { t: desc, c: descCls || 'c-muted' }], 'ls-row', 38);
    };
    if (showHidden) await row('.script', 'a borrowed story on a glowing screen', 'c-dim', 'c-dim');
    await row('README.md', 'you are here', 'c-gold', 'c-muted');
    for (const sec of POEM) await row(sec.file, sec.note);
    const n = state.letters.length;
    const unsentDesc = n ? `${n} sealed draft${n === 1 ? '' : 's'} — no one has read ${n === 1 ? 'it' : 'them'}` : 'empty — `write` seals a few words';
    await row('unsent/', unsentDesc, 'c-rose', 'c-muted');
    await say([{ t: '  cat <file> to read · `ls -a` shows what is hidden', c: 'c-dim' }], 'mt-sm', 12);
  }

  // ---------------------------------------------------------------
  // moon, sky
  // ---------------------------------------------------------------
  const PHASES = [
    { f: 0.24, name: 'waning crescent', lit: 'a sliver on the right' },
    { f: 0.50, name: 'first quarter', lit: 'half lit, half guess' },
    { f: 0.75, name: 'waxing gibbous', lit: 'almost full — still a back' },
    { f: 1.00, name: 'full', lit: 'all light, and still a back' }
  ];

  function phaseIndexFor(arg) {
    const a = plain(arg).trim().toLowerCase();
    if (!a) {
      const idx = state.moonTurn % PHASES.length;
      state.moonTurn += 1;
      return idx;
    }
    if (a === 'crescent' || a === 'sliver' || a === 'half-moon') return 0;
    if (a === 'half' || a === 'quarter' || a === 'first quarter') return 1;
    if (a === 'gibbous' || a === 'waxing' || a === 'almost') return 2;
    if (a === 'full' || a === 'whole') return 3;
    return -1;
  }

  async function cmdMoon(arg) {
    const idx = phaseIndexFor(arg);
    if (idx < 0) {
      await say([{ t: `moon: unknown phase ‘${plain(arg).trim()}’ — try crescent, half, gibbous, or full.`, c: 'c-err' }], 'mt-sm', 10);
      return;
    }
    const ph = PHASES[idx];
    const cols = SW < 640 ? 34 : 42;
    const wrap = document.createElement('div');
    wrap.className = 'art-wrap fade-in';
    const pre = document.createElement('pre');
    pre.className = 'ascii-moon';
    pre.setAttribute('aria-label', `ASCII drawing of the moon, ${ph.name}`);
    pre.textContent = moonArt(ph.f, cols);
    wrap.append(pre);
    dom.output.append(wrap);
    scrollBottom();
    await pause(360);
    await say([
      { t: 'phase  ', c: 'c-dim' },
      { t: ph.name, c: 'c-accent' },
      { t: `   ·   ${Math.round(ph.f * 100)}% lit   ·   `, c: 'c-dim' },
      { t: ph.lit, c: 'c-muted' }
    ], '', 110);
    await say([{ t: 'I called you moon.', c: 'c-muted c-italic' }], 'mt-sm', 130);
    await say([{ t: 'then I remembered: the moon has a back I had never seen.', c: 'c-gold c-italic' }], '', 15);
  }

  async function cmdSky() {
    await say([{ t: '  connecting stars', c: 'c-accent' }, { t: '  —  stop filling the dark with guesses', c: 'c-dim' }], 'mt-sm', 30);
    if (REDUCED) {
      await say([{ t: '  a heart, assembled from distance.', c: 'c-muted c-italic' }], 'mt-sm', 100);
      await say([{ t: '  look how much light was already there.', c: 'c-gold c-italic' }], '', 15);
      return;
    }
    showConstellation();
    await pause(5600);
    hideConstellation();
    await say([{ t: '  look how much light was already there.', c: 'c-gold c-italic' }], 'mt', 15);
  }

  // ---------------------------------------------------------------
  // theme, sound, small heart checks
  // ---------------------------------------------------------------
  async function cmdTheme(arg) {
    const name = plain(arg).trim().toLowerCase();
    if (!name) {
      const i = THEME_ORDER.indexOf(state.theme);
      const next = THEME_ORDER[(i + 1) % THEME_ORDER.length];
      applyTheme(next);
      await say([{ t: 'theme → ', c: 'c-muted' }, { t: next, c: 'c-accent' }, { t: ' — ' + THEMES[next].blurb, c: 'c-dim' }], 'mt-sm', 15);
      return;
    }
    if (!THEMES[name]) {
      await say([{ t: `theme: ‘${name}’ not found — choose moonlight, ember, or phosphor.`, c: 'c-err' }], 'mt-sm', 15);
      return;
    }
    applyTheme(name);
    await say([{ t: 'theme → ', c: 'c-muted' }, { t: name, c: 'c-accent' }, { t: ' — ' + THEMES[name].blurb, c: 'c-dim' }], 'mt-sm', 15);
  }

  async function cmdSound() {
    const next = !state.soundOn;
    const result = setSound(next);
    if (result === null) {
      await say([{ t: 'sound: this browser has no room for a voice. (Web Audio is unavailable.)', c: 'c-err' }], 'mt-sm', 15);
      return;
    }
    if (result) {
      await say([{ t: 'ambient on', c: 'c-gold' }, { t: ' — a low, breathing pad. use the ♪ button or `sound` to hush it.', c: 'c-muted' }], 'mt-sm', 15);
    } else {
      await say([{ t: 'ambient off.', c: 'c-muted' }, { t: ' the stars are loud enough.', c: 'c-dim' }], 'mt-sm', 15);
    }
  }

  async function cmdWeather() {
    await say([{ t: 'the weather of me', c: 'c-gold' }, { t: '   ·   updated just now', c: 'c-dim' }], 'mt-sm', 50);
    const rows = [
      ['sky', 'mostly clear; one moon too many'],
      ['pressure', 'rising since you spoke first'],
      ['visibility', 'careful with your light'],
      ['risk', 'unchanged by the rooms'],
      ['advice', 'take an umbrella. or come closer.']
    ];
    for (let i = 0; i < rows.length; i++) {
      await say([
        { t: '  ' + padEnd(rows[i][0], 12), c: 'c-dim' },
        { t: rows[i][1], c: i === rows.length - 1 ? 'c-rose c-italic' : 'c-muted' }
      ], '', 42);
    }
  }

  async function cmdPing(target) {
    const t = plain(target).trim().toLowerCase();
    if (!t || t === 'you' || t === 'heart' || t === 'me') {
      await say([{ t: 'PING you (127.0.0.1) 56(84) bytes of data.', c: 'c-muted' }], 'mt-sm', 170);
      const times = ['0.42', '0.47', '0.51', '0.56'];
      for (let i = 0; i < times.length; i++) {
        await say([
          { t: '64 bytes from you: ', c: 'c-muted' },
          { t: `icmp_seq=${i + 1}`, c: 'c-accent' },
          { t: ' ttl=64 time=', c: 'c-muted' },
          { t: times[i] + ' ms', c: 'c-gold' }
        ], '', 180);
      }
      await say([{ t: '--- you ping statistics ---', c: 'c-dim' }], 'mt-sm', 60);
      await say([{ t: '4 packets transmitted, 4 received, ', c: 'c-muted' }, { t: '0% packet loss', c: 'c-ok' }], '', 60);
      await say([{ t: 'rtt min/avg/max = 0.42/0.49/0.56 ms', c: 'c-muted' }], '', 120);
      await say([{ t: 'you were always closer than the moon.', c: 'c-gold c-italic' }], 'mt-sm', 15);
      return;
    }
    if (t === 'moon') {
      await say([{ t: 'PING moon (384,400 km) 56(84) bytes of data.', c: 'c-muted' }], 'mt-sm', 190);
      for (let i = 1; i <= 3; i++) await say([{ t: `Request timeout for icmp_seq ${i}`, c: 'c-dim' }], '', 210);
      await say([{ t: '--- moon ping statistics ---', c: 'c-dim' }], 'mt-sm', 60);
      await say([{ t: '3 packets transmitted, 0 received, 100% packet loss', c: 'c-muted' }], '', 120);
      await say([{ t: 'it is a light over there. not a server.', c: 'c-gold c-italic' }], 'mt-sm', 15);
      return;
    }
    await say([{ t: `ping: unknown host ‘${t}’ — try \`you\` or \`moon\`.`, c: 'c-err' }], 'mt-sm', 10);
  }

  async function cmdSsh(target) {
    const t = plain(target).trim().toLowerCase();
    if (!t) {
      await say([{ t: 'usage: ssh <you|moon|heart>', c: 'c-dim' }], 'mt-sm', 10);
      return;
    }
    if (t === 'you') {
      await say([{ t: 'ssh: connect to host you port 22: Connection refused', c: 'c-err' }], 'mt-sm', 60);
      await say([{ t: 'you have to walk over. that’s the whole poem.', c: 'c-gold c-italic' }], '', 15);
    } else if (t === 'moon') {
      await say([{ t: 'ssh: connect to host moon port 22: No route to host', c: 'c-err' }], 'mt-sm', 60);
      await say([{ t: 'the moon is a light over there. not a promise, not a plan.', c: 'c-gold c-italic' }], '', 15);
    } else if (t === 'heart') {
      await say([{ t: 'connected to /dev/heart. welcome home.', c: 'c-ok' }], 'mt-sm', 60);
      await say([{ t: 'Last login: a while ago — you were missed.', c: 'c-muted c-italic' }], '', 15);
    } else {
      await say([{ t: `ssh: Could not resolve hostname ‘${t}’`, c: 'c-err' }], 'mt-sm', 10);
    }
  }

  async function cmdWhoami() {
    await say([{ t: 'you', c: 'c-gold c-bold' }, { t: '  —  someone who can read almost anyone,', c: 'c-ink' }], 'mt-sm', 80);
    await say([{ t: '        and is learning to put the keys down.', c: 'c-ink' }], '', 15);
  }

  async function cmdDate() {
    const now = new Date();
    const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    await say([{ t: dateStr + ' · ' + two(now.getHours()) + ':' + two(now.getMinutes()), c: 'c-ink' }], 'mt-sm', 70);
    await say([{ t: 'the rooms have changed. the risk stayed.', c: 'c-muted c-italic' }], '', 15);
  }

  async function cmdHistory() {
    if (!state.history.length) {
      await say([{ t: 'nothing yet — you just got here.', c: 'c-dim' }], 'mt-sm', 10);
      return;
    }
    const start = Math.max(0, state.history.length - 14);
    for (let i = start; i < state.history.length; i++) {
      await say([{ t: '  ' + padEnd(String(i + 1), 4), c: 'c-dim' }, { t: state.history[i], c: 'c-ink' }], '', 22);
    }
  }

  async function cmdAbout() {
    await say([{ t: 'moon·term', c: 'c-gold c-bold' }, { t: '  —  a terminal for the almost-said', c: 'c-muted' }], 'mt-sm', 60);
    await say([{ t: 'built from a poem about the moon, the wall, and the door we didn’t lean on.', c: 'c-muted c-italic' }], '', 70);
    await say([{ t: 'no promises. no plans. just a prompt.', c: 'c-dim' }], '', 15);
  }

  async function cmdExit() {
    await say([{ t: 'closing the lid — not the door.', c: 'c-ink' }], 'mt-sm', 230);
    await say([{ t: 'if you ever want to be a person instead,', c: 'c-muted c-italic' }], 'mt-sm', 150);
    await say([{ t: 'you know where the prompt is.', c: 'c-gold' }], '', 15);
  }

  // ---------------------------------------------------------------
  // drafting in ./unsent
  // ---------------------------------------------------------------
  function setInputMode(mode, focusNow) {
    state.mode = mode;
    setPromptMode(mode);
    dom.chips.classList.toggle('is-disabled', mode === 'draft');
    try { dom.chips.inert = (mode === 'draft'); } catch (err) { /* older browsers */ }
    refreshStatus();
    if (focusNow) {
      try { dom.input.focus({ preventScroll: true }); } catch (err) { dom.input.focus(); }
    }
  }

  async function cmdWrite() {
    await say([{ t: 'what would you say, if the wall were thinner?', c: 'c-muted c-italic' }], 'mt-sm', 90);
    setInputMode('draft', true);
  }

  function submitDraft(raw) {
    const text = plain(raw).trim();
    echoDraft(raw);
    if (!text) {
      setInputMode('command', false);
      runAction(async () => {
        await say([{ t: '  (empty page. that’s okay.)', c: 'c-dim' }], 'mt-sm', 15);
      });
      return;
    }
    const now = new Date();
    const stamp = dateStamp(now);
    state.letters.push({ t: text, at: now.toISOString() });
    if (state.letters.length > 40) state.letters = state.letters.slice(-40);
    saveLetters();
    setInputMode('command', false);
    runAction(async () => {
      await say([{ t: '  ✉  ', c: 'c-gold' }, { t: 'sealed.', c: 'c-ink' }], 'mt-sm', 200);
      await say([{ t: '     saved to ', c: 'c-muted' }, { t: `./unsent/${stamp}.txt`, c: 'c-gold' }], '', 75);
      await say([{ t: '     no one has read it.', c: 'c-dim' }], '', 60);
      await say([{ t: `     \`letters\` visits it · \`burn ${state.letters.length}\` lets it go.`, c: 'c-dim' }], '', 15);
    });
  }

  function cancelDraft() {
    if (state.mode !== 'draft') return;
    setInputMode('command', false);
    runAction(async () => {
      await say([{ t: '  (left unsent. it will keep.)', c: 'c-dim' }], 'mt-sm', 15);
    });
  }

  async function cmdLetters() {
    if (!state.letters.length) {
      await say([{ t: '  ./unsent', c: 'c-gold' }, { t: ' is empty.', c: 'c-muted' }], 'mt-sm', 60);
      await say([{ t: '  try `write` — the wall is thinner than it looks.', c: 'c-dim' }], '', 15);
      return;
    }
    const count = state.letters.length;
    await say([{ t: '  ./unsent', c: 'c-gold' }, { t: `   ${count} sealed · no one has read ${count === 1 ? 'it' : 'them'}`, c: 'c-dim' }], 'mt-sm', 60);
    for (let i = 0; i < count; i++) {
      const l = state.letters[i];
      const when = prettyDate(new Date(l.at));
      const short = l.t.length > 64 ? l.t.slice(0, 63) + '…' : l.t;
      await say([
        { t: '  ' + padEnd(String(i + 1) + '.', 4), c: 'c-dim' },
        { t: padEnd(when, 18), c: 'c-dim' },
        { t: '“' + short + '”', c: 'c-ink' }
      ], '', 55);
    }
    await say([{ t: '  `burn <n>` lets one go.', c: 'c-dim' }], 'mt-sm', 15);
  }

  async function cmdBurn(arg) {
    const n = parseInt(plain(arg).trim(), 10);
    if (!Number.isFinite(n) || n < 1 || n > state.letters.length) {
      const msg = state.letters.length ? 'burn: choose a number from `letters`.' : 'burn: there is nothing in ./unsent to let go.';
      await say([{ t: msg, c: 'c-err' }], 'mt-sm', 15);
      return;
    }
    state.letters.splice(n - 1, 1);
    saveLetters();
    const left = state.letters.length;
    await say([{ t: 'let go.', c: 'c-gold' }, { t: left ? `  ${left} left in ./unsent.` : '  ./unsent is empty now.', c: 'c-muted' }], 'mt-sm', 15);
  }

  // ---------------------------------------------------------------
  // come closer (command)
  // ---------------------------------------------------------------
  async function cmdCloser() {
    await say([{ t: 'you move first.', c: 'c-gold c-italic' }], 'mt-sm', 200);
    await say([{ t: 'distance closing…', c: 'c-dim' }], 'mt-sm', 320);
    if (REDUCED) {
      await say([{ t: 'If you ever want to be a person instead, come closer.', c: 'c-rose c-italic' }], 'mt', 200);
    } else {
      await runCloserOverlay();
    }
    await pause(300);
    await say([{ t: 'I will stop calling the distance destiny.', c: 'c-gold' }], 'mt', 240);
    await say([{ t: '(it was only ever a number.)', c: 'c-dim c-italic' }], '', 15);
  }

  // ---------------------------------------------------------------
  // dispatch
  // ---------------------------------------------------------------
  function levenshtein(a, b) {
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;
    let prev = new Array(b.length + 1);
    let curr = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      curr[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      const swap = prev; prev = curr; curr = swap;
    }
    return prev[b.length];
  }

  function suggestCommand(word) {
    const candidates = ['help', 'all', 'poem', 'open', 'read', 'cat', 'ls', 'moon', 'sky', 'write', 'letters', 'burn', 'come closer', 'closer', 'theme', 'sound', 'weather', 'ping', 'ssh', 'whoami', 'date', 'pwd', 'history', 'clear', 'exit', 'about'];
    let best = null, bestD = Infinity;
    for (const c of candidates) {
      const d = levenshtein(word, c);
      if (d < bestD) { bestD = d; best = c; }
    }
    return (best && bestD <= Math.min(2, Math.max(1, Math.floor(word.length / 2)))) ? best : null;
  }

  async function dispatch(raw) {
    const trimmed = raw.trim();
    const rawLower = trimmed.toLowerCase();
    const firstSpace = trimmed.search(/\s/);
    const cmd = (firstSpace === -1 ? trimmed : trimmed.slice(0, firstSpace)).toLowerCase();
    const arg = (firstSpace === -1 ? '' : trimmed.slice(firstSpace + 1)).trim();
    const argLower = arg.toLowerCase();

    // phrases first
    if (/^come\s+closer\b/.test(rawLower) || cmd === 'closer') { await cmdCloser(); return; }
    if (cmd === 'come') {
      await say([{ t: 'did you mean `come closer`?', c: 'c-dim' }], 'mt-sm', 15);
      return;
    }

    switch (cmd) {
      case 'help': case 'man': case '?': case 'commands':
        await cmdHelp(); return;
      case 'about': case 'credits':
        await cmdAbout(); return;
      case 'readme':
        await cmdReadme(); return;
      case 'all': case 'poem':
        await cmdAll(); return;
      case 'read': {
        if (!arg || argLower === 'all' || argLower === 'poem' || argLower === 'everything') { await cmdAll(); return; }
        await cmdOpen(arg); return;
      }
      case 'open':
        if (!arg) {
          await say([{ t: 'open: which one? try `open i` … `open vi` — or `ls` to see them all.', c: 'c-dim' }], 'mt-sm', 15);
          return;
        }
        await cmdOpen(arg); return;
      case 'cat': case 'less': case 'more': {
        if (!arg) {
          await say([{ t: 'cat: missing file — try `ls`, or `open i` through `open vi`.', c: 'c-dim' }], 'mt-sm', 15);
          return;
        }
        const token = arg.replace(/^["'`]|["'`]$/g, '').replace(/^\.\//, '');
        const low = token.toLowerCase();
        if (low === 'readme.md' || low === 'readme') { await cmdReadme(); return; }
        if (low === '.script' || low === 'script') {
          await say([{ t: 'A borrowed story on a glowing screen told me how this was supposed to go,', c: 'c-muted c-italic' }], 'mt-sm', 110);
          await say([{ t: 'so I cast us both before you knew there was a script.', c: 'c-dim c-italic' }], '', 15);
          return;
        }
        await cmdOpen(token); return;
      }
      case 'ls': case 'dir': case 'll':
        await cmdLs(cmd === 'ls' ? arg : '-a ' + arg); return;
      case 'moon':
        await cmdMoon(arg); return;
      case 'sky': case 'stars': case 'constellation':
        await cmdSky(); return;
      case 'write': case 'draft':
        await cmdWrite(); return;
      case 'letters': case 'unsent': case 'inbox':
        await cmdLetters(); return;
      case 'burn': case 'release':
        await cmdBurn(arg); return;
      case 'theme': case 'color': case 'colour':
        await cmdTheme(arg); return;
      case 'sound': case 'music': case 'audio':
        await cmdSound(); return;
      case 'weather':
        await cmdWeather(); return;
      case 'ping':
        await cmdPing(arg); return;
      case 'ssh':
        await cmdSsh(arg); return;
      case 'whoami':
        await cmdWhoami(); return;
      case 'date': case 'time':
        await cmdDate(); return;
      case 'pwd':
        await say([{ t: '/dev/heart', c: 'c-gold' }], 'mt-sm', 70);
        await say([{ t: '(the only directory that matters today.)', c: 'c-dim c-italic' }], '', 15);
        return;
      case 'history':
        await cmdHistory(); return;
      case 'echo':
        await say([{ t: arg, c: 'c-ink' }], 'mt-sm', 15); return;
      case 'clear': case 'cls':
        clearOutput(); return;
      case 'exit': case 'quit': case 'logout': case 'bye':
        await cmdExit(); return;
      case 'cd':
        if (arg === '..' || arg === '../') await say([{ t: 'you can’t leave a poem; it’s already in you.', c: 'c-muted c-italic' }], 'mt-sm', 15);
        else await say([{ t: 'there is nowhere else to be. ', c: 'c-muted' }, { t: '/dev/heart', c: 'c-gold' }, { t: ' is always home.', c: 'c-muted' }], 'mt-sm', 15);
        return;
      case 'sudo':
        if (/rm\s/.test(rawLower) || rawLower === 'sudo rm') {
          await say([{ t: 'nice try. some things are not meant to be deleted.', c: 'c-gold c-italic' }], 'mt-sm', 15);
        } else {
          await say([{ t: 'you already have permission to come closer.', c: 'c-gold c-italic' }], 'mt-sm', 15);
        }
        return;
      case 'rm': case 'rmdir': case 'unlink':
        await say([{ t: 'rm: some things are not meant to be deleted.', c: 'c-muted' }], 'mt-sm', 60);
        await say([{ t: 'if it’s a draft in ./unsent, use `letters` and `burn <n>`.', c: 'c-dim' }], '', 15);
        return;
      case 'love': case 'heart': case 'crush': case 'kiss': case 'hug': case 'romance':
        await say([{ t: `command not found: ${cmd}`, c: 'c-err' }], 'mt-sm', 40);
        await say([{ t: 'did you mean `come closer`?', c: 'c-dim' }], '', 15);
        return;
      case 'hi': case 'hello': case 'hey': case 'hiya':
        await say([{ t: 'hi. ', c: 'c-gold' }, { t: '(a hand, fully raised.)', c: 'c-muted c-italic' }], 'mt-sm', 15);
        return;
      case 'knock':
        await say([{ t: 'it was never locked.', c: 'c-gold c-italic' }], 'mt-sm', 15);
        return;
      case 'wait':
        await say([{ t: 'the rooms changed. the risk stayed.', c: 'c-muted c-italic' }], 'mt-sm', 15);
        return;
      default: {
        await say([{ t: `command not found: ${cmd}`, c: 'c-err' }], 'mt-sm', 40);
        const sug = suggestCommand(cmd);
        if (sug) await say([{ t: `did you mean \`${sug}\`?`, c: 'c-dim' }], '', 15);
        else await say([{ t: 'type `help` to look around — or try `come closer`.', c: 'c-dim' }], '', 15);
      }
    }
  }

  function execute(raw) {
    if (state.overlayOpen) return;
    if (state.busy) {
      if (raw && raw.trim()) state.pending = raw;
      triggerSkip();
      return;
    }
    const trimmed = plain(raw).trim();
    if (!trimmed) return;
    if (state.mode === 'draft') return;
    state.history.push(trimmed);
    if (state.history.length > 80) state.history.shift();
    state.histIndex = -1;
    state.histDraft = '';
    state.tabState = null;
    echoCommand(trimmed);
    dom.input.value = '';
    state.pinned = true;
    runAction(() => dispatch(trimmed));
  }

  // ---------------------------------------------------------------
  // input, history, completion
  // ---------------------------------------------------------------
  const TAB_COMMANDS = ['help', 'all', 'poem', 'open', 'read', 'cat', 'ls', 'moon', 'sky', 'write', 'letters', 'burn', 'come closer', 'theme', 'sound', 'weather', 'ping', 'ssh', 'whoami', 'date', 'pwd', 'history', 'clear', 'exit', 'about'];

  function completeInput() {
    const val = dom.input.value;
    if (!val.trim()) return;
    const trailing = /\s$/.test(val);
    const parts = val.trim().split(/\s+/);
    const printOptions = (options) => {
      appendLine([{ t: '  ' + options.join('   '), c: 'c-dim' }], 'mt-sm fade-in');
    };
    if (parts.length === 1 && !trailing) {
      const prefix = parts[0].toLowerCase();
      const matches = TAB_COMMANDS.filter(c => c.startsWith(prefix));
      if (!matches.length) return;
      if (matches.length === 1) {
        dom.input.value = matches[0] + (matches[0] === 'come closer' ? '' : ' ');
        return;
      }
      printOptions(matches);
      return;
    }
    if (/^(open|cat|read|less|more)\s+/i.test(val)) {
      if (trailing) return;
      const idx = val.lastIndexOf(' ');
      const head = val.slice(0, idx + 1);
      const prefix = val.slice(idx + 1).replace(/^\.\//, '').toLowerCase();
      if (!prefix) return;
      const pool = POEM.map(s => s.file).concat(['README.md', '.script']);
      const matches = pool.filter(f => f.startsWith(prefix));
      if (matches.length === 1) {
        dom.input.value = head + matches[0];
        return;
      }
      if (matches.length > 1) printOptions(matches);
    }
  }

  function historyPrev() {
    if (!state.history.length) return;
    if (state.histIndex === -1) {
      state.histDraft = dom.input.value;
      state.histIndex = state.history.length;
    }
    if (state.histIndex > 0) {
      state.histIndex -= 1;
      dom.input.value = state.history[state.histIndex];
    }
  }

  function historyNext() {
    if (state.histIndex === -1) return;
    state.histIndex += 1;
    if (state.histIndex >= state.history.length) {
      state.histIndex = -1;
      dom.input.value = state.histDraft;
    } else {
      dom.input.value = state.history[state.histIndex];
    }
  }

  dom.input.addEventListener('keydown', (e) => {
    if (state.overlayOpen) return;
    const key = e.key;

    if (key === 'Enter') {
      e.preventDefault();
      const raw = dom.input.value;
      if (state.busy) {
        if (raw.trim()) { state.pending = raw; dom.input.value = ''; }
        triggerSkip();
        return;
      }
      if (state.mode === 'draft') {
        dom.input.value = '';
        submitDraft(raw);
        return;
      }
      if (!raw.trim()) return;
      dom.input.value = '';
      execute(raw);
      return;
    }

    if (key === 'Escape') {
      e.preventDefault();
      if (state.busy) { triggerSkip(); return; }
      if (state.mode === 'draft') { cancelDraft(); return; }
      return;
    }

    if (key === 'Tab') {
      e.preventDefault();
      if (!state.busy && state.mode === 'command') completeInput();
      return;
    }

    if (key === 'ArrowUp') {
      if (!state.busy && state.mode === 'command') { e.preventDefault(); historyPrev(); }
      return;
    }
    if (key === 'ArrowDown') {
      if (!state.busy && state.mode === 'command') { e.preventDefault(); historyNext(); }
      return;
    }

    if (e.ctrlKey && (key === 'l' || key === 'L')) {
      e.preventDefault();
      clearOutput();
      return;
    }
    if (e.ctrlKey && (key === 'c' || key === 'C')) {
      e.preventDefault();
      if (state.busy) { triggerSkip(); return; }
      if (state.mode === 'draft') { cancelDraft(); return; }
      if (dom.input.value) dom.input.value = '';
      return;
    }
  });

  dom.input.addEventListener('input', () => { state.tabState = null; });

  // clicks & buttons
  dom.screen.addEventListener('click', (e) => {
    if (state.overlayOpen) return;
    const interactive = e.target.closest('button, input, a');
    if (state.busy) {
      if (!interactive) triggerSkip();
      return;
    }
    if (!interactive) focusInput();
  });

  dom.chips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip[data-cmd]');
    if (!btn) return;
    const cmd = btn.getAttribute('data-cmd');
    if (state.busy) { state.pending = cmd; triggerSkip(); return; }
    if (state.mode === 'draft') return;
    execute(cmd);
    focusInput();
  });

  dom.soundBtn.addEventListener('click', () => {
    setSound(!state.soundOn);
    focusInput();
  });

  dom.themeBtn.addEventListener('click', () => {
    cycleTheme();
    focusInput();
  });

  dom.closerBtnTop.addEventListener('click', () => {
    const cmd = 'come closer';
    if (state.busy) { state.pending = cmd; triggerSkip(); return; }
    if (state.mode === 'draft') setInputMode('command', false);
    execute(cmd);
    focusInput();
  });

  document.addEventListener('keydown', (e) => {
    if (state.overlayOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closeCloserOverlay(); }
      return;
    }
    if (e.key === 'Escape' && state.busy) triggerSkip();
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeSky();
      if (REDUCED) drawSky(performance.now(), true);
    }, 160);
  });

  // ---------------------------------------------------------------
  // boot
  // ---------------------------------------------------------------
  async function bootSequence() {
    const hero = document.createElement('header');
    hero.className = 'hero fade-in';
    const pre = document.createElement('pre');
    pre.className = 'hero-moon';
    pre.setAttribute('aria-hidden', 'true');
    pre.textContent = moonArt(0.24, SW < 640 ? 30 : 40);
    const text = document.createElement('div');
    text.className = 'hero-text';
    text.innerHTML =
      '<p class="hero-kicker">a terminal for the almost-said</p>' +
      '<h1>moon<span class="dot">·</span><em>term</em></h1>' +
      '<p class="hero-desc">built from a poem about the moon, the wall, and the door we didn’t lean on.</p>';
    hero.append(pre, text);
    dom.output.append(hero);
    scrollBottom(true);

    await pause(240);

    const bootRows = [
      [{ t: '[  ok  ] ', c: 'c-ok' }, { t: 'secure line to ', c: 'c-muted' }, { t: '/dev/heart', c: 'c-gold' }, { t: ' established', c: 'c-muted' }],
      [{ t: '[  ok  ] ', c: 'c-ok' }, { t: 'mounted the other side of the wall', c: 'c-muted' }, { t: '  (read-only)', c: 'c-dim' }],
      [{ t: '[ warn ] ', c: 'c-gold' }, { t: 'weather of you: ', c: 'c-muted' }, { t: 'unknown', c: 'c-ink' }, { t: ' — still guessing', c: 'c-dim' }],
      [{ t: '[  ok  ] ', c: 'c-ok' }, { t: 'borrowed stories found: ', c: 'c-muted' }, { t: '1', c: 'c-accent' }, { t: '  (ignored)', c: 'c-dim' }],
      [{ t: '[  ok  ] ', c: 'c-ok' }, { t: 'moon phase: ', c: 'c-muted' }, { t: 'crescent', c: 'c-accent' }, { t: '  ·  back: ', c: 'c-dim' }, { t: 'unseen', c: 'c-gold' }]
    ];
    for (const row of bootRows) await typeLine(row, 'boot-line', { cps: 104, after: 55 });

    await pause(80);
    await typeLine([{ t: 'there is a wall thin enough to hear a life through.', c: 'c-ink' }], 'boot-quote', { cps: 38, after: 150 });
    await typeLine([{ t: 'this is the terminal on this side of it.', c: 'c-muted' }], 'boot-quote second', { cps: 38, after: 220 });
    await typeLine([
      { t: 'type ', c: 'c-dim' },
      { t: 'help', c: 'c-accent' },
      { t: ' to look around — or just ', c: 'c-dim' },
      { t: 'come closer', c: 'c-rose' },
      { t: '.', c: 'c-dim' }
    ], 'boot-hint', { cps: 72, after: 0 });
  }

  function init() {
    dom.stage = document.querySelector('.stage');
    applyTheme(state.theme, false);
    setPromptMode('command');
    updateSoundButton();
    updateSectionsStatus();
    tickClock();
    setInterval(tickClock, 1000);

    resizeSky();
    if (REDUCED) drawSky(performance.now(), true);
    else requestAnimationFrame(drawSky);

    focusInput();
    runAction(bootSequence);
  }

  init();
})();
