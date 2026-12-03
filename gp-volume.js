/* GP sound volume (user, 3 Dec 2026): her coworker found the voices too loud even with the device turned down, so every
   page of the kids' site and GB Magic Library gets one volume for everything it plays: recorded voices, videos, the
   game sounds made in code and the browser voice. A small speaker button (bottom left) opens a bar to drag
   from off to loud (= as the recordings are, before 3 Dec); it starts at half volume (the default; "2 is good").
   The choice is saved on the device (both sites share it: same address gp-eis.github.io) and reaches every open page.
   The build scripts add this file to every page (gpfis-site/tools/build_online.cjs, cest-la-vie/tools/build_online.cjs);
   the programmes need no change. It must load before the page's own scripts.
   iPhone/iPad: Safari ignores a recording's own volume setting, so there recordings from our own site play through a
   Web Audio volume knob instead. Story videos stored on another address (GB's Cloudflare videos) cannot be routed that
   way and keep the device volume only on iPhone/iPad. */
(function () {
  if (window.GPVolume) return;
  const isFrame = !!(document.currentScript && document.currentScript.hasAttribute('data-frame'));   // a page that only holds another page (play.html)
  window.GPVolumeFrame = isFrame;
  const KEY = 'gpVolume';
  const read = () => { const v = parseFloat(localStorage.getItem(KEY)); return isFinite(v) && v >= 0 && v <= 1 ? v : 0.5; };
  let level = 0.5; try { level = read(); } catch (e) {}

  /* 1. recordings and videos: what a page sets as volume is multiplied by the level */
  const MP = HTMLMediaElement.prototype, D = Object.getOwnPropertyDescriptor(MP, 'volume');
  const els = new Set(), own = new WeakMap();
  const apply = el => { try { D.set.call(el, Math.max(0, Math.min(1, (own.has(el) ? own.get(el) : 1) * level))); } catch (e) {} };
  Object.defineProperty(MP, 'volume', { configurable: true, enumerable: true,
    get() { return own.has(this) ? own.get(this) : D.get.call(this); },
    set(v) { own.set(this, +v); apply(this); } });
  // Safari on iPhone/iPad: the volume setting does nothing (it always reads back 1)
  let fixedVol = false; try { const t = document.createElement('audio'); D.set.call(t, 0.5); fixedVol = D.get.call(t) === 1; } catch (e) {}
  if (/[?&]gpvolweb/.test(location.search)) fixedVol = true;   // test the iPhone/iPad way on a computer
  let ac = null; const knob = new WeakMap(), conn = AudioNode.prototype.connect;
  const ctx = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); } if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  const sameSite = el => { const s = el.currentSrc || el.src || ''; if (!s || /^(blob|data):/.test(s)) return true; try { return new URL(s, location.href).origin === location.origin; } catch (e) { return false; } };
  const route = el => { if (knob.has(el) || !sameSite(el)) return; const a = ctx(); if (!a) return;
    try { const g = a.createGain(); g.gain.value = level; conn.call(a.createMediaElementSource(el), g); conn.call(g, a.destination); knob.set(el, g); } catch (e) { knob.set(el, null); } };
  const play = MP.play;
  MP.play = function () { if (!els.has(this)) { els.add(this); this.addEventListener("emptied", () => els.delete(this), { once: true }); } apply(this); if (fixedVol) route(this); return play.apply(this, arguments); };
  if (fixedVol) { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} }
  // the volume knob only sounds once a finger has switched it on: do that on the first touch, as phones require
  if (fixedVol) ['pointerdown', 'touchend', 'click', 'keydown'].forEach(t => addEventListener(t, () => ctx(), { capture: true, passive: true }));   // let the silent switch not mute the routed sound
  // videos that start by themselves (autoplay) never call play() from code
  document.addEventListener('play', e => { const el = e.target; if (el instanceof HTMLMediaElement && !els.has(el)) { els.add(el); apply(el); if (fixedVol) route(el); } }, true);

  /* 2. sounds made in code (Web Audio): every path to the speakers goes through one volume knob per sound engine */
  const outs = new WeakMap(), allOuts = new Set();
  const outFor = c => { let g = outs.get(c); if (!g) { g = c.createGain(); g.gain.value = level; conn.call(g, c.destination); outs.set(c, g); allOuts.add(g); } return g; };
  AudioNode.prototype.connect = function (dest) {
    if (typeof AudioDestinationNode !== 'undefined' && dest instanceof AudioDestinationNode) { const args = [...arguments]; args[0] = outFor(dest.context); return conn.apply(this, args); }
    return conn.apply(this, arguments); };

  /* 3. the browser's own voice (used only if a recording is missing) */
  try { const sp = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = u => { try { u.volume = (u.__gpv == null ? (u.__gpv = u.volume) : u.__gpv) * level; } catch (e) {} if (level === 0) return; sp(u); }; } catch (e) {}

  const set = v => { level = v; els.forEach(apply);
    allOuts.forEach(g => { try { g.gain.value = v; } catch (e) {} });
    document.querySelectorAll('audio,video').forEach(el => { els.add(el); apply(el); });
    if (ac) for (const el of els) { const g = knob.get(el); if (g) g.gain.value = v; }
    draw(); };
  addEventListener('storage', e => { if (e.key === KEY) set(read()); });

  /* 4. the button: only on the page the child sees (not on the sideways phone frame around a programme, which only
     holds the programme's page; not twice when one of our pages sits inside another). Tapping it opens a bar to drag
     (user 3 Dec: "a dragging volume adjuster"). The bar's position is the square root of the volume, so the quiet end
     is as easy to set as the loud end; the default half volume sits at about 70%. */
  let btn = null, fill = null, knobEl = null;
  const icon = () => level === 0 ? '🔇' : level < 0.2 ? '🔈' : level < 0.7 ? '🔉' : '🔊';
  function draw() { const p = Math.sqrt(level) * 100; if (btn) btn.textContent = icon(); if (fill) fill.style.width = p + '%'; if (knobEl) knobEl.style.left = p + '%'; }
  function ui() {
    if (isFrame || window.GPFrame) return;   // the phone frames (kids' site kit/play.html, GB play.html)
    try { for (let p = window; p !== window.top; ) { p = p.parent; if (!(p.GPFrame || p.GPVolumeFrame)) return; } } catch (e) { return; }   // every page around this one must be a frame
    // the programmes' house button (ext/home.js) sits bottom left: the speaker then sits just above it
    const hm = document.querySelector('script[data-home]'), lift = hm && hm.dataset.pos !== 'tl' ? 104 : 10;
    const st = document.createElement('style');
    st.textContent = '#gpvol{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:max(' + lift + 'px,env(safe-area-inset-bottom));z-index:2147483600;font-family:system-ui,sans-serif;-webkit-user-select:none;user-select:none;touch-action:none}'
      + '#gpvol>button{width:50px;height:50px;border-radius:50%;border:0;background:rgba(255,255,255,.9);box-shadow:0 2px 8px rgba(0,0,0,.25);font-size:26px;line-height:50px;padding:0;cursor:pointer}'
      + '#gpvol .m{position:absolute;left:0;bottom:58px;display:none;align-items:center;gap:10px;background:rgba(255,255,255,.96);padding:10px 14px;border-radius:18px;box-shadow:0 4px 16px rgba(0,0,0,.25);font-size:20px}'
      + '#gpvol.open .m{display:flex}#gpvol .t{position:relative;width:200px;height:44px;cursor:pointer;touch-action:none}'
      + '#gpvol .t::before{content:"";position:absolute;left:0;right:0;top:17px;height:10px;border-radius:5px;background:#e3e0d8}'
      + '#gpvol .f{position:absolute;left:0;top:17px;height:10px;border-radius:5px;background:#2f6f5e}'
      + '#gpvol .k{position:absolute;top:4px;width:36px;height:36px;margin-left:-18px;border-radius:50%;background:#fff;border:3px solid #2f6f5e;box-sizing:border-box;box-shadow:0 2px 6px rgba(0,0,0,.25)}';
    const w = document.createElement('div'); w.id = 'gpvol';
    btn = document.createElement('button'); btn.type = 'button'; btn.setAttribute('aria-label', 'Volume');
    const m = document.createElement('div'); m.className = 'm';
    const lo = document.createElement('span'); lo.textContent = '🔈';
    const hi = document.createElement('span'); hi.textContent = '🔊';
    const t = document.createElement('div'); t.className = 't'; t.setAttribute('role', 'slider'); t.setAttribute('aria-label', 'Volume');
    fill = document.createElement('div'); fill.className = 'f'; knobEl = document.createElement('div'); knobEl.className = 'k';
    t.append(fill, knobEl); m.append(lo, t, hi);
    const save = () => { try { localStorage.setItem(KEY, String(level)); } catch (x) {} };
    const at = e => { const r = t.getBoundingClientRect(); let p = (e.clientX - r.left) / r.width; p = Math.max(0, Math.min(1, p)); if (p < 0.04) p = 0; set(Math.round(p * p * 1000) / 1000); };
    let dragging = false;
    t.addEventListener('pointerdown', e => { dragging = true; try { t.setPointerCapture(e.pointerId); } catch (x) {} at(e); });
    t.addEventListener('pointermove', e => { if (dragging) at(e); });
    const end = () => { if (!dragging) return; dragging = false; save(); };
    t.addEventListener('pointerup', end); t.addEventListener('pointercancel', end);
    lo.addEventListener('click', () => { set(Math.max(0, Math.round((Math.sqrt(level) - 0.1) ** 2 * 1000) / 1000)); save(); });
    hi.addEventListener('click', () => { set(Math.min(1, Math.round((Math.sqrt(level) + 0.1) ** 2 * 1000) / 1000)); save(); });
    btn.addEventListener('click', e => { e.stopPropagation(); w.classList.toggle('open'); });
    ['pointerdown', 'click', 'touchstart'].forEach(ty => w.addEventListener(ty, e => e.stopPropagation()));   // the page under it never sees these taps
    document.addEventListener('pointerdown', e => { if (!w.contains(e.target)) w.classList.remove('open'); }, true);
    w.append(m, btn); document.head.appendChild(st); document.body.appendChild(w); draw();
  }
  document.body ? ui() : addEventListener('DOMContentLoaded', ui);
  window.GPVolume = { get level() { return level; }, set };
})();
