/* GB Kinder door on the Level A shelf (user 2026-12-23).
   GB Magic Library's Level A stories belong to GB Kinder, a separate GPEIS programme: until the family subscribes,
   the four Level A covers are tied up with a satin gift ribbon and a "GB Kinder" tag. Tapping a cover, the bow or the tag
   opens a card for grown-ups. After subscribing the bow unties, the ribbon slides away and the books open as usual.
   STAND-IN until accounts exist: "이미 구독했어요" (after the parent check) just remembers it on this device
   (localStorage cl.kinder = '1'). URL below = GB Kinder's website (the demo for now). */
(function () {
  const URL = 'https://gp-eis.github.io/gb-kinder/';   // GB Kinder website (demo since 24 Dec); empty = not open yet
  const KEY = 'cl.kinder';
  const on = () => { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const set = v => { try { v ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch (e) {} };
  const cx = 215.5, cy = 444, L = 92, R = 339, T = 363, Bt = 530, w = 28;
  const SVG = `
  <defs>
    <linearGradient id="satH" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9c1d4f"/><stop offset=".18" stop-color="#e44a86"/><stop offset=".42" stop-color="#ff9cc2"/>
      <stop offset=".55" stop-color="#f06298"/><stop offset=".85" stop-color="#c62f6c"/><stop offset="1" stop-color="#8a1844"/></linearGradient>
    <linearGradient id="satV" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9c1d4f"/><stop offset=".18" stop-color="#e44a86"/><stop offset=".42" stop-color="#ff9cc2"/>
      <stop offset=".55" stop-color="#f06298"/><stop offset=".85" stop-color="#c62f6c"/><stop offset="1" stop-color="#8a1844"/></linearGradient>
    <radialGradient id="loop" cx=".35" cy=".3" r=".8">
      <stop offset="0" stop-color="#ffc2da"/><stop offset=".35" stop-color="#f4699d"/><stop offset=".8" stop-color="#c22d69"/><stop offset="1" stop-color="#7d1440"/></radialGradient>
    <radialGradient id="loopIn" cx=".5" cy=".5" r=".6">
      <stop offset="0" stop-color="#6e0f37"/><stop offset="1" stop-color="#b8285f"/></radialGradient>
    <radialGradient id="knot" cx=".4" cy=".3" r=".8">
      <stop offset="0" stop-color="#ffd0e3"/><stop offset=".45" stop-color="#f05c94"/><stop offset="1" stop-color="#93184c"/></radialGradient>
    <linearGradient id="tagG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff9ea"/><stop offset="1" stop-color="#f3dfb2"/></linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#e0a92e"/><stop offset="1" stop-color="#a8741a"/></linearGradient>
    <filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#3b0a22" flood-opacity=".45"/></filter>
    <filter id="sh2" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="1" dy="6" stdDeviation="5" flood-color="#3b0a22" flood-opacity=".5"/></filter>
  </defs>
  <g class="kd-bands">
  <g filter="url(#sh)">
    <rect x="${L}" y="${cy-w/2}" width="${R-L}" height="${w}" fill="url(#satH)"/>
    <rect x="${cx-w/2}" y="${T}" width="${w}" height="${Bt-T}" fill="url(#satV)"/>
  </g>
  <!-- stitched satin edges -->
  <g stroke="#ffd6e6" stroke-width="1.2" stroke-dasharray="4 3" opacity=".75" fill="none">
    <line x1="${L}" y1="${cy-w/2+3}" x2="${R}" y2="${cy-w/2+3}"/><line x1="${L}" y1="${cy+w/2-3}" x2="${R}" y2="${cy+w/2-3}"/>
    <line x1="${cx-w/2+3}" y1="${T}" x2="${cx-w/2+3}" y2="${Bt}"/><line x1="${cx+w/2-3}" y1="${T}" x2="${cx+w/2-3}" y2="${Bt}"/>
  </g>
  <!-- ends folding round the bookcase edge -->
  <g fill="#6e0f37" opacity=".85">
    <path d="M${L} ${cy-w/2} l-9 5 v${w-10} l9 5z"/><path d="M${R} ${cy-w/2} l9 5 v${w-10} l-9 5z"/>
    <path d="M${cx-w/2} ${T} l5 -8 h${w-10} l5 8z"/><path d="M${cx-w/2} ${Bt} l5 8 h${w-10} l5 -8z"/>
  </g>
  </g><g class="kd-bow">
  <g filter="url(#sh)">
    <path d="M${cx-6} ${cy+6} C ${cx-20} ${cy+40}, ${cx-40} ${cy+62}, ${cx-52} ${cy+92} l 14 -4 l 4 14 C ${cx-26} ${cy+66}, ${cx-10} ${cy+40}, ${cx+4} ${cy+10} z" fill="url(#satV)"/>
    <path d="M${cx+6} ${cy+6} C ${cx+18} ${cy+38}, ${cx+36} ${cy+60}, ${cx+50} ${cy+90} l -15 -2 l -2 14 C ${cx+24} ${cy+68}, ${cx+8} ${cy+42}, ${cx-4} ${cy+10} z" fill="url(#satV)"/>
  </g>
  <!-- loops -->
  <g filter="url(#sh2)">
    <path d="M${cx} ${cy} C ${cx-30} ${cy-58}, ${cx-92} ${cy-46}, ${cx-80} ${cy-6} C ${cx-72} ${cy+22}, ${cx-30} ${cy+20}, ${cx} ${cy} z" fill="url(#loop)"/>
    <path d="M${cx} ${cy} C ${cx+30} ${cy-58}, ${cx+92} ${cy-46}, ${cx+80} ${cy-6} C ${cx+72} ${cy+22}, ${cx+30} ${cy+20}, ${cx} ${cy} z" fill="url(#loop)"/>
  </g>
  <path d="M${cx-8} ${cy-2} C ${cx-30} ${cy-30}, ${cx-62} ${cy-28}, ${cx-60} ${cy-8} C ${cx-56} ${cy+6}, ${cx-30} ${cy+6}, ${cx-8} ${cy-2}z" fill="url(#loopIn)" opacity=".85"/>
  <path d="M${cx+8} ${cy-2} C ${cx+30} ${cy-30}, ${cx+62} ${cy-28}, ${cx+60} ${cy-8} C ${cx+56} ${cy+6}, ${cx+30} ${cy+6}, ${cx+8} ${cy-2}z" fill="url(#loopIn)" opacity=".85"/>
  <!-- shine on the loops -->
  <path d="M${cx-62} ${cy-30} C ${cx-50} ${cy-42}, ${cx-30} ${cy-40}, ${cx-18} ${cy-26}" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/>
  <path d="M${cx+20} ${cy-28} C ${cx+32} ${cy-40}, ${cx+52} ${cy-40}, ${cx+62} ${cy-30}" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".45"/>
  <!-- knot -->
  <rect x="${cx-15}" y="${cy-17}" width="30" height="32" rx="11" fill="url(#knot)" filter="url(#sh)"/>
  <path d="M${cx-8} ${cy-11} q8 -4 15 0" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>
  </g><g class="kd-tag" data-kinder-tag>
  <path d="M${cx+10} ${cy+10} C ${cx+40} ${cy+50}, ${cx+74} ${cy+66}, ${cx+88} ${cy+92}" stroke="url(#gold)" stroke-width="2.5" fill="none"/>
  <g transform="translate(${cx+88} ${cy+92}) rotate(-8)" filter="url(#sh2)">
    <path d="M-12 -6 L 0 -18 L 104 -18 Q 112 -18 112 -10 L 112 26 Q 112 34 104 34 L 0 34 L -12 22 Z" fill="url(#tagG)" stroke="url(#gold)" stroke-width="3"/>
    <circle cx="2" cy="8" r="5" fill="#f3dfb2" stroke="url(#gold)" stroke-width="2.5"/>
    <text x="58" y="15" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="21" fill="#c22d69">GB Kinder</text>
  </g>
  </g><g class="kd-glint">
  <g fill="#fff">
    <path d="M${cx-96} ${cy-58} l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z" opacity=".9"/>
    <path d="M${cx+98} ${cy-30} l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" opacity=".8"/>
    <path d="M${cx+30} ${cy-70} l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" opacity=".7"/>
  </g></g>`;
  const NS = 'http://www.w3.org/2000/svg';

  function decorate() {
    const cases = document.getElementById('cases'); if (!cases) return;
    cases.querySelectorAll('.kd-ribbon,.kd-kb,.kd-lk').forEach(e => e.remove());
    // locked books (Level C · 1 until its activities are ready): a padlock on the cover, no NEW tag
    cases.querySelectorAll('.book').forEach(b => {
      const k = b.dataset.key || '', bk = window.clBook && window.clBook(k[0], +k.slice(1));
      b.classList.toggle('kd-locked-book', !!(bk && bk.locked));
      if (bk && bk.locked) { const l = document.createElement('span'); l.className = 'kd-lk'; l.textContent = '🔒'; b.appendChild(l); }
    });
    const A = [...cases.querySelectorAll('.book')].filter(b => (b.dataset.key || '')[0] === 'A');
    cases.classList.toggle('kd-locked', !on());
    if (on()) {
      A.forEach(b => { const s = document.createElement('span'); s.className = 'kd-kb'; s.textContent = 'GB Kinder'; b.appendChild(s); });
      return;
    }
    const s = document.createElementNS(NS, 'svg'); s.setAttribute('class', 'kd-ribbon'); s.setAttribute('viewBox', '0 0 1180 820');
    s.setAttribute('aria-hidden', 'true'); s.innerHTML = SVG; cases.appendChild(s);
    s.querySelector('.kd-tag').addEventListener('click', () => ask());
    s.querySelector('.kd-bow').addEventListener('click', () => ask());
  }

  let ov = null;
  function close() { if (ov) { ov.remove(); ov = null; } }
  function fit() { if (!ov) return; const c = ov.firstElementChild; c.style.transform = ''; const k = Math.min(1, (innerHeight - 24) / c.offsetHeight, (innerWidth - 24) / c.offsetWidth); c.style.transform = 'scale(' + k + ')'; }
  addEventListener('resize', fit);
  function card(html) {
    close(); ov = document.createElement('div'); ov.className = 'kd-ov'; ov.innerHTML = '<div class="kd-card" role="dialog" aria-label="GB Kinder">' + html + '</div>';
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-kd-close]')) close(); });
    document.body.appendChild(ov); fit();
    return ov.firstElementChild;
  }
  function wiggle() { const b = document.querySelector('.kd-ribbon .kd-bow'); if (!b) return; b.classList.remove('kd-wig'); void b.getBoundingClientRect(); b.classList.add('kd-wig'); }

  function ask() {
    wiggle();
    const covers = [0, 1, 2, 3].map(i => { const b = window.clBook && window.clBook('A', i); return b ? '<img src="' + b.c + '" alt="">' : ''; }).join('');
    const c = card(`<button class="kd-x" type="button" data-kd-close aria-label="Close">✕</button>
      <div class="kd-top"><span class="kd-tagmini">GB Kinder</span></div>
      <p>Level A 이야기는 <b>GB Kinder</b> 프로그램이에요.<br>GB Kinder를 구독하면 여기에서도 바로 열려요.</p>
      <div class="kd-covers">${covers}</div>
      <div class="kd-btns"><button type="button" class="kd-b1" data-go="info">GB Kinder 알아보기 <small>(부모님)</small></button>
      <button type="button" class="kd-b2" data-go="have">이미 구독했어요</button></div>`);
    c.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) gate(g.dataset.go); });
  }
  function gate(next) {
    const a = 3 + Math.floor(Math.random() * 7), b = 3 + Math.floor(Math.random() * 7), ans = a * b;
    const opts = new Set([ans]); while (opts.size < 4) { const d = ans + (Math.floor(Math.random() * 9) - 4) * (Math.random() < .5 ? 1 : a); if (d > 0) opts.add(d); }
    const c = card(`<button class="kd-x" type="button" data-kd-close aria-label="Close">✕</button>
      <h3>부모님 확인</h3><p>아래 문제의 답을 눌러 주세요. · Parents only</p><div class="kd-q">${a} × ${b} = ?</div>
      <div class="kd-opts">${[...opts].sort(() => Math.random() - .5).map(n => '<button type="button" data-n="' + n + '">' + n + '</button>').join('')}</div>`);
    c.querySelector('.kd-opts').addEventListener('click', e => {
      const x = e.target.closest('[data-n]'); if (!x) return;
      if (+x.dataset.n !== ans) { x.classList.remove('kd-no'); void x.offsetWidth; x.classList.add('kd-no'); return; }
      next === 'have' ? have() : info();
    });
  }
  function info() {
    const c = card(`<button class="kd-x" type="button" data-kd-close aria-label="Close">✕</button>
      <div class="kd-top"><span class="kd-tagmini">GB Kinder</span></div>
      <p><b>GB Kinder</b>는 GPEIS의 유아 프로그램이에요.<br>Level A 이야기를 한국어 동화, 이야기 활동, English Story,<br>워크북으로 만나요.</p>
      ${URL ? '<div class="kd-btns"><a class="kd-b1" href="' + URL + '" target="_blank" rel="noopener">GB Kinder 바로가기 ›</a></div>' : '<p class="kd-soon">GB Kinder 사이트는 곧 열려요!</p><div class="kd-btns"><button type="button" class="kd-b2" data-kd-close>확인</button></div>'}`);
  }
  function have() {
    close(); set(true); untie();
  }
  function untie() {
    const s = document.querySelector('.kd-ribbon');
    if (!s || matchMedia('(prefers-reduced-motion: reduce)').matches) { decorate(); return; }
    try { window.CLTapSounds && window.CLTapSounds.play('magic'); } catch (e) {}
    s.classList.add('kd-untie');
    setTimeout(decorate, 1500);
  }
  /* subscribed: a Level A book opens on the GB Kinder site itself (user 2026-12-31). Same window, so GB Kinder's
     "GB Magic Library" button can bring the family straight back to the hall (index.html#hall) for Level B and C. */
  function back() { const u = (window.top || window).location; return u.origin + u.pathname.replace(/(play|index)\.html$/, '') + '#hall'; }
  function go(i) {
    if (!URL) { info(); return; }
    const b = window.clBook && window.clBook('A', i) || {};
    const to = URL + '?from=magic-library&book=' + encodeURIComponent(b.id || ('a1-' + (i + 1))) + '&back=' + encodeURIComponent(back());
    card(`<div class="kd-top"><span class="kd-tagmini">GB Kinder</span></div>
      <p><b>${b.t || ''}</b><br>GB Kinder에서 열려요! ✨<br><small>Opening in GB Kinder…</small></p>`);
    try { window.CLTapSounds && window.CLTapSounds.play('magic'); } catch (e) {}
    setTimeout(() => { try { (window.top || window).location.href = to; } catch (e) { location.href = to; } }, 900);
  }
  function soon(L, i) {
    const b0 = document.querySelector('#cases .book[data-key="' + L + i + '"]');
    if (b0) { b0.classList.remove('kd-shake'); void b0.offsetWidth; b0.classList.add('kd-shake'); }
    const covers = [0, 1, 2, 3].map(n => { const b = window.clBook && window.clBook(L, n); return b ? '<img src="' + b.c + '" alt="">' : ''; }).join('');
    card(`<button class="kd-x" type="button" data-kd-close aria-label="Close">✕</button>
      <div class="kd-bigicon">🔒</div><h3>Coming soon!</h3>
      <p>Level ${L} 이야기는 곧 열려요!<br><small>The Level ${L} books are on their way.</small></p>
      <div class="kd-covers kd-dim">${covers}</div>
      <div class="kd-btns"><button type="button" class="kd-b2" data-kd-close>OK!</button></div>`);
  }
  window.CLKinder = { on, decorate, ask, soon, go, reset() { set(false); decorate(); }, URL };
  decorate();
})();
