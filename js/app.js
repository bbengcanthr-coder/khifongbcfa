/* =========================================================
   สมุดขี้ฟ้องของบรม — app
   ========================================================= */
(() => {
  'use strict';

  const CFG = Object.assign({ API_URL: '', OWNER: 'บรม', MAX_CHARS: 300, POLL_SECONDS: 60 }, window.SMUD_CONFIG || {});
  const API = String(CFG.API_URL || '').trim();
  const DEMO = !API;
  const OWNER = String(CFG.OWNER || 'บรม');
  const MAX_CHARS = Math.max(40, Number(CFG.MAX_CHARS) || 300);

  const PW = 420, PH = 600;                 // ขนาดหน้ากระดาษ (หน่วยออกแบบ)
  const RATIO = PW / PH;

  /* ---------- ของในกล่องเครื่องเขียน ---------- */
  const PAPERS = [
    { id: 'grid',   name: 'ตารางครีม' },
    { id: 'lined',  name: 'สมุดเส้น' },
    { id: 'dot',    name: 'จุดจุด' },
    { id: 'pink',   name: 'ชมพูนมเย็น' },
    { id: 'sky',    name: 'ฟ้าใส' },
    { id: 'mint',   name: 'มินต์' },
    { id: 'letter', name: 'จดหมาย' },
    { id: 'kraft',  name: 'คราฟท์' },
    { id: 'washi',  name: 'กระดาษสา' },
  ];
  const FONTS = [
    // bc = (ascent − descent) / 2 / unitsPerEm ใช้จัดให้ตัวหนังสือวางบนเส้นบรรทัดพอดี
    { id: 'rabbit',     name: 'กระต่าย',     css: "'Rabbit'",         fs: 23, hs: 20, bc: 0.35 },
    { id: 'khitthueng', name: 'คิดถึงเสมอ',  css: "'Khitthueng'",     fs: 21, hs: 19, bc: 0.365 },
    { id: 'rooster',    name: 'รูสเตอร์',     css: "'FC Rooster'",     fs: 20, hs: 18, bc: 0.475 },
    { id: 'burger',     name: 'เบอร์เกอร์',   css: "'MN Burger'",      fs: 19, hs: 17, bc: 0.286 },
    { id: 'pakkadhom',  name: 'ผักกาดหอม',   css: "'MN Pak Kad Hom'", fs: 22, hs: 19, bc: 0.317 },
  ];
  const INKS = [
    { id: 'blue',   name: 'น้ำเงิน', color: '#2C4F9E' },
    { id: 'black',  name: 'ดำ',     color: '#2A2430' },
    { id: 'pencil', name: 'ดินสอ',  color: '#55545C' },
    { id: 'red',    name: 'แดงครู',  color: '#C8323F' },
    { id: 'pink',   name: 'ชมพู',   color: '#D4508A' },
    { id: 'purple', name: 'ม่วง',   color: '#6E4FB0' },
    { id: 'green',  name: 'เขียว',  color: '#2F7D57' },
    { id: 'brown',  name: 'น้ำตาล', color: '#8A5536' },
  ];
  const STICKERS = [
    { id: 'pink-sprout',   name: 'ชมพูดอกไม้',  src: 'stickers/pink-sprout.webp',   w: 108, kind: 'sticker' },
    { id: 'fish-cat',      name: 'แมวคาบปลา',   src: 'stickers/fish-cat.webp',      w: 110, kind: 'sticker' },
    { id: 'hamster',       name: 'แฮมสเตอร์',    src: 'stickers/hamster.webp',       w: 132, kind: 'sticker' },
    { id: 'cloud-puppy',   name: 'หมาบนเมฆ',    src: 'stickers/cloud-puppy.webp',   w: 112, kind: 'sticker' },
    { id: 'heart-cat',     name: 'แมวขาวหัวใจ',  src: 'stickers/heart-cat.webp',     w: 118, kind: 'sticker' },
    { id: 'sun',           name: 'พระอาทิตย์',  src: 'stickers/sun.webp',           w: 104, kind: 'sticker' },
    { id: 'flower-patch',  name: 'ดอกไม้ผ้า',   src: 'stickers/flower-patch.webp',  w: 108, kind: 'sticker' },
    { id: 'chat-bubbles',  name: 'เม้าท์มอย',   src: 'stickers/chat-bubbles.webp',  w: 96,  kind: 'sticker' },
    { id: 'sleepy-cat',    name: 'แมวส้มง่วง',  src: 'stickers/sleepy-cat.webp',    w: 128, kind: 'sticker' },
    { id: 'pink-bells',    name: 'ดอกระฆัง',    src: 'stickers/pink-bells.webp',    w: 120, kind: 'sticker' },
    { id: 'orange-blooms', name: 'ดอกส้ม',      src: 'stickers/orange-blooms.webp', w: 116, kind: 'sticker' },
    { id: 'paper-star',    name: 'ดาวกระดาษ',   src: 'stickers/paper-star.webp',    w: 96,  kind: 'sticker' },
    { id: 'letter-stars',  name: 'ดาวจดหมาย',   src: 'stickers/letter-stars.webp',  w: 104, kind: 'sticker' },
    { id: 'snowman',       name: 'สโนว์แมน',    src: 'stickers/snowman.webp',       w: 74,  kind: 'sticker' },
    { id: 'gingham-tape',  name: 'เทปสก็อต',    src: 'stickers/gingham-tape.webp',  w: 150, kind: 'tape' },
  ];
  const STAMPS = [
    { id: 'stamp-fong',   name: 'ฟ้อง!',      src: 'stamps/fong.webp',   w: 104, kind: 'stamp' },
    { id: 'stamp-ngon',   name: 'งอนแล้วนะ',  src: 'stamps/ngon.webp',   w: 132, kind: 'stamp' },
    { id: 'stamp-duan',   name: 'ด่วนมาก',    src: 'stamps/duan.webp',   w: 136, kind: 'stamp' },
    { id: 'stamp-lub',    name: 'ลับสุดยอด',  src: 'stamps/lub.webp',    w: 136, kind: 'stamp' },
    { id: 'stamp-pleum',  name: 'ปลื้มอะ',    src: 'stamps/pleum.webp',  w: 108, kind: 'stamp' },
    { id: 'stamp-nueay',  name: 'เหนื่อย',     src: 'stamps/nueay.webp',  w: 108, kind: 'stamp' },
    { id: 'stamp-thanks', name: 'ขอบคุณ',     src: 'stamps/thanks.webp', w: 108, kind: 'stamp' },
    { id: 'stamp-miss',   name: 'คิดถึงน้า',   src: 'stamps/miss.webp',   w: 132, kind: 'stamp' },
  ];
  const ITEM_DEFS = new Map([...STICKERS, ...STAMPS].map((d) => [d.id, d]));
  const MAX_ITEMS = 8;

  /* ---------- เครื่องมือเล็กๆ ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const rid = () => Math.random().toString(36).slice(2, 10);
  const pick = (list, id, fb) => list.find((x) => x.id === id) || list.find((x) => x.id === fb) || list[0];
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const txt = (tag, cls, text) => { const e = el(tag, cls); e.textContent = text; return e; };
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* เต็มหรือถูกปิด */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const KEY = {
    demo: 'smud.demo.v2',
    cache: 'smud.cache.v1:' + API,
    draft: 'smud.draft.v1',
    device: 'smud.device',
  };
  let deviceId = LS.get(KEY.device, null);
  if (!deviceId) { deviceId = rid() + rid(); LS.set(KEY.device, deviceId); }

  const fmtDate = (t) => {
    try { return new Date(t).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' }); }
    catch (e) { const d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1); }
  };
  const thaiNum = (n) => String(n).replace(/\d/g, (d) => '๐๑๒๓๔๕๖๗๘๙'[d]);
  const ownerize = (s) => s.replace(/บรม/g, OWNER);

  /* ---------- ข้อมูล ---------- */
  function normItems(items) {
    if (typeof items === 'string') { try { items = JSON.parse(items); } catch (e) { items = []; } }
    if (!Array.isArray(items)) return [];
    return items.slice(0, MAX_ITEMS + 2)
      .filter((i) => i && ITEM_DEFS.has(i.k))
      .map((i) => ({
        k: i.k,
        x: clamp(Number(i.x) || 0.5, 0, 1),
        y: clamp(Number(i.y) || 0.5, 0, 1),
        r: clamp(Number(i.r) || 0, -180, 180),
        s: clamp(Number(i.s) || 1, 0.4, 2.4),
      }));
  }
  function normPage(p) {
    if (!p || typeof p !== 'object') return null;
    const message = String(p.message == null ? '' : p.message).slice(0, MAX_CHARS + 20);
    if (!message.trim()) return null;
    const t = typeof p.t === 'number' ? p.t : Date.parse(p.t);
    return {
      id: String(p.id || rid()),
      t: Number.isFinite(t) ? t : Date.now(),
      from: String(p.from || '').replace(/\s+/g, ' ').trim().slice(0, 30) || 'นิรนาม',
      message,
      paper: pick(PAPERS, p.paper, 'grid').id,
      font: pick(FONTS, p.font, 'rabbit').id,
      ink: pick(INKS, p.ink, 'blue').id,
      fs: clamp(Number(p.fs) || 0, 0, 40),
      items: normItems(p.items),
    };
  }

  function demoSeed() {
    const day = 864e5, now = Date.now();
    return [
      { from: 'แมวส้มหน้าบ้าน', message: 'วันนี้บรมไม่ยอมแบ่งไส้กรอกให้ ทั้งที่นั่งรอหน้าประตูตั้งนาน\nฟ้องค่ะ เมี้ยว', paper: 'grid', font: 'rabbit', ink: 'blue', t: now - 6 * day, items: [{ k: 'fish-cat', x: 0.7, y: 0.79, r: -6, s: 1.15 }, { k: 'stamp-fong', x: 0.27, y: 0.8, r: 8, s: 0.95 }] },
      { from: 'เพื่อนโต๊ะข้างๆ', message: 'บรมยืมยางลบไปตั้งแต่วันจันทร์ ตอนนี้วันศุกร์แล้ว ยังไม่คืนเลย\nตอนนี้ต้องใช้นิ้วลบแทนแล้วนะ', paper: 'lined', font: 'rooster', ink: 'red', t: now - 5 * day, items: [{ k: 'gingham-tape', x: 0.9, y: 0.05, r: 38, s: 0.85 }, { k: 'stamp-duan', x: 0.7, y: 0.82, r: -6, s: 1 }] },
      { from: 'นิรนาม', message: 'จริงๆ ก็ไม่มีอะไรจะฟ้องหรอก แค่วันนี้เหนื่อยมาก\nแต่พอได้มาเขียนตรงนี้ ก็รู้สึกดีขึ้นนิดนึงแล้ว', paper: 'sky', font: 'pakkadhom', ink: 'purple', t: now - 3 * day, items: [{ k: 'cloud-puppy', x: 0.74, y: 0.79, r: 6, s: 1.15 }, { k: 'stamp-nueay', x: 0.28, y: 0.79, r: -5, s: 0.9 }] },
      { from: 'น้องสโนว์', message: 'ขอฟ้องว่าอากาศหนาวแล้ว แต่ยังไม่มีใครชวนไปกินหมูกระทะเลย บรมว่างวันไหนบอกด้วย', paper: 'pink', font: 'burger', ink: 'brown', t: now - 2 * day, items: [{ k: 'snowman', x: 0.8, y: 0.74, r: 6, s: 1.2 }, { k: 'hamster', x: 0.33, y: 0.82, r: -8, s: 0.95 }] },
      { from: 'ใครสักคน', message: 'ฝากบอกบรมว่าเสื้อตัวใหม่วันนี้น่ารักมาก\nแต่ไม่กล้าบอกเอง เลยมาเขียนไว้ตรงนี้แทน', paper: 'letter', font: 'khitthueng', ink: 'pink', t: now - 0.4 * day, items: [{ k: 'stamp-lub', x: 0.32, y: 0.82, r: -7, s: 0.95 }, { k: 'heart-cat', x: 0.75, y: 0.79, r: 8, s: 1.05 }] },
    ].map((p) => normPage(Object.assign({ id: rid() }, p)));
  }

  async function fetchJSON(url, opts, ms) {
    const ctl = 'AbortController' in window ? new AbortController() : null;
    const timer = setTimeout(() => ctl && ctl.abort(), ms || 15000);
    try {
      const res = await fetch(url, Object.assign({ redirect: 'follow', signal: ctl ? ctl.signal : undefined }, opts || {}));
      if (!res.ok) throw new Error('http_' + res.status);
      return await res.json();
    } finally { clearTimeout(timer); }
  }

  const Store = {
    async list() {
      if (DEMO) {
        let d = LS.get(KEY.demo, null);
        if (!Array.isArray(d)) { d = demoSeed(); LS.set(KEY.demo, d); }
        return d.map(normPage).filter(Boolean).sort((a, b) => a.t - b.t);
      }
      const j = await fetchJSON(API + (API.includes('?') ? '&' : '?') + 'action=list&_=' + Date.now(), {}, 15000);
      if (!j || !j.ok) throw new Error((j && j.error) || 'list_failed');
      const pages = (j.pages || []).map(normPage).filter(Boolean).sort((a, b) => a.t - b.t);
      LS.set(KEY.cache, pages);
      return pages;
    },
    cached() { return DEMO ? null : (LS.get(KEY.cache, null) || null); },
    async add(payload) {
      if (DEMO) {
        await sleep(650);
        const page = normPage(Object.assign({}, payload, { id: rid(), t: Date.now() }));
        const d = LS.get(KEY.demo, []);
        d.push(page); LS.set(KEY.demo, d);
        return page;
      }
      const j = await fetchJSON(API, { method: 'POST', body: JSON.stringify(payload) }, 25000);
      if (!j || !j.ok) { const e = new Error((j && j.error) || 'add_failed'); e.code = j && j.error; throw e; }
      return normPage(j.page);
    },
  };

  /* =========================================================
     สร้างหน้าสมุด
     ========================================================= */
  function itemEl(it) {
    const def = ITEM_DEFS.get(it.k);
    const node = el('div', 'it it--' + def.kind);
    const img = new Image();
    img.src = def.src; img.alt = def.name; img.draggable = false; img.decoding = 'async';
    node.appendChild(img);
    placeItem(node, it);
    return node;
  }
  function placeItem(node, it) {
    const def = ITEM_DEFS.get(it.k);
    node.style.left = (it.x * PW).toFixed(1) + 'px';
    node.style.top = (it.y * PH).toFixed(1) + 'px';
    node.style.width = (def.w * it.s).toFixed(1) + 'px';
    node.style.setProperty('--r', it.r.toFixed(1) + 'deg');
  }

  function setSize(node, fs) { node.style.fontSize = fs + 'px'; node.style.setProperty('--fsz', fs + 'px'); }
  function paperFace(paperId, extra) {
    const f = el('div', 'face paper paper--' + paperId + (extra ? ' ' + extra : ''));
    f.appendChild(el('div', 'paper__bg'));
    return f;
  }
  function applyHand(face, fontId, inkId) {
    const font = pick(FONTS, fontId, 'rabbit');
    face.style.setProperty('--hand', font.css + ", 'Rabbit', sans-serif");
    face.style.setProperty('--hs', font.hs + 'px');
    face.style.setProperty('--bc', String(font.bc));
    face.style.setProperty('--ink', pick(INKS, inkId, 'blue').color);
  }
  function headEl(fromNode, dateText) {
    const head = el('div', 'head');
    const from = el('div', 'head__field head__field--from');
    from.append(txt('span', 'head__label', 'จาก'), fromNode);
    const date = el('div', 'head__field head__field--date');
    date.append(txt('span', 'head__label', 'วันที่'), txt('span', 'head__val', dateText));
    head.append(from, date);
    return head;
  }

  function entryFace(p, pno) {
    const f = paperFace(p.paper);
    applyHand(f, p.font, p.ink);
    f.appendChild(headEl(txt('span', 'head__val', p.from), fmtDate(p.t)));
    const msg = el('div', 'msg');
    msg.textContent = p.message;
    setSize(msg, p.fs || pick(FONTS, p.font).fs);
    f.appendChild(msg);
    const items = el('div', 'items');
    p.items.forEach((it) => items.appendChild(itemEl(it)));
    f.appendChild(items);
    f.appendChild(txt('div', 'pno', '— ' + pno + ' —'));
    return f;
  }

  const SPARKLE = '<svg class="cover__sparkle" viewBox="-12 -12 24 24"><path d="M0-11C1 -3 3-1 11 0 3 1 1 3 0 11-1 3-3 1-11 0-3-1-1-3 0-11Z"/></svg>';
  const STITCH = '<svg class="cover__stitch" viewBox="0 0 420 600"><rect x="26" y="13" width="381" height="574" rx="10"/></svg>';
  const STITCH_BACK = '<svg class="cover__stitch" viewBox="0 0 420 600"><rect x="13" y="13" width="381" height="574" rx="10"/></svg>';

  function frontCover() {
    const f = el('div', 'face cover');
    f.innerHTML =
      '<div class="cover__stars"></div><div class="cover__spine"></div>' + STITCH +
      '<div class="cover__label">' +
        '<img class="cover__tape" src="stickers/gingham-tape.webp" alt="" draggable="false">' +
        '<div class="cover__kicker">NO. ๑ · ปี ' + thaiNum(new Date().getFullYear() + 543) + '</div>' +
        '<h1 class="cover__title">สมุดขี้ฟ้อง<span></span></h1>' +
        '<div class="cover__sub">ฟ้องได้ บ่นได้ อ่านได้ทุกคน <span class="cover__heart">♥</span></div>' +
      '</div>' +
      '<img class="cover__stk" src="stickers/sun.webp" alt="" draggable="false" style="left:300px;top:82px;width:94px;transform:rotate(12deg)">' +
      '<img class="cover__stk" src="stickers/chat-bubbles.webp" alt="" draggable="false" style="left:52px;top:430px;width:96px;transform:rotate(-10deg)">' +
      '<img class="cover__stk" src="stickers/flower-patch.webp" alt="" draggable="false" style="left:232px;top:452px;width:106px;transform:rotate(9deg)">' +
      '<div class="cover__strap"><span class="cover__snap"></span></div>' +
      SPARKLE + '<div class="cover__shade"></div>';
    $('.cover__title span', f).textContent = 'ของ' + OWNER;
    return f;
  }
  function backCover() {
    const f = el('div', 'face cover cover--back');
    f.innerHTML =
      '<div class="cover__stars"></div><div class="cover__spine"></div>' + STITCH_BACK +
      '<div class="cover__strap"></div>' +
      '<div class="cover__emboss"><span></span><small>HANDMADE · WITH LOVE</small></div>' +
      '<div class="cover__shade"></div>';
    $('.cover__emboss span', f).textContent = 'สมุดขี้ฟ้องของ' + OWNER;
    return f;
  }
  function insideFront() {
    const f = el('div', 'face lining lining--left');
    f.innerHTML =
      '<div class="lining__fold"></div><div class="lining__edge"></div>' +
      '<div class="card"><div class="card__title">กติกาของสมุดเล่มนี้</div><ul class="card__list">' +
        '<li><b>๑.</b><span>ฟ้องได้ บ่นได้ ระบายได้ บอกรักก็ได้</span></li>' +
        '<li><b>๒.</b><span>ไม่อยากบอกชื่อ เป็นนิรนามได้เลย</span></li>' +
        '<li><b>๓.</b><span>เขียนถึงใคร เขียนแบบใจดีหน่อยน้า</span></li>' +
        '<li><b>๔.</b><span></span></li>' +
      '</ul></div>' +
      '<div class="pocket"><div class="pocket__stars"></div><div class="pocket__label">ช่องเก็บความลับ</div></div>';
    $('.card__list li:last-child span', f).textContent = 'ทุกหน้าใครก็เปิดอ่านได้ (' + OWNER + 'ก็อ่าน)';
    return f;
  }
  function insideBack() {
    const f = el('div', 'face lining lining--right');
    f.innerHTML =
      '<div class="lining__fold"></div><div class="lining__edge"></div>' +
      '<div class="ticket"><div class="ticket__big">ขอบคุณที่แวะมา<br>อ่านนะ</div>' +
      '<div class="ticket__small">มีอะไรอยากเล่าอีก<br>กลับมาเขียนต่อได้ทุกเมื่อ</div></div>' +
      '<img class="cover__stk" src="stickers/snowman.webp" alt="" draggable="false" style="left:290px;top:110px;width:74px;transform:rotate(9deg);z-index:4">' +
      '<div class="pocket"><div class="pocket__stars"></div></div>';
    return f;
  }

  function introFace(entries, state) {
    const f = paperFace('grid');
    const box = el('div', 'intro');
    box.appendChild(txt('div', 'intro__hello', 'สวัสดีจ้า'));
    box.appendChild(txt('p', 'intro__p', 'สมุดเล่มนี้เป็นของ' + OWNER));
    box.appendChild(txt('p', 'intro__p', 'ใครมีเรื่องอยากฟ้อง อยากบ่น'));
    box.appendChild(txt('p', 'intro__p', 'หรือแค่อยากเล่าอะไรให้ฟัง'));
    box.appendChild(txt('p', 'intro__p', 'เขียนทิ้งไว้ในนี้ได้เลยนะ'));
    let count;
    if (state === 'loading') count = 'กำลังนับหน้า…';
    else if (!entries.length) count = 'ยังไม่มีใครเขียนเลย';
    else count = 'มีคนมาเขียนแล้ว ' + entries.length + ' หน้า';
    box.appendChild(txt('div', 'intro__count', count));
    if (DEMO) box.appendChild(txt('div', 'intro__demo', 'ตอนนี้เป็นโหมดทดลอง หน้าที่เขียนจะเก็บไว้แค่ในเครื่องนี้'));
    f.appendChild(box);
    const how = el('div', 'intro__how');
    how.innerHTML = '<ul>' +
      '<li><b>✎</b><span>วิธีเปิดสมุด</span></li>' +
      '<li><b>·</b><span>ลากมุมกระดาษ หรือปัดซ้ายขวา</span></li>' +
      '<li><b>·</b><span>แตะชื่อหน้าข้างล่าง เพื่อข้ามหน้า</span></li>' +
      '<li><b>·</b><span>กด "เขียนฟ้อง" ถ้าอยากเขียนบ้าง</span></li></ul>';
    f.appendChild(how);
    const items = el('div', 'items');
    items.appendChild(itemEl({ k: 'sleepy-cat', x: 0.75, y: 0.875, r: -4, s: 0.82 }));
    items.appendChild(itemEl({ k: 'paper-star', x: 0.85, y: 0.13, r: 14, s: 0.62 }));
    f.appendChild(items);
    f.appendChild(txt('div', 'pno', '— 1 —'));
    return f;
  }
  function blankFace(pno) {
    const f = paperFace('grid');
    const cta = el('div', 'blank-cta');
    cta.append(
      txt('div', 'blank-cta__big', 'หน้านี้ยังว่างอยู่'),
      txt('div', 'blank-cta__small', 'มีอะไรอยากฟ้อง' + OWNER + 'มั้ย?'),
    );
    const btn = txt('button', 'blank-cta__btn', 'เขียนหน้านี้');
    btn.type = 'button';
    btn.dataset.action = 'write';
    cta.appendChild(btn);
    f.appendChild(cta);
    const items = el('div', 'items');
    items.appendChild(itemEl({ k: 'pink-sprout', x: 0.83, y: 0.15, r: 10, s: 0.8 }));
    f.appendChild(items);
    f.appendChild(txt('div', 'pno', '— ' + pno + ' —'));
    return f;
  }
  function restFace(pno) {
    const f = paperFace('grid');
    f.appendChild(txt('div', 'blank-note', 'เว้นไว้ให้หน้าต่อไปนะ'));
    f.appendChild(txt('div', 'pno', '— ' + pno + ' —'));
    return f;
  }

  function pageEl(face, cls, hard) {
    const p = el('div', 'page ' + (cls || ''));
    p.dataset.density = hard ? 'hard' : 'soft';
    p.appendChild(face);
    return p;
  }

  // ลำดับหน้า: [ปกหน้า][ปกใน] [แนะนำ] [หน้าที่เขียน…] [หน้าว่าง] ([เว้น]) [ปกในหลัง][ปกหลัง]
  function buildPages(entries, state) {
    const pages = [];
    pages.push(pageEl(frontCover(), 'page--hard page--front', true));
    pages.push(pageEl(insideFront(), 'page--hard', true));
    pages.push(pageEl(introFace(entries, state), 'page--paper'));
    entries.forEach((p, i) => pages.push(pageEl(entryFace(p, i + 2), 'page--paper page--entry')));
    pages.push(pageEl(blankFace(entries.length + 2), 'page--paper page--blank'));
    if (entries.length % 2 === 1) pages.push(pageEl(restFace(entries.length + 3), 'page--paper'));
    pages.push(pageEl(insideBack(), 'page--hard', true));
    pages.push(pageEl(backCover(), 'page--hard page--back', true));
    pages.forEach((p, i) => p.classList.add(i % 2 ? 'page--left' : 'page--right'));
    return pages;
  }

  // ถ้าข้อความล้นหน้า ย่อฟอนต์ลงจนพอดี (วัดทีเดียวทั้งเล่ม)
  function fitMessages(root) {
    const msgs = Array.from(root.querySelectorAll('.msg'));
    const over = msgs.filter((m) => m.scrollHeight > m.clientHeight + 2);
    over.forEach((m) => {
      let fs = parseFloat(m.style.fontSize) || 22;
      while (m.scrollHeight > m.clientHeight + 2 && fs > 11) { fs -= 1; setSize(m, fs); }
    });
  }

  /* =========================================================
     สมุด (StPageFlip)
     ========================================================= */
  const host = $('#bookHost');
  const shift = $('#bookShift');
  const board = $('#bookBoard');
  const stage = $('#stage');

  const book = {
    pf: null, entries: [], state: 'loading',
    idx: 0, count: 0, w: 0, h: 0, landscape: true, flipping: false, sizeKey: '',
  };

  function measure() {
    const r = stage.getBoundingClientRect();
    const small = innerWidth < 600, short = innerHeight < 520;
    const padX = small ? 14 : 44, padY = short ? 8 : small ? 10 : 30;
    const aw = Math.max(200, r.width - padX * 2);
    const ah = Math.max(260, r.height - padY * 2);
    const hl = Math.min(ah, aw / 2 / RATIO), wl = hl * RATIO;
    const hp = Math.min(ah, aw / RATIO), wp = hp * RATIO;
    const landscape = wl >= 230 && wl >= wp * 0.8;
    const w = Math.floor(landscape ? wl : wp);
    const h = Math.floor(w / RATIO);
    return { w, h, landscape };
  }

  function mountBook(startIdx) {
    const size = measure();
    book.w = size.w; book.h = size.h; book.landscape = size.landscape;
    book.sizeKey = [size.w, size.h, size.landscape].join('x');

    if (book.pf) {
      // StPageFlip ไม่หยุดลูป requestAnimationFrame เองตอน destroy: ปิดงานวาดของเล่มเก่าไว้ก่อน
      try { const r = book.pf.getRender(); r.render = () => {}; r.drawFrame = () => {}; } catch (e) { /* ignore */ }
      try { book.pf.destroy(); } catch (e) { /* ignore */ }
      book.pf = null;
    }
    if (typeof St === 'undefined' || !St.PageFlip) {
      host.innerHTML = '<p class="book-error">เปิดสมุดไม่ได้ ลองรีเฟรชหน้าเว็บอีกทีนะ</p>';
      return;
    }
    host.innerHTML = '';
    host.classList.toggle('is-portrait', !size.landscape);
    host.classList.toggle('is-landscape', size.landscape);
    host.style.setProperty('--fk', (size.w / PW).toFixed(5));
    const bw = size.landscape ? size.w * 2 : size.w;
    host.style.width = bw + 'px';
    host.style.height = size.h + 'px';

    const root = el('div', 'book');
    root.style.width = bw + 'px';
    root.style.height = size.h + 'px';
    host.appendChild(root);
    host.classList.add('is-measuring');

    const pages = buildPages(book.entries, book.state);
    pages.forEach((p) => root.appendChild(p));
    fitMessages(root);
    host.classList.remove('is-measuring');

    book.count = pages.length;
    const start = clamp(startIdx | 0, 0, pages.length - 1);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pf = new St.PageFlip(root, {
      width: size.w, height: size.h, size: 'fixed',
      autoSize: false, usePortrait: true, showCover: true,
      maxShadowOpacity: 0.26, drawShadow: true,
      flippingTime: reduce ? 300 : 860,
      startPage: start, mobileScrollSupport: false,
      clickEventForward: true, useMouseEvents: true,
      showPageCorners: true, disableFlipByClick: false, swipeDistance: 24,
    });
    pf.loadFromHTML(pages);
    book.pf = pf;
    book.idx = pf.getCurrentPageIndex();

    pf.on('flip', (e) => { book.idx = e.data; book.flipping = false; updateBookUI(); });
    pf.on('changeState', (e) => {
      const s = e.data;
      if (s === 'user_fold' && !book.flipping) Sound.rustle();
      if (s === 'flipping') isHardFlip(dirHint) ? Sound.cover(dirHint) : Sound.flip(dirHint);
      book.flipping = s === 'flipping' || s === 'user_fold';
    });
    pf.on('changeOrientation', () => { /* ขนาดคุมเองใน mountBook */ });
    updateBookUI();
  }

  let dirHint = 1;
  // หน้าที่กำลังพลิกเป็นปกแข็งหรือเปล่า (เลือกเสียงให้ตรง)
  function isHardFlip(dir) {
    const n = book.count, i = book.idx;
    const hardPage = (p) => p <= 1 || p >= n - 2;
    if (book.landscape) {
      if (i <= 0 || i >= n - 1) return true;
      return dir > 0 ? hardPage(i + 1) : hardPage(i);
    }
    return dir > 0 ? hardPage(i) : hardPage(i - 1);
  }
  host.addEventListener('pointerdown', (e) => {
    const r = host.getBoundingClientRect();
    dirHint = e.clientX < r.left + r.width / 2 ? -1 : 1;
    if (!book.landscape && e.clientX < r.left + r.width * 0.3) dirHint = -1;
  }, true);
  host.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-action="write"]');
    if (b) { e.preventDefault(); openWriter(); }
  });

  function lastEntryIndex() { return book.entries.length ? book.entries.length + 2 : 2; }
  function blankIndex() { return book.entries.length + 3; }
  function paperTotal() { return book.count - 4; }

  function updateBookUI() {
    const { idx, count, landscape, w } = book;
    let x = 0;
    if (landscape) {
      if (idx <= 0) x = -w / 2;
      else if (idx >= count - 1) x = w / 2;
    }
    shift.style.transform = 'translate3d(' + x + 'px,0,0)';
    board.classList.toggle('is-open', landscape && idx > 0 && idx < count - 1);
    board.style.display = landscape ? '' : 'none';
    host.classList.toggle('is-open', idx > 0 && idx < count - 1);

    const total = paperTotal();
    let main;
    if (idx <= 0) main = 'ปกหน้า';
    else if (idx >= count - 1) main = 'ปกหลัง';
    else {
      const nums = (landscape ? [idx, idx + 1] : [idx]).map((i) => i - 1).filter((n) => n >= 1 && n <= total);
      main = nums.length ? 'หน้า ' + nums.join('–') : (idx === 1 ? 'ปกใน' : 'ปกหลัง');
    }
    $('#pageIndMain').textContent = main;
    $('#pageIndSub').textContent = idx <= 0 ? 'แตะเพื่อข้ามหน้า' : 'จากทั้งหมด ' + total + ' หน้า';
    $('#prevBtn').disabled = idx <= 0;
    $('#nextBtn').disabled = idx >= count - 1;
  }

  function goTo(index, animate) {
    const pf = book.pf;
    if (!pf || book.flipping) return;
    index = clamp(index, 0, book.count - 1);
    dirHint = index < book.idx ? -1 : 1;
    if (animate === false) { pf.turnToPage(index); book.idx = pf.getCurrentPageIndex(); updateBookUI(); Sound.flip(dirHint); return; }
    pf.flip(index);
  }

  let resizeTimer = 0;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const s = measure();
      const key = [s.w, s.h, s.landscape].join('x');
      if (key !== book.sizeKey && !book.flipping) mountBook(book.idx);
      if (!writer.hidden) layoutWriter();
    }, 180);
  }
  addEventListener('resize', onResize);
  addEventListener('orientationchange', onResize);

  /* ---------- ปุ่มแถบล่าง ---------- */
  $('#prevBtn').addEventListener('click', () => { if (book.pf && !book.flipping) { dirHint = -1; book.pf.flipPrev('bottom'); } });
  $('#nextBtn').addEventListener('click', () => { if (book.pf && !book.flipping) { dirHint = 1; book.pf.flipNext('bottom'); } });
  $('#writeBtn').addEventListener('click', () => openWriter());

  const jump = $('#jump'), jumpRange = $('#jumpRange'), pageInd = $('#pageInd');
  function openJump() {
    const total = paperTotal();
    jumpRange.max = String(total);
    const cur = clamp(book.idx - 1, 1, total);
    jumpRange.value = String(cur);
    $('#jumpVal').textContent = 'หน้า ' + cur;
    jump.hidden = false;
    pageInd.setAttribute('aria-expanded', 'true');
    Sound.pop();
  }
  function closeJump() { jump.hidden = true; pageInd.setAttribute('aria-expanded', 'false'); }
  pageInd.addEventListener('click', (e) => { e.stopPropagation(); jump.hidden ? openJump() : closeJump(); });
  jumpRange.addEventListener('input', () => { $('#jumpVal').textContent = 'หน้า ' + jumpRange.value; });
  jumpRange.addEventListener('change', () => { goTo(Number(jumpRange.value) + 1); });
  jump.addEventListener('click', (e) => {
    e.stopPropagation();
    const b = e.target.closest('[data-jump]');
    if (!b) return;
    const kind = b.dataset.jump;
    if (kind === 'first') goTo(2);
    if (kind === 'latest') goTo(lastEntryIndex());
    if (kind === 'random') {
      if (!book.entries.length) { toast('ยังไม่มีหน้าให้สุ่มเลย มาเขียนเป็นคนแรกมั้ย'); return; }
      let i = 3 + Math.floor(Math.random() * book.entries.length);
      if (book.entries.length > 1 && (i === book.idx || i === book.idx + 1)) i = 3 + ((i - 3 + 1) % book.entries.length);
      goTo(i);
    }
    closeJump();
  });
  document.addEventListener('click', (e) => { if (!jump.hidden && !jump.contains(e.target)) closeJump(); });

  addEventListener('keydown', (e) => {
    if (!writer.hidden) { if (e.key === 'Escape') closeWriter(); return; }
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (!book.pf || book.flipping) return;
    if (e.key === 'ArrowRight') { dirHint = 1; book.pf.flipNext(); }
    else if (e.key === 'ArrowLeft') { dirHint = -1; book.pf.flipPrev(); }
    else if (e.key === 'Home') goTo(0);
    else if (e.key === 'End') goTo(lastEntryIndex());
    else if (e.key === 'Escape') closeJump();
  });

  /* ---------- เสียง/แชร์ ---------- */
  const soundBtn = $('#soundBtn');
  function syncSoundBtn() {
    soundBtn.setAttribute('aria-pressed', Sound.on ? 'true' : 'false');
    soundBtn.setAttribute('aria-label', Sound.on ? 'ปิดเสียง' : 'เปิดเสียง');
  }
  soundBtn.addEventListener('click', () => { Sound.toggle(); syncSoundBtn(); toast(Sound.on ? 'เปิดเสียงกระดาษแล้ว' : 'ปิดเสียงแล้วนะ'); });
  syncSoundBtn();

  $('#shareBtn').addEventListener('click', async () => {
    const url = location.href.split('#')[0];
    const data = { title: document.title, text: 'มาเขียนฟ้อง' + OWNER + 'กัน แล้วแอบอ่านของคนอื่นได้ด้วย', url };
    if (navigator.share) {
      try { await navigator.share(data); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast('คัดลอกลิงก์แล้ว ส่งให้เพื่อนได้เลย');
    } catch (e) {
      toast('คัดลอกลิงก์นี้ไปแชร์ได้เลย: ' + url, null, 6000);
    }
  });

  /* ---------- ป้ายแจ้งเตือน ---------- */
  const toastEl = $('#toast');
  let toastTimer = 0;
  function toast(message, action, ms) {
    clearTimeout(toastTimer);
    toastEl.classList.remove('is-out');
    toastEl.hidden = true;
    void toastEl.offsetWidth;
    $('#toastMsg').textContent = message;
    const act = $('#toastAct');
    if (action) {
      act.hidden = false; act.textContent = action.label;
      act.onclick = () => { hideToast(); action.run(); };
    } else { act.hidden = true; act.onclick = null; }
    toastEl.hidden = false;
    toastTimer = setTimeout(hideToast, ms || (action ? 6500 : 2800));
  }
  function hideToast() {
    toastEl.classList.add('is-out');
    toastTimer = setTimeout(() => { toastEl.hidden = true; toastEl.classList.remove('is-out'); }, 240);
  }

  /* =========================================================
     โต๊ะเขียน
     ========================================================= */
  const writer = $('#writer');
  const wPaper = $('#writerPaper');
  const wDesk = $('#writerDesk');
  const sendBtns = Array.from(writer.querySelectorAll('[data-send]'));
  let draft = null, wFace = null, wTa = null, wFrom = null, wCounter = null, wItems = null;
  let selected = null, lastGood = '', sending = false;

  function freshDraft() { return { from: '', message: '', paper: 'grid', font: 'rabbit', ink: 'blue', items: [], fs: 0 }; }
  function loadDraft() {
    const d = LS.get(KEY.draft, null);
    const base = freshDraft();
    if (!d || typeof d !== 'object') return base;
    return {
      from: String(d.from || '').slice(0, 24),
      message: String(d.message || '').slice(0, MAX_CHARS),
      paper: pick(PAPERS, d.paper, 'grid').id,
      font: pick(FONTS, d.font, 'rabbit').id,
      ink: pick(INKS, d.ink, 'blue').id,
      items: normItems(d.items).slice(0, MAX_ITEMS),
      fs: 0,
      cid: typeof d.cid === 'string' ? d.cid.replace(/[^a-z0-9]/gi, '').slice(0, 24) : undefined,
    };
  }
  let saveT = 0;
  function saveDraft() {
    if (draft) draft.cid = undefined; // แก้ไขแล้ว = หน้าใหม่ ไม่ใช่การส่งซ้ำ
    clearTimeout(saveT); saveT = setTimeout(() => LS.set(KEY.draft, draft), 250);
  }

  function buildWriterFace() {
    wPaper.innerHTML = '';
    wFace = paperFace(draft.paper, 'is-editing');
    applyHand(wFace, draft.font, draft.ink);
    wFrom = document.createElement('input');
    wFrom.className = 'head__val head__val--input';
    wFrom.type = 'text'; wFrom.maxLength = 24; wFrom.placeholder = 'นิรนาม';
    wFrom.autocomplete = 'off'; wFrom.spellcheck = false;
    wFrom.setAttribute('aria-label', 'ชื่อคนเขียน (เว้นว่างได้)');
    wFrom.value = draft.from;
    wFace.appendChild(headEl(wFrom, fmtDate(Date.now())));
    wTa = document.createElement('textarea');
    wTa.className = 'msg';
    wTa.maxLength = MAX_CHARS;
    wTa.placeholder = 'อยากฟ้องอะไร' + OWNER + ' เขียนตรงนี้เลย…';
    wTa.setAttribute('aria-label', 'ข้อความ');
    wTa.spellcheck = false;
    wTa.value = draft.message;
    wFace.appendChild(wTa);
    wItems = el('div', 'items');
    wFace.appendChild(wItems);
    draft.items.forEach((it) => wItems.appendChild(editableItem(it)));
    wCounter = el('div', 'counter');
    wFace.appendChild(wCounter);
    wPaper.appendChild(wFace);

    wFrom.addEventListener('input', (e) => { draft.from = wFrom.value; inkSound(e); saveDraft(); });
    wTa.addEventListener('input', onTaInput);
    wTa.addEventListener('focus', () => { writer.classList.add('is-typing'); deselect(); setTimeout(layoutWriter, 260); });
    wTa.addEventListener('blur', () => { writer.classList.remove('is-typing'); setTimeout(layoutWriter, 260); });
    wFrom.addEventListener('focus', () => { writer.classList.add('is-typing'); deselect(); });
    wFrom.addEventListener('blur', () => writer.classList.remove('is-typing'));
    wFace.addEventListener('pointerdown', (e) => { if (!e.target.closest('.it')) deselect(); });
    lastGood = wTa.value;
    fitWriter();
  }

  function inkSound(e) {
    const t = e && e.inputType || '';
    if (t.startsWith('delete')) Sound.erase(); else Sound.scratch();
  }
  function onTaInput(e) {
    const caret = wTa.selectionStart;
    fitWriter();
    if (wTa.scrollHeight > wTa.clientHeight + 2) {
      wTa.value = lastGood;
      fitWriter();
      try { wTa.setSelectionRange(Math.max(0, caret - 1), Math.max(0, caret - 1)); } catch (err) {}
      toast('หน้านี้เต็มแล้วน้า ลองสรุปให้สั้นลงนิดนึง');
      return;
    }
    lastGood = wTa.value;
    draft.message = wTa.value;
    inkSound(e);
    saveDraft();
  }
  function fitWriter() {
    const font = pick(FONTS, draft.font);
    let fs = font.fs;
    setSize(wTa, fs);
    while (wTa.scrollHeight > wTa.clientHeight + 2 && fs > 12) { fs -= 1; setSize(wTa, fs); }
    draft.fs = fs;
    const n = wTa.value.length;
    wCounter.textContent = n + '/' + MAX_CHARS;
    wCounter.classList.toggle('is-full', n >= MAX_CHARS);
  }

  function layoutWriter() {
    if (writer.hidden) return;
    const vv = window.visualViewport;
    if (vv) {
      writer.style.top = vv.offsetTop + 'px';
      writer.style.height = vv.height + 'px';
    }
    const r = wDesk.getBoundingClientRect();
    const pad = innerWidth < 860 ? 6 : 10;
    const k = Math.max(0.2, Math.min((r.width - pad * 2) / PW, (r.height - pad * 2) / PH));
    writer.style.setProperty('--wk', k.toFixed(4));
  }
  if (window.visualViewport) {
    visualViewport.addEventListener('resize', () => layoutWriter());
    visualViewport.addEventListener('scroll', () => layoutWriter());
  }

  /* ---------- สติกเกอร์บนโต๊ะเขียน ---------- */
  function editableItem(it) {
    const node = itemEl(it);
    const rot = el('span', 'it__h it__h--rot'); rot.dataset.role = 'rot';
    const del = el('span', 'it__h it__h--del'); del.dataset.role = 'del';
    rot.setAttribute('aria-hidden', 'true'); del.setAttribute('aria-hidden', 'true');
    node.append(rot, del);
    node._it = it;
    node.addEventListener('pointerdown', (e) => onItemDown(e, node));
    return node;
  }
  function deselect() { if (selected) selected.classList.remove('is-sel'); selected = null; }
  function select(node) {
    if (selected !== node) deselect();
    selected = node; node.classList.add('is-sel');
    if (wItems.lastElementChild !== node) wItems.appendChild(node);
    const it = node._it;
    const i = draft.items.indexOf(it);
    if (i > -1 && i !== draft.items.length - 1) { draft.items.splice(i, 1); draft.items.push(it); }
  }

  function onItemDown(e, node) {
    e.preventDefault(); e.stopPropagation();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    const it = node._it;
    const role = e.target.dataset && e.target.dataset.role;
    if (role === 'del') {
      Sound.peel();
      draft.items = draft.items.filter((x) => x !== it);
      node.remove(); selected = null; saveDraft();
      return;
    }
    select(node);
    const k = parseFloat(getComputedStyle(writer).getPropertyValue('--wk')) || 1;
    const rect = node.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const st = { x: e.clientX, y: e.clientY, ix: it.x, iy: it.y, r: it.r, s: it.s,
      a0: Math.atan2(e.clientY - cy, e.clientX - cx), d0: Math.max(8, Math.hypot(e.clientX - cx, e.clientY - cy)) };
    let moved = false;
    try { node.setPointerCapture(e.pointerId); } catch (err) {}
    const move = (ev) => {
      if (role === 'rot') {
        const a = Math.atan2(ev.clientY - cy, ev.clientX - cx);
        const d = Math.hypot(ev.clientX - cx, ev.clientY - cy);
        let r = st.r + (a - st.a0) * 180 / Math.PI;
        r = ((r + 540) % 360) - 180;
        if (Math.abs(r) < 3) r = 0;
        it.r = r;
        it.s = clamp(st.s * d / st.d0, 0.4, 2.4);
      } else {
        it.x = clamp(st.ix + (ev.clientX - st.x) / k / PW, 0.03, 0.97);
        it.y = clamp(st.iy + (ev.clientY - st.y) / k / PH, 0.03, 0.97);
      }
      if (!moved && Math.hypot(ev.clientX - st.x, ev.clientY - st.y) > 3) { moved = true; if (role !== 'rot') Sound.peel(); }
      placeItem(node, it);
    };
    const up = () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
      if (moved) { ITEM_DEFS.get(it.k).kind === 'stamp' ? Sound.stamp() : Sound.press(); saveDraft(); }
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);
  }

  function addItem(k) {
    if (draft.items.length >= MAX_ITEMS) { toast('แปะได้สูงสุด ' + MAX_ITEMS + ' ชิ้นต่อหน้านะ'); return; }
    const def = ITEM_DEFS.get(k);
    const n = draft.items.length;
    const spots = [[0.72, 0.8], [0.28, 0.81], [0.5, 0.86], [0.8, 0.62], [0.2, 0.63], [0.5, 0.7], [0.78, 0.9], [0.22, 0.9]];
    const spot = spots[n % spots.length];
    const it = {
      k,
      x: def.kind === 'tape' ? 0.88 : clamp(spot[0] + (Math.random() - 0.5) * 0.06, 0.05, 0.95),
      y: def.kind === 'tape' ? 0.05 : clamp(spot[1] + (Math.random() - 0.5) * 0.05, 0.05, 0.95),
      r: def.kind === 'tape' ? 36 : Math.round((Math.random() - 0.5) * 22),
      s: 1,
    };
    draft.items.push(it);
    const node = editableItem(it);
    wItems.appendChild(node);
    select(node);
    node.animate([{ transform: 'translate(-50%,-50%) rotate(' + it.r + 'deg) scale(1.35)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(' + it.r + 'deg) scale(1)', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
    if (def.kind === 'stamp') Sound.stamp();
    else { Sound.peel(); setTimeout(() => Sound.press(), 200); }
    saveDraft();
  }

  /* ---------- กล่องเครื่องมือ ---------- */
  function buildTools() {
    const optPaper = $('#optPaper');
    PAPERS.forEach((p) => {
      const b = el('button', 'opt opt--paper');
      b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.paper = p.id;
      const sw = el('span', 'swatch');
      sw.appendChild(paperFace(p.id));
      b.append(sw, txt('span', 'opt__cap', p.name));
      b.addEventListener('click', () => { draft.paper = p.id; refreshFace(); Sound.pop(); saveDraft(); syncTools(); });
      optPaper.appendChild(b);
    });
    const optFont = $('#optFont');
    FONTS.forEach((f) => {
      const b = el('button', 'opt opt--font');
      b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.font = f.id;
      const s = txt('span', 'opt__sample', 'สวัสดี' + OWNER);
      s.style.fontFamily = f.css + ", 'Rabbit', sans-serif";
      s.style.fontSize = Math.round(f.fs * 1.05) + 'px';
      b.append(s, txt('span', 'opt__cap', f.name));
      b.addEventListener('click', () => { draft.font = f.id; applyHand(wFace, draft.font, draft.ink); fitWriter(); Sound.scratch(); saveDraft(); syncTools(); });
      optFont.appendChild(b);
    });
    const optInk = $('#optInk');
    INKS.forEach((k) => {
      const b = el('button', 'opt opt--ink');
      b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.ink = k.id;
      const dot = el('span', 'ink-dot'); dot.style.setProperty('--c', k.color);
      b.append(dot, txt('span', 'opt__cap', k.name));
      b.addEventListener('click', () => { draft.ink = k.id; applyHand(wFace, draft.font, draft.ink); Sound.pop(); saveDraft(); syncTools(); });
      optInk.appendChild(b);
    });
    const fill = (box, list) => list.forEach((d) => {
      const b = el('button', 'opt opt--sticker');
      b.type = 'button'; b.title = d.name; b.setAttribute('aria-label', 'แปะ ' + d.name);
      const img = new Image(); img.src = d.src; img.alt = ''; img.draggable = false; img.loading = 'lazy';
      b.appendChild(img);
      b.addEventListener('click', () => addItem(d.id));
      box.appendChild(b);
    });
    fill($('#optSticker'), STICKERS);
    fill($('#optStamp'), STAMPS);

    // กันไม่ให้แป้นพิมพ์ปิดก่อนคลิก (ไม่งั้นเลย์เอาต์ขยับแล้วกดพลาด)
    writer.querySelectorAll('.tab, .opt').forEach((b) => b.addEventListener('pointerdown', (e) => { if (writer.classList.contains('is-typing')) e.preventDefault(); }));
    writer.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => {
      writer.querySelectorAll('.tab').forEach((x) => x.setAttribute('aria-selected', String(x === t)));
      writer.querySelectorAll('.panel').forEach((p) => { p.hidden = p.dataset.panel !== t.dataset.tab; });
      if (document.activeElement === wTa || document.activeElement === wFrom) document.activeElement.blur();
      writer.classList.remove('is-typing');
      Sound.pop();
    }));
  }
  function syncTools() {
    writer.querySelectorAll('[data-paper]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.paper === draft.paper)));
    writer.querySelectorAll('[data-font]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.font === draft.font)));
    writer.querySelectorAll('[data-ink]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.ink === draft.ink)));
  }
  function refreshFace() {
    PAPERS.forEach((p) => wFace.classList.remove('paper--' + p.id));
    wFace.classList.add('paper--' + draft.paper);
  }

  let returnFocus = null;
  function openWriter() {
    if (!writer.hidden) return;
    closeJump();
    returnFocus = document.activeElement;
    draft = loadDraft();
    writer.hidden = false;
    writer.classList.remove('is-closing');
    wPaper.classList.remove('is-sent', 'is-sending');
    buildWriterFace();
    syncTools();
    layoutWriter();
    requestAnimationFrame(() => { layoutWriter(); fitWriter(); });
    Sound.rustle();
    if (matchMedia('(pointer: fine)').matches) setTimeout(() => wTa.focus({ preventScroll: true }), 380);
  }
  function closeWriter(after) {
    if (writer.hidden || writer.classList.contains('is-closing')) return;
    if (draft) { draft.from = wFrom.value; draft.message = wTa.value; LS.set(KEY.draft, draft); }
    writer.classList.add('is-closing');
    setTimeout(() => {
      writer.hidden = true;
      writer.classList.remove('is-closing', 'is-typing');
      wPaper.classList.remove('is-sent', 'is-sending');
      deselect();
      if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
      if (after) after();
    }, after ? 10 : 260);
  }
  writer.addEventListener('click', (e) => { if (e.target.closest('[data-close]') && !sending) closeWriter(); });
  const tearBtn = $('#tearBtn');
  const tearLabel = tearBtn.innerHTML;
  let tearArmed = 0;
  function disarmTear() { clearTimeout(tearArmed); tearArmed = 0; tearBtn.innerHTML = tearLabel; tearBtn.classList.remove('is-armed'); }
  tearBtn.addEventListener('click', () => {
    // แตะสองครั้งเพื่อยืนยัน กันฉีกพลาด
    if ((wTa.value.trim() || draft.items.length) && !tearArmed) {
      tearBtn.textContent = 'แตะอีกทีเพื่อฉีกจริง';
      tearBtn.classList.add('is-armed');
      tearArmed = setTimeout(disarmTear, 3200);
      Sound.pop();
      return;
    }
    disarmTear();
    const keep = { paper: draft.paper, font: draft.font, ink: draft.ink, from: draft.from };
    draft = Object.assign(freshDraft(), keep);
    LS.set(KEY.draft, draft);
    Sound.peel();
    buildWriterFace(); syncTools(); layoutWriter();
  });
  sendBtns.forEach((b) => b.addEventListener('click', submit));

  const ERRORS = {
    empty: 'ยังไม่ได้เขียนอะไรเลยน้า',
    too_long: 'ยาวไปนิดนึง ลองตัดให้สั้นลงหน่อยนะ',
    slow_down: 'ใจเย็นๆ ก่อนน้า เพิ่งเขียนไปเมื่อกี้เอง รอแป๊บนึงแล้วค่อยติดใหม่',
    busy: 'ตอนนี้คนเขียนเยอะ ลองกดอีกทีนะ',
  };

  async function submit() {
    if (sending) return;
    draft.from = wFrom.value; draft.message = wTa.value;
    const message = wTa.value.replace(/\s+$/, '');
    if (!message.trim()) {
      wPaper.classList.remove('is-shake'); void wPaper.offsetWidth; wPaper.classList.add('is-shake');
      Sound.erase();
      toast(ERRORS.empty);
      return;
    }
    deselect();
    sending = true;
    sendBtns.forEach((b) => { b.setAttribute('aria-busy', 'true'); b.firstElementChild.textContent = 'กำลังติด…'; });
    wPaper.classList.add('is-sending');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    const payload = {
      from: draft.from.trim(), message,
      paper: draft.paper, font: draft.font, ink: draft.ink, fs: draft.fs,
      items: draft.items.map((i) => ({ k: i.k, x: +i.x.toFixed(4), y: +i.y.toFixed(4), r: +i.r.toFixed(1), s: +i.s.toFixed(3) })),
      device: deviceId, cid: draft.cid || (draft.cid = rid() + rid()), website: '',
    };
    LS.set(KEY.draft, draft);
    try {
      let page;
      try {
        page = await Store.add(payload);
      } catch (netErr) {
        // เน็ตสะดุดตอนรอคำตอบ: เช็กก่อนว่าหน้านี้ไปถึงสมุดแล้วหรือยัง
        if (netErr && netErr.code) throw netErr;
        const list = await Store.list().catch(() => []);
        page = list.find((p) => p.id === payload.cid);
        if (!page) throw netErr;
      }
      if (!page) throw new Error('bad_page');
      wPaper.classList.remove('is-sending');
      wPaper.classList.add('is-sent');
      Sound.peel();
      LS.del(KEY.draft);
      draft = Object.assign(freshDraft(), { paper: draft.paper, font: draft.font, ink: draft.ink, from: draft.from });
      LS.set(KEY.draft, draft);
      await sleep(520);
      closeWriter(() => {
        if (!book.entries.some((p) => p.id === page.id)) book.entries.push(page);
        book.entries.sort((a, b) => a.t - b.t);
        const target = book.entries.findIndex((p) => p.id === page.id) + 3;
        const from = book.landscape ? Math.max(0, target - 2) : Math.max(0, target - 1);
        mountBook(Math.min(book.idx, from));
        setTimeout(() => {
          goTo(target);
          setTimeout(() => toast('ติดลงสมุดแล้ว! เป็นหน้าที่ ' + (target - 1)), 700);
        }, 160);
      });
    } catch (err) {
      wPaper.classList.remove('is-sending');
      const code = err && (err.code || err.message);
      toast(ERRORS[code] || 'ส่งไม่ทัน เน็ตอาจสะดุด ลองกดอีกทีนะ (ข้อความยังอยู่)');
    } finally {
      sending = false;
      sendBtns.forEach((b) => { b.removeAttribute('aria-busy'); b.firstElementChild.textContent = 'ติดลงสมุด'; });
    }
  }

  /* =========================================================
     เริ่มต้น + เช็กหน้าใหม่
     ========================================================= */
  const sameIds = (a, b) => a.length === b.length && a.every((p, i) => p.id === b[i].id);

  function applyEntries(list, opts) {
    const prev = book.entries;
    if (sameIds(prev, list) && book.state === 'ready') return 0;
    const prevIds = new Set(prev.map((p) => p.id));
    const added = list.filter((p) => !prevIds.has(p.id));
    book.entries = list;
    book.state = 'ready';
    if (!book.flipping) mountBook(book.idx);
    if (opts && opts.announce && added.length) {
      const first = list.findIndex((p) => p.id === added[0].id) + 3;
      toast('มีคนมาเขียนเพิ่ม ' + added.length + ' หน้า', { label: 'ไปอ่าน', run: () => goTo(first) });
    }
    return added.length;
  }

  async function refresh(announce) {
    if (!writer.hidden || book.flipping) return;
    try {
      const list = await Store.list();
      applyEntries(list, { announce });
    } catch (e) { /* เงียบไว้ รอบหน้าค่อยลองใหม่ */ }
  }

  async function loadFonts() {
    const wants = FONTS.map((f) => document.fonts.load('20px ' + f.css, 'กขคabc')).concat([document.fonts.load('700 14px "MN Burger"', 'กข')]);
    await Promise.race([Promise.all(wants).catch(() => {}), sleep(3500)]);
  }

  async function init() {
    document.title = 'สมุดขี้ฟ้องของ' + OWNER;
    $('#brandTitle').innerHTML = 'สมุดขี้ฟ้อง<span></span>';
    $('#brandTitle span').textContent = 'ของ' + OWNER;
    $('.writer__title').textContent = 'เขียนฟ้อง' + OWNER;
    $('.brand').setAttribute('aria-label', 'สมุดขี้ฟ้องของ' + OWNER);
    buildTools();

    await loadFonts();
    const cached = Store.cached();
    if (cached && cached.length) { book.entries = cached.map(normPage).filter(Boolean); book.state = 'ready'; }
    mountBook(0);

    try {
      const list = await Store.list();
      applyEntries(list);
    } catch (e) {
      book.state = 'ready';
      if (!book.flipping) mountBook(book.idx);
      toast('เปิดสมุดไม่สำเร็จ ลองรีเฟรชอีกทีนะ');
    }

    if (!DEMO) {
      const every = Math.max(20, Number(CFG.POLL_SECONDS) || 60) * 1000;
      setInterval(() => { if (document.visibilityState === 'visible') refresh(true); }, every);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(true); });
    }
  }

  init();
})();
