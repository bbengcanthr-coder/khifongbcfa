/*
 * เสียงกระดาษ เสียงดินสอ เสียงสติกเกอร์ — สังเคราะห์สดด้วย Web Audio
 * ไม่ต้องโหลดไฟล์เสียงเลย และทุกครั้งที่เล่นจะต่างกันนิดๆ เหมือนของจริง
 */
(function () {
  'use strict';

  const PREF_KEY = 'smud.sound';
  let enabled = true;
  try { enabled = localStorage.getItem(PREF_KEY) !== '0'; } catch (e) { /* storage อาจถูกปิด */ }

  let ctx = null;
  let out = null;
  let sr = 44100;
  const bufs = {};
  const last = {};

  const rnd = Math.random;
  const lpCoef = (fc) => 1 - Math.exp(-2 * Math.PI * fc / sr);
  const bump = (t, c, w) => { const x = (t - c) / w; return Math.exp(-x * x); };

  function makeBuffer(dur, fill, peak) {
    const n = Math.max(1, Math.ceil(dur * sr));
    const b = ctx.createBuffer(1, n, sr);
    const d = b.getChannelData(0);
    fill(d, n);
    let m = 0;
    for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(d[i]));
    const k = m > 0 ? (peak || 0.9) / m : 1;
    // fade-in/out กันเสียงคลิก
    const fade = Math.min(64, n >> 2);
    for (let i = 0; i < n; i++) {
      let g = k;
      if (i < fade) g *= i / fade;
      if (i > n - fade) g *= (n - i) / fade;
      d[i] *= g;
    }
    return b;
  }

  /* ---------- พลิกหน้ากระดาษ ---------- */
  function paperFlip(v) {
    const peakT = 0.1 + v * 0.012;
    const land = 0.3 + v * 0.02;
    const dur = land + 0.2;
    return makeBuffer(dur, (d, n) => {
      let a = 0, b = 0, crack = 0, prevC = 0, tap = 0, thump = 0;
      const lpLow = lpCoef(320), lpTap = lpCoef(1100), lpThump = lpCoef(260);
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const w = rnd() * 2 - 1;
        // ลมจากหน้ากระดาษที่กวาดผ่านอากาศ
        const fc = 1400 + 4200 * bump(t, peakT + 0.02, 0.09) + 900 * bump(t, land - 0.03, 0.05);
        a += lpCoef(fc) * (w - a);
        b += lpLow * (a - b);
        const swish = a - b;
        const env = t < peakT ? Math.pow(t / peakT, 1.5) : Math.exp(-(t - peakT) / 0.11);
        let s = swish * (env + 0.35 * bump(t, land - 0.02, 0.035));
        // เส้นใยกระดาษงอ (กรอบแกรบ)
        const rate = 2400 * Math.exp(-t / 0.15) + 260 * bump(t, land - 0.04, 0.05) + 90;
        if (rnd() < rate / sr) crack += (0.35 + rnd() * 0.65) * (rnd() < 0.5 ? -1 : 1);
        crack *= 0.985;
        const c = crack - prevC; prevC = crack;
        s += c * 0.55;
        // หน้ากระดาษแตะลงบนหน้าอื่น
        if (t >= land) {
          const tl = t - land;
          tap += lpTap * (w - tap);
          thump += lpThump * (w - thump);
          s += tap * Math.exp(-tl / 0.016) * 1.5 + thump * Math.exp(-tl / 0.03) * 2.2;
        }
        d[i] = s;
      }
    }, 0.92);
  }

  /* ---------- พลิกปกแข็ง ---------- */
  function coverFlip(v) {
    const land = 0.44 + v * 0.03;
    return makeBuffer(land + 0.28, (d, n) => {
      let a = 0, b = 0, crack = 0, prevC = 0, nz = 0;
      const lpLow = lpCoef(140), lpN = lpCoef(520);
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const w = rnd() * 2 - 1;
        const fc = 600 + 1500 * bump(t, 0.2, 0.12);
        a += lpCoef(fc) * (w - a);
        b += lpLow * (a - b);
        const env = t < 0.16 ? Math.pow(t / 0.16, 1.3) : Math.exp(-(t - 0.16) / 0.17);
        let s = (a - b) * env * 1.4;
        // หนังเทียมเอี๊ยดนิดๆ
        const rate = 520 * Math.exp(-t / 0.25) + 40;
        if (rnd() < rate / sr) crack += (0.3 + rnd() * 0.7) * (rnd() < 0.5 ? -1 : 1);
        crack *= 0.993;
        const c = crack - prevC; prevC = crack;
        s += c * 0.3;
        if (t >= land) {
          const tl = t - land;
          nz += lpN * (w - nz);
          const f = 115 - 55 * Math.min(1, tl / 0.12);
          s += Math.sin(2 * Math.PI * f * tl) * Math.exp(-tl / 0.07) * 0.75;
          s += nz * Math.exp(-tl / 0.035) * 3.2;
        }
        d[i] = s;
      }
    }, 0.95);
  }

  /* ---------- จับมุมกระดาษ ---------- */
  function rustle() {
    return makeBuffer(0.22, (d, n) => {
      let a = 0, b = 0, crack = 0, prevC = 0;
      const lpHi = lpCoef(3800), lpLow = lpCoef(500);
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const w = rnd() * 2 - 1;
        a += lpHi * (w - a); b += lpLow * (a - b);
        let s = (a - b) * bump(t, 0.07, 0.05) * 0.5;
        if (rnd() < (2600 * Math.exp(-t / 0.08) + 100) / sr) crack += (0.3 + rnd() * 0.7) * (rnd() < 0.5 ? -1 : 1);
        crack *= 0.98;
        const c = crack - prevC; prevC = crack;
        d[i] = s + c * 0.7;
      }
    }, 0.8);
  }

  /* ---------- ดินสอขีดบนกระดาษ ---------- */
  function scratch(len) {
    return makeBuffer(len, (d, n) => {
      let a = 0, b = 0, g = 0.6, target = 0.6, tooth = 0, prevT = 0;
      const lpHi = lpCoef(6200), lpLow = lpCoef(1100), lpG = lpCoef(380);
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const w = rnd() * 2 - 1;
        a += lpHi * (w - a); b += lpLow * (a - b);
        if (rnd() < 1 / (sr * 0.0026)) target = 0.2 + rnd() * 0.8;
        g += lpG * (target - g);
        if (rnd() < 380 / sr) tooth += (rnd() < 0.5 ? -1 : 1) * (0.4 + rnd() * 0.6);
        tooth *= 0.9;
        const tc = tooth - prevT; prevT = tooth;
        const env = Math.pow(Math.sin(Math.PI * Math.min(1, t / len)), 0.7);
        d[i] = ((a - b) * g + tc * 0.35) * env;
      }
    }, 0.85);
  }

  /* ---------- ยางลบ ---------- */
  function erase() {
    const len = 0.24;
    return makeBuffer(len, (d, n) => {
      let a = 0, b = 0;
      const lpHi = lpCoef(2300), lpLow = lpCoef(240);
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const w = rnd() * 2 - 1;
        a += lpHi * (w - a); b += lpLow * (a - b);
        const rub = 0.45 + 0.55 * Math.abs(Math.sin(2 * Math.PI * t * 8.5));
        d[i] = (a - b) * Math.pow(Math.sin(Math.PI * t / len), 0.6) * rub;
      }
    }, 0.7);
  }

  /* ---------- ลอกสติกเกอร์ ---------- */
  function peel() {
    const len = 0.2;
    return makeBuffer(len, (d, n) => {
      let a = 0, b = 0, tick = 0, prevT = 0;
      const lpLow = lpCoef(700);
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const w = rnd() * 2 - 1;
        a += lpCoef(1500 + 6500 * (t / len)) * (w - a); b += lpLow * (a - b);
        if (rnd() < 5200 / sr) tick += (rnd() < 0.5 ? -1 : 1) * rnd();
        tick *= 0.8;
        const tc = tick - prevT; prevT = tick;
        const env = Math.min(1, t / 0.014) * (t > len - 0.012 ? (len - t) / 0.012 : 1);
        d[i] = ((a - b) * 0.8 + tc * 0.6) * env;
      }
    }, 0.75);
  }

  /* ---------- กดแปะ ---------- */
  function press() {
    return makeBuffer(0.1, (d, n) => {
      let a = 0, c = 0;
      const lp = lpCoef(1300), lpC = lpCoef(4200);
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const w = rnd() * 2 - 1;
        a += lp * (w - a);
        c += lpC * ((i < 3 ? 1 : 0) - c);
        d[i] = a * Math.exp(-t / 0.014) * 2 + c * 0.6;
      }
    }, 0.8);
  }

  /* ---------- ปั๊มตรา ---------- */
  function stamp() {
    return makeBuffer(0.34, (d, n) => {
      let a = 0, s2 = 0;
      const lp = lpCoef(650), lp2 = lpCoef(1600);
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const w = rnd() * 2 - 1;
        a += lp * (w - a); s2 += lp2 * (w - s2);
        const f = 150 - 80 * Math.min(1, t / 0.08);
        let s = Math.sin(2 * Math.PI * f * t) * Math.exp(-t / 0.05) * 0.9;
        s += a * Math.exp(-t / 0.022) * 3;
        s += s2 * bump(t, 0.2, 0.04) * 0.25; // ยกตราขึ้น
        d[i] = s;
      }
    }, 0.95);
  }

  /* ---------- ป๊อบเล็กๆ ตอนเลือก ---------- */
  function pop() {
    return makeBuffer(0.11, (d, n) => {
      let ph = 0;
      for (let i = 0; i < n; i++) {
        const t = i / sr;
        const f = 520 + 520 * Math.min(1, t / 0.05);
        ph += 2 * Math.PI * f / sr;
        const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.035);
        d[i] = (Math.sin(ph) + 0.18 * Math.sin(ph * 2)) * env;
      }
    }, 0.7);
  }

  function build() {
    bufs.flip = [0, 1, 2, 3].map(paperFlip);
    bufs.cover = [0, 1].map(coverFlip);
    bufs.rustle = [rustle(), rustle()];
    bufs.scratch = [0.07, 0.085, 0.1, 0.06, 0.12, 0.08].map(scratch);
    bufs.erase = [erase(), erase()];
    bufs.peel = [peel(), peel()];
    bufs.press = [press(), press()];
    bufs.stamp = [stamp()];
    bufs.pop = [pop()];
  }

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
    } catch (e) { return false; }
    sr = ctx.sampleRate;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -8; comp.knee.value = 10; comp.ratio.value = 3;
    comp.attack.value = 0.003; comp.release.value = 0.15;
    out = ctx.createGain();
    out.gain.value = 0.85;
    out.connect(comp); comp.connect(ctx.destination);
    build();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return true;
  }

  function play(name, opt) {
    if (!enabled || !ensure() || !bufs[name]) return;
    const o = opt || {};
    const now = performance.now();
    if (o.throttle && last[name] && now - last[name] < o.throttle) return;
    last[name] = now;
    const list = bufs[name];
    const buf = list[(rnd() * list.length) | 0];
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = (o.rate || 1) * (1 + ((rnd() * 2 - 1) * (o.jitter == null ? 0.06 : o.jitter)));
    const g = ctx.createGain();
    g.gain.value = (o.gain == null ? 1 : o.gain) * (0.88 + rnd() * 0.12);
    src.connect(g);
    let tail = g;
    if (ctx.createStereoPanner && (o.pan || o.panTo)) {
      const p = ctx.createStereoPanner();
      p.pan.value = o.pan || 0;
      if (o.panTo != null) p.pan.linearRampToValueAtTime(o.panTo, ctx.currentTime + buf.duration * 0.8);
      g.connect(p); tail = p;
    }
    tail.connect(out);
    src.start();
  }

  const Sound = {
    get on() { return enabled; },
    unlock() { if (enabled) ensure(); },
    toggle(force) {
      enabled = typeof force === 'boolean' ? force : !enabled;
      try { localStorage.setItem(PREF_KEY, enabled ? '1' : '0'); } catch (e) {}
      if (enabled) { ensure(); play('pop', { gain: 0.5 }); }
      return enabled;
    },
    flip(dir) { play('flip', { gain: 0.75, pan: dir < 0 ? -0.35 : 0.35, panTo: dir < 0 ? 0.3 : -0.3 }); },
    cover(dir) { play('cover', { gain: 0.9, jitter: 0.04, pan: dir < 0 ? -0.2 : 0.2, panTo: 0 }); },
    rustle() { play('rustle', { gain: 0.35, throttle: 250 }); },
    scratch() { play('scratch', { gain: 0.34, throttle: 38, jitter: 0.14 }); },
    erase() { play('erase', { gain: 0.42, throttle: 140, jitter: 0.08 }); },
    peel() { play('peel', { gain: 0.36 }); },
    press() { play('press', { gain: 0.5, throttle: 60 }); },
    stamp() { play('stamp', { gain: 0.65 }); },
    pop() { play('pop', { gain: 0.16, throttle: 40, jitter: 0.03 }); },
  };

  // ปลดล็อกเสียงตอนแตะครั้งแรก (เบราว์เซอร์บังคับ)
  const unlockOnce = () => { Sound.unlock(); };
  ['pointerdown', 'touchend', 'keydown', 'click'].forEach((ev) =>
    window.addEventListener(ev, unlockOnce, { capture: true, passive: true })
  );

  window.Sound = Sound;
})();
