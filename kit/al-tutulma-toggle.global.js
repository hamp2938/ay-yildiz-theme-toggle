/* Al Tutulma — Classic Global Script Build (bundler-free & file:// compatible)
 * Exposes window.AlTutulma = { AL_TUTULMA_THEMES, AlTutulmaToggleElement, registerAlTutulmaToggle, registerTheme }
 */
(function (global) {
  'use strict';
/**
 * Al Tutulma — Customizable Web Component & JS Module
 * Zero dependencies · Shadow DOM isolated · SSR safe · React/Vue/HTML/Electron ready
 *
 * Attributes:
 *   theme          : "al" | "bordo" | "lacivert" | custom registered key (default: "al")
 *   mode           : "light" | "dark"                                     (default: "light")
 *   size           : "xs" | "sm" | "md" | "lg" | number (0.28..1.35)      (default: "sm")
 *   ambient        : "fullscreen" | "contained" | "none"                  (default: "fullscreen")
 *   speed          : "slow" | "normal" | "fast" | number (0.4..2.5)       (default: "normal")
 *   stars          : "true" | "false" (toggle ambient night fireflies)    (default: "true")
 *   star-count     : number (12..120)                                     (default: 60)
 *   petals         : "true" | "false" (toggle centrifugal flying petals)  (default: "true")
 *   fluid          : "true" | "false" (toggle liquid-light permeation)    (default: "true")
 *   spin           : "opposite" | "classic" | "none" (180deg moon roll)   (default: "opposite")
 *   target         : "document" | "none" | CSS selector (e.g. "#app")     (default: "none")
 *   persist        : "true" | custom localStorage key | "false"           (default: off)
 *   reduced-motion : "auto" | "always" | "never"                          (default: "auto")
 *   disabled       : boolean attribute                                    (default: false)
 *   label          : custom aria-label
 *   overlay-z      : z-index for fullscreen ambient canvas                (default: 9998)
 *
 * Events:
 *   "theme-change" -> CustomEvent({ detail: { mode, isDark, theme } })
 *   "change"       -> Event
 */

const BUILTIN_THEMES = {
  al: {
    key: 'al',
    label: 'Al Bayrak',
    grooveDayTop: '#E4DBCD',
    grooveDayBot: '#F3EDE3',
    nightCenter: '#C80D1D',
    nightMid: '#8A0612',
    nightEdge: '#3B0207',
    grooveNightTop: '#330106',
    grooveNightBot: '#7B0713',
    grooveNightLipRgb: [255, 138, 150],
    grooveNightInnerGlowRgb: [224, 24, 46],
    domeNightMidRgb: [245, 237, 239],
    crescentBounceRgb: [226, 194, 199],
    crescentWallTopRgb: [244, 218, 222],
    crescentWallMidRgb: [188, 132, 140],
    crescentWallBotRgb: [118, 32, 42],
    castNightRgb: [30, 0, 4],
    cavityShadowRgb: [16, 0, 2],
    starWallColor: '#D6B0B6',
    starFacetBaseRgb: [238, 232, 235],
    streakOuterRgb: [253, 214, 132],
    streakCoreRgb: [255, 240, 198],
    starTintA: '255, 246, 232',
    starTintB: '253, 214, 132',
    starTintC: '255, 196, 120',
  },
  bordo: {
    key: 'bordo',
    label: 'Bordo',
    grooveDayTop: '#E4DBCD',
    grooveDayBot: '#F3EDE3',
    nightCenter: '#7C0924',
    nightMid: '#480415',
    nightEdge: '#140107',
    grooveNightTop: '#130107',
    grooveNightBot: '#420516',
    grooveNightLipRgb: [236, 134, 168],
    grooveNightInnerGlowRgb: [172, 22, 66],
    domeNightMidRgb: [246, 238, 242],
    crescentBounceRgb: [224, 196, 208],
    crescentWallTopRgb: [242, 218, 228],
    crescentWallMidRgb: [172, 118, 142],
    crescentWallBotRgb: [86, 18, 42],
    castNightRgb: [14, 0, 5],
    cavityShadowRgb: [12, 0, 4],
    starWallColor: '#D4AEC0',
    starFacetBaseRgb: [238, 234, 238],
    streakOuterRgb: [248, 188, 208],
    streakCoreRgb: [255, 238, 244],
    starTintA: '255, 246, 250',
    starTintB: '248, 204, 218',
    starTintC: '253, 216, 166',
  },
  lacivert: {
    key: 'lacivert',
    label: 'Lacivert-Siyah',
    grooveDayTop: '#E4DBCD',
    grooveDayBot: '#F3EDE3',
    nightCenter: '#0E2654',
    nightMid: '#07132E',
    nightEdge: '#02050D',
    grooveNightTop: '#020610',
    grooveNightBot: '#0D1E42',
    grooveNightLipRgb: [142, 194, 255],
    grooveNightInnerGlowRgb: [42, 108, 216],
    domeNightMidRgb: [242, 246, 252],
    crescentBounceRgb: [204, 220, 242],
    crescentWallTopRgb: [224, 236, 252],
    crescentWallMidRgb: [128, 158, 206],
    crescentWallBotRgb: [32, 52, 92],
    castNightRgb: [1, 4, 12],
    cavityShadowRgb: [1, 4, 12],
    starWallColor: '#B2C6E2',
    starFacetBaseRgb: [234, 238, 244],
    streakOuterRgb: [158, 210, 255],
    streakCoreRgb: [236, 246, 255],
    starTintA: '244, 250, 255',
    starTintB: '166, 214, 255',
    starTintC: '198, 226, 255',
  },
};

const AL_TUTULMA_THEMES = { ...BUILTIN_THEMES };

const SIZE_PRESETS = {
  xs: 0.34, // ~35px tall
  sm: 0.44, // ~46px tall (navbar)
  md: 0.62, // ~64px tall (settings / card)
  lg: 0.92, // ~96px tall (hero / showcase)
};

const SPEED_PRESETS = {
  slow: 0.74,
  normal: 1.0,
  fast: 1.48,
};

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutBack = (t) => {
  const c1 = 1.75;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const rgbaLerp = (c1, c2, t, alpha) => {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return alpha === undefined
    ? `rgb(${r},${g},${b})`
    : `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
};

function parseBoolAttr(val, fallback) {
  if (val === null || val === undefined) return fallback;
  const v = String(val).trim().toLowerCase();
  if (v === 'false' || v === '0' || v === 'off' || v === 'no') return false;
  if (v === 'true' || v === '1' || v === 'on' || v === 'yes' || v === '') return true;
  return fallback;
}

function hexToRgb(hex, fallback) {
  if (Array.isArray(hex) && hex.length === 3) return hex.map((n) => clamp(Math.round(n), 0, 255));
  if (typeof hex !== 'string') return fallback;
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (clean.length === 6) {
    const n = parseInt(clean, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fallback;
}

function rgbToHex(rgb) {
  return '#' + rgb.map((n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')).join('');
}

function scaleRgb(rgb, factor) {
  return rgb.map((n) => clamp(Math.round(n * factor), 0, 255));
}

function mixRgb(a, b, t) {
  return [
    clamp(Math.round(lerp(a[0], b[0], t)), 0, 255),
    clamp(Math.round(lerp(a[1], b[1], t)), 0, 255),
    clamp(Math.round(lerp(a[2], b[2], t)), 0, 255),
  ];
}

/**
 * Register a custom night theme palette (partial overrides are cleanly derived from base!).
 * Passing just `nightCenter` and `accentHex` automatically derives groove, vignette, star tint,
 * and crescent bounce lighting for a cohesive 3D result.
 *
 * Example:
 *   registerTheme('zumrut', {
 *     label: 'Zümrüt Gece',
 *     nightCenter: '#0D5E46',
 *     accentHex: '#7BF2C8',
 *   });
 */
const spriteCache = new Map();

function registerTheme(key, partial = {}, baseKey = 'lacivert') {
  if (!key || typeof key !== 'string') return null;
  const base = AL_TUTULMA_THEMES[baseKey] || AL_TUTULMA_THEMES.al;
  const centerRgb = partial.nightCenter ? hexToRgb(partial.nightCenter, null) : null;
  const accentRgb = partial.accentHex
    ? hexToRgb(partial.accentHex, base.grooveNightLipRgb)
    : (partial.grooveNightLipRgb || (centerRgb ? mixRgb(centerRgb, [255, 255, 255], 0.56) : base.grooveNightLipRgb));
  const accentStr = `${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}`;

  const derived = {};
  if (centerRgb) {
    if (!partial.nightMid) derived.nightMid = rgbToHex(scaleRgb(centerRgb, 0.56));
    if (!partial.nightEdge) derived.nightEdge = rgbToHex(scaleRgb(centerRgb, 0.19));
    if (!partial.grooveNightTop) derived.grooveNightTop = rgbToHex(scaleRgb(centerRgb, 0.21));
    if (!partial.grooveNightBot) derived.grooveNightBot = rgbToHex(scaleRgb(centerRgb, 0.68));
    if (!partial.grooveNightInnerGlowRgb) derived.grooveNightInnerGlowRgb = mixRgb(centerRgb, accentRgb, 0.35);
    if (!partial.castNightRgb) derived.castNightRgb = scaleRgb(centerRgb, 0.14);
    if (!partial.cavityShadowRgb) derived.cavityShadowRgb = scaleRgb(centerRgb, 0.11);
    if (!partial.crescentBounceRgb) derived.crescentBounceRgb = mixRgb([238, 240, 244], accentRgb, 0.26);
    if (!partial.crescentWallTopRgb) derived.crescentWallTopRgb = mixRgb([244, 246, 250], accentRgb, 0.20);
    if (!partial.crescentWallMidRgb) derived.crescentWallMidRgb = mixRgb([154, 162, 174], centerRgb, 0.42);
    if (!partial.crescentWallBotRgb) derived.crescentWallBotRgb = scaleRgb(centerRgb, 0.66);
    if (!partial.starWallColor) derived.starWallColor = rgbToHex(mixRgb([204, 210, 218], accentRgb, 0.32));
  }

  const merged = {
    ...base,
    ...derived,
    ...partial,
    key,
    label: partial.label || key,
    grooveNightLipRgb: partial.grooveNightLipRgb || accentRgb,
    grooveNightInnerGlowRgb: partial.grooveNightInnerGlowRgb || derived.grooveNightInnerGlowRgb || accentRgb,
    streakOuterRgb: partial.streakOuterRgb || accentRgb,
    starTintB: partial.starTintB || accentStr,
    starTintC: partial.starTintC || accentStr,
  };
  AL_TUTULMA_THEMES[key] = merged;
  spriteCache.delete(key);

  if (typeof document !== 'undefined') {
    document.querySelectorAll('al-tutulma-toggle').forEach((el) => {
      if (el._themeKey === key && typeof el.setTheme === 'function') {
        el.setTheme(key);
      }
    });
  }
  return merged;
}

function pillPath(c, x, y, w, h, skipBegin = false) {
  const r = h * 0.5;
  if (!skipBegin) c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y);
  c.arc(x + w - r, y + r, r, -Math.PI * 0.5, Math.PI * 0.5);
  c.lineTo(x + r, y + h);
  c.arc(x + r, y + r, r, Math.PI * 0.5, Math.PI * 1.5);
  c.closePath();
}

function strokeSmoothTrail(c, pts) {
  c.beginPath();
  c.moveTo(pts[0].x, pts[0].y);
  if (pts.length === 2) {
    c.lineTo(pts[1].x, pts[1].y);
  } else {
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) * 0.5;
      const my = (pts[i].y + pts[i + 1].y) * 0.5;
      c.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    const last = pts[pts.length - 1];
    c.lineTo(last.x, last.y);
  }
}

function buildStarSprite({ coreR, haloR, ringR, ringAlpha, spikeLen, tintRgb }) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const m = 32;

  const rad = g.createRadialGradient(m, m, 0.3, m, m, haloR);
  rad.addColorStop(0, 'rgba(255,255,255,1)');
  rad.addColorStop(0.20, 'rgba(255,252,248,0.88)');
  rad.addColorStop(0.42, `rgba(${tintRgb},0.38)`);
  rad.addColorStop(0.72, `rgba(${tintRgb},0.10)`);
  rad.addColorStop(1, `rgba(${tintRgb},0)`);
  g.fillStyle = rad;
  g.beginPath();
  g.arc(m, m, haloR, 0, Math.PI * 2);
  g.fill();

  if (ringR > 0 && ringAlpha > 0) {
    g.save();
    g.strokeStyle = `rgba(${tintRgb},${ringAlpha})`;
    g.lineWidth = 1.2;
    g.beginPath();
    g.arc(m, m, ringR, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }

  if (spikeLen > 0) {
    const drawSpike = (angle) => {
      g.save();
      g.translate(m, m);
      g.rotate(angle);
      const lg = g.createLinearGradient(-spikeLen, 0, spikeLen, 0);
      lg.addColorStop(0, `rgba(${tintRgb},0)`);
      lg.addColorStop(0.32, `rgba(${tintRgb},0.36)`);
      lg.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      lg.addColorStop(0.68, `rgba(${tintRgb},0.36)`);
      lg.addColorStop(1, `rgba(${tintRgb},0)`);
      g.strokeStyle = lg;
      g.lineWidth = 1.3;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-spikeLen, 0);
      g.lineTo(spikeLen, 0);
      g.stroke();
      g.restore();
    };
    drawSpike(0);
    drawSpike(Math.PI * 0.5);
  }

  g.fillStyle = '#FFFFFF';
  g.beginPath();
  g.arc(m, m, coreR, 0, Math.PI * 2);
  g.fill();
  return c;
}

function getSpriteBank(themeKey) {
  if (spriteCache.has(themeKey)) return spriteCache.get(themeKey);
  const t = AL_TUTULMA_THEMES[themeKey] || AL_TUTULMA_THEMES.al;
  const bank = {
    warm: buildStarSprite({ coreR: 2.5, haloR: 15, ringR: 11, ringAlpha: 0.18, spikeLen: 12, tintRgb: t.starTintA }),
    accent: buildStarSprite({ coreR: 2.4, haloR: 16, ringR: 12, ringAlpha: 0.22, spikeLen: 11, tintRgb: t.starTintB }),
    hero: buildStarSprite({ coreR: 3.2, haloR: 19, ringR: 15, ringAlpha: 0.26, spikeLen: 24, tintRgb: t.starTintB }),
    micro: buildStarSprite({ coreR: 2.0, haloR: 12, ringR: 8.5, ringAlpha: 0.14, spikeLen: 0, tintRgb: t.starTintC }),
  };
  spriteCache.set(themeKey, bank);
  return bank;
}

const BaseHTMLElement = typeof HTMLElement !== 'undefined' ? HTMLElement : class {};

class AlTutulmaToggleElement extends BaseHTMLElement {
  static get observedAttributes() {
    return [
      'theme', 'mode', 'size', 'ambient', 'speed',
      'stars', 'star-count', 'petals', 'fluid', 'spin',
      'target', 'persist', 'reduced-motion', 'disabled', 'label', 'overlay-z',
    ];
  }

  constructor() {
    super();
    if (typeof document === 'undefined') return;

    this._shadow = this.attachShadow({ mode: 'open' });
    this._shadow.innerHTML = `
      <style>
        :host {
          display: inline-block;
          position: relative;
          vertical-align: middle;
          line-height: 0;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
          transition: opacity 0.2s ease;
        }
        :host([disabled]) {
          opacity: 0.52;
          pointer-events: none;
        }
        .at-root {
          position: relative;
          display: inline-block;
        }
        .at-canvas {
          position: absolute;
          pointer-events: none;
          display: block;
        }
        .at-btn {
          position: relative;
          z-index: 2;
          display: block;
          width: 100%;
          height: 100%;
          border: 0;
          padding: 0;
          margin: 0;
          background: transparent;
          border-radius: 9999px;
          cursor: pointer;
          outline: none;
        }
        .at-btn:disabled {
          cursor: not-allowed;
        }
        .at-btn:focus-visible {
          box-shadow: 0 0 0 2.5px rgba(255, 255, 255, 0.85), 0 0 0 4.5px rgba(200, 13, 29, 0.55);
        }
      </style>
      <div class="at-root">
        <canvas class="at-canvas" aria-hidden="true"></canvas>
        <button class="at-btn" type="button" role="switch" aria-checked="false"></button>
      </div>
    `;

    this._root = this._shadow.querySelector('.at-root');
    this._canvas = this._shadow.querySelector('.at-canvas');
    this._ctx = this._canvas.getContext('2d');
    this._btn = this._shadow.querySelector('.at-btn');

    this._orbBuf = document.createElement('canvas');
    this._orbCtx = this._orbBuf.getContext('2d');
    this._rimBuf = document.createElement('canvas');
    this._rimCtx = this._rimBuf.getContext('2d');
    this._shdBuf = document.createElement('canvas');
    this._shdCtx = this._shdBuf.getContext('2d');
    this._maskBuf = document.createElement('canvas');
    this._maskCtx = this._maskBuf.getContext('2d');

    this._overlay = null;
    this._ovCtx = null;

    // Granular configuration defaults
    this._themeKey = 'al';
    this._theme = AL_TUTULMA_THEMES.al;
    this._ambientMode = 'fullscreen'; // 'fullscreen' | 'contained' | 'none'
    this._targetSpec = 'none';        // 'document' | 'none' | CSS selector
    this._scaleUI = SIZE_PRESETS.sm;
    this._speedMult = 1.0;
    this._starsEnabled = true;
    this._starCount = 60;
    this._petalsBurstEnabled = true;
    this._fluidEnabled = true;
    this._spinMode = 'opposite';      // 'opposite' | 'classic' | 'none'
    this._reducedMotionPref = 'auto'; // 'auto' | 'always' | 'never'
    this._disabled = false;

    this._dpr = 1;
    this._bufCss = 120;
    this._pillW = 109;
    this._pillH = 46;
    this._bleed = 26;
    this._cw = 161;
    this._ch = 98;
    this._cx = 80.5;
    this._cy = 49;
    this._leftX = 48.8;
    this._rightX = 112.2;
    this._starRestX = 92.8;
    this._vw = 1280;
    this._vh = 720;

    this._mode = 'day';
    this._animT = 0;
    this._clockSec = 0;
    this._lastTs = null;
    this._rafId = null;
    this._targetSynced = false;

    this._DAY_ORB_R = 38;
    this._NIGHT_ORB_R = 58;
    this._DUR_TO_NIGHT = 1.28;
    this._DUR_TO_DAY = 1.24;

    this._orbX = 0;
    this._orbStartX = 0;
    this._orbRadius = this._DAY_ORB_R;
    this._orbStartRadius = this._DAY_ORB_R;
    this._orbFill = 1;
    this._orbStartFill = 1;
    this._crescentRot = -Math.PI;
    this._crescentStartRot = -Math.PI;
    this._skyDark = 0;
    this._skyStart = 0;
    this._starSolid = 0;
    this._starStart = 0;
    this._starPulse = 0;
    this._absorbPulse = 0;
    this._rosetteRot = 0;

    this._ptrX = 0;
    this._ptrY = 0;
    this._smoothPtrX = 0;
    this._smoothPtrY = 0;

    this._PETAL_COUNT = 16;
    this._petals = Array.from({ length: this._PETAL_COUNT }, (_, i) => {
      const isPrimary = i % 2 === 0;
      const baseAngle = (i * Math.PI * 2) / this._PETAL_COUNT;
      return {
        i,
        isPrimary,
        baseAngle,
        detached: false,
        x: 0, y: 0, vx: 0, vy: 0,
        angle: baseAngle,
        angVel: 0,
        alpha: 1,
        bloom: 1,
        startBloom: 1,
        detachDelay: (i % 4) * 0.020 + (isPrimary ? 0 : 0.016),
        rebloomDelay: 0.58 + (i / this._PETAL_COUNT) * 0.28,
      };
    });

    this._STAR_ANGLES = [0, 1, 2, 3, 4].map((k) => Math.PI + (k * Math.PI * 2) / 5);
    this._heroShards = Array.from({ length: 5 }, (_, k) => ({
      k,
      vertexAngle: this._STAR_ANGLES[k],
      x: 0, y: 0,
      trail: [],
      sx: 0, sy: 0,
      peakX: 0, peakY: 0,
      ctrlX: 0, ctrlY: 0,
      orbitR: 28,
      orbitTh: this._STAR_ANGLES[k],
      alpha: 0,
    }));

    this._STREAM_COUNT = 9;
    this._fluidStreams = Array.from({ length: this._STREAM_COUNT }, (_, i) => ({
      i,
      spread: ((i / (this._STREAM_COUNT - 1)) - 0.5) * 1.18,
      phase: (i * 1.43) % (Math.PI * 2),
      reach: 30 + (i % 3) * 14,
      curl: (i % 2 === 0 ? 1 : -1) * (0.55 + (i % 3) * 0.24),
    }));

    this._fireflies = [];
    this._rebuildFireflies(60);
    this._sparks = [];

    this._onClick = (e) => {
      e.stopPropagation();
      if (!this._disabled) this.toggle();
    };
    this._onPointerMove = (e) => {
      if (!this._vw || !this._vh) return;
      this._ptrX = clamp((e.clientX / this._vw - 0.5) * 2, -1, 1);
      this._ptrY = clamp((e.clientY / this._vh - 0.5) * 2, -1, 1);
    };
    this._onPointerLeave = () => {
      this._ptrX = 0;
      this._ptrY = 0;
    };
    this._onResize = () => this._resizeOverlay();
    this._frameBound = (ts) => this._frame(ts);
  }

  // Public JS properties
  get theme() { return this._themeKey; }
  set theme(val) { this.setTheme(val); }

  get mode() { return this._mode === 'night' || this._mode === 'toNight' ? 'dark' : 'light'; }
  set mode(val) { this.setMode(val, { animate: true }); }

  get checked() { return this.mode === 'dark'; }
  set checked(val) { this.setMode(val ? 'dark' : 'light', { animate: true }); }

  get disabled() { return this._disabled; }
  set disabled(val) {
    this._disabled = Boolean(val);
    this._btn.disabled = this._disabled;
    if (this._disabled) this.setAttribute('disabled', '');
    else this.removeAttribute('disabled');
  }

  connectedCallback() {
    this._syncFromAttributes(true);
    this._btn.addEventListener('click', this._onClick);
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    window.addEventListener('pointerleave', this._onPointerLeave);
    window.addEventListener('resize', this._onResize, { passive: true });

    const persistKey = this._getPersistKey();
    if (persistKey) {
      try {
        const saved = window.localStorage.getItem(persistKey);
        if (saved === 'dark' || saved === 'light') {
          this.setMode(saved, { animate: false, silent: true });
        }
      } catch (_) {}
    }

    this._applyLayout();
    this._ensureOverlay();
    this._applyTargetState(this.mode);
    this._startLoop();
  }

  disconnectedCallback() {
    this.destroy();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (oldVal === newVal || !this.isConnected) return;
    switch (name) {
      case 'theme':
        this.setTheme(newVal);
        break;
      case 'mode': {
        const want = newVal === 'dark' ? 'dark' : 'light';
        if (want !== this.mode) this.setMode(want, { animate: true, silent: true });
        break;
      }
      case 'size':
        this._parseSize(newVal);
        this._applyLayout();
        break;
      case 'ambient':
        this._ambientMode = this._normalizeAmbient(newVal);
        this._ensureOverlay();
        break;
      case 'speed':
        this._parseSpeed(newVal);
        break;
      case 'stars':
        this._starsEnabled = parseBoolAttr(newVal, true);
        if (!this._starsEnabled) {
          for (const f of this._fireflies) { f.alpha = 0; f.inFlight = false; f.trail.length = 0; }
        } else if (this._mode === 'night' && this._ambientMode === 'fullscreen') {
          this._scatterNightFireflies();
        }
        break;
      case 'star-count': {
        const count = clamp(parseInt(newVal, 10) || 60, 12, 120);
        if (count !== this._starCount) {
          this._rebuildFireflies(count);
          if (this._mode === 'night' && this._starsEnabled && this._ambientMode === 'fullscreen') {
            this._scatterNightFireflies();
          }
        }
        break;
      }
      case 'petals':
        this._petalsBurstEnabled = parseBoolAttr(newVal, true);
        break;
      case 'fluid':
        this._fluidEnabled = parseBoolAttr(newVal, true);
        break;
      case 'spin':
        this._spinMode = this._normalizeSpin(newVal);
        if (this._mode === 'day') this._crescentRot = this._getDayRestRot();
        break;
      case 'target':
        this._targetSpec = newVal || 'none';
        this._applyTargetState(this.mode);
        break;
      case 'reduced-motion':
        this._reducedMotionPref = this._normalizeReducedMotion(newVal);
        break;
      case 'disabled':
        this._disabled = newVal !== null && newVal !== 'false';
        this._btn.disabled = this._disabled;
        break;
      case 'label':
        this._updateAriaLabel();
        break;
      case 'overlay-z':
        if (this._overlay) this._overlay.style.zIndex = newVal || '9998';
        break;
    }
  }

  destroy() {
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this._btn.removeEventListener('click', this._onClick);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerleave', this._onPointerLeave);
    window.removeEventListener('resize', this._onResize);
    if (this._overlay && this._overlay.parentNode) {
      this._overlay.parentNode.removeChild(this._overlay);
    }
    this._overlay = null;
    this._ovCtx = null;
  }

  setTheme(key) {
    const k = AL_TUTULMA_THEMES[key] ? key : 'al';
    this._themeKey = k;
    this._theme = AL_TUTULMA_THEMES[k];
    if (this.getAttribute('theme') !== k) this.setAttribute('theme', k);
    this._updateAriaLabel();
    this._applyTargetState(this.mode);
  }

  setMode(nextMode, { animate = true, silent = false } = {}) {
    const wantDark = nextMode === 'dark' || nextMode === true;
    const reduced = this._shouldReduceMotion();

    if (!animate || reduced) {
      this._mode = wantDark ? 'night' : 'day';
      this._animT = 0;
      this._orbX = wantDark ? this._leftX : this._rightX;
      this._orbRadius = wantDark ? this._NIGHT_ORB_R : this._DAY_ORB_R;
      this._orbFill = wantDark ? 0 : 1;
      this._crescentRot = wantDark ? 0 : this._getDayRestRot();
      this._skyDark = wantDark ? 1 : 0;
      this._starSolid = wantDark ? 1 : 0;
      this._starPulse = 0;
      this._absorbPulse = 0;
      this._sparks.length = 0;
      for (const p of this._petals) {
        p.detached = false;
        p.bloom = wantDark ? 0 : 1;
      }
      for (const h of this._heroShards) h.alpha = 0;
      if (wantDark && this._starsEnabled && this._ambientMode === 'fullscreen') {
        this._scatterNightFireflies();
      } else {
        for (const f of this._fireflies) {
          f.inFlight = false;
          f.alpha = 0;
          f.trail.length = 0;
        }
      }
      this._btn.setAttribute('aria-checked', wantDark ? 'true' : 'false');
      this._persistMode(wantDark ? 'dark' : 'light');
      this._applyTargetState(wantDark ? 'dark' : 'light');
      if (!silent) this._emitChange(wantDark);
      return;
    }

    if (wantDark) this._startDayToNight(silent);
    else this._startNightToDay(silent);
  }

  toggle() {
    if (this._disabled) return;
    if (this._mode === 'day' || this._mode === 'toDay') this.setMode('dark', { animate: true });
    else this.setMode('light', { animate: true });
  }

  // -------------------------------------------------------------
  // Internal Config & Layout
  // -------------------------------------------------------------
  _syncFromAttributes(initial) {
    const t = this.getAttribute('theme');
    this._themeKey = AL_TUTULMA_THEMES[t] ? t : 'al';
    this._theme = AL_TUTULMA_THEMES[this._themeKey];
    this._parseSize(this.getAttribute('size') || 'sm');
    this._parseSpeed(this.getAttribute('speed') || 'normal');
    this._ambientMode = this._normalizeAmbient(this.getAttribute('ambient') || 'fullscreen');
    this._starsEnabled = parseBoolAttr(this.getAttribute('stars'), true);
    const sc = clamp(parseInt(this.getAttribute('star-count'), 10) || 60, 12, 120);
    if (sc !== this._starCount) this._rebuildFireflies(sc);
    this._petalsBurstEnabled = parseBoolAttr(this.getAttribute('petals'), true);
    this._fluidEnabled = parseBoolAttr(this.getAttribute('fluid'), true);
    this._spinMode = this._normalizeSpin(this.getAttribute('spin') || 'opposite');
    this._targetSpec = this.getAttribute('target') || 'none';
    this._reducedMotionPref = this._normalizeReducedMotion(this.getAttribute('reduced-motion') || 'auto');
    this._disabled = this.hasAttribute('disabled') && this.getAttribute('disabled') !== 'false';
    this._btn.disabled = this._disabled;
    this._updateAriaLabel();

    if (initial) {
      if (this.getAttribute('mode') === 'dark') {
        this._mode = 'night';
        this._orbRadius = this._NIGHT_ORB_R;
        this._orbFill = 0;
        this._crescentRot = 0;
        this._skyDark = 1;
        this._starSolid = 1;
        this._btn.setAttribute('aria-checked', 'true');
        for (const p of this._petals) p.bloom = 0;
      } else {
        this._crescentRot = this._getDayRestRot();
      }
    }
  }

  _rebuildFireflies(count) {
    this._starCount = count;
    this._fireflies = Array.from({ length: count }, (_, i) => {
      const roll = (i * 19) % 100;
      let kind, size, depth, accent = false;
      if (roll < 14) {
        kind = 'hero';
        size = 20 + (i % 3) * 2.6;
        depth = 1.12;
        accent = true;
      } else if (roll < 48) {
        kind = 'warm';
        size = 13.5 + (i % 4) * 1.7;
        depth = 0.92;
      } else if (roll < 74) {
        kind = 'accent';
        size = 13 + (i % 3) * 1.9;
        depth = 0.84;
        accent = true;
      } else {
        kind = 'micro';
        size = 8.5 + (i % 4) * 1.3;
        depth = 0.56;
        accent = true;
      }
      return {
        x: 0, y: 0, vx: 0, vy: 0,
        sx: 0, sy: 0, tx: 0, ty: 0,
        m0x: 0, m0y: 0, m1x: 0, m1y: 0,
        r0: 0, th0: 0, swirlTurn: 0,
        trail: [],
        heading: Math.random() * Math.PI * 2,
        depth,
        personalSpeed: (4.8 + Math.random() * 5.6) * depth,
        turnFreq: 0.26 + Math.random() * 0.38,
        turnPhase: Math.random() * Math.PI * 2,
        delay: 0,
        flightDur: 0.65,
        startAlpha: 0,
        alpha: 0,
        inFlight: false,
        spawnedFromSun: false,
        spawnLocalAngle: 0,
        kind,
        size,
        accent,
        phase: Math.random() * Math.PI * 2,
        tw1: 0.95 + Math.random() * 1.35,
        tw2: 2.0 + Math.random() * 1.8,
      };
    });
  }

  _parseSize(val) {
    if (SIZE_PRESETS[val]) {
      this._scaleUI = SIZE_PRESETS[val];
    } else {
      const n = parseFloat(val);
      this._scaleUI = Number.isFinite(n) ? clamp(n, 0.28, 1.35) : SIZE_PRESETS.sm;
    }
  }

  _parseSpeed(val) {
    if (SPEED_PRESETS[val]) {
      this._speedMult = SPEED_PRESETS[val];
    } else {
      const n = parseFloat(val);
      this._speedMult = Number.isFinite(n) ? clamp(n, 0.4, 2.5) : 1.0;
    }
  }

  _normalizeAmbient(val) {
    return val === 'none' || val === 'contained' || val === 'fullscreen' ? val : 'fullscreen';
  }

  _normalizeSpin(val) {
    return val === 'none' || val === 'classic' || val === 'opposite' ? val : 'opposite';
  }

  _normalizeReducedMotion(val) {
    return val === 'always' || val === 'never' || val === 'auto' ? val : 'auto';
  }

  _getDayRestRot() {
    if (this._spinMode === 'none') return 0;
    if (this._spinMode === 'classic') return Math.PI;
    return -Math.PI; // 'opposite': sweeps bottom on Day->Night, top on Night->Day
  }

  _getPersistKey() {
    const p = this.getAttribute('persist');
    if (!p || p === 'false') return null;
    return p === 'true' || p === '' ? 'al-tutulma-mode' : p;
  }

  _persistMode(m) {
    const key = this._getPersistKey();
    if (!key) return;
    try { window.localStorage.setItem(key, m); } catch (_) {}
  }

  _shouldReduceMotion() {
    if (this._reducedMotionPref === 'always') return true;
    if (this._reducedMotionPref === 'never') return false;
    return (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  _updateAriaLabel() {
    const custom = this.getAttribute('label');
    this._btn.setAttribute(
      'aria-label',
      custom || `Gündüz Akkor Güneş ve ${this._theme.label} gece modu geçişi`
    );
  }

  _resolveTargetElement() {
    if (typeof document === 'undefined' || !this._targetSpec || this._targetSpec === 'none') return null;
    if (this._targetSpec === 'document') return document.documentElement;
    try {
      return document.querySelector(this._targetSpec);
    } catch (_) {
      return null;
    }
  }

  _applyTargetState(modeStr) {
    const el = this._resolveTargetElement();
    if (!el) return;
    el.dataset.theme = modeStr;
    el.dataset.alTutulma = this._themeKey;
    el.classList.toggle('dark', modeStr === 'dark');
  }

  _emitChange(isDark) {
    const modeStr = isDark ? 'dark' : 'light';
    this.dispatchEvent(new CustomEvent('theme-change', {
      detail: { mode: modeStr, isDark, theme: this._themeKey },
      bubbles: true,
      composed: true,
    }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  _applyLayout() {
    const s = this._scaleUI;
    this._dpr = Math.min(window.devicePixelRatio || 1, 2);
    this._pillW = Math.round(248 * s);
    this._pillH = Math.round(104 * s);
    this._bleed = Math.ceil(46 * s + 14);
    this._cw = this._pillW + this._bleed * 2;
    this._ch = this._pillH + this._bleed * 2;
    this._cx = this._cw * 0.5;
    this._cy = this._ch * 0.5;
    this._leftX = this._cx - 72 * s;
    this._rightX = this._cx + 72 * s;
    this._starRestX = this._leftX + 100 * s;

    this._root.style.width = `${this._pillW}px`;
    this._root.style.height = `${this._pillH}px`;
    this._canvas.style.left = `${-this._bleed}px`;
    this._canvas.style.top = `${-this._bleed}px`;
    this._canvas.style.width = `${this._cw}px`;
    this._canvas.style.height = `${this._ch}px`;
    this._canvas.width = Math.round(this._cw * this._dpr);
    this._canvas.height = Math.round(this._ch * this._dpr);

    this._bufCss = Math.ceil(Math.max(110, 188 * s));
    const bw = Math.round(this._bufCss * this._dpr);
    this._orbBuf.width = this._rimBuf.width = this._shdBuf.width = this._maskBuf.width = bw;
    this._orbBuf.height = this._rimBuf.height = this._shdBuf.height = this._maskBuf.height = bw;

    if (this._mode === 'day') this._orbX = this._rightX;
    else if (this._mode === 'night') this._orbX = this._leftX;
  }

  _ensureOverlay() {
    if (this._ambientMode === 'fullscreen') {
      if (!this._overlay && document.body) {
        const ov = document.createElement('canvas');
        ov.setAttribute('aria-hidden', 'true');
        ov.dataset.alTutulmaOverlay = 'true';
        Object.assign(ov.style, {
          position: 'fixed',
          inset: '0',
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: this.getAttribute('overlay-z') || '9998',
          display: 'block',
        });
        document.body.appendChild(ov);
        this._overlay = ov;
        this._ovCtx = ov.getContext('2d');
      }
      this._resizeOverlay();
      if (this._mode === 'night' && this._starsEnabled) {
        this._scatterNightFireflies();
      }
    } else if (this._overlay) {
      if (this._overlay.parentNode) this._overlay.parentNode.removeChild(this._overlay);
      this._overlay = null;
      this._ovCtx = null;
    }
  }

  _scatterNightFireflies() {
    const targets = this._generateScatteredSky();
    for (let i = 0; i < this._fireflies.length; i++) {
      const f = this._fireflies[i];
      f.x = targets[i].x;
      f.y = targets[i].y;
      f.alpha = 0.82;
      f.inFlight = false;
      f.trail.length = 0;
    }
  }

  _resizeOverlay() {
    this._dpr = Math.min(window.devicePixelRatio || 1, 2);
    this._vw = Math.max(1, window.innerWidth);
    this._vh = Math.max(1, window.innerHeight);
    if (!this._overlay) return;
    this._overlay.width = Math.round(this._vw * this._dpr);
    this._overlay.height = Math.round(this._vh * this._dpr);
  }

  _getViewportOffset() {
    const rect = this._root.getBoundingClientRect();
    return {
      ox: rect.left - this._bleed,
      oy: rect.top - this._bleed,
    };
  }

  _getOverscan() {
    return { ox: Math.max(this._vw * 0.16, 70), oy: Math.max(this._vh * 0.18, 60) };
  }

  _sampleFireflyFlow(x, y, t, depth) {
    const W = Math.max(1, this._vw);
    const H = Math.max(1, this._vh);
    const nx = (x / W) * Math.PI * 2.0;
    const ny = (y / H) * Math.PI * 1.8;
    const vx =
      Math.cos(ny + t * 0.22) * Math.sin(nx * 0.85 - t * 0.16) * 11.5 +
      Math.cos(ny * 1.6 - nx * 0.5 + t * 0.28) * 6.5 +
      Math.sin(t * 0.14 + ny * 0.5) * 3.8;
    const vy =
      -Math.sin(ny + t * 0.22) * Math.cos(nx * 0.85 - t * 0.16) * 9.8 +
      Math.sin(nx * 1.5 + ny * 0.5 - t * 0.25) * 6.5 +
      Math.cos(t * 0.12 + nx * 0.5) * 3.2;
    return { vx: vx * depth, vy: vy * depth };
  }

  _generateScatteredSky() {
    const count = this._fireflies.length;
    const cols = Math.max(4, Math.ceil(Math.sqrt(count * (this._vw / Math.max(1, this._vh)))));
    const rows = Math.max(3, Math.ceil(count / cols));
    const total = cols * rows;
    const order = Array.from({ length: total }, (_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    const { ox, oy } = this._getOverscan();
    const cellW = (this._vw + ox * 2) / cols;
    const cellH = (this._vh + oy * 2) / rows;
    return Array.from({ length: count }, (_, i) => {
      const idx = order[i];
      return {
        x: -ox + ((idx % cols) + 0.14 + Math.random() * 0.72) * cellW,
        y: -oy + (Math.floor(idx / cols) + 0.14 + Math.random() * 0.72) * cellH,
      };
    });
  }

  _getBayWorld(off) {
    const R = this._orbRadius * this._scaleUI;
    return {
      x: off.ox + this._orbX + Math.cos(this._crescentRot) * R * 0.28,
      y: off.oy + this._cy + Math.sin(this._crescentRot) * R * 0.28,
    };
  }

  // -------------------------------------------------------------
  // Transitions
  // -------------------------------------------------------------
  _startDayToNight(silent) {
    this._mode = 'toNight';
    this._animT = 0;
    this._targetSynced = false;
    this._btn.setAttribute('aria-checked', 'true');
    this._persistMode('dark');
    if (!silent) this._emitChange(true);

    const s = this._scaleUI;
    const off = this._getViewportOffset();
    const useOv = this._ambientMode === 'fullscreen' && !!this._ovCtx;
    const baseOx = useOv ? off.ox : 0;
    const baseOy = useOv ? off.oy : 0;
    const orbWX = baseOx + this._orbX;
    const orbWY = baseOy + this._cy;
    const starWX = baseOx + this._starRestX;

    this._orbStartX = this._orbX;
    this._orbStartRadius = this._orbRadius;
    this._orbStartFill = this._orbFill;

    if (this._spinMode === 'none') {
      this._crescentRot = 0;
    } else if (this._orbFill > 0.96) {
      this._crescentRot = this._getDayRestRot();
    } else if (this._spinMode === 'opposite' && this._crescentRot > Math.PI * 0.65) {
      this._crescentRot -= Math.PI * 2;
    }
    this._crescentStartRot = this._crescentRot;
    this._skyStart = this._skyDark;
    this._starStart = this._starSolid;
    this._starPulse = 0;
    this._absorbPulse = 0;

    for (let i = 0; i < this._PETAL_COUNT; i++) {
      const p = this._petals[i];
      if (!this._petalsBurstEnabled) {
        p.detached = false;
        p.startBloom = clamp(p.bloom, 0, 1);
        continue;
      }
      const worldAngle = p.baseAngle + this._rosetteRot;
      const rootR = (p.isPrimary ? 28 : 26) * s;
      p.x = orbWX + Math.cos(worldAngle) * rootR;
      p.y = orbWY + Math.sin(worldAngle) * rootR;
      p.angle = worldAngle;
      const speed = (290 + Math.random() * 250) * s;
      const tangent = (i % 2 === 0 ? 1 : -1) * 0.34;
      p.vx = Math.cos(worldAngle + tangent) * speed + (100 + Math.random() * 80) * s;
      p.vy = Math.sin(worldAngle + tangent) * speed;
      p.angVel = (i % 2 === 0 ? 1 : -1) * (4.4 + Math.random() * 5.0);
      p.startBloom = clamp(p.bloom, 0.15, 1);
      p.alpha = p.startBloom;
      p.detached = true;
    }

    for (let k = 0; k < 5; k++) {
      const h = this._heroShards[k];
      const a = h.vertexAngle;
      const mouthOffset = ((k - 2) / 2) * 0.72;
      const spawnAng = this._crescentRot + mouthOffset;
      h.sx = orbWX + Math.cos(spawnAng) * 26 * s;
      h.sy = orbWY + Math.sin(spawnAng) * 26 * s;
      const flingDist = (useOv ? (115 + (k % 2) * 28) : (48 + (k % 2) * 14)) * s;
      const flingAngle = a + 0.58;
      h.peakX = starWX + Math.cos(flingAngle) * flingDist;
      h.peakY = orbWY + Math.sin(flingAngle) * flingDist * 0.86;
      h.ctrlX = starWX + Math.cos(a + 1.08) * (flingDist * 1.12);
      h.ctrlY = orbWY + Math.sin(a + 1.08) * (flingDist * 0.94);
      h.x = h.sx;
      h.y = h.sy;
      h.trail.length = 0;
      h.alpha = 1;
    }

    if (useOv && this._starsEnabled) {
      const targets = this._generateScatteredSky();
      const count = this._fireflies.length;
      for (let i = 0; i < count; i++) {
        const f = this._fireflies[i];
        const fresh = f.alpha < 0.05 && !f.inFlight;
        f.delay = 0.08 + (i / count) * 0.30;
        f.flightDur = 0.74 + (i % 5) * 0.032;

        if (fresh) {
          f.spawnedFromSun = true;
          f.spawnLocalAngle = ((i % 13) / 12 - 0.5) * 1.50;
          const ang = this._crescentRot + f.spawnLocalAngle;
          const r = (18 + (i % 5) * 5) * s;
          f.sx = orbWX + Math.cos(ang) * r;
          f.sy = orbWY + Math.sin(ang) * r;
          f.x = f.sx;
          f.y = f.sy;
          f.vx = 0;
          f.vy = 0;
          f.startAlpha = 0;
          f.trail.length = 0;
        } else {
          f.spawnedFromSun = false;
          f.sx = f.x;
          f.sy = f.y;
          f.startAlpha = f.alpha;
        }

        f.tx = targets[i].x;
        f.ty = targets[i].y;
        const dx = f.tx - f.sx;
        const dy = f.ty - f.sy;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;
        const side = i % 2 === 0 ? 1 : -1;

        f.heading = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.1;
        const tArrive = this._clockSec + (f.delay + f.flightDur) / this._speedMult;
        const flow = this._sampleFireflyFlow(f.tx, f.ty, tArrive, f.depth);
        const endVx = flow.vx + Math.cos(f.heading) * f.personalSpeed;
        const endVy = flow.vy + Math.sin(f.heading) * f.personalSpeed;

        const curveAmp = Math.min(len * 0.36, 76);
        f.m0x = dx * 1.25 + nx * side * curveAmp;
        f.m0y = dy * 1.25 + ny * side * curveAmp;
        f.m1x = endVx * f.flightDur;
        f.m1y = endVy * f.flightDur;
        f.inFlight = true;
      }
    }
  }

  _startNightToDay(silent) {
    const wasFormingStar = this._mode === 'toNight' && this._starSolid < 0.35;
    this._mode = 'toDay';
    this._animT = 0;
    this._targetSynced = false;
    this._btn.setAttribute('aria-checked', 'false');
    this._persistMode('light');
    if (!silent) this._emitChange(false);

    const s = this._scaleUI;
    const off = this._getViewportOffset();
    const useOv = this._ambientMode === 'fullscreen' && !!this._ovCtx;
    const baseOx = useOv ? off.ox : 0;
    const baseOy = useOv ? off.oy : 0;
    const bay = useOv
      ? this._getBayWorld(off)
      : {
          x: this._orbX + Math.cos(this._crescentRot) * this._orbRadius * s * 0.28,
          y: this._cy + Math.sin(this._crescentRot) * this._orbRadius * s * 0.28,
        };
    const starWX = baseOx + this._starRestX;
    const starWY = baseOy + this._cy;

    this._orbStartX = this._orbX;
    this._orbStartRadius = this._orbRadius;
    this._orbStartFill = this._orbFill;
    if (this._spinMode === 'none') {
      this._crescentRot = 0;
    } else if (this._crescentRot < -Math.PI * 0.65) {
      this._crescentRot += Math.PI * 2;
    }
    this._crescentStartRot = this._crescentRot;
    this._skyStart = this._skyDark;
    this._starStart = this._starSolid;
    this._starPulse = 0;
    this._absorbPulse = 0;

    for (let i = 0; i < this._PETAL_COUNT; i++) {
      const p = this._petals[i];
      p.detached = false;
      p.bloom = 0;
      p.alpha = 1;
    }

    for (let k = 0; k < 5; k++) {
      const h = this._heroShards[k];
      if (!wasFormingStar) {
        const a = h.vertexAngle;
        h.x = starWX + Math.cos(a) * 19 * s;
        h.y = starWY + Math.sin(a) * 19 * s;
      }
      h.orbitR = Math.max(12 * s, Math.hypot(h.x - bay.x, h.y - bay.y));
      h.orbitTh = Math.atan2(h.y - bay.y, h.x - bay.x);
      h.trail.length = 0;
      h.alpha = 1;
    }

    if (useOv && this._starsEnabled) {
      const maxDiag = Math.hypot(this._vw, this._vh) || 900;
      for (let i = 0; i < this._fireflies.length; i++) {
        const f = this._fireflies[i];
        const dx = f.x - bay.x;
        const dy = f.y - bay.y;
        f.r0 = Math.hypot(dx, dy);
        f.th0 = Math.atan2(dy, dx);
        const rNorm = clamp(f.r0 / (maxDiag * 0.68), 0, 1);
        f.delay = (1 - rNorm) * 0.08;
        f.flightDur = 0.56 + rNorm * 0.16;
        f.swirlTurn = Math.PI * (1.22 + rNorm * 0.68);
        f.startAlpha = Math.max(f.alpha, 0.72);
        f.trail.length = 0;
        f.inFlight = true;
        f.spawnedFromSun = false;
      }
    }
  }

  // -------------------------------------------------------------
  // Rendering Helpers
  // -------------------------------------------------------------
  _drawNeumorphicGroove(c) {
    const s = this._scaleUI;
    const dpr = this._dpr;
    const T = this._theme;
    const gx = this._cx - this._pillW * 0.5;
    const gy = this._cy - this._pillH * 0.5;
    const d = this._skyDark;

    c.save();
    pillPath(c, gx, gy, this._pillW, this._pillH);
    c.strokeStyle = rgbaLerp([255, 253, 248], T.grooveNightLipRgb, d, lerp(0.86, 0.28, d));
    c.lineWidth = Math.max(1.0, 1.8 * s);
    c.shadowColor = rgbaLerp([255, 253, 248], T.grooveNightLipRgb, d, lerp(0.70, 0.20, d));
    c.shadowBlur = 4 * s * dpr;
    c.shadowOffsetX = 1.4 * s * dpr;
    c.shadowOffsetY = 2.0 * s * dpr;
    c.stroke();
    c.restore();

    c.save();
    pillPath(c, gx, gy, this._pillW, this._pillH);
    c.clip();

    const dayG = c.createLinearGradient(0, gy, 0, gy + this._pillH);
    dayG.addColorStop(0, T.grooveDayTop);
    dayG.addColorStop(1, T.grooveDayBot);
    c.fillStyle = dayG;
    c.fillRect(gx - 2, gy - 2, this._pillW + 4, this._pillH + 4);

    if (d > 0.005) {
      c.globalAlpha = d;
      const nightG = c.createLinearGradient(0, gy, 0, gy + this._pillH);
      nightG.addColorStop(0, T.grooveNightTop);
      nightG.addColorStop(1, T.grooveNightBot);
      c.fillStyle = nightG;
      c.fillRect(gx - 2, gy - 2, this._pillW + 4, this._pillH + 4);
      c.globalAlpha = 1;
    }

    const dayGlowA = 0.42 * (1 - d);
    const nightGlowA = 0.24 * d;
    if (dayGlowA > 0.01) {
      const wallGlow = c.createRadialGradient(this._orbX, this._cy, 2, this._orbX, this._cy, this._pillH * 0.96);
      wallGlow.addColorStop(0, `rgba(255, 242, 200, ${dayGlowA.toFixed(3)})`);
      wallGlow.addColorStop(1, 'rgba(255, 242, 200, 0)');
      c.fillStyle = wallGlow;
      c.fillRect(gx, gy, this._pillW, this._pillH);
    }
    if (nightGlowA > 0.01) {
      const nGlow = c.createRadialGradient(this._orbX, this._cy, 2, this._orbX, this._cy, this._pillH * 1.0);
      const gRgb = T.grooveNightInnerGlowRgb;
      const tRgb = T.crescentWallTopRgb;
      nGlow.addColorStop(0, `rgba(${tRgb[0]},${tRgb[1]},${tRgb[2]},${nightGlowA.toFixed(3)})`);
      nGlow.addColorStop(0.55, `rgba(${gRgb[0]},${gRgb[1]},${gRgb[2]},${(0.22 * d).toFixed(3)})`);
      nGlow.addColorStop(1, `rgba(${gRgb[0]},${gRgb[1]},${gRgb[2]},0)`);
      c.fillStyle = nGlow;
      c.fillRect(gx, gy, this._pillW, this._pillH);
    }

    const pad = 0.6;
    const m = Math.ceil(60 * s + 24);
    c.save();
    c.beginPath();
    c.rect(gx - m, gy - m, this._pillW + m * 2, this._pillH + m * 2);
    pillPath(c, gx - pad, gy - pad, this._pillW + pad * 2, this._pillH + pad * 2, true);
    c.shadowColor = rgbaLerp([118, 98, 76], T.cavityShadowRgb, d, lerp(0.46, 0.90, d));
    c.shadowBlur = 18 * s * dpr;
    c.shadowOffsetX = (4.5 - this._smoothPtrX * 1.6) * s * dpr;
    c.shadowOffsetY = (9.5 - this._smoothPtrY * 1.6) * s * dpr;
    c.fillStyle = '#000000';
    c.fill('evenodd');
    c.restore();

    c.save();
    c.beginPath();
    c.rect(gx - m, gy - m, this._pillW + m * 2, this._pillH + m * 2);
    pillPath(c, gx - pad, gy - pad, this._pillW + pad * 2, this._pillH + pad * 2, true);
    c.shadowColor = rgbaLerp([96, 78, 58], T.cavityShadowRgb, d, lerp(0.30, 0.74, d));
    c.shadowBlur = 6.5 * s * dpr;
    c.shadowOffsetX = 1.8 * s * dpr;
    c.shadowOffsetY = 3.5 * s * dpr;
    c.fillStyle = '#000000';
    c.fill('evenodd');
    c.restore();

    c.save();
    c.beginPath();
    c.rect(gx - m, gy - m, this._pillW + m * 2, this._pillH + m * 2);
    pillPath(c, gx - pad, gy - pad, this._pillW + pad * 2, this._pillH + pad * 2, true);
    c.shadowColor = rgbaLerp([255, 253, 248], T.grooveNightLipRgb, d, lerp(0.92, 0.30, d));
    c.shadowBlur = 10 * s * dpr;
    c.shadowOffsetX = -3.0 * s * dpr;
    c.shadowOffsetY = -5.0 * s * dpr;
    c.fillStyle = '#FFFFFF';
    c.fill('evenodd');
    c.restore();

    c.restore();
  }

  _drawSingleFacetedPetal(c, x, y, angle, length, width, isPrimary, alpha) {
    if (alpha <= 0.01 || length <= 0.8) return;
    const s = this._scaleUI;
    const dpr = this._dpr;
    const T = this._theme;

    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.globalAlpha = alpha;
    c.shadowColor = rgbaLerp([96, 74, 48], T.castNightRgb, this._skyDark, lerp(0.28, 0.46, this._skyDark));
    c.shadowBlur = 8 * s * dpr;
    c.shadowOffsetX = (3.4 - this._smoothPtrX * 1.8) * s * dpr;
    c.shadowOffsetY = (6.4 - this._smoothPtrY * 1.8) * s * dpr;
    c.beginPath();
    c.moveTo(length * 0.06, 0);
    c.lineTo(length * 0.38, -width * 0.44);
    c.lineTo(length * 0.94, 0);
    c.lineTo(length * 0.38, width * 0.44);
    c.closePath();
    c.fillStyle = '#E8D5AE';
    c.fill();
    c.restore();

    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.globalAlpha = alpha;

    const gTop = c.createLinearGradient(0, -width * 0.5, length, 0);
    if (isPrimary) {
      gTop.addColorStop(0, '#FFFFFF');
      gTop.addColorStop(0.55, '#FFF8DF');
      gTop.addColorStop(1, '#FDE08B');
    } else {
      gTop.addColorStop(0, '#FFFDF7');
      gTop.addColorStop(0.60, '#FEF0C4');
      gTop.addColorStop(1, '#F5C768');
    }
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(length * 0.38, -width * 0.52);
    c.lineTo(length, 0);
    c.closePath();
    c.fillStyle = gTop;
    c.fill();

    const gBot = c.createLinearGradient(0, width * 0.5, length, 0);
    if (isPrimary) {
      gBot.addColorStop(0, '#F5DEB0');
      gBot.addColorStop(0.55, '#E6BA62');
      gBot.addColorStop(1, '#CC8E2C');
    } else {
      gBot.addColorStop(0, '#EED29E');
      gBot.addColorStop(0.60, '#DAA447');
      gBot.addColorStop(1, '#BE7E23');
    }
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(length, 0);
    c.lineTo(length * 0.38, width * 0.52);
    c.closePath();
    c.fillStyle = gBot;
    c.fill();

    c.strokeStyle = 'rgba(255, 255, 255, 0.82)';
    c.lineWidth = Math.max(0.65, 0.85 * s);
    c.beginPath();
    c.moveTo(2 * s, 0);
    c.lineTo(length * 0.94, 0);
    c.stroke();

    c.restore();
  }

  _drawAttachedPetals(c) {
    const s = this._scaleUI;
    for (let pass = 0; pass < 2; pass++) {
      const wantPrimary = pass === 1;
      for (let i = 0; i < this._PETAL_COUNT; i++) {
        const p = this._petals[i];
        if (p.isPrimary !== wantPrimary || p.detached || p.bloom <= 0.01) continue;
        const angle = p.baseAngle + this._rosetteRot;
        const rootR = (p.isPrimary ? 28 : 26) * s;
        const len = (p.isPrimary ? 40 : 32) * s * p.bloom;
        const wid = (p.isPrimary ? 16 : 13) * s * clamp(p.bloom, 0, 1.15);
        const px = this._orbX + Math.cos(angle) * rootR;
        const py = this._cy + Math.sin(angle) * rootR;
        this._drawSingleFacetedPetal(c, px, py, angle, len, wid, p.isPrimary, clamp(p.bloom, 0, 1));
      }
    }
  }

  _drawFlyingPetals(c) {
    const s = this._scaleUI;
    for (let pass = 0; pass < 2; pass++) {
      const wantPrimary = pass === 1;
      for (let i = 0; i < this._PETAL_COUNT; i++) {
        const p = this._petals[i];
        if (p.isPrimary !== wantPrimary || !p.detached || p.alpha <= 0.02) continue;
        const len = (p.isPrimary ? 36 : 28) * s * (0.45 + 0.55 * p.alpha);
        const wid = (p.isPrimary ? 14.5 : 11.5) * s * (0.45 + 0.55 * p.alpha);
        this._drawSingleFacetedPetal(c, p.x, p.y, p.angle, len, wid, p.isPrimary, p.alpha);
      }
    }
  }

  _buildMeniscusPoints(R, fill, isFilling) {
    const s = this._scaleUI;
    const xFront = lerp(-R * 0.62, R * 1.08, fill);
    const waveEnv = this._fluidEnabled ? Math.sin(clamp(fill, 0, 1) * Math.PI) : 0;
    const waveAmp = 3.8 * s * waveEnv;
    const dirSign = isFilling ? 1 : -1;
    const steps = 26;
    const yTop = -R * 1.06;
    const yBot = R * 1.06;
    const pts = [];
    for (let k = 0; k <= steps; k++) {
      const y = lerp(yTop, yBot, k / steps);
      const yNorm = y / R;
      const bowl = (yNorm * yNorm) * 11.5 * s * waveEnv;
      const w1 = Math.sin(y * (0.13 / Math.max(0.35, s)) + this._clockSec * 12.5 * dirSign) * waveAmp;
      const w2 = Math.cos(y * (0.23 / Math.max(0.35, s)) - this._clockSec * 8.2 * dirSign) * (waveAmp * 0.45);
      pts.push([xFront + bowl + w1 + w2, y]);
    }
    return { pts, xFront, waveEnv, yTop, yBot };
  }

  _buildUnifiedVoidMask(R, rCut, rot, meniscus, fill) {
    const bm = this._bufCss * 0.5;
    const mc = this._maskCtx;
    mc.setTransform(this._dpr, 0, 0, this._dpr, 0, 0);
    mc.clearRect(0, 0, this._bufCss, this._bufCss);

    mc.save();
    mc.translate(bm, bm);
    mc.rotate(rot);

    if (!this._fluidEnabled) {
      // Classic geometric eclipse cutout slide when fluid="false"
      const dist = lerp(R * 0.25, R * 1.94, easeInOutCubic(fill));
      mc.beginPath();
      mc.arc(dist, 0, rCut, 0, Math.PI * 2);
      mc.fillStyle = '#000000';
      mc.fill();
      mc.restore();
      return;
    }

    mc.beginPath();
    mc.arc(R * 0.25, 0, rCut, 0, Math.PI * 2);
    mc.clip();

    const { pts, yTop, yBot } = meniscus;
    mc.beginPath();
    mc.moveTo(R * 1.5, yTop);
    mc.lineTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) mc.lineTo(pts[i][0], pts[i][1]);
    mc.lineTo(R * 1.5, yBot);
    mc.closePath();
    mc.fillStyle = '#000000';
    mc.fill();
    mc.restore();
  }

  _drawFluidTendrils(c, meniscus, fill) {
    if (!this._fluidEnabled) return;
    const { xFront, waveEnv } = meniscus;
    if (waveEnv <= 0.04) return;
    const s = this._scaleUI;
    const T = this._theme;
    const R = this._orbRadius * s;
    const isFilling = this._mode === 'toDay';
    const cosR = Math.cos(this._crescentRot);
    const sinR = Math.sin(this._crescentRot);
    const tx = -sinR;
    const ty = cosR;
    const anchorX = clamp(xFront, -R * 0.45, R * 0.85);
    const warmBlend = clamp(fill, 0, 1);

    c.save();
    for (let i = 0; i < this._STREAM_COUNT; i++) {
      const st = this._fluidStreams[i];
      const yOff = st.spread * R * 0.44;
      const ax = this._orbX + cosR * anchorX + tx * yOff;
      const ay = this._cy + sinR * anchorX + ty * yOff;

      const reach = (st.reach + 16 * Math.sin(this._clockSec * 4.5 + st.phase)) * s * (0.35 + 0.65 * waveEnv);
      const outAng = this._crescentRot + st.spread * 0.55 + (isFilling ? 0.52 : -0.40) * st.curl;
      const bx = ax + Math.cos(outAng) * reach;
      const by = ay + Math.sin(outAng) * reach;

      const midAng = outAng + (isFilling ? 0.80 : -0.60) * st.curl;
      const cpx = ax + Math.cos(midAng) * (reach * 0.56);
      const cpy = ay + Math.sin(midAng) * (reach * 0.56);

      const lg = c.createLinearGradient(ax, ay, bx, by);
      lg.addColorStop(0, rgbaLerp(T.streakCoreRgb, [255, 252, 238], warmBlend, 0.56 * waveEnv));
      lg.addColorStop(0.45, rgbaLerp(T.streakOuterRgb, [255, 232, 166], warmBlend, 0.32 * waveEnv));
      lg.addColorStop(1, rgbaLerp(T.streakOuterRgb, [253, 214, 132], warmBlend, 0));

      c.beginPath();
      c.moveTo(ax, ay);
      c.quadraticCurveTo(cpx, cpy, bx, by);
      c.strokeStyle = lg;
      c.lineWidth = Math.max(0.85, 1.25 * s);
      c.lineCap = 'round';
      c.stroke();
    }
    c.restore();
  }

  _drawEclipsed3DOrb(c) {
    const s = this._scaleUI;
    const dpr = this._dpr;
    const T = this._theme;
    const R = this._orbRadius * s;
    const fill = clamp(this._orbFill, 0, 1);
    const e = 1 - fill;
    const bm = this._bufCss * 0.5;
    const rCut = R * 0.80;
    const isFilling = this._mode === 'toDay';
    const meniscus = this._buildMeniscusPoints(R, fill, isFilling);
    const hasVoid = fill < 0.996;

    if (hasVoid) {
      this._buildUnifiedVoidMask(R, rCut, this._crescentRot, meniscus, fill);
    }

    const oc = this._orbCtx;
    oc.setTransform(dpr, 0, 0, dpr, 0, 0);
    oc.clearRect(0, 0, this._bufCss, this._bufCss);

    const hlX = bm - R * 0.34 - this._smoothPtrX * 3 * s;
    const hlY = bm - R * 0.36 - this._smoothPtrY * 3 * s;
    const domeG = oc.createRadialGradient(hlX, hlY, R * 0.06, bm, bm, R * 1.06);
    domeG.addColorStop(0, '#FFFFFF');
    domeG.addColorStop(0.45, rgbaLerp([255, 251, 240], [255, 255, 255], e));
    domeG.addColorStop(0.80, rgbaLerp([246, 227, 186], T.domeNightMidRgb, e));
    domeG.addColorStop(1, rgbaLerp([227, 190, 120], T.crescentBounceRgb, e));

    oc.fillStyle = domeG;
    oc.beginPath();
    oc.arc(bm, bm, R, 0, Math.PI * 2);
    oc.fill();

    if (e < 0.72) {
      const ringA = (1 - smoothstep(0.05, 0.72, e)) * 0.48;
      oc.strokeStyle = `rgba(218, 174, 92, ${ringA.toFixed(3)})`;
      oc.lineWidth = Math.max(0.75, 1.15 * s);
      oc.beginPath();
      oc.arc(bm, bm, R * 0.72, 0, Math.PI * 2);
      oc.stroke();
    }

    oc.strokeStyle = 'rgba(255, 255, 255, 0.94)';
    oc.lineWidth = Math.max(0.9, 1.6 * s);
    oc.beginPath();
    oc.arc(bm, bm, Math.max(1, R - 1.0 * s), Math.PI * 0.88, Math.PI * 1.68);
    oc.stroke();

    if (hasVoid) {
      oc.save();
      oc.globalCompositeOperation = 'destination-out';
      oc.drawImage(this._maskBuf, 0, 0, this._bufCss, this._bufCss);
      oc.restore();
    }

    const { pts, xFront, waveEnv } = meniscus;
    if (this._fluidEnabled && waveEnv > 0.015) {
      oc.save();
      oc.globalCompositeOperation = 'source-atop';
      oc.translate(bm, bm);
      oc.rotate(this._crescentRot);

      const mx = clamp(xFront, -R * 0.55, R * 0.95);
      const wash = oc.createRadialGradient(mx, 0, R * 0.04, mx - R * 0.25, 0, R * 1.48);
      wash.addColorStop(0, rgbaLerp(T.streakCoreRgb, [255, 252, 232], fill, 0.72 * waveEnv));
      wash.addColorStop(0.38, rgbaLerp(T.streakOuterRgb, [255, 234, 168], fill, 0.40 * waveEnv));
      wash.addColorStop(0.76, rgbaLerp(T.streakOuterRgb, [253, 214, 132], fill, 0.16 * waveEnv));
      wash.addColorStop(1, rgbaLerp(T.streakOuterRgb, [253, 214, 132], fill, 0));
      oc.fillStyle = wash;
      oc.fillRect(-R * 1.2, -R * 1.2, R * 2.4, R * 2.4);

      const dirSign = isFilling ? 1 : -1;
      const swirlBase = this._clockSec * 5.2 * dirSign;
      for (let k = 0; k < 3; k++) {
        const a0 = swirlBase + (k * Math.PI * 2) / 3;
        const sr = R * (0.34 + k * 0.16);
        oc.strokeStyle = rgbaLerp(T.streakCoreRgb, [255, 248, 218], fill, 0.34 * waveEnv);
        oc.lineWidth = Math.max(0.85, 1.6 * s);
        oc.lineCap = 'round';
        oc.beginPath();
        oc.arc(mx * 0.35, 0, sr, a0, a0 + Math.PI * 0.72);
        oc.stroke();
      }

      oc.beginPath();
      oc.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) oc.lineTo(pts[i][0], pts[i][1]);
      oc.strokeStyle = rgbaLerp(T.streakOuterRgb, [255, 224, 132], fill, 0.52 * waveEnv);
      oc.lineWidth = Math.max(2.6, 6.5 * s);
      oc.lineCap = 'round';
      oc.stroke();

      oc.strokeStyle = `rgba(255, 255, 255, ${(0.92 * waveEnv).toFixed(3)})`;
      oc.lineWidth = Math.max(1.0, 2.0 * s);
      oc.stroke();
      oc.restore();
    }

    const rc = this._rimCtx;
    rc.setTransform(dpr, 0, 0, dpr, 0, 0);
    rc.clearRect(0, 0, this._bufCss, this._bufCss);
    const rimG = rc.createLinearGradient(bm - R, bm - R, bm + R, bm + R);
    rimG.addColorStop(0, rgbaLerp([238, 212, 156], T.crescentWallTopRgb, e));
    rimG.addColorStop(0.55, rgbaLerp([202, 150, 62], T.crescentWallMidRgb, e));
    rimG.addColorStop(1, rgbaLerp([146, 96, 24], T.crescentWallBotRgb, e));
    rc.fillStyle = rimG;
    rc.beginPath();
    rc.arc(bm, bm, R, 0, Math.PI * 2);
    rc.fill();
    if (hasVoid) {
      rc.save();
      rc.globalCompositeOperation = 'destination-out';
      rc.drawImage(this._maskBuf, 0, 0, this._bufCss, this._bufCss);
      rc.restore();
    }

    const sc = this._shdCtx;
    sc.setTransform(dpr, 0, 0, dpr, 0, 0);
    sc.clearRect(0, 0, this._bufCss, this._bufCss);
    sc.fillStyle = rgbaLerp([212, 188, 146], T.crescentWallBotRgb, e);
    sc.beginPath();
    sc.arc(bm, bm, Math.max(1, R - 1.1 * s), 0, Math.PI * 2);
    sc.fill();
    if (hasVoid) {
      sc.save();
      sc.globalCompositeOperation = 'destination-out';
      sc.drawImage(this._maskBuf, 0, 0, this._bufCss, this._bufCss);
      sc.restore();
    }

    const drawX = this._orbX - bm;
    const drawY = this._cy - bm;
    const shdOffX = (5.0 - this._smoothPtrX * 3.0) * s;
    const shdOffY = (10.5 - this._smoothPtrY * 3.0) * s;

    c.save();
    c.shadowColor = rgbaLerp([94, 72, 46], T.castNightRgb, this._skyDark, lerp(0.34, 0.65, this._skyDark));
    c.shadowBlur = 15 * s * dpr;
    c.shadowOffsetX = shdOffX * dpr;
    c.shadowOffsetY = shdOffY * dpr;
    c.drawImage(this._shdBuf, drawX, drawY, this._bufCss, this._bufCss);
    c.restore();

    c.drawImage(this._rimBuf, drawX + 2.8 * s, drawY + 4.4 * s, this._bufCss, this._bufCss);
    c.drawImage(this._rimBuf, drawX + 1.4 * s, drawY + 2.2 * s, this._bufCss, this._bufCss);

    c.save();
    const haloBoost = 0.14 * waveEnv;
    c.shadowColor = rgbaLerp([255, 224, 140], [255, 255, 255], e * (1 - waveEnv * 0.5), lerp(0.60, 0.74, e) + haloBoost);
    c.shadowBlur = (lerp(15, 13, e) + 4 * waveEnv) * s * dpr;
    c.drawImage(this._orbBuf, drawX, drawY, this._bufCss, this._bufCss);
    c.restore();

    this._drawFluidTendrils(c, meniscus, fill);

    if (this._absorbPulse > 0.01) {
      c.save();
      const rg = c.createRadialGradient(
        this._orbX, this._cy, R * 0.25,
        this._orbX, this._cy, R * (1.25 + 0.55 * (1 - this._absorbPulse))
      );
      rg.addColorStop(0, `rgba(255, 255, 255, ${(0.55 * this._absorbPulse).toFixed(3)})`);
      rg.addColorStop(0.55, `rgba(255, 232, 160, ${(0.32 * this._absorbPulse).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(255, 232, 160, 0)');
      c.fillStyle = rg;
      c.beginPath();
      c.arc(this._orbX, this._cy, R * 1.8, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }

  _draw3DTurkishStar(c, x, y, radius, alpha, scaleMult) {
    if (alpha <= 0.01 || scaleMult <= 0.01) return;
    const s = this._scaleUI;
    const dpr = this._dpr;
    const T = this._theme;
    const R = radius * scaleMult;
    const r = R * 0.382;
    const outer = [];
    const inner = [];

    for (let k = 0; k < 5; k++) {
      const ao = Math.PI + (k * Math.PI * 2) / 5;
      const ai = ao + Math.PI / 5;
      outer.push([x + Math.cos(ao) * R, y + Math.sin(ao) * R]);
      inner.push([x + Math.cos(ai) * r, y + Math.sin(ai) * r]);
    }

    const traceStar = (ox, oy, insetScale = 1) => {
      c.beginPath();
      for (let k = 0; k < 5; k++) {
        const pO = outer[k], pI = inner[k];
        const ox0 = x + (pO[0] - x) * insetScale + ox;
        const oy0 = y + (pO[1] - y) * insetScale + oy;
        const ix0 = x + (pI[0] - x) * insetScale + ox;
        const iy0 = y + (pI[1] - y) * insetScale + oy;
        if (k === 0) c.moveTo(ox0, oy0);
        else c.lineTo(ox0, oy0);
        c.lineTo(ix0, iy0);
      }
      c.closePath();
    };

    c.save();
    c.globalAlpha = alpha;

    c.save();
    const cRgb = T.castNightRgb;
    c.shadowColor = `rgba(${cRgb[0]},${cRgb[1]},${cRgb[2]},0.65)`;
    c.shadowBlur = 11 * s * dpr;
    c.shadowOffsetX = (3.2 - this._smoothPtrX * 1.8) * s * dpr;
    c.shadowOffsetY = (6.8 - this._smoothPtrY * 1.8) * s * dpr;
    traceStar(0, 0, 0.92);
    c.fillStyle = T.starWallColor;
    c.fill();
    c.restore();

    traceStar(1.6 * s, 2.7 * s, 1);
    c.fillStyle = T.starWallColor;
    c.fill();

    c.save();
    c.shadowColor = 'rgba(255, 255, 255, 0.85)';
    c.shadowBlur = 11 * s * dpr;
    traceStar(0, 0, 1);
    c.fillStyle = '#FFFFFF';
    c.fill();
    c.restore();

    const lx = -0.5, ly = -0.68, lz = 0.54;
    const apexZ = R * 0.34;
    const fb = T.starFacetBaseRgb;
    const drawFacet = (p1, p2) => {
      const ux = p1[0] - x, uy = p1[1] - y, uz = -apexZ;
      const vx = p2[0] - x, vy = p2[1] - y, vz = -apexZ;
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const len = Math.hypot(nx, ny, nz) || 1;
      const ndotl = clamp((nx * lx + ny * ly + nz * lz) / len, 0, 1);
      const shade = 0.48 + 0.52 * ndotl;
      const rC = Math.round(lerp(fb[0], 255, shade));
      const gC = Math.round(lerp(fb[1], 255, shade));
      const bC = Math.round(lerp(fb[2], 255, shade));

      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(p1[0], p1[1]);
      c.lineTo(p2[0], p2[1]);
      c.closePath();
      c.fillStyle = `rgb(${rC},${gC},${bC})`;
      c.fill();
    };

    for (let k = 0; k < 5; k++) {
      drawFacet(inner[(k + 4) % 5], outer[k]);
      drawFacet(outer[k], inner[k]);
    }
    c.restore();
  }

  _drawHeroShards(c, starTargetX, starTargetY) {
    const s = this._scaleUI;
    const T = this._theme;
    const bank = getSpriteBank(this._themeKey);
    const warmBlend = clamp(this._orbFill, 0, 1);

    for (let k = 0; k < 5; k++) {
      const h = this._heroShards[k];
      if (h.alpha <= 0.02) continue;

      if (h.trail.length >= 2) {
        const first = h.trail[0];
        const last = h.trail[h.trail.length - 1];
        const lg = c.createLinearGradient(first.x, first.y, last.x, last.y);
        lg.addColorStop(0, rgbaLerp(T.streakOuterRgb, [253, 214, 132], warmBlend, 0));
        lg.addColorStop(0.55, rgbaLerp(T.streakCoreRgb, [255, 240, 198], warmBlend, 0.66 * h.alpha));
        lg.addColorStop(1, `rgba(255, 255, 255, ${(0.98 * h.alpha).toFixed(3)})`);

        c.save();
        strokeSmoothTrail(c, h.trail);
        c.strokeStyle = rgbaLerp(T.streakOuterRgb, [253, 214, 132], warmBlend, 0.30 * h.alpha);
        c.lineWidth = Math.max(2.2, 4.4 * s);
        c.lineCap = 'round';
        c.stroke();

        c.strokeStyle = lg;
        c.lineWidth = Math.max(1.2, 1.9 * s);
        c.stroke();
        c.restore();
      }

      const sz = Math.max(13, 24 * s);
      c.save();
      c.globalAlpha = h.alpha;
      c.drawImage(bank.hero, h.x - sz * 0.5, h.y - sz * 0.5, sz, sz);
      c.restore();
    }

    if (this._starPulse > 0.01) {
      const r = lerp(8, 52, 1 - this._starPulse) * s;
      c.save();
      c.strokeStyle = `rgba(255, 255, 255, ${(0.84 * this._starPulse).toFixed(3)})`;
      c.lineWidth = Math.max(0.8, 2.4 * this._starPulse * s);
      c.beginPath();
      c.arc(starTargetX, starTargetY, r, 0, Math.PI * 2);
      c.stroke();

      const rayL = (22 + 28 * this._starPulse) * s;
      const lgH = c.createLinearGradient(starTargetX - rayL, starTargetY, starTargetX + rayL, starTargetY);
      lgH.addColorStop(0, 'rgba(255,255,255,0)');
      lgH.addColorStop(0.5, `rgba(255,255,255,${(0.95 * this._starPulse).toFixed(3)})`);
      lgH.addColorStop(1, 'rgba(255,255,255,0)');
      c.strokeStyle = lgH;
      c.lineWidth = Math.max(1.0, 1.7 * s);
      c.beginPath();
      c.moveTo(starTargetX - rayL, starTargetY);
      c.lineTo(starTargetX + rayL, starTargetY);
      c.stroke();

      const lgV = c.createLinearGradient(starTargetX, starTargetY - rayL, starTargetX, starTargetY + rayL);
      lgV.addColorStop(0, 'rgba(255,255,255,0)');
      lgV.addColorStop(0.5, `rgba(255,255,255,${(0.95 * this._starPulse).toFixed(3)})`);
      lgV.addColorStop(1, 'rgba(255,255,255,0)');
      c.strokeStyle = lgV;
      c.beginPath();
      c.moveTo(starTargetX, starTargetY - rayL);
      c.lineTo(starTargetX, starTargetY + rayL);
      c.stroke();
      c.restore();
    }
  }

  _updateAndDrawSparks(c, dt) {
    const s = this._scaleUI;
    for (let i = this._sparks.length - 1; i >= 0; i--) {
      const sp = this._sparks[i];
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        this._sparks.splice(i, 1);
        continue;
      }
      const u = sp.life / sp.maxLife;
      sp.px = sp.x;
      sp.py = sp.y;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vx *= Math.pow(0.92, dt * 60);
      sp.vy *= Math.pow(0.92, dt * 60);

      const a = (1 - u) * 0.94;
      c.save();
      c.strokeStyle = `rgba(254, 234, 168, ${a.toFixed(3)})`;
      c.lineWidth = Math.max(0.8, 1.8 * (1 - u) * s);
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(sp.x, sp.y);
      c.lineTo(sp.x - (sp.x - sp.px) * 2.5, sp.y - (sp.y - sp.py) * 2.5);
      c.stroke();
      c.restore();
    }
  }

  _updateAndDrawFullscreenFireflies(c, dt, off) {
    if (this._mode === 'day' || !this._starsEnabled) return;
    const T = this._theme;
    const bank = getSpriteBank(this._themeKey);
    const bay = this._getBayWorld(off);
    const warmBlend = clamp(this._orbFill, 0, 1);
    const { ox, oy } = this._getOverscan();
    const wrapW = this._vw + ox * 2;
    const wrapH = this._vh + oy * 2;
    const orbWX = off.ox + this._orbX;
    const orbWY = off.oy + this._cy;

    for (let i = 0; i < this._fireflies.length; i++) {
      const f = this._fireflies[i];
      const twinkle = clamp(
        0.60 +
          0.24 * Math.sin(this._clockSec * f.tw1 + f.phase) +
          0.14 * Math.sin(this._clockSec * f.tw2 + f.phase * 1.7),
        0.26,
        1.0
      );

      if (this._mode === 'toNight' && f.inFlight) {
        if (f.spawnedFromSun && this._animT < f.delay) {
          const ang = this._crescentRot + f.spawnLocalAngle;
          const R = this._orbRadius * this._scaleUI;
          f.sx = orbWX + Math.cos(ang) * R * 0.56;
          f.sy = orbWY + Math.sin(ang) * R * 0.56;
          f.x = f.sx;
          f.y = f.sy;
          f.alpha = 0;
          continue;
        }
        const u = clamp((this._animT - f.delay) / f.flightDur, 0, 1);
        const u2 = u * u, u3 = u2 * u;
        const h00 = 2 * u3 - 3 * u2 + 1;
        const h10 = u3 - 2 * u2 + u;
        const h01 = -2 * u3 + 3 * u2;
        const h11 = u3 - u2;
        f.x = h00 * f.sx + h10 * f.m0x + h01 * f.tx + h11 * f.m1x;
        f.y = h00 * f.sy + h10 * f.m0y + h01 * f.ty + h11 * f.m1y;

        f.trail.push({ x: f.x, y: f.y });
        if (f.trail.length > 9) f.trail.shift();

        f.alpha = lerp(f.startAlpha, twinkle, smoothstep(0, 0.14, u));
        if (u >= 1) {
          f.inFlight = false;
          f.trail.length = 0;
        }
      } else if (this._mode === 'toDay' && f.inFlight) {
        const u = clamp((this._animT - f.delay) / f.flightDur, 0, 1);
        const eu = easeInOutCubic(u);
        const r = f.r0 * Math.pow(1 - eu, 1.32);
        const th = f.th0 + f.swirlTurn * Math.pow(u, 1.24);

        f.x = bay.x + Math.cos(th) * r;
        f.y = bay.y + Math.sin(th) * r;

        f.trail.push({ x: f.x, y: f.y });
        if (f.trail.length > 15) f.trail.shift();

        const vanish = 1 - smoothstep(0.86, 1.0, u);
        f.alpha = f.startAlpha * vanish;
        if (u >= 1) {
          f.alpha = 0;
          f.inFlight = false;
          f.trail.length = 0;
        }
      } else if (this._mode === 'night' || this._mode === 'toNight') {
        const flow = this._sampleFireflyFlow(f.x, f.y, this._clockSec, f.depth);
        f.heading += Math.sin(this._clockSec * f.turnFreq + f.turnPhase) * 0.40 * dt;
        f.vx = flow.vx + Math.cos(f.heading) * f.personalSpeed;
        f.vy = flow.vy + Math.sin(f.heading) * f.personalSpeed;
        f.x += f.vx * dt;
        f.y += f.vy * dt;

        if (f.x < -ox || f.x > this._vw + ox) f.x = (((f.x + ox) % wrapW) + wrapW) % wrapW - ox;
        if (f.y < -oy || f.y > this._vh + oy) f.y = (((f.y + oy) % wrapH) + wrapH) % wrapH - oy;
        f.alpha = twinkle * 0.82;
      } else {
        f.alpha = 0;
      }

      if (f.alpha <= 0.02 || f.x < -40 || f.x > this._vw + 40 || f.y < -40 || f.y > this._vh + 40) continue;

      if (f.inFlight && f.trail.length >= 2) {
        const first = f.trail[0];
        const last = f.trail[f.trail.length - 1];
        const distSq = (last.x - first.x) ** 2 + (last.y - first.y) ** 2;
        if (distSq > 6) {
          const tg = c.createLinearGradient(first.x, first.y, last.x, last.y);
          tg.addColorStop(0, rgbaLerp(T.streakOuterRgb, [253, 214, 132], warmBlend, 0));
          tg.addColorStop(0.55, f.accent
            ? rgbaLerp(T.streakOuterRgb, [253, 218, 138], warmBlend, f.alpha * (this._mode === 'toDay' ? 0.58 : 0.46))
            : rgbaLerp(T.streakCoreRgb, [255, 248, 232], warmBlend, f.alpha * (this._mode === 'toDay' ? 0.60 : 0.48)));
          tg.addColorStop(1, f.accent
            ? rgbaLerp(T.streakCoreRgb, [255, 236, 178], warmBlend, f.alpha * (this._mode === 'toDay' ? 0.94 : 0.82))
            : `rgba(255, 255, 255, ${(f.alpha * (this._mode === 'toDay' ? 0.96 : 0.84)).toFixed(3)})`);

          c.save();
          strokeSmoothTrail(c, f.trail);
          c.lineCap = 'round';
          c.strokeStyle = rgbaLerp(T.streakOuterRgb, [253, 214, 132], warmBlend, f.alpha * (this._mode === 'toDay' ? 0.22 : 0.14));
          c.lineWidth = this._mode === 'toDay' ? 3.2 : 2.3;
          c.stroke();

          c.strokeStyle = tg;
          c.lineWidth = this._mode === 'toDay' ? 1.65 : 1.25;
          c.stroke();
          c.restore();
        }
      }

      const drawSize = f.size * (0.93 + 0.13 * twinkle);
      const half = drawSize * 0.5;
      c.save();
      c.globalAlpha = f.alpha;
      c.drawImage(bank[f.kind], f.x - half, f.y - half, drawSize, drawSize);
      c.restore();
    }
  }

  // -------------------------------------------------------------
  // Main 60fps Loop
  // -------------------------------------------------------------
  _startLoop() {
    if (this._rafId !== null) return;
    this._lastTs = null;
    this._rafId = requestAnimationFrame(this._frameBound);
  }

  _frame(ts) {
    const rawDt = this._lastTs === null ? 0.016 : clamp((ts - this._lastTs) / 1000, 0, 0.045);
    this._lastTs = ts;
    const dt = rawDt;
    const animDt = rawDt * this._speedMult;
    this._clockSec += rawDt;

    const ptrLerp = 1 - Math.exp(-7 * dt);
    this._smoothPtrX = lerp(this._smoothPtrX, this._ptrX, ptrLerp);
    this._smoothPtrY = lerp(this._smoothPtrY, this._ptrY, ptrLerp);

    const s = this._scaleUI;
    const useOv = this._ambientMode === 'fullscreen' && !!this._ovCtx;
    const off = useOv ? this._getViewportOffset() : { ox: 0, oy: 0 };
    const baseOx = useOv ? off.ox : 0;
    const baseOy = useOv ? off.oy : 0;

    if (this._mode === 'day') {
      this._orbX = this._rightX;
      this._orbRadius = this._DAY_ORB_R;
      this._orbFill = 1;
      this._crescentRot = this._getDayRestRot();
      this._skyDark = 0;
      this._starSolid = 0;
      this._starPulse = 0;
      this._absorbPulse = 0;
      this._rosetteRot += dt * 0.06;
      for (const p of this._petals) {
        p.detached = false;
        p.bloom = 1;
      }
      for (const h of this._heroShards) h.alpha = 0;
    } else if (this._mode === 'night') {
      this._orbX = this._leftX;
      this._orbRadius = this._NIGHT_ORB_R;
      this._orbFill = 0;
      this._crescentRot = 0;
      this._skyDark = 1;
      this._starSolid = 1;
      this._starPulse = Math.max(0, this._starPulse - animDt * 2.4);
      this._absorbPulse = 0;
      for (const h of this._heroShards) h.alpha = 0;
    } else if (this._mode === 'toNight') {
      this._animT += animDt;

      if (!this._targetSynced && this._animT >= 0.22) {
        this._targetSynced = true;
        this._applyTargetState('dark');
      }

      const uMove = easeInOutCubic(clamp((this._animT - 0.03) / 0.87, 0, 1));
      this._orbX = lerp(this._orbStartX, this._leftX, uMove);
      this._orbRadius = lerp(this._orbStartRadius, this._NIGHT_ORB_R, uMove);
      this._rosetteRot += animDt * (1.85 * (1 - smoothstep(0, 0.35, this._animT)));

      const uDrain = clamp((this._animT - 0.09) / 0.51, 0, 1);
      this._orbFill = lerp(this._orbStartFill, 0, easeInOutCubic(uDrain));

      if (this._spinMode === 'none') {
        this._crescentRot = 0;
      } else {
        const uSpin = clamp((this._animT - 0.22) / 0.68, 0, 1);
        this._crescentRot = lerp(this._crescentStartRot, 0, easeInOutCubic(uSpin));
      }

      this._skyDark = lerp(this._skyStart, 1, smoothstep(0.10, 0.90, this._animT));

      const orbWX = baseOx + this._orbX;
      const orbWY = baseOy + this._cy;
      const starWX = baseOx + this._starRestX;

      for (let i = 0; i < this._PETAL_COUNT; i++) {
        const p = this._petals[i];
        if (!this._petalsBurstEnabled) {
          p.bloom = p.startBloom * (1 - smoothstep(0.04, 0.34, this._animT));
          continue;
        }
        if (this._animT < p.detachDelay) {
          const a = p.baseAngle + this._rosetteRot;
          const rootR = (p.isPrimary ? 28 : 26) * s;
          p.x = orbWX + Math.cos(a) * rootR;
          p.y = orbWY + Math.sin(a) * rootR;
          p.angle = a;
        } else {
          p.x += p.vx * animDt;
          p.y += p.vy * animDt;
          const drag = Math.pow(0.955, animDt * 60);
          p.vx *= drag;
          p.vy *= drag;
          p.angle += p.angVel * animDt;
          p.alpha = p.startBloom * clamp(1 - (this._animT - p.detachDelay) / 0.56, 0, 1);

          if (this._ambientMode !== 'none' && p.alpha > 0.28 && Math.random() < 0.45 && this._sparks.length < 80) {
            this._sparks.push({
              x: p.x, y: p.y, px: p.x, py: p.y,
              vx: p.vx * 0.28 + (Math.random() - 0.5) * 52 * s,
              vy: p.vy * 0.28 + (Math.random() - 0.5) * 52 * s,
              life: 0,
              maxLife: 0.20 + Math.random() * 0.20,
            });
          }
        }
      }

      for (let k = 0; k < 5; k++) {
        const h = this._heroShards[k];
        if (this._animT < 0.70) {
          const u1 = easeOutCubic(clamp((this._animT - 0.08) / 0.62, 0, 1));
          h.x = lerp(h.sx, h.peakX, u1);
          h.y = lerp(h.sy, h.peakY, u1);
          h.alpha = smoothstep(0.08, 0.18, this._animT);
        } else if (this._animT <= 1.10) {
          const u2 = easeInOutCubic(clamp((this._animT - 0.70) / 0.40, 0, 1));
          const inv = 1 - u2;
          const destX = starWX + Math.cos(h.vertexAngle) * 10 * s * (1 - u2);
          const destY = orbWY + Math.sin(h.vertexAngle) * 10 * s * (1 - u2);
          h.x = inv * inv * h.peakX + 2 * inv * u2 * h.ctrlX + u2 * u2 * destX;
          h.y = inv * inv * h.peakY + 2 * inv * u2 * h.ctrlY + u2 * u2 * destY;
          h.alpha = 1 - smoothstep(0.88, 1.0, u2);
        } else {
          h.alpha = 0;
        }
        if (h.alpha > 0.02) {
          h.trail.push({ x: h.x, y: h.y });
          if (h.trail.length > 10) h.trail.shift();
        }
      }

      if (this._animT >= 1.05) {
        const uLock = clamp((this._animT - 1.05) / 0.19, 0, 1);
        this._starSolid = smoothstep(0, 0.28, uLock);
        this._starPulse = Math.pow(1 - uLock, 1.6);
      } else {
        this._starSolid = this._starStart * (1 - smoothstep(0, 0.12, this._animT));
        this._starPulse = 0;
      }

      if (this._animT >= this._DUR_TO_NIGHT) {
        this._mode = 'night';
        this._orbX = this._leftX;
        this._orbRadius = this._NIGHT_ORB_R;
        this._orbFill = 0;
        this._crescentRot = 0;
        this._skyDark = 1;
        this._starSolid = 1;
      }
    } else if (this._mode === 'toDay') {
      this._animT += animDt;

      if (!this._targetSynced && this._animT >= 0.50) {
        this._targetSynced = true;
        this._applyTargetState('light');
      }

      const uMove = easeInOutCubic(clamp((this._animT - 0.04) / 0.76, 0, 1));
      this._orbX = lerp(this._orbStartX, this._rightX, uMove);
      this._orbRadius = lerp(this._orbStartRadius, this._DAY_ORB_R, uMove);
      this._rosetteRot += animDt * (0.48 * (1 - smoothstep(0.48, 1.18, this._animT)) + 0.06);

      if (this._spinMode === 'none') {
        this._crescentRot = 0;
      } else {
        const uSpin = clamp((this._animT - 0.05) / 0.64, 0, 1);
        this._crescentRot = lerp(this._crescentStartRot, Math.PI, easeInOutCubic(uSpin));
      }

      const bay = useOv
        ? this._getBayWorld(off)
        : {
            x: this._orbX + Math.cos(this._crescentRot) * this._orbRadius * s * 0.28,
            y: this._cy + Math.sin(this._crescentRot) * this._orbRadius * s * 0.28,
          };

      this._starSolid = this._starStart * (1 - smoothstep(0, 0.10, this._animT));
      for (let k = 0; k < 5; k++) {
        const h = this._heroShards[k];
        const uArc = clamp(this._animT / 0.66, 0, 1);
        if (uArc < 1) {
          const eu = easeInOutCubic(uArc);
          const r = h.orbitR * (1 + 0.36 * Math.sin(uArc * Math.PI)) * (1 - eu);
          const th = h.orbitTh + uArc * Math.PI * 2.45;
          h.x = bay.x + Math.cos(th) * r;
          h.y = bay.y + Math.sin(th) * r;
          h.alpha = smoothstep(0, 0.07, uArc) * (1 - smoothstep(0.84, 1.0, uArc));
          h.trail.push({ x: h.x, y: h.y });
          if (h.trail.length > 12) h.trail.shift();
        } else {
          h.alpha = 0;
        }
      }

      const uPour = clamp((this._animT - 0.28) / 0.64, 0, 1);
      this._orbFill = lerp(this._orbStartFill, 1, easeInOutCubic(uPour));

      const uAbs = clamp((this._animT - 0.54) / 0.38, 0, 1);
      this._absorbPulse = Math.sin(uAbs * Math.PI);

      this._skyDark = lerp(this._skyStart, 0, smoothstep(0.52, 1.18, this._animT));

      for (let i = 0; i < this._PETAL_COUNT; i++) {
        const p = this._petals[i];
        const uB = clamp((this._animT - p.rebloomDelay) / 0.32, 0, 1);
        p.bloom = uB <= 0 ? 0 : easeOutBack(uB);
      }

      if (this._animT >= this._DUR_TO_DAY) {
        this._mode = 'day';
        this._orbX = this._rightX;
        this._orbRadius = this._DAY_ORB_R;
        this._orbFill = 1;
        this._crescentRot = this._getDayRestRot();
        this._skyDark = 0;
        this._starSolid = 0;
        this._absorbPulse = 0;
      }
    }

    // 1) Inline toggle canvas
    const c = this._ctx;
    c.setTransform(this._dpr, 0, 0, this._dpr, 0, 0);
    c.clearRect(0, 0, this._cw, this._ch);

    this._drawNeumorphicGroove(c);
    this._drawAttachedPetals(c);
    if (!useOv && this._ambientMode !== 'none') {
      this._updateAndDrawSparks(c, animDt);
      this._drawFlyingPetals(c);
    }
    this._drawEclipsed3DOrb(c);

    if (this._starSolid > 0.01) {
      const lockScale = this._mode === 'toNight'
        ? easeOutBack(clamp((this._animT - 1.05) / 0.19, 0, 1))
        : lerp(0.75, 1.0, this._starSolid);
      this._draw3DTurkishStar(c, this._starRestX, this._cy, 27 * s, this._starSolid, lockScale);
    }

    if (!useOv && this._ambientMode !== 'none') {
      this._drawHeroShards(c, this._starRestX, this._cy);
    }

    // 2) Fullscreen transparent overlay
    if (useOv) {
      const oc = this._ovCtx;
      oc.setTransform(this._dpr, 0, 0, this._dpr, 0, 0);
      oc.clearRect(0, 0, this._vw, this._vh);
      if (this._mode !== 'day' || this._sparks.length > 0) {
        this._updateAndDrawFullscreenFireflies(oc, dt, off);
        this._updateAndDrawSparks(oc, animDt);
        this._drawFlyingPetals(oc);
        this._drawHeroShards(oc, off.ox + this._starRestX, off.oy + this._cy);
      }
    }

    this._rafId = requestAnimationFrame(this._frameBound);
  }
}

function registerAlTutulmaToggle(tagName = 'al-tutulma-toggle') {
  if (typeof window !== 'undefined' && window.customElements && !window.customElements.get(tagName)) {
    window.customElements.define(tagName, AlTutulmaToggleElement);
  }
}

registerAlTutulmaToggle();

  if (global) {
    global.AlTutulma = {
      AL_TUTULMA_THEMES,
      AlTutulmaToggleElement,
      registerAlTutulmaToggle,
      registerTheme,
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
