/* Tour engine: scenes, narration reveal, device morph and every way to move around
   (buttons, progress bar, menu, keyboard, swipe, mouse wheel and #hash links). */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const M = window.M || { init() {}, enter() {}, leave() {}, key: null, builderUrl: null };

  const SCENES = [
    { id: 'inicio', label: 'Início', icon: 'i-sparkle', url: 'siteguardweb.com.br', view: 'intro', device: 'laptop', tint: '#8b5cf6' },
    { id: 'loja', label: 'Loja virtual', icon: 'i-bag', url: 'torranobre.com.br', view: 'loja', device: 'laptop', tint: '#c8792b' },
    { id: 'videos', label: 'Vídeos', icon: 'i-video', url: 'pipocaplay.com.br', view: 'videos', device: 'laptop', tint: '#ffb224' },
    { id: 'arquivos', label: 'Arquivos', icon: 'i-upload', url: 'gaveta.app', view: 'arquivos', device: 'laptop', tint: '#3b6cf6' },
    { id: 'delivery', label: 'Delivery', icon: 'i-pizza', url: 'cantinadanonna.com.br', view: 'delivery', device: 'laptop', tint: '#e0483a' },
    { id: 'agendamento', label: 'Agendamento', icon: 'i-calendar', url: 'navalhabarber.com.br', view: 'agendamento', device: 'laptop', tint: '#c9a35b' },
    { id: 'portfolio', label: 'Portfólio', icon: 'i-image', url: 'estudiolume.com.br', view: 'portfolio', device: 'laptop', tint: '#d9cbb0' },
    { id: 'casamento', label: 'Casamento', icon: 'i-ring', url: 'anaepedro.com.br', view: 'casamento', device: 'laptop', tint: '#d8a7a0' },
    { id: 'link-na-bio', label: 'Link na bio', icon: 'i-link', url: 'maridoces.com.br', view: 'link-na-bio', device: 'phone', tint: '#ff8fb3' },
    { id: 'sistema', label: 'Sistemas', icon: 'i-chart', url: 'painel.atlasgestao.com.br', view: 'sistema', device: 'laptop', tint: '#14b8a6' },
    { id: 'identidade', label: 'Identidade visual', icon: 'i-palette', url: 'brisaacai.com.br/marca', view: 'identidade', device: 'laptop', tint: '#a855f7' },
    { id: 'gato', label: 'Uma surpresa', menu: 'Site do gato', icon: 'i-cat', url: 'bigode.com.br', view: 'gato', device: 'laptop', tint: '#ff9f43' },
    { id: 'seguranca', label: 'Segurança', icon: 'i-shield', url: 'seusite.com.br', view: 'seguranca', device: 'laptop', tint: '#8b5cf6' },
    { id: 'manutencao', label: 'Manutenção', icon: 'i-wrench', url: 'maridoces.com.br/painel', view: 'manutencao', device: 'laptop', tint: '#22c55e' },
    { id: 'sua-vez', label: 'Sua vez', icon: 'i-sparkle', url: 'seunegocio.com.br', view: 'sua-vez', device: 'laptop', tint: '#a855f7' }
  ];
  /* scene names and button labels in the visitor's language (i18n.js); Portuguese when it is missing */
  const L = window.I18N ? window.I18N.t : s => s;
  SCENES.forEach(s => { s.label = L(s.label); if (s.menu) s.menu = L(s.menu); s.url = L(s.url); });

  const stage = $('#stage'), narrsEl = $('#narrs'), device = $('#device'), urlText = $('#urlText'), load = $('#load');
  const live = $('#live'), app = $('#app'), menu = $('#menu'), openBtn = $('#openMenu'), prog = $('#prog');
  const narrs = SCENES.map(s => $(`.narr[data-scene="${s.id}"]`));
  const views = SCENES.map(s => $(`.view[data-view="${s.view}"]`));
  let cur = -1, first = true;

  /* narration: split every line into graphemes so the CSS can reveal them one by one */
  const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('pt-BR', { granularity: 'grapheme' }) : null;
  const chars = s => seg ? Array.from(seg.segment(s), x => x.segment) : Array.from(s);
  narrs.forEach(n => {
    const say = $('.say', n), lines = $$('.ln', say);
    n._lines = lines.map(l => l.textContent.trim());
    n._text = n._lines.join(' ');
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = n._text;
    say.prepend(sr);
    let t = 120;
    lines.forEach(ln => {
      const text = ln.textContent.trim();
      ln.setAttribute('aria-hidden', 'true');
      t += +(ln.dataset.pause || 90);
      ln.style.setProperty('--b', t + 'ms');
      ln.textContent = '';
      let i = 0;
      text.split(/\s+/).forEach((word, wi) => {
        if (wi) { ln.append(' '); i++; }
        const w = document.createElement('span');
        w.className = 'w';
        chars(word).forEach(ch => {
          /* trailing punctuation shares the previous letter's box so the pair keeps its kerning */
          if (/^[.,!?;:…]$/.test(ch) && w.lastChild) { w.lastChild.textContent += ch; return; }
          const c = document.createElement('span');
          c.className = 'c';
          c.textContent = ch;
          c.style.setProperty('--i', i++);
          w.append(c);
        });
        ln.append(w);
      });
      if (ln.classList.contains('hl') && text.length <= 26) {
        ln.classList.add('swo');
        ln.style.setProperty('--swd', (t + i * 21 + 150) + 'ms');
      }
      t += i * 21;
    });
    n.style.setProperty('--after', (t + 160) + 'ms');
    $$('.fx', n).forEach((el, k) => el.style.setProperty('--k', k));
  });

  /* mini-sites, then the stagger for their build-in animation */
  M.init();
  views.forEach(v => { if (v) $$('[data-b]', v).forEach((el, i) => el.style.setProperty('--d', Math.min(i * 55, 900) + 'ms')); });

  prog.innerHTML = SCENES.map((s, i) => `<button class="seg" type="button" data-i="${i}" title="${esc(s.label)}" aria-label="${esc(L('Ir para ') + s.label)}"></button>`).join('');
  const segs = $$('.seg', prog);
  $('#menuGrid').innerHTML = SCENES.map((s, i) => i ? `<button class="mcard" type="button" data-i="${i}"><svg class="ic" aria-hidden="true"><use href="#${s.icon}"/></svg><b>${esc(s.menu || s.label)}</b><span>${esc(narrs[i]._lines[0])}</span></button>` : '').join('');
  const cards = $$('.mcard');

  /* address bar: erase the old address and type the new one */
  let urlTimer = 0;
  function setUrl(u, instant) {
    clearInterval(urlTimer);
    if (instant || reduce()) { urlText.textContent = u; return; }
    urlTimer = setInterval(() => {
      let s = urlText.textContent;
      if (!u.startsWith(s)) s = s.slice(0, Math.max(0, s.length - 3));
      else if (s.length < u.length) s = u.slice(0, s.length + 1);
      else { clearInterval(urlTimer); return; }
      urlText.textContent = s;
    }, 16);
  }

  function fitNarr() {
    const n = narrs[cur];
    if (n) narrsEl.style.height = n.offsetHeight + 'px';
  }

  function ui() {
    const n = SCENES.length;
    $('#prev').disabled = cur === 0;
    $('#nextLabel').textContent = cur === 0 ? L('Começar o tour') : cur === n - 1 ? L('Ver o tour de novo') : L('Próximo: ') + SCENES[cur + 1].label;
    segs.forEach((b, k) => {
      b.classList.toggle('on', k === cur);
      b.classList.toggle('done', k < cur);
      if (k === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    $('#count').textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    document.documentElement.style.setProperty('--p', (cur / (n - 1) * 100).toFixed(2) + '%');
    cards.forEach(c => c.classList.toggle('on', +c.dataset.i === cur));
  }

  function go(i, o) {
    o = o || {};
    if (!(i >= 0 && i < SCENES.length) || (i === cur && !o.force)) return;
    const prev = cur, dir = prev < 0 || i > prev ? 1 : -1, s = SCENES[i];
    cur = i;
    stage.dataset.scene = s.id;
    stage.style.setProperty('--tint', s.tint);

    narrs.forEach((n, k) => {
      clearTimeout(n._t);
      if (k === i) {
        n.classList.remove('out');
        n.inert = false;
        n.removeAttribute('aria-hidden');
        void n.offsetWidth;
        n.classList.add('on');
      } else {
        if (n.classList.contains('on')) {
          n.classList.remove('on');
          n.classList.add('out');
          n._t = setTimeout(() => n.classList.remove('out'), 420);
        } else n.classList.remove('out');
        n.inert = true;
        n.setAttribute('aria-hidden', 'true');
      }
    });
    fitNarr();
    const col = narrsEl.parentElement;
    if (col.scrollTop) col.scrollTop = 0;

    device.dataset.kind = s.device;
    setUrl(s.id === 'sua-vez' && M.builderUrl ? M.builderUrl() : s.url, first);
    if (!first) { load.classList.remove('run'); void load.offsetWidth; load.classList.add('run'); }
    views.forEach((v, k) => {
      if (!v) return;
      const on = k === i;
      v.classList.toggle('on', on);
      v.inert = !on;
      if (on) { const sc = $('.scroll', v); if (sc) sc.scrollTop = 0; }
    });
    if (!first && !reduce() && device.animate) {
      device.animate([
        { transform: `perspective(1400px) rotateY(${dir * -6}deg) translateX(${dir * -14}px)` },
        { transform: 'none' }
      ], { duration: 760, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }

    if (prev >= 0 && prev !== i) M.leave(SCENES[prev].view);
    M.enter(s.view);
    ui();
    try { history.replaceState(null, '', '#' + s.id); } catch (e) { /* sandboxed frames may refuse */ }
    if (!first) live.textContent = narrs[i]._text;
    first = false;
  }

  /* buttons and links */
  $('#next').addEventListener('click', () => go(cur === SCENES.length - 1 ? 0 : cur + 1));
  $('#prev').addEventListener('click', () => go(cur - 1));
  prog.addEventListener('click', e => { const b = e.target.closest('.seg'); if (b) go(+b.dataset.i); });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-go]');
    if (!a) return;
    e.preventDefault();
    const k = SCENES.findIndex(s => s.id === a.dataset.go);
    if (k >= 0) go(k);
  });

  /* examples menu */
  let lastFocus = null, menuT = 0;
  function openMenu() {
    clearTimeout(menuT);
    lastFocus = document.activeElement;
    menu.hidden = false;
    void menu.offsetWidth;
    menu.classList.add('open');
    app.inert = true;
    openBtn.setAttribute('aria-expanded', 'true');
    const c = $('.mcard.on', menu) || $('.mcard', menu);
    if (c) c.focus({ preventScroll: true });
  }
  function closeMenu() {
    if (!menu.classList.contains('open')) return;
    menu.classList.remove('open');
    app.inert = false;
    openBtn.setAttribute('aria-expanded', 'false');
    menuT = setTimeout(() => { menu.hidden = true; }, 260);
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  }
  openBtn.setAttribute('aria-expanded', 'false');
  openBtn.addEventListener('click', openMenu);
  $('#closeMenu').addEventListener('click', closeMenu);
  menu.addEventListener('click', e => {
    if (e.target === menu) { closeMenu(); return; }
    const c = e.target.closest('.mcard');
    if (c) { closeMenu(); go(+c.dataset.i); }
  });

  /* keyboard: an open overlay inside a mini-site gets the first say */
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!menu.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(); }
      return;
    }
    if (typeof M.key === 'function' && M.key(e)) { e.preventDefault(); return; }
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    let k;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') k = cur + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') k = cur - 1;
    else if (e.key === 'Home') k = 0;
    else if (e.key === 'End') k = SCENES.length - 1;
    else return;
    e.preventDefault();
    go(Math.max(0, Math.min(SCENES.length - 1, k)));
  });

  /* swipe sideways to change scene */
  let sx = 0, sy = 0, st = 0, sw = false;
  stage.addEventListener('touchstart', e => {
    sw = e.touches.length === 1 && !e.target.closest('[data-noswipe], input, textarea, select, .db-fig');
    if (!sw) return;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    st = Date.now();
  }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (!sw) return;
    sw = false;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Date.now() - st > 700 || Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    go(dx < 0 ? cur + 1 : cur - 1);
  }, { passive: true });

  /* mouse wheel outside the device: one notch, one scene */
  let wAcc = 0, wLock = false, wLast = 0, wAt = 0, wT = 0;
  const release = () => {
    clearTimeout(wT);
    wT = setTimeout(function check() {
      const now = Date.now();
      if (now - wLast >= 220 && now - wAt >= 700) { wLock = false; wAcc = 0; }
      else wT = setTimeout(check, 80);
    }, 80);
  };
  window.addEventListener('wheel', e => {
    if (!menu.hidden || e.ctrlKey) return;
    const t = e.target;
    if (!t || !t.closest || t.closest('.device')) return;
    const col = t.closest('.narr-col');
    if (col && col.scrollHeight > col.clientHeight + 2) return;
    const now = Date.now();
    if (now - wLast > 300) wAcc = 0;
    wLast = now;
    if (wLock) { release(); return; }
    wAcc += (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
    if (Math.abs(wAcc) > 70) {
      const k = cur + (wAcc > 0 ? 1 : -1);
      wAcc = 0;
      wLock = true;
      wAt = now;
      release();
      if (k >= 0 && k < SCENES.length) go(k);
    }
  }, { passive: true });

  /* #hash links (e.g. #delivery) open that scene directly */
  const fromHash = () => SCENES.findIndex(s => '#' + s.id === location.hash);
  window.addEventListener('hashchange', () => { const k = fromHash(); if (k >= 0 && k !== cur) go(k); });

  /* a file dropped outside the upload area must not open in the tab */
  window.addEventListener('dragover', e => { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'none'; });
  window.addEventListener('drop', e => e.preventDefault());

  if (window.ResizeObserver) {
    const narrRO = new ResizeObserver(() => fitNarr());
    narrRO.observe($('.narr-col'));
    narrs.forEach(n => narrRO.observe(n));
  } else window.addEventListener('resize', fitNarr);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNarr);

  let toastT = 0;
  const toast = msg => {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2400);
  };
  /* the mini-sites' own pages: keep the address bar and the loading line in step with them */
  const host = s => s.id === 'sua-vez' && M.builderUrl ? M.builderUrl() : s.url;
  window.TOUR = {
    setUrl: u => { if (cur >= 0 && SCENES[cur].id === 'sua-vez') setUrl(u, true); },
    path: (viewId, p) => { if (cur >= 0 && SCENES[cur].view === viewId) setUrl(host(SCENES[cur]) + (window.I18N ? window.I18N.site(p) : p)); },
    load: () => { load.classList.remove('run'); void load.offsetWidth; load.classList.add('run'); },
    toast
  };

  device.classList.add('boot');
  const k0 = fromHash();
  go(k0 >= 0 ? k0 : 0, { force: true });
})();
