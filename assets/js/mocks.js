/* Behaviour of the mini-sites inside the device.
   Brands, names, prices and numbers are fictional demo data: nothing is uploaded, charged or sent. */
window.M = (() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reg = {};
  /* numbers, prices and dates in the visitor's language (i18n.js): reais in Portuguese, dollars otherwise */
  const I = window.I18N;
  const LOC = I ? I.loc : 'pt-BR';
  const brl = n => (I ? I.money(n) : n.toLocaleString(LOC, { style: 'currency', currency: 'BRL' }));
  const brl0 = n => (I ? I.money(n, 0) : n.toLocaleString(LOC, { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 }));
  const num = n => n.toLocaleString(LOC);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ic = id => `<svg class="ic" aria-hidden="true"><use href="#${id}"/></svg>`;
  const view = id => $(`.view[data-view="${id}"]`);
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const focus = el => { if (el) el.focus({ preventScroll: true }); };
  const prng = a => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (els, on) => els.forEach(x => { const yes = x === on; x.classList.toggle('on', yes); x.setAttribute('aria-pressed', yes); });
  const vtoast = (v, msg) => {
    const t = $('.vt', v);
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove('show'), 2400);
  };

  /* ---------- páginas internas ----------
     A mini-site can register extra pages. Links with data-to="page" (plus optional data-arg and data-hash) open
     them inside the same site; each site keeps its own history for the browser bar's back/forward buttons. */
  const PG = {};
  let curView = null;
  const pgPath = r => { const d = r.pages[r.cur] || {}; return typeof d.path === 'function' ? d.path(r.arg) : (d.path || ''); };
  const stagger = el => $$('[data-a]', el).forEach((x, i) => x.style.setProperty('--a', Math.min(i, 14)));
  function navSync() {
    const r = PG[curView], b = $('#navBack'), f = $('#navFwd');
    if (b) b.disabled = !(r && r.back.length);
    if (f) f.disabled = !(r && r.fwd.length);
  }
  function pgMark(r) {
    const d = r.pages[r.cur] || {}, nav = typeof d.nav === 'function' ? d.nav(r.arg) : (d.nav || r.cur);
    $$('[data-nav]', r.v).forEach(a => {
      const on = a.dataset.nav === nav;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    r.v.dataset.pg = r.cur;
  }
  function scrollToEl(v, t) {
    const sc = v && $('.scroll', v);
    if (!sc || !t) return;
    const y = t.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 12;
    sc.scrollTo({ top: Math.max(0, y), behavior: reduce() ? 'auto' : 'smooth' });
    restart(t, 'pg-flash');
  }
  function pgShow(id, k, arg, o) {
    const r = PG[id], from = r.el[r.cur], to = r.el[k], was = r.pages[r.cur];
    const hadFocus = r.v.contains(document.activeElement), sc = $('.scroll', r.v);
    if (was && was.hide) was.hide(from, r.ctx);
    r.cur = k;
    r.arg = arg == null ? null : arg;
    const d = r.pages[k] || {};
    if (d.show) d.show(to, r.arg, r.ctx);
    stagger(to);
    if (from !== to) from.hidden = true;
    to.hidden = false;
    pgMark(r);
    navSync();
    if (o.quiet) { to.classList.remove('pg-in'); if (sc) sc.scrollTop = 0; return; }
    if (!reduce()) restart(to, 'pg-in');
    if (o.hash) requestAnimationFrame(() => scrollToEl(r.v, $('#' + o.hash, r.v)));
    else if (sc) sc.scrollTop = 0;
    if (window.TOUR) { window.TOUR.path(id, pgPath(r)); window.TOUR.load(); }
    if (hadFocus) focus(to);
  }
  function pgGo(id, k, arg, o) {
    o = o || {};
    const r = PG[id];
    if (!r || !r.el[k]) return;
    arg = arg == null ? null : arg;
    if (k === r.cur && String(arg) === String(r.arg)) {
      if (o.hash) scrollToEl(r.v, $('#' + o.hash, r.v));
      else { const sc = $('.scroll', r.v); if (sc) sc.scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' }); }
      return;
    }
    r.back.push([r.cur, r.arg]);
    if (r.back.length > 40) r.back.shift();
    r.fwd = [];
    pgShow(id, k, arg, o);
  }
  function pgStep(id, dir) {
    const r = PG[id];
    if (!r) return;
    const from = dir < 0 ? r.back : r.fwd, to = dir < 0 ? r.fwd : r.back;
    if (!from.length) return;
    to.push([r.cur, r.arg]);
    const [k, arg] = from.pop();
    pgShow(id, k, arg, {});
  }
  function pgReset(id) {
    const r = PG[id];
    if (!r || !r.v) return;
    r.back = [];
    r.fwd = [];
    Object.values(r.el).forEach(el => el.classList.remove('pg-in'));
    if (r.cur !== 'home') pgShow(id, 'home', null, { quiet: true });
    else pgMark(r);
  }
  function pgLeave(id) {
    const r = PG[id];
    if (!r || !r.v) return;
    const d = r.pages[r.cur];
    if (d && d.hide) d.hide(r.el[r.cur], r.ctx);
    if (r.leave) r.leave(r.v, r.ctx);
  }
  function pgReload() {
    const v = view(curView), r = PG[curView];
    if (!v) return;
    if (r) { const d = r.pages[r.cur] || {}; if (d.show) { d.show(r.el[r.cur], r.arg, r.ctx); stagger(r.el[r.cur]); } }
    const sc = $('.scroll', v);
    if (sc) { sc.scrollTop = 0; if (!reduce()) restart(sc, 'pg-rl'); }
    if (window.TOUR) window.TOUR.load();
  }
  function pgSetup(id) {
    const r = PG[id], v = view(id), home = v && $('.pg[data-pg="home"]', v);
    if (!home) return;
    r.v = v;
    r.el = { home };
    home.tabIndex = -1;
    if (!$('.vt', v)) { const t = document.createElement('div'); t.className = 'vt'; t.setAttribute('role', 'status'); v.append(t); }
    r.ctx = { v, el: r.el, go: (k, a, o) => pgGo(id, k, a, o), back: () => pgStep(id, -1), toast: m => vtoast(v, m), get cur() { return r.cur; }, get arg() { return r.arg; } };
    Object.keys(r.pages).forEach(k => {
      if (k === 'home') return;
      const d = r.pages[k], el = document.createElement('section');
      el.className = 'pg pg-' + k;
      el.dataset.pg = k;
      el.hidden = true;
      el.tabIndex = -1;
      if (d.label) el.setAttribute('aria-label', d.label);
      if (d.html) el.innerHTML = d.html(r.ctx);
      home.parentElement.append(el);
      r.el[k] = el;
    });
    Object.keys(r.pages).forEach(k => { const d = r.pages[k]; if (d.init) d.init(r.el[k], r.ctx); stagger(r.el[k]); });
    if (r.init) r.init(v, r.ctx);
    $$('a[data-to]:not([href]), a[data-back]:not([href])', v).forEach(a => { a.tabIndex = 0; a.setAttribute('role', 'link'); });
    pgMark(r);
  }
  function pgBind() {
    const vs = $('.views');
    if (!vs) return;
    vs.addEventListener('click', e => {
      const a = e.target.closest('[data-to], [data-back]');
      if (!a || a.disabled) return;
      const v = a.closest('.view'), id = v && v.dataset.view;
      if (!id || !PG[id]) return;
      e.preventDefault();
      if (a.hasAttribute('data-back')) { if (PG[id].back.length) pgStep(id, -1); else pgGo(id, a.dataset.back || 'home'); return; }
      pgGo(id, a.dataset.to, a.dataset.arg, { hash: a.dataset.hash });
    });
    vs.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || !e.target.matches || !e.target.matches('a[data-to]:not([href]), a[data-back]:not([href])')) return;
      e.preventDefault();
      e.target.click();
    });
    const b = $('#navBack'), f = $('#navFwd'), rl = $('#navReload');
    if (b) b.addEventListener('click', () => pgStep(curView, -1));
    if (f) f.addEventListener('click', () => pgStep(curView, 1));
    if (rl) rl.addEventListener('click', pgReload);
  }

  const api = {
    key: null,
    builderUrl: null,
    x: {},
    def(id, o) { reg[id] = o; },
    pages(id, o) { PG[id] = { pages: Object.assign({ home: {} }, o.pages), init: o.init, leave: o.leave, cur: 'home', arg: null, back: [], fwd: [], el: {} }; },
    init() {
      for (const [k, o] of Object.entries(reg)) { try { if (o.init) o.init(view(k)); } catch (e) { console.error('[mock ' + k + ']', e); } }
      for (const k of Object.keys(PG)) { try { pgSetup(k); } catch (e) { console.error('[pages ' + k + ']', e); } }
      pgBind();
    },
    enter(id) {
      curView = id;
      try { pgReset(id); } catch (e) { console.error('[pages ' + id + ']', e); }
      navSync();
      try { const o = reg[id]; if (o && o.enter) o.enter(view(id)); } catch (e) { console.error('[mock ' + id + ']', e); }
    },
    leave(id) {
      try { pgLeave(id); } catch (e) { console.error('[pages ' + id + ']', e); }
      try { const o = reg[id]; if (o && o.leave) o.leave(view(id)); } catch (e) { console.error('[mock ' + id + ']', e); }
    }
  };
  const setKey = fn => { api.key = fn; };
  const dropKey = fn => { if (api.key === fn) api.key = null; };
  api.nav = { go: pgGo, back: id => pgStep(id, -1), path: id => PG[id] ? pgPath(PG[id]) : '', cur: id => PG[id] ? PG[id].cur : 'home', scrollTo: (id, el) => scrollToEl(view(id), el) };
  api.u = { $, $$, brl, brl0, num, esc, ic, view, reduce, rnd, cap, restart, focus, prng, pick, vtoast, setKey, dropKey, stagger };
  const X = api.x;

  /* ---------- intro: typed code ---------- */
  api.def('intro', {
    init(v) {
      let t = 0;
      $$('.tw', v).forEach(el => {
        const n = Math.max(1, el.textContent.length);
        el.style.setProperty('--n', n);
        el.style.setProperty('--t', t);
        t += n * 26 + 110;
      });
    }
  });

  /* ---------- loja: Torra Nobre ---------- */
  api.def('loja', (() => {
    const P = [
      { n: 'Bourbon Amarelo', d: 'Mel · laranja · caramelo', p: 49.9, bag: '#d99a2b', lab: '#fff6e3', tag: 'Mais vendido', o: 'Fazenda Santa Inês · Carmo de Minas (MG)', alt: '1.150 m', pr: 'Natural', sc: 86, t: [5, 3, 3], r: '4,9', rv: 128, s: 'Doce como mel, com acidez de laranja e final longo de caramelo. O café que mais sai da torrefação.' },
      { n: 'Catuaí Vermelho', d: 'Chocolate · caramelo', p: 44.9, bag: '#b4442c', lab: '#fff1e8', o: 'Sítio Boa Vista · Patrocínio (MG)', alt: '1.000 m', pr: 'Cereja descascado', sc: 84, t: [4, 2, 4], r: '4,8', rv: 96, s: 'Encorpado e redondo, lembra chocolate ao leite. Vai muito bem com um pedaço de bolo.' },
      { n: 'Blend da Casa', d: 'Castanhas · cacau', p: 39.9, bag: '#3b2a20', lab: '#f3e6d6', o: 'Sul de Minas e Cerrado Mineiro', alt: '950 a 1.200 m', pr: 'Natural e lavado', sc: 83, t: [3, 2, 5], r: '4,7', rv: 211, s: 'O café do dia a dia: corpo cheio, notas de castanha e cacau. Perfeito no coador ou na moka.' },
      { n: 'Geisha Microlote', d: 'Floral · frutas vermelhas', p: 89.9, bag: '#2f5d50', lab: '#eef6ef', tag: 'Edição limitada', o: 'Fazenda Serra Alta · Caparaó (MG)', alt: '1.400 m', pr: 'Lavado', sc: 89, t: [4, 5, 2], r: '5,0', rv: 42, s: 'Delicado e perfumado, com notas de jasmim e frutas vermelhas. Só 60 pacotes por safra.' }
    ];
    const W = [{ n: '250 g', m: 1 }, { n: '500 g', m: 1.85 }, { n: '1 kg', m: 3.5 }];
    const G = ['Em grãos', 'Moagem média', 'Moagem fina'];
    const price = (i, w) => w ? Math.round(P[i].p * W[w].m) - .1 : P[i].p;
    const bag = p => `<svg viewBox="0 0 120 140" style="--bag:${p.bag};--lab:${p.lab}" aria-hidden="true"><use href="#s-bag"/></svg>`;
    let v, cart = {}, coupon = false;
    const parse = k => String(k).split(':').map(Number);
    const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
    const onKey = e => { if (e.key === 'Escape') { open(false); return true; } };
    function lines() {
      return Object.keys(cart).map(k => { const [i, w, g] = parse(k); return { k, i, w, g, q: cart[k], p: price(i, w), n: P[i].n, d: W[w].n + ' · ' + G[g] }; });
    }
    function totals() {
      const L = lines(), sub = L.reduce((a, l) => a + l.p * l.q, 0), disc = coupon ? Math.round(sub * 10) / 100 : 0, after = sub - disc;
      return { L, n: count(), sub, disc, after, coupon, ship: after >= 150 ? 0 : 14.9 };
    }

    function badge(bump) {
      const b = $('#shBadge'), n = count();
      b.textContent = n;
      b.classList.toggle('has', n > 0);
      if (bump && n) restart(b, 'bump');
      $('#shCart').setAttribute('aria-label', n ? `Abrir carrinho (${n} ${n > 1 ? 'itens' : 'item'})` : 'Abrir carrinho');
    }

    function render() {
      const body = $('#shBody'), T = totals();
      if (X.loja.onChange) X.loja.onChange();
      if (!T.L.length) {
        body.innerHTML = `<div class="sh-empty">${ic('i-bag')}<b>Seu carrinho está vazio</b><span>Que tal começar pelo mais vendido?</span></div>`;
        return;
      }
      const items = T.L.map(l => `<li class="sh-li">${bag(P[l.i])}<div><b>${l.n}</b><small>${l.d}</small><div class="sh-step"><button type="button" data-act="dec" data-i="${l.k}" aria-label="Remover um ${l.n}">${ic('i-minus')}</button><span>${l.q}</span><button type="button" data-act="inc" data-i="${l.k}" aria-label="Adicionar mais um ${l.n}">${ic('i-plus')}</button></div></div><span class="sh-lt">${brl(l.p * l.q)}</span></li>`).join('');
      body.innerHTML = `<ul class="sh-items">${items}</ul>
        <p class="sh-free">${T.after >= 150 ? 'Você ganhou frete grátis!' : `Faltam ${brl(150 - T.after)} para o frete grátis`}</p>
        <div class="sh-coupon"><input id="shCoupon" value="PRIMEIRA10" aria-label="Cupom de desconto" ${coupon ? 'disabled' : ''}><button type="button" data-act="coupon" ${coupon ? 'disabled' : ''}>${coupon ? 'Aplicado' : 'Aplicar'}</button></div>
        <div class="sh-sum"><div><span>Subtotal</span><span>${brl(T.sub)}</span></div>${coupon ? `<div class="disc"><span>Cupom PRIMEIRA10</span><span>−${brl(T.disc)}</span></div>` : ''}<div><span>Frete</span><span>${T.ship ? brl(T.ship) : 'Grátis'}</span></div><div class="tot"><span>Total</span><span>${brl(T.after + T.ship)}</span></div></div>
        <button class="sh-go" type="button" data-act="checkout">Finalizar compra · Pix ou cartão</button>`;
    }

    function open(on) {
      const dr = $('#shDrawer'), had = dr.contains(document.activeElement);
      v.classList.toggle('cart-open', on);
      dr.inert = !on;
      if (on) { setKey(onKey); focus($('#shClose')); }
      else { dropKey(onKey); if (had) focus($('#shCart')); }
    }

    function fly(img) {
      if (reduce() || !img || !img.animate || !img.getClientRects().length) return;
      const vr = v.getBoundingClientRect(), a = img.getBoundingClientRect(), b = $('#shCart').getBoundingClientRect();
      const el = document.createElement('div');
      el.className = 'sh-fly';
      el.innerHTML = img.outerHTML;
      Object.assign(el.style, { left: (a.left - vr.left) + 'px', top: (a.top - vr.top) + 'px', width: a.width + 'px', height: a.height + 'px' });
      v.append(el);
      const dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
      el.animate([
        { transform: 'translate(0, 0) scale(1)', easing: 'cubic-bezier(.3,.6,.5,1)' },
        { transform: `translate(${dx * .5}px, ${dy - 60}px) scale(.55)`, offset: .5, easing: 'cubic-bezier(.5,0,.8,.5)' },
        { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: .5 }
      ], { duration: 750 }).onfinish = () => el.remove();
    }

    function add(k, n, img) {
      cart[k] = (cart[k] || 0) + n;
      render();
      setTimeout(() => badge(true), reduce() || !img ? 0 : 640);
      fly(img);
      vtoast(v, `${P[parse(k)[0]].n} no carrinho · toque na sacola para ver`);
    }
    X.loja = {
      P, W, G, price, bag, add, open: on => open(on), totals, onChange: null,
      clear() { cart = {}; coupon = false; render(); badge(false); }
    };

    return {
      init(el) {
        v = el;
        $('#shGrid').innerHTML = P.map((p, i) => `<article class="sh-card" data-b>${p.tag ? `<span class="sh-tag">${p.tag}</span>` : ''}<button class="sh-img" type="button" data-to="cafe" data-arg="${i}" aria-label="Ver detalhes: ${p.n}">${bag(p)}</button><h4><button type="button" data-to="cafe" data-arg="${i}">${p.n}</button></h4><p class="sh-notes">${p.d}</p><div class="sh-row"><span class="sh-price">${brl(p.p)}</span><button class="sh-add" type="button" data-add="${i}" aria-label="Adicionar ${p.n} ao carrinho">Adicionar</button></div></article>`).join('');
        $('#shDrawer').inert = true;
        render();
        badge(false);
        v.addEventListener('click', e => {
          const t = e.target.closest('button, #shShade');
          if (!t || t.disabled) return;
          if (t.dataset.add != null) {
            add(t.dataset.add + ':0:0', 1, $('.sh-img svg', t.closest('.sh-card')));
            t.classList.add('ok');
            t.textContent = 'Adicionado';
            clearTimeout(t._t);
            t._t = setTimeout(() => { t.classList.remove('ok'); t.textContent = 'Adicionar'; }, 1300);
            return;
          }
          if (t.id === 'shCart') return open(true);
          if (t.id === 'shClose' || t.id === 'shShade') return open(false);
          const act = t.dataset.act;
          if (act === 'inc' || act === 'dec') {
            const i = t.dataset.i;
            cart[i] = (cart[i] || 0) + (act === 'inc' ? 1 : -1);
            if (cart[i] <= 0) delete cart[i];
            render();
            badge(false);
            focus($(`[data-act="${act}"][data-i="${i}"]`, v) || $('#shClose'));
          } else if (act === 'coupon') {
            const val = ($('#shCoupon').value || '').trim().toUpperCase();
            if (val === 'PRIMEIRA10') { coupon = true; render(); vtoast(v, 'Cupom aplicado: 10% de desconto!'); }
            else vtoast(v, 'Cupom inválido. Dica: PRIMEIRA10');
          } else if (act === 'checkout') {
            open(false);
            api.nav.go('loja', 'checkout');
          }
        });
        $('#shDrawer').addEventListener('keydown', e => {
          if (e.key === 'Enter' && e.target.id === 'shCoupon') { e.preventDefault(); const b = $('[data-act="coupon"]', v); if (b) b.click(); }
        });
      },
      leave() { open(false); }
    };
  })());

  /* ---------- vídeos: Pipoca Play ---------- */
  api.def('videos', (() => {
    const E = [
      { t: 'Além do Horizonte', m: 'Trailer · Documentário · 2026', s: 'Trailer · Documentário', d: 100, k1: '#ff9a62', k2: '#ffd29a', sun: '#fff3c4', h1: '#9b4f7a', h2: '#5e2f63', h3: '#2d1a3d', pg: 0 },
      { t: 'Mares do Sul', m: 'Episódio 2 · Maré alta · Natureza', s: 'Ep. 2 · Natureza', d: 390, k1: '#0d3b66', k2: '#3fa7b8', sun: '#e8f7ff', h1: '#11607a', h2: '#0b4459', h3: '#062b3a', pg: .42 },
      { t: 'Cozinha de Vó', m: 'Temporada 3 · Episódio 7 · Culinária', s: 'T3 · Ep. 7 · Culinária', d: 525, k1: '#3c7d5a', k2: '#b9e3b0', sun: '#fff8d6', h1: '#3f7d4f', h2: '#2c5e3a', h3: '#1c3f27', pg: .75 },
      { t: 'Violão do Zero', m: 'Curso · Aula 4 · Acordes básicos', s: 'Curso · Aula 4', d: 310, k1: '#3a1f5c', k2: '#c86fb5', sun: '#ffe1f3', h1: '#6a3585', h2: '#47225f', h3: '#2a143f', pg: .2 }
    ];
    const KEYS = ['k1', 'k2', 'sun', 'h1', 'h2', 'h3'];
    const fmt = s => { s = Math.floor(s); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
    let v, player, cur = 0, t = 0, playing = false, last = 0, raf = 0;

    function paint() {
      const e = E[cur], f = Math.min(1, t / e.d);
      e.pg = f;
      $('#vdFill').style.width = f * 100 + '%';
      $('#vdTime').textContent = fmt(t) + ' / ' + fmt(e.d);
      const pg = $(`.vd-item[data-i="${cur}"] .vd-pg`, v);
      if (pg) pg.style.width = f * 100 + '%';
    }
    function setIcon() {
      player.classList.toggle('playing', playing);
      $('#vdToggle use').setAttribute('href', playing ? '#i-pause' : '#i-play');
      $('#vdToggle').setAttribute('aria-label', playing ? 'Pausar' : 'Reproduzir');
    }
    function tick(now) {
      if (!playing) return;
      t += (now - last) / 1000;
      last = now;
      if (t >= E[cur].d) { t = 0; pause(); paint(); return; }
      paint();
      raf = requestAnimationFrame(tick);
    }
    function play() { if (playing) return; playing = true; last = performance.now(); setIcon(); raf = requestAnimationFrame(tick); }
    function pause() { playing = false; cancelAnimationFrame(raf); setIcon(); }
    const mine = new Set();
    const base = e => e.b || e.t;
    function syncMine() {
      const b = $('.vd-acts button:not(.vd-like)', v), on = mine.has(base(E[cur]));
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
      $('span', b).textContent = on ? 'Na minha lista' : 'Minha lista';
      $('use', b).setAttribute('href', on ? '#i-check' : '#i-plus');
    }
    function renderList() {
      $('#vdList').innerHTML = E.map((e, i) => `<li><button class="vd-item" type="button" data-i="${i}"><span class="vd-th" style="--k1:${e.k1};--k2:${e.k2};--sun:${e.sun};--h1:${e.h1}"><em>${fmt(e.d)}</em><i class="vd-pg" style="width:${e.pg * 100}%"></i></span><span class="vd-it"><b>${esc(e.t)}</b><small>${esc(e.s)}</small></span></button></li>`).join('');
    }
    function select(i) {
      cur = i;
      const e = E[i];
      KEYS.forEach(k => player.style.setProperty('--' + k, e[k]));
      $('#vdTitle').textContent = e.t;
      $('#vdMeta').textContent = e.m;
      $$('.vd-item', v).forEach(b => { const on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-current', on); });
      t = e.pg * e.d;
      paint();
      syncMine();
    }
    function seek(e) {
      const r = $('#vdTrack').getBoundingClientRect();
      t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * E[cur].d * .999;
      paint();
    }
    X.videos = {
      E, mine, fmt, onMine: null,
      pause: () => pause(),
      toggleMine(title) { if (mine.has(title)) mine.delete(title); else mine.add(title); syncMine(); if (X.videos.onMine) X.videos.onMine(); return mine.has(title); },
      /* plays a catalogue title in the home player; it joins the "A seguir" list */
      load(e) {
        pause();
        let i = E.findIndex(x => (x.id || x.t) === e.id);
        if (i < 0) { E.splice(1, 0, Object.assign({ pg: 0 }, e)); if (E.length > 7) E.pop(); renderList(); i = 1; }
        select(i);
        play();
      }
    };

    return {
      init(el) {
        v = el;
        player = $('#vdPlayer');
        renderList();
        select(0);
        setIcon();
        v.addEventListener('click', e => {
          const b = e.target.closest('button, .vd-shade');
          if (!b) return;
          if (b.id === 'vdBig' || b.id === 'vdToggle' || b.classList.contains('vd-shade')) { if (playing) pause(); else play(); }
          else if (b.classList.contains('vd-item')) { select(+b.dataset.i); play(); }
          else if (b.id === 'vdLike') { const on = b.classList.toggle('on'); $('span', b).textContent = on ? 'Curtido' : 'Curtir'; b.setAttribute('aria-pressed', on); }
          else if (b.closest('.vd-acts')) { const on = X.videos.toggleMine(base(E[cur])); vtoast(v, on ? 'Salvo em Minha lista' : 'Removido de Minha lista'); }
        });
        const track = $('#vdTrack');
        let drag = false;
        track.addEventListener('pointerdown', e => { drag = true; try { track.setPointerCapture(e.pointerId); } catch (_) {} seek(e); });
        track.addEventListener('pointermove', e => { if (drag) seek(e); });
        ['pointerup', 'pointercancel'].forEach(ev => track.addEventListener(ev, () => { drag = false; }));
      },
      leave() { pause(); }
    };
  })());

  /* ---------- arquivos: Gaveta ---------- */
  api.def('arquivos', (() => {
    const POOL = [
      { n: 'nada_suspeito.zip', s: 666e6, q: 'Hm... nem vou perguntar.' },
      { n: 'senhas_NAO_ABRIR.txt', s: 2e3, q: 'Pelo menos agora está criptografado.' },
      { n: 'tcc_versao_final_agora_vai.pdf', s: 3.8e6, q: 'Boa sorte na banca!' },
      { n: 'fotos_da_viagem.zip', s: 245e6, q: 'Guardado com carinho.' },
      { n: 'planilha_de_gastos.xlsx', s: 120e3, q: 'Seus gastos estão seguros. Sua conta, não sei.' },
      { n: 'memes_importantes.rar', s: 88e6, q: 'Arquivo de altíssima importância.' }
    ];
    const LINES = ['Não vou perguntar o que tem aí.', 'Hm... ok. Seu site, suas regras.', 'Guardado e criptografado. Não espiei.'];
    const QUOTA = 10e9;
    const n1 = x => x.toLocaleString(LOC, { maximumFractionDigits: 1 });
    const size = b => b < 1e3 ? Math.round(b) + ' B' : b < 1e6 ? Math.round(b / 1e3) + ' KB' : b < 1e9 ? n1(b / 1e6) + ' MB' : n1(b / 1e9) + ' GB';
    const ext = n => { const m = /\.([a-z0-9]+)$/i.exec(n); return m ? m[1].toLowerCase() : ''; };
    const kind = e => e === 'pdf' ? 'pdf' : /^(docx?|txt|odt|rtf|md)$/.test(e) ? 'doc' : /^(xlsx?|csv|ods)$/.test(e) ? 'xls' : /^(zip|rar|7z|tar|gz)$/.test(e) ? 'zip' : /^(png|jpe?g|gif|webp|svg|heic|bmp)$/.test(e) ? 'img' : /^(mp4|mov|avi|mkv|webm)$/.test(e) ? 'vid' : '';
    let v, used = 2.1e9, next = 0, auto = 0, started = false, bubT = 0;

    function meter() {
      $('.fl-meter i', v).style.width = Math.min(100, used / QUOTA * 100) + '%';
      $('#flUsed').textContent = n1(used / 1e9) + ' GB';
    }
    function row(f, done) {
      const e = ext(f.n), li = document.createElement('li');
      li.className = 'fl-row' + (done ? ' done' : '');
      li._f = f;
      li.innerHTML = `<span class="fl-name"><i class="fl-ico ${kind(e)}">${esc((e || 'arq').slice(0, 4).toUpperCase())}</i><span class="fl-n"></span></span><span class="fl-size">${size(f.s)}</span><span class="fl-st"><span class="fl-bar"><i></i></span><em>${done ? ic('i-lock') + 'Protegido' : 'Enviando… 0%'}</em></span><span class="fl-acts"><button class="fl-share" type="button" aria-label="Gerar link de compartilhamento">${ic('i-link')}</button><button class="fl-del" type="button" aria-label="Mover para a lixeira">${ic('i-trash')}</button></span>`;
      const nm = $('.fl-n', li);
      nm.textContent = f.n;
      nm.title = f.n;
      const list = $('#flList');
      list.prepend(li);
      while (list.children.length > 8) list.lastElementChild.remove();
      list.scrollTop = 0;
      filter();
      return li;
    }
    function filter() {
      const q = ($('#flFind') && $('#flFind').value || '').trim().toLowerCase();
      let shown = 0;
      $$('#flList .fl-row').forEach(li => { const hit = !q || li._f.n.toLowerCase().includes(q); li.hidden = !hit; if (hit) shown++; });
      const none = $('#flNone');
      if (none) { none.hidden = !q || shown > 0; none.textContent = `Nenhum arquivo com “${q}”.`; }
    }
    const say = (t, txt, icon) => { if (X.arquivos.onLog) X.arquivos.onLog(t, txt, icon); };
    X.arquivos = {
      size, ext, kind, onTrash: null, onLog: null,
      restore(f) { const li = row(f, true); restart(li, 'back'); used += f.s; meter(); say('in', f.n, 'i-refresh'); }
    };
    function bubble(msg) {
      const b = $('.fl-bubble', v);
      b.textContent = msg;
      b.classList.add('show');
      clearTimeout(bubT);
      bubT = setTimeout(() => b.classList.remove('show'), 3200);
    }
    function upload(f) {
      const li = row(f, false), bar = $('.fl-bar i', li), em = $('em', li);
      let p = 0;
      const step = () => {
        if (!li.isConnected) return;
        p = Math.min(100, p + rnd(8, 26));
        bar.style.width = p + '%';
        if (p < 100) { em.textContent = `Enviando… ${Math.round(p)}%`; setTimeout(step, 140); return; }
        em.textContent = 'Criptografando…';
        setTimeout(() => {
          li.classList.add('done');
          em.innerHTML = ic('i-lock') + 'Protegido';
          used += f.s;
          meter();
          bubble(f.q);
          say('up', f.n, 'i-upload');
        }, 500);
      };
      setTimeout(step, 140);
    }
    const files = list => Array.from(list || []).slice(0, 6).forEach((f, i) => setTimeout(() => upload({ n: f.name, s: f.size, q: LINES[Math.floor(Math.random() * LINES.length)] }), i * 250));
    const sim = () => upload(POOL[next++ % POOL.length]);

    return {
      init(el) {
        v = el;
        row({ n: 'contrato_final_FINAL_v3.pdf', s: 2.4e6 }, true);
        row({ n: 'receita_secreta_da_vó.docx', s: 86e3 }, true);
        meter();
        const drop = $('#flDrop');
        ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); e.stopPropagation(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; drop.classList.add('over'); }));
        drop.addEventListener('dragleave', e => { if (!drop.contains(e.relatedTarget)) drop.classList.remove('over'); });
        drop.addEventListener('drop', e => { e.preventDefault(); e.stopPropagation(); drop.classList.remove('over'); files(e.dataTransfer && e.dataTransfer.files); });
        $('#flInput').addEventListener('change', e => { files(e.target.files); e.target.value = ''; });
        $('#flSim').addEventListener('click', sim);
        $('#flFind').addEventListener('input', filter);
        v.addEventListener('click', e => {
          const share = e.target.closest('.fl-share'), del = e.target.closest('.fl-del');
          if (share) {
            const code = Math.random().toString(36).slice(2, 7), f = share.closest('.fl-row')._f;
            vtoast(v, `Link gerado: gaveta.app/s/${code} · protegido por senha`);
            say('share', f.n, 'i-link');
          } else if (del) {
            const li = del.closest('.fl-row');
            if (!li.classList.contains('done')) { vtoast(v, 'Espere o envio terminar.'); return; }
            const next = li.nextElementSibling || li.previousElementSibling;
            li.classList.add('out');
            setTimeout(() => {
              li.remove();
              used = Math.max(0, used - li._f.s);
              meter();
              if (X.arquivos.onTrash) X.arquivos.onTrash(li._f);
              filter();
            }, reduce() ? 0 : 260);
            focus(next && $('.fl-del', next));
            vtoast(v, `${li._f.n} foi para a Lixeira`);
            say('del', li._f.n, 'i-trash');
          }
        });
      },
      enter() {
        if (started) return;
        started = true;
        auto = setTimeout(() => { auto = 0; sim(); }, 1300);
      },
      leave() { if (auto) { clearTimeout(auto); auto = 0; started = false; } }
    };
  })());

  /* ---------- delivery: Cantina da Nonna ---------- */
  api.def('delivery', (() => {
    const MENU = {
      pizzas: [
        { n: 'Margherita', d: 'Molho de tomate italiano, muçarela de búfala e manjericão.', p: 54.9, s: 'pizza', t1: '#f4f0e6', t2: '#3f8f4f' },
        { n: 'Calabresa da Nonna', d: 'Calabresa artesanal, cebola roxa e azeitonas pretas.', p: 52.9, s: 'pizza', t1: '#a8322a', t2: '#8e4a8c' },
        { n: 'Quatro Queijos', d: 'Muçarela, gorgonzola, parmesão e provolone.', p: 59.9, s: 'pizza', t1: '#f7d77c', t2: '#fff3cf' }
      ],
      massas: [
        { n: 'Lasanha à Bolonhesa', d: 'Massa fresca em camadas, ragù da casa e bechamel gratinado.', p: 42.9, s: 'pasta', t1: '#e9b44c', t2: '#c2412d' },
        { n: 'Nhoque ao Sugo', d: 'Nhoque de batata feito à mão, com molho de tomate fresco.', p: 38.9, s: 'pasta', t1: '#f1d9a0', t2: '#d24a32' },
        { n: 'Fettuccine Alfredo', d: 'Massa fresca na manteiga, com creme de leite e parmesão.', p: 44.9, s: 'pasta', t1: '#f3df9b', t2: '#fff4d6' }
      ],
      bebidas: [
        { n: 'Suco de laranja (500 ml)', d: 'Natural, espremido na hora.', p: 12, s: 'drink', t1: '#ffa62b', t2: '#ffd27a' },
        { n: 'Limonada suíça', d: 'Limão batido com leite condensado e bastante gelo.', p: 14, s: 'drink', t1: '#c9e88a', t2: '#f2ffd6' },
        { n: 'Água com gás', d: 'Garrafa de 500 ml, bem gelada.', p: 6, s: 'drink', t1: '#bfe3f2', t2: '#ffffff' }
      ],
      sobremesas: [
        { n: 'Tiramisù', d: 'Mascarpone, café espresso e cacau. Receita da nonna.', p: 22.9, s: 'dessert', t1: '#6b4127', t2: '#f2e3c6' },
        { n: 'Cannoli (2 un.)', d: 'Massa crocante com creme de ricota e raspas de laranja.', p: 18.9, s: 'dessert', t1: '#d9a35b', t2: '#fff6e6' },
        { n: 'Panna cotta', d: 'Creme italiano com calda de frutas vermelhas.', p: 19.9, s: 'dessert', t1: '#b3243c', t2: '#fff8ef' }
      ]
    };
    const SIZES = [{ n: 'Broto', s: '4 fatias', m: .7 }, { n: 'Média', s: '6 fatias', m: .85 }, { n: 'Grande', s: '8 fatias', m: 1 }];
    const CRUST = [{ n: 'Sem borda', p: 0 }, { n: 'Catupiry', p: 8 }, { n: 'Cheddar', p: 8 }, { n: 'Chocolate', p: 10 }];
    let v, cat = 'pizzas', lines = [], timers = [], uid = 0, sh = null, order = null;
    const item = k => { const [c, i] = k.split(':'); return MENU[c][+i]; };
    const sized = (p, m) => m === 1 ? p : Math.round(p * m) - .1;
    const plain = k => k.startsWith('pizzas') ? 'Grande' : '';
    const qOf = k => lines.reduce((a, l) => a + (l.k === k ? l.q : 0), 0);
    const totals = () => lines.reduce((a, l) => { a.n += l.q; a.sub += l.q * l.p; return a; }, { n: 0, sub: 0 });
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
    const onKey = e => { if (e.key === 'Escape') { if (v.classList.contains('sheet-open')) closeSheet(); else close(); return true; } };
    const pic = it => `<svg viewBox="0 0 100 100" style="--t1:${it.t1};--t2:${it.t2}" aria-hidden="true"><use href="#s-${it.s}"/></svg>`;

    function addLine(k, n, opt, p, q) {
      const l = lines.find(x => x.k === k && x.n === n && x.opt === opt);
      if (l) l.q += q; else lines.push({ id: ++uid, k, n, opt, p, q });
    }
    function decLine(k) {
      const pool = lines.filter(x => x.k === k), l = pool.find(x => x.n === item(k).n && x.opt === plain(k)) || pool[pool.length - 1];
      if (!l) return;
      l.q--;
      if (l.q <= 0) lines.splice(lines.indexOf(l), 1);
    }
    function card(k) {
      const el = $(`.dl-item[data-k="${k}"]`, v);
      if (!el) return;
      const n = qOf(k);
      el.classList.toggle('has', n > 0);
      $('.dl-qty span', el).textContent = n;
    }
    function list(anim) {
      const L = $('#dlList');
      L.innerHTML = MENU[cat].map((it, i) => {
        const k = cat + ':' + i, n = qOf(k), pz = cat === 'pizzas';
        return `<article class="dl-item${n ? ' has' : ''}" data-k="${k}"><button class="dl-pic" type="button" data-open aria-label="${pz ? 'Personalizar' : 'Ver detalhes de'} ${it.n}">${pic(it)}${pz ? '<em>Personalize</em>' : ''}</button><div class="dl-info2"><h4><button type="button" data-open>${it.n}</button></h4><p>${it.d}</p><div class="dl-row"><b>${pz ? '<small>grande</small>' : ''}${brl(it.p)}</b><div class="dl-qty"><button class="dl-minus" type="button" aria-label="Remover ${it.n}">${ic('i-minus')}</button><span>${n}</span><button class="dl-plus" type="button" aria-label="Adicionar ${it.n}">${ic('i-plus')}</button></div></div></div></article>`;
      }).join('');
      if (anim && !reduce()) L.classList.add('swap');
    }
    function bar() {
      const T = totals();
      $('#dlCount').textContent = T.n;
      $('#dlTotal').textContent = brl(T.sub);
      v.classList.toggle('has-order', T.n > 0);
      $('#dlBar').inert = T.n === 0;
      if (X.delivery.onChange) X.delivery.onChange();
      return T;
    }

    /* item sheet: size, half-and-half, crust, note and quantity */
    function sheetPrice() {
      const it = item(sh.k);
      if (!sh.pz) return it.p;
      const m = SIZES[sh.size].m, a = sized(it.p, m), b = sh.half && sh.flv != null ? sized(MENU.pizzas[sh.flv].p, m) : 0;
      return Math.max(a, b) + CRUST[sh.crust].p;
    }
    function sheetFoot() {
      $('#dlShQ').textContent = sh.q;
      $('#dlShAdd').innerHTML = `Adicionar <b>${brl(sheetPrice() * sh.q)}</b>`;
    }
    function sheetRender() {
      const it = item(sh.k), box = $('#dlSheetBody');
      const chips = (g, arr, on, lab) => `<div class="dl-opts" role="group" aria-label="${lab}">${arr.map((x, i) => `<button type="button" data-g="${g}" data-v="${i}" class="${i === on ? 'on' : ''}" aria-pressed="${i === on}">${x}</button>`).join('')}</div>`;
      const others = MENU.pizzas.map((p, i) => ({ p, i })).filter(x => 'pizzas:' + x.i !== sh.k);
      let h = `<div class="dl-shpic">${pic(it)}</div><div class="dl-shb"><h4>${it.n}</h4><p>${it.d}</p>`;
      if (sh.pz) {
        h += `<p class="dl-shl">Tamanho</p>${chips('size', SIZES.map(s => `<b>${s.n}</b><small>${s.s} · ${brl(sized(it.p, s.m))}</small>`), sh.size, 'Tamanho')}`;
        h += `<p class="dl-shl">Sabores</p>${chips('half', ['Inteira', 'Meio a meio'], sh.half ? 1 : 0, 'Sabores')}`;
        if (sh.half) h += `<div class="dl-flv">${chips('flv', others.map(x => '½ ' + x.p.n), others.findIndex(x => x.i === sh.flv), 'Segundo sabor')}<small>Na meio a meio, vale o preço do sabor mais caro.</small></div>`;
        h += `<p class="dl-shl">Borda recheada</p>${chips('crust', CRUST.map(c => c.n + (c.p ? ` <small>+${brl(c.p)}</small>` : '')), sh.crust, 'Borda')}`;
      }
      h += `<label class="dl-shl" for="dlObs">Alguma observação?</label><input class="dl-obs" id="dlObs" maxlength="50" placeholder="Ex.: sem cebola, bem passada" value="${esc(sh.obs)}" autocomplete="off"></div>`;
      box.innerHTML = h;
      box._others = others;
      sheetFoot();
    }
    function openSheet(k) {
      sh = { k, pz: k.startsWith('pizzas'), size: 2, half: false, flv: null, crust: 0, q: 1, obs: '', opener: document.activeElement };
      sheetRender();
      v.classList.add('sheet-open');
      $('#dlSheet').inert = false;
      $('#dlSheet .dl-sh').scrollTop = 0;
      setKey(onKey);
      focus($('#dlShX'));
    }
    function closeSheet() {
      if (!v.classList.contains('sheet-open')) return;
      v.classList.remove('sheet-open');
      $('#dlSheet').inert = true;
      dropKey(onKey);
      if (sh && sh.opener && v.contains(sh.opener)) focus(sh.opener);
    }
    function sheetAdd() {
      const it = item(sh.k), obs = ($('#dlObs').value || '').trim(), o = [];
      let n = it.n;
      if (sh.pz) {
        if (sh.half && sh.flv != null) n = `½ ${it.n} + ½ ${MENU.pizzas[sh.flv].n}`;
        o.push(SIZES[sh.size].n);
        if (sh.crust) o.push('borda de ' + CRUST[sh.crust].n.toLowerCase());
      }
      if (obs) o.push(`“${obs}”`);
      addLine(sh.k, n, o.join(' · '), sheetPrice(), sh.q);
      card(sh.k);
      bar();
      closeSheet();
      vtoast(v, `${sh.q}x ${n} na sacola`);
    }

    /* WhatsApp preview */
    function say(cls, text) {
      const box = $('#dlMsgs'), m = document.createElement('div');
      m.className = 'dl-msg ' + cls;
      m.textContent = text;
      box.append(m);
      box.scrollTop = box.scrollHeight;
    }
    function send(info) {
      info = info || {};
      const T = totals();
      if (!T.n) return;
      const fee = info.fee || 0, retira = info.mode === 'retirada';
      const msg = ['Olá! Quero fazer um pedido:', ...lines.map(l => `${l.q}x ${l.n}${l.opt ? ` (${l.opt})` : ''}: ${brl(l.q * l.p)}`), '', `Subtotal: ${brl(T.sub)}`];
      if (retira) msg.push('Vou retirar no balcão.');
      else msg.push(`Entrega: ${fee ? brl(fee) : 'grátis'}`, `Endereço: ${info.addr || 'Rua das Flores, 123'}`);
      msg.push(`Total: ${brl(T.sub + fee)}`);
      if (info.pay) msg.push(`Pagamento: ${info.pay}`);
      if (info.obs) msg.push(`Obs.: ${info.obs}`);
      order = { lines: lines.map(l => Object.assign({}, l)), sub: T.sub, fee, mode: retira ? 'retirada' : 'entrega', pay: info.pay || '', addr: info.addr || 'Rua das Flores, 123', t0: 0, no: 4500 + Math.floor(Math.random() * 400) };
      const box = $('#dlMsgs');
      clearTimers();
      box.textContent = '';
      $('#dlTrack').hidden = true;
      say('me', msg.join('\n'));
      v.classList.add('chat-open');
      $('#dlChat').inert = false;
      setKey(onKey);
      focus($('#dlClose'));
      timers.push(setTimeout(() => {
        const ty = document.createElement('div');
        ty.className = 'dl-typing';
        ty.innerHTML = '<i></i><i></i><i></i>';
        box.append(ty);
        box.scrollTop = box.scrollHeight;
      }, 700));
      timers.push(setTimeout(() => {
        const ty = $('.dl-typing', box);
        if (ty) ty.remove();
        say('them', retira ? `Pedido #${order.no} recebido! Fica pronto em uns 20 minutos. Grazie!` : `Pedido #${order.no} recebido! Já vai pro forno. Chega em uns 35 minutos. Grazie!`);
        $('#dlTrack').hidden = false;
      }, 1900));
    }
    function close() {
      clearTimers();
      const ch = $('#dlChat'), had = ch.contains(document.activeElement);
      v.classList.remove('chat-open');
      ch.inert = true;
      dropKey(onKey);
      if (had) focus($('#dlSend'));
    }
    X.delivery = {
      MENU, item, pic, totals, send, onChange: null, onTrack: null,
      lines: () => lines,
      order: () => order,
      step(id, d) {
        const l = lines.find(x => x.id === id);
        if (!l) return;
        l.q += d;
        if (l.q <= 0) lines.splice(lines.indexOf(l), 1);
        card(l.k);
        bar();
      },
      reset() { lines = []; list(false); bar(); }
    };

    return {
      init(el) {
        v = el;
        list(false);
        bar();
        $('#dlChat').inert = true;
        const sheet = document.createElement('div');
        sheet.className = 'dl-sheet';
        sheet.id = 'dlSheet';
        sheet.dataset.noswipe = '';
        sheet.inert = true;
        sheet.innerHTML = `<div class="dl-sh" role="dialog" aria-modal="true" aria-label="Personalizar item"><button class="dl-shx" id="dlShX" type="button" aria-label="Fechar">${ic('i-x')}</button><div id="dlSheetBody"></div><div class="dl-shf"><div class="dl-qty2"><button type="button" data-q="-1" aria-label="Diminuir quantidade">${ic('i-minus')}</button><b id="dlShQ">1</b><button type="button" data-q="1" aria-label="Aumentar quantidade">${ic('i-plus')}</button></div><button class="dl-shadd" id="dlShAdd" type="button"></button></div></div>`;
        v.append(sheet);
        sheet.addEventListener('click', e => {
          if (e.target === sheet) return closeSheet();
          const b = e.target.closest('button');
          if (!b) return;
          if (b.id === 'dlShX') return closeSheet();
          if (b.id === 'dlShAdd') return sheetAdd();
          if (b.dataset.q) { sh.q = Math.max(1, Math.min(9, sh.q + +b.dataset.q)); return sheetFoot(); }
          const g = b.dataset.g, val = +b.dataset.v, body = $('#dlSheetBody');
          if (!g) return;
          sh.obs = $('#dlObs').value || '';
          if (g === 'size') sh.size = val;
          else if (g === 'crust') sh.crust = val;
          else if (g === 'half') { sh.half = val === 1; if (sh.half && sh.flv == null) sh.flv = body._others[0].i; }
          else if (g === 'flv') sh.flv = body._others[val].i;
          const box = $('.dl-sh', sheet), y = box.scrollTop;
          sheetRender();
          box.scrollTop = y;
          focus($(`[data-g="${g}"].on`, body) || $(`[data-g="${g}"]`, body));
        });
        sheet.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'dlObs') { e.preventDefault(); sheetAdd(); } });
        $('#dlTabs').addEventListener('click', e => {
          const b = e.target.closest('button[data-cat]');
          if (!b || b.dataset.cat === cat) return;
          cat = b.dataset.cat;
          $$('#dlTabs button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
          list(true);
        });
        $('#dlList').addEventListener('click', e => {
          const o = e.target.closest('[data-open]');
          if (o) return openSheet(o.closest('.dl-item').dataset.k);
          const b = e.target.closest('.dl-plus, .dl-minus');
          if (!b) return;
          const it = b.closest('.dl-item'), k = it.dataset.k, plus = b.classList.contains('dl-plus');
          if (plus) addLine(k, item(k).n, plain(k), item(k).p, 1); else decLine(k);
          card(k);
          bar();
          if (!qOf(k) && !plus) focus($('.dl-plus', it));
        });
        $('#dlSend').addEventListener('click', () => api.nav.go('delivery', 'finalizar'));
        $('#dlClose').addEventListener('click', close);
        $('#dlNew').addEventListener('click', () => { close(); X.delivery.reset(); api.nav.go('delivery', 'home'); });
        $('#dlTrack').addEventListener('click', () => { close(); order.t0 = Date.now(); X.delivery.reset(); if (X.delivery.onTrack) X.delivery.onTrack(order); });
        $('#dlChat').addEventListener('click', e => { if (e.target.id === 'dlChat') close(); });
      },
      leave() { close(); closeSheet(); }
    };
  })());

  /* ---------- agendamento: Navalha Barber Co. ---------- */
  api.def('agendamento', (() => {
    const S = [{ n: 'Corte', t: '45 min', p: 45 }, { n: 'Barba', t: '30 min', p: 35 }, { n: 'Corte + barba', t: '1h15', p: 70 }, { n: 'Sobrancelha', t: '15 min', p: 15 }];
    const PROS = [{ n: 'Rafa', i: 'R' }, { n: 'Léo', i: 'L' }, { n: 'Sem preferência' }];
    const SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];
    const day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const key = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    const same = (a, b) => !!(a && b) && key(a) === key(b);
    const booked = new Set();
    let v, svc = 2, pro = 2, date = null, time = null, vy = 0, vm = 0;
    const onKey = e => { if (e.key === 'Escape') { close(); return true; } };

    function slots(d) {
      const now = new Date(), today = same(d, now);
      return SLOTS.map((s, j) => {
        const x = Math.sin(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate() + j * 7.13) * 10000;
        const busy = (x - Math.floor(x)) < .32 || booked.has(key(d) + ' ' + s) || (today && parseInt(s, 10) <= now.getHours());
        return { s, busy };
      });
    }
    const avail = d => d.getDay() !== 0 && day0(d) >= day0(new Date()) && slots(d).some(x => !x.busy);
    function firstFree() {
      const d = day0(new Date());
      for (let i = 0; i < 70; i++) { if (avail(d)) return new Date(d); d.setDate(d.getDate() + 1); }
      return null;
    }
    function cal() {
      const first = new Date(vy, vm, 1), days = new Date(vy, vm + 1, 0).getDate(), t0 = day0(new Date());
      $('#bkMonth').textContent = cap(first.toLocaleDateString(LOC, { month: 'long', year: 'numeric' }));
      let h = '';
      for (let i = 0; i < first.getDay(); i++) h += '<span></span>';
      for (let dd = 1; dd <= days; dd++) {
        const d = new Date(vy, vm, dd), on = same(d, date);
        h += `<button type="button" data-d="${dd}" class="${same(d, t0) ? 'today' : ''}${on ? ' on' : ''}" aria-pressed="${on}" aria-label="${d.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' })}"${avail(d) ? '' : ' disabled'}>${dd}</button>`;
      }
      $('#bkDays').innerHTML = h;
      const cm = t0.getFullYear() * 12 + t0.getMonth(), vabs = vy * 12 + vm;
      $('#bkPrev').disabled = vabs <= cm;
      $('#bkNext').disabled = vabs >= cm + 1;
    }
    function times() {
      $('#bkTimes').innerHTML = date ? slots(date).map(x => `<button type="button" data-t="${x.s}" class="${x.s === time ? 'on' : ''}" aria-pressed="${x.s === time}"${x.busy ? ' disabled' : ''}>${x.s}</button>`).join('') : '';
      $('#bkConfirm').disabled = !(date && time);
    }
    function book() {
      const d = date.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' });
      $('#bkSum').innerHTML = `<strong>${S[svc].n}</strong> com ${pro === 2 ? 'o primeiro barbeiro livre' : PROS[pro].n}<br>${d} às ${time.replace(':00', 'h')}`;
      booked.add(key(date) + ' ' + time);
      X.agendamento.list.push({ id: ++bid, svc, pro, date: new Date(date), time, k: key(date) + ' ' + time });
      X.agendamento.list.sort((a, b) => a.date - b.date || a.time.localeCompare(b.time));
      if (X.agendamento.onChange) X.agendamento.onChange();
      v.classList.add('done');
      $('#bkDone').inert = false;
      setKey(onKey);
      focus($('#bkAgain'));
    }
    function close() {
      if (!v.classList.contains('done')) return;
      v.classList.remove('done');
      $('#bkDone').inert = true;
      dropKey(onKey);
      time = null;
      if (date && !avail(date)) date = firstFree();
      if (date) { vy = date.getFullYear(); vm = date.getMonth(); }
      cal();
      times();
      focus($('#bkDays .on'));
    }
    let bid = 0;
    X.agendamento = {
      S, PROS, list: [], onChange: null,
      setSvc(i) { svc = i; pick($$('.bk-svc', v), $$('.bk-svc', v)[i]); },
      setPro(i) { pro = i; pick($$('.bk-pro', v), $$('.bk-pro', v)[i]); },
      cancel(id) {
        const L = X.agendamento.list, r = L.find(x => x.id === id);
        if (!r) return;
        L.splice(L.indexOf(r), 1);
        booked.delete(r.k);
        cal();
        times();
        if (X.agendamento.onChange) X.agendamento.onChange();
      }
    };

    return {
      init(el) {
        v = el;
        $('#bkServices').innerHTML = S.map((s, i) => `<button class="bk-svc" type="button" data-s="${i}"><b>${s.n}</b><small>${s.t}</small><em>${brl0(s.p)}</em></button>`).join('');
        $('#bkPros').innerHTML = PROS.map((p, i) => `<button class="bk-pro" type="button" data-p="${i}"><i>${p.i || ic('i-users')}</i>${p.n}</button>`).join('');
        pick($$('.bk-svc', v), $$('.bk-svc', v)[svc]);
        pick($$('.bk-pro', v), $$('.bk-pro', v)[pro]);
        date = firstFree();
        const base = date || new Date();
        vy = base.getFullYear();
        vm = base.getMonth();
        cal();
        times();
        $('#bkDone').inert = true;
        v.addEventListener('click', e => {
          const b = e.target.closest('button');
          if (!b || b.disabled) return;
          if (b.dataset.s != null) { svc = +b.dataset.s; pick($$('.bk-svc', v), b); }
          else if (b.dataset.p != null) { pro = +b.dataset.p; pick($$('.bk-pro', v), b); }
          else if (b.id === 'bkPrev' || b.id === 'bkNext') {
            vm += b.id === 'bkNext' ? 1 : -1;
            if (vm < 0) { vm = 11; vy--; }
            if (vm > 11) { vm = 0; vy++; }
            cal();
          } else if (b.dataset.d != null) {
            date = new Date(vy, vm, +b.dataset.d);
            time = null;
            pick($$('#bkDays button'), b);
            times();
          } else if (b.dataset.t != null) {
            time = b.dataset.t;
            pick($$('#bkTimes button'), b);
            $('#bkConfirm').disabled = false;
          } else if (b.id === 'bkConfirm') book();
          else if (b.id === 'bkAgain' || b.id === 'bkMine') close();
        });
      },
      leave() { close(); }
    };
  })());

  /* ---------- portfólio: Estúdio Lume ---------- */
  api.def('portfolio', (() => {
    const CAT = { nat: 'Natureza', city: 'Cidade', abs: 'Abstrato' };
    const PH = [
      { t: 'Amanhecer na serra', c: 'nat', k: 'mount', col: ['#f7c59f', '#f3e9dc', '#9a8fb5', '#6c5f8d', '#3f365c'], sun: '#fff2d6', seed: 11 },
      { t: 'Centro, 18h', c: 'city', k: 'city', col: ['#6a3d8f', '#ff9e6d', '#4a2a66', '#2a173d'], win: '#ffd98a', seed: 23 },
      { t: 'Órbitas', c: 'abs', k: 'orb', col: ['#f3eee6', '#f3eee6', '#e2513b', '#1d1d1f', '#f2b134'], seed: 37 },
      { t: 'Avenida à noite', c: 'city', k: 'city', col: ['#0e1230', '#2f3576', '#1c2050', '#0b0d24'], win: '#ffe08a', seed: 53 },
      { t: 'Lago espelho', c: 'nat', k: 'lake', col: ['#a9d6e5', '#e8f4f8', '#6b9ac4', '#4a6fa5', '#2e4a7a'], sun: '#ffffff', seed: 41 },
      { t: 'Ondas', c: 'abs', k: 'waves', col: ['#0f3d3e', '#0f3d3e', '#e9c46a', '#f4a261', '#e76f51'], seed: 67 },
      { t: 'Dunas douradas', c: 'nat', k: 'dunes', col: ['#ffd7a8', '#fff1dc', '#e9a35a', '#d4813a', '#b8612a'], sun: '#fff7e8', seed: 71 },
      { t: 'Rosa urbano', c: 'city', k: 'city', col: ['#f6b1c3', '#fbe3e8', '#c97b9b', '#8e4f74'], win: '#fff4d6', seed: 83 },
      { t: 'Geometria', c: 'abs', k: 'geo', col: ['#1d1d1f', '#1d1d1f', '#f2f0eb', '#e2513b', '#3a6ea5'], seed: 97 }
    ];
    const f1 = x => x.toFixed(1);
    const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>`;
    function peaks(r, base, amp, n) {
      let d = `M0 300L0 ${f1(base - r() * amp * .3)}`;
      for (let i = 1; i <= n; i++) {
        const x = i === n ? 400 : (i + (r() - .5) * .5) * 400 / n;
        const y = base - amp * (i % 2 ? .55 + r() * .45 : r() * .3);
        d += `L${f1(x)} ${f1(y)}`;
      }
      return d + 'L400 300Z';
    }
    function dunes(r, base, amp, n) {
      let d = `M0 300L0 ${base}`;
      const w = 400 / n;
      for (let i = 0; i < n; i++) {
        const x0 = i * w, x1 = x0 + w, up = (i % 2 ? 1 : -1) * amp * (.6 + r() * .4);
        d += `C${f1(x0 + w * .4)} ${f1(base + up)} ${f1(x1 - w * .3)} ${f1(base + up)} ${f1(x1)} ${base}`;
      }
      return d + 'L400 300Z';
    }
    function art(p, sfx) {
      const r = prng(p.seed), c = p.col, id = 'pg' + p.seed + sfx;
      let g;
      if (p.k === 'mount' || p.k === 'lake' || p.k === 'dunes') {
        const sx = 110 + r() * 180, sy = 80 + r() * 35;
        g = sky(id, c[0], c[1]) + `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="30" fill="${p.sun}" opacity=".95"/>`;
        if (p.k === 'mount') g += `<path d="${peaks(r, 175, 95, 6)}" fill="${c[2]}"/><path d="${peaks(r, 222, 70, 7)}" fill="${c[3]}"/><path d="${peaks(r, 266, 46, 9)}" fill="${c[4]}"/>`;
        else if (p.k === 'lake') {
          g += `<path d="${peaks(r, 160, 70, 6)}" fill="${c[2]}"/><path d="${peaks(r, 192, 40, 8)}" fill="${c[3]}"/><rect y="190" width="400" height="110" fill="${c[4]}"/><ellipse cx="${f1(sx)}" cy="212" rx="34" ry="5" fill="${p.sun}" opacity=".45"/>`;
          for (let i = 0; i < 9; i++) g += `<rect x="${f1(r() * 360)}" y="${f1(205 + r() * 88)}" width="${f1(14 + r() * 40)}" height="2" rx="1" fill="#fff" opacity=".28"/>`;
        } else g += `<path d="${dunes(r, 190, 18, 3)}" fill="${c[2]}"/><path d="${dunes(r, 228, 16, 4)}" fill="${c[3]}"/><path d="${dunes(r, 266, 12, 3)}" fill="${c[4]}"/>`;
      } else if (p.k === 'city') {
        g = sky(id, c[0], c[1]);
        for (let x = -10; x < 400;) { const w = 28 + r() * 34, h = 95 + r() * 95; g += `<rect x="${f1(x)}" y="${f1(300 - h)}" width="${f1(w)}" height="${f1(h)}" fill="${c[2]}"/>`; x += w + 2; }
        for (let x = -6; x < 400;) {
          const w = 34 + r() * 40, h = 55 + r() * 85, y = 300 - h;
          g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${c[3]}"/>`;
          for (let wy = y + 10; wy < 288; wy += 14) for (let wx = x + 7; wx < x + w - 9; wx += 11) if (r() < .32) g += `<rect x="${f1(wx)}" y="${f1(wy)}" width="5" height="7" fill="${p.win}" opacity="${(.55 + r() * .45).toFixed(2)}"/>`;
          x += w + 3;
        }
      } else if (p.k === 'orb') {
        g = `<rect width="400" height="300" fill="${c[0]}"/><circle cx="200" cy="150" r="128" fill="none" stroke="${c[3]}" stroke-width="1.5" opacity=".3"/><circle cx="${f1(140 + r() * 40)}" cy="${f1(140 + r() * 30)}" r="${f1(78 + r() * 18)}" fill="${c[2]}"/><circle cx="${f1(245 + r() * 40)}" cy="${f1(165 + r() * 30)}" r="${f1(48 + r() * 14)}" fill="${c[3]}" opacity=".92"/><circle cx="${f1(300 + r() * 40)}" cy="${f1(75 + r() * 25)}" r="${f1(16 + r() * 8)}" fill="${c[4]}"/>`;
      } else if (p.k === 'waves') {
        g = `<rect width="400" height="300" fill="${c[0]}"/>`;
        for (let i = 0; i < 7; i++) {
          const y = 42 + i * 36, a = 14 + r() * 10, ph = r() * 80;
          g += `<path d="M-40 ${y}C${f1(20 + ph)} ${f1(y - a)} ${f1(80 + ph)} ${f1(y + a)} ${f1(140 + ph)} ${y}S${f1(260 + ph)} ${f1(y - a)} ${f1(320 + ph)} ${y}S${f1(440 + ph)} ${f1(y + a)} 480 ${y}" fill="none" stroke="${c[2 + i % 3]}" stroke-width="12" stroke-linecap="round"/>`;
        }
      } else {
        g = `<rect width="400" height="300" fill="${c[0]}"/><rect x="70" y="70" width="120" height="120" fill="${c[2]}" transform="rotate(${f1(r() * 20 - 10)} 130 130)"/><circle cx="${f1(245 + r() * 20)}" cy="${f1(160 + r() * 20)}" r="62" fill="${c[3]}" opacity=".95"/><path d="M${f1(270 + r() * 20)} 48L352 172L208 172Z" fill="${c[4]}" opacity=".9"/>`;
      }
      return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
    }

    let v, list = [], pos = 0, opener = null;
    const onKey = e => {
      if (e.key === 'Escape') { close(); return true; }
      if (e.key === 'ArrowLeft') { step(-1); return true; }
      if (e.key === 'ArrowRight') { step(1); return true; }
    };
    function show() {
      const p = PH[list[pos]];
      $('#pfPh').innerHTML = art(p, 'l');
      $('#pfCap').innerHTML = `${esc(p.t)}<small>${CAT[p.c]} · Estúdio Lume</small>`;
    }
    function step(d) { if (!list.length) return; pos = (pos + d + list.length) % list.length; show(); }
    function open(i, btn) {
      list = $$('.pf-item', v).filter(x => !x.hidden).map(x => +x.dataset.i);
      pos = Math.max(0, list.indexOf(i));
      opener = btn;
      show();
      v.classList.add('lb-open');
      $('#pfLb').inert = false;
      setKey(onKey);
      focus($('.pf-close', v));
    }
    function close() {
      if (!v.classList.contains('lb-open')) return;
      v.classList.remove('lb-open');
      $('#pfLb').inert = true;
      dropKey(onKey);
      if (opener) focus(opener);
    }

    return {
      init(el) {
        v = el;
        $('#pfGrid').innerHTML = PH.map((p, i) => `<button class="pf-item" type="button" data-f="${p.c}" data-i="${i}" aria-label="Ampliar foto: ${p.t}">${art(p, 'g')}<span class="pf-cap">${p.t}</span></button>`).join('');
        $$('#pfFilters button').forEach(b => b.setAttribute('aria-pressed', b.classList.contains('on')));
        $('#pfLb').inert = true;
        $('#pfFilters').addEventListener('click', e => {
          const b = e.target.closest('button[data-f]');
          if (!b) return;
          const f = b.dataset.f, grid = $('#pfGrid');
          pick($$('#pfFilters button'), b);
          $$('.pf-item', grid).forEach(it => { it.hidden = f !== 'all' && it.dataset.f !== f; });
          grid.classList.toggle('flt', f !== 'all');
          if (!reduce()) restart(grid, 'anim');
        });
        $('#pfGrid').addEventListener('click', e => { const b = e.target.closest('.pf-item'); if (b) open(+b.dataset.i, b); });
        const lb = $('#pfLb');
        lb.addEventListener('click', e => {
          if (e.target.closest('.pf-prev')) step(-1);
          else if (e.target.closest('.pf-next')) step(1);
          else if (e.target.closest('.pf-close') || e.target === lb) close();
        });
        let sx = null;
        lb.addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
        lb.addEventListener('touchend', e => {
          if (sx == null) return;
          const dx = e.changedTouches[0].clientX - sx;
          sx = null;
          if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
        }, { passive: true });
      },
      leave() { close(); }
    };
  })());

  /* ---------- casamento: Ana & Pedro ---------- */
  api.def('casamento', (() => {
    let v, target = 0, iv = 0, going = true;
    function tick() {
      const ms = Math.max(0, target - Date.now());
      const b = $$('#wdCount b');
      b[0].textContent = Math.floor(ms / 864e5);
      b[1].textContent = String(Math.floor(ms / 36e5) % 24).padStart(2, '0');
      b[2].textContent = String(Math.floor(ms / 6e4) % 60).padStart(2, '0');
      b[3].textContent = String(Math.floor(ms / 1e3) % 60).padStart(2, '0');
    }
    function hearts() {
      if (reduce()) return;
      const box = $('#wdHearts');
      for (let i = 0; i < 14; i++) {
        const h = document.createElement('span');
        h.className = 'wd-heart';
        h.innerHTML = ic('i-heart');
        h.style.left = rnd(5, 92).toFixed(1) + '%';
        h.style.setProperty('--dx', rnd(-60, 60).toFixed(0) + 'px');
        h.style.setProperty('--r', rnd(-40, 40).toFixed(0) + 'deg');
        h.style.animationDelay = rnd(0, .6).toFixed(2) + 's';
        h.addEventListener('animationend', () => h.remove());
        box.append(h);
      }
    }
    X.casamento = { hearts, date: () => new Date(target) };
    return {
      init(el) {
        v = el;
        const d = new Date();
        d.setMonth(d.getMonth() + 9);
        d.setDate(d.getDate() + (6 - d.getDay() + 7) % 7);
        d.setHours(16, 0, 0, 0);
        target = d.getTime();
        $('#wdDate').textContent = cap(d.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })) + ' · 16h';
        tick();
        const form = $('#wdRsvp'), yn = $$('.wd-yn button', form), inp = $('#wdName');
        yn.forEach(b => b.addEventListener('click', () => { going = b.dataset.v === '1'; pick(yn, b); }));
        form.addEventListener('submit', e => {
          e.preventDefault();
          const name = inp.value.trim().split(/\s+/)[0];
          if (!name) { restart(inp, 'err'); focus(inp); return; }
          inp.classList.remove('err');
          const first = cap(name);
          $('.wd-thanks b', form).textContent = going ? `Oba, ${first}!` : `Que pena, ${first}!`;
          $('.wd-thanks p', form).textContent = going ? 'Presença confirmada. Nos vemos na pista de dança!' : 'Vamos sentir sua falta. Obrigado por avisar!';
          form.classList.add('sent');
          if (going) hearts();
          focus($('.wd-again', form));
        });
        inp.addEventListener('input', () => inp.classList.remove('err'));
        $('.wd-again', form).addEventListener('click', () => { form.classList.remove('sent'); focus(inp); });
      },
      enter() { tick(); clearInterval(iv); iv = setInterval(tick, 1000); },
      leave() { clearInterval(iv); iv = 0; }
    };
  })());

  /* ---------- link na bio: Mari Doces ---------- */
  api.def('link-na-bio', {
    init(v) {
      const C = ['#ff8fb3', '#ffd166', '#8bd3c7', '#c3a6ff', '#ff9f6b'];
      $('.lb-sp', v).innerHTML = Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 100}%;background:${C[i % 5]};transform:rotate(${(i * 47) % 180}deg)"></i>`).join('');
      v.addEventListener('click', e => {
        const b = e.target.closest('.lb-soc button');
        if (b) vtoast(v, `Abriria o ${b.getAttribute('aria-label')} da Mari Doces (demonstração)`);
      });
    }
  });

  /* ---------- sistema: Atlas Gestão ---------- */
  api.def('sistema', (() => {
    const PER = {
      7: { r: 'últimos 7 dias', tot: 11480, ord: 302, cli: 74, dl: ['+6,2%', '+4,1%', '+1,9%', '+9%'], ch: [44, 29, 18, 9] },
      30: { r: 'últimos 30 dias', tot: 48920, ord: 1284, cli: 312, dl: ['+12,4%', '+8,3%', '+3,8%', '+15%'], ch: [46, 28, 17, 9] },
      12: { r: 'últimos 12 meses', tot: 512300, ord: 13902, cli: 3410, dl: ['+31,8%', '+22,5%', '+7,6%', '+41%'], ch: [41, 31, 19, 9] }
    };
    const CH = ['Site', 'WhatsApp', 'Instagram', 'Loja física'];
    const cache = {};
    let v, per = '30', animUntil = 0, pending = false;

    function series(k) {
      if (cache[k]) return cache[k];
      const P = PER[k], n = k === '7' ? 7 : k === '30' ? 30 : 12, r = prng(+k * 7919), now = new Date();
      const raw = [], labels = [];
      for (let i = 0; i < n; i++) {
        let w = (1 + i / n * .35) * (.78 + r() * .44);
        if (n === 12) {
          const d = new Date(now.getFullYear(), now.getMonth() - (n - 1 - i), 1);
          if (d.getMonth() >= 10) w *= 1.15;
          labels.push(d.toLocaleDateString(LOC, { month: 'short' }).replace('.', ''));
        } else {
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (n - 1 - i)), dow = d.getDay();
          if (dow === 5 || dow === 6) w *= 1.18;
          if (dow === 0) w *= .82;
          labels.push(n === 7 ? d.toLocaleDateString(LOC, { weekday: 'short' }).replace('.', '') : d.toLocaleDateString(LOC, { day: '2-digit', month: '2-digit' }));
        }
        raw.push(w);
      }
      const sum = raw.reduce((a, b) => a + b, 0);
      const vals = raw.map(x => Math.round(x / sum * P.tot));
      vals[n - 1] += P.tot - vals.reduce((a, b) => a + b, 0);
      return (cache[k] = { vals, labels });
    }
    function niceStep(x) {
      const p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p;
      return [1, 2, 2.5, 5, 10].reduce((best, s) => Math.abs(s - f) < Math.abs(best - f) ? s : best, 1) * p;
    }
    function short(n) {
      if (LOC !== 'pt-BR' && n >= 1e3) return n.toLocaleString(LOC, { notation: 'compact', maximumFractionDigits: 1 });
      if (n >= 1e6) return (n / 1e6).toLocaleString(LOC, { maximumFractionDigits: 1 }) + ' mi';
      if (n >= 1e3) return (n / 1e3).toLocaleString(LOC, { maximumFractionDigits: 1 }) + ' mil';
      return String(n);
    }
    function smooth(p) {
      let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
      for (let i = 0; i < p.length - 1; i++) {
        const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
        d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
      }
      return d;
    }
    function draw(anim, delay) {
      const fig = $('#dbFig'), svg = $('#dbSvg'), W = fig.clientWidth, H = fig.clientHeight;
      if (!W || !H) return;
      const { vals, labels } = series(per), n = vals.length;
      const f = Math.max(9, parseFloat(getComputedStyle(fig).fontSize) * .72);
      const m = { l: f * 4, r: f * .8, t: f * .8, b: f * 1.9 };
      const max = Math.max(...vals), stp = niceStep(max / 4), top = Math.ceil(max / stp) * stp;
      const X = i => m.l + i * (W - m.l - m.r) / (n - 1), Y = val => m.t + (1 - val / top) * (H - m.t - m.b);
      let s = '<defs><linearGradient id="dbFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f9d8a" stop-opacity=".22"/><stop offset="1" stop-color="#0f9d8a" stop-opacity="0"/></linearGradient></defs>';
      for (let gv = 0; gv <= top + stp / 2; gv += stp) {
        const y = Y(gv).toFixed(1);
        s += `<line class="db-grid" x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}"/><text class="db-ax" x="${(m.l - f * .6).toFixed(1)}" y="${y}" dy=".35em" text-anchor="end" font-size="${f}">${short(gv)}</text>`;
      }
      const cnt = Math.min(n, Math.max(3, Math.floor((W - m.l - m.r) / (f * 5)) + 1));
      const idx = [...new Set(Array.from({ length: cnt }, (_, j) => Math.round(j * (n - 1) / (cnt - 1))))];
      idx.forEach((i, j) => {
        const anchor = j === 0 ? 'start' : j === idx.length - 1 ? 'end' : 'middle';
        s += `<text class="db-ax" x="${X(i).toFixed(1)}" y="${(H - f * .45).toFixed(1)}" text-anchor="${anchor}" font-size="${f}">${labels[i]}</text>`;
      });
      const pts = vals.map((val, i) => [X(i), Y(val)]), line = smooth(pts);
      s += `<path class="db-area" d="${line}L${X(n - 1).toFixed(1)} ${Y(0).toFixed(1)}L${X(0).toFixed(1)} ${Y(0).toFixed(1)}Z" fill="url(#dbFill)"/><path class="db-line" d="${line}"/>`;
      s += `<line class="db-cross" y1="${m.t}" y2="${(H - m.b).toFixed(1)}"/><circle class="db-dot" cx="${pts[n - 1][0].toFixed(1)}" cy="${pts[n - 1][1].toFixed(1)}" r="4"/><circle class="db-hov" r="5"/><rect class="db-hit" x="${m.l}" y="0" width="${(W - m.l - m.r).toFixed(1)}" height="${H}"/>`;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = s;
      svg._geo = { pts, labels, vals, W };
      $('#dbTip').classList.remove('show');
      if (anim && !reduce() && svg.animate) {
        const ln = $('.db-line', svg), len = ln.getTotalLength(), dl = delay || 0;
        ln.setAttribute('stroke-dasharray', len);
        ln.animate([{ strokeDashoffset: len + 'px' }, { strokeDashoffset: '0px' }], { duration: 1100, delay: dl, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' });
        $('.db-area', svg).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: dl + 400, fill: 'backwards' });
        $('.db-dot', svg).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: dl + 1000, fill: 'backwards' });
        animUntil = performance.now() + dl + 1150;
        setTimeout(() => { if (pending && performance.now() >= animUntil) { pending = false; draw(false); } }, dl + 1200);
      }
    }
    function kpis() {
      const P = PER[per];
      const K = [['Faturamento', brl0(P.tot)], ['Pedidos', num(P.ord)], ['Ticket médio', brl(P.tot / P.ord)], ['Novos clientes', num(P.cli)]];
      $('#dbKpis').innerHTML = K.map((k, i) => `<div class="db-kpi"><small>${k[0]}</small><b>${k[1]}</b><em>${P.dl[i]} vs. período anterior</em></div>`).join('');
    }
    function chan(zero) {
      const P = PER[per];
      $$('#dbChan li').forEach((li, i) => { $('i', li).style.width = (zero ? 0 : P.ch[i]) + '%'; $('b', li).textContent = P.ch[i] + '%'; });
    }

    return {
      init(el) {
        v = el;
        $('#dbChan').innerHTML = CH.map(c => `<li><span>${c}</span><span class="db-bar"><i></i></span><b></b></li>`).join('');
        kpis();
        chan(false);
        const svg = $('#dbSvg'), tip = $('#dbTip');
        const hover = e => {
          const g = svg._geo;
          if (!g) return;
          const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * (g.W / r.width);
          let i = 0, best = Infinity;
          g.pts.forEach((p, k) => { const dd = Math.abs(p[0] - x); if (dd < best) { best = dd; i = k; } });
          const [px, py] = g.pts[i], cr = $('.db-cross', svg), hv = $('.db-hov', svg);
          cr.setAttribute('x1', px); cr.setAttribute('x2', px); cr.style.opacity = 1;
          hv.setAttribute('cx', px); hv.setAttribute('cy', py); hv.style.opacity = 1;
          tip.textContent = `${g.labels[i]} · ${brl0(g.vals[i])}`;
          tip.style.left = Math.min(Math.max(px, g.W * .12), g.W * .88) + 'px';
          tip.style.top = py + 'px';
          tip.classList.add('show');
        };
        const out = () => {
          const cr = $('.db-cross', svg), hv = $('.db-hov', svg);
          if (cr) cr.style.opacity = 0;
          if (hv) hv.style.opacity = 0;
          tip.classList.remove('show');
        };
        svg.addEventListener('pointermove', hover);
        svg.addEventListener('pointerdown', hover);
        svg.addEventListener('pointerleave', out);
        $('#dbSeg').addEventListener('click', e => {
          const b = e.target.closest('button[data-p]');
          if (!b || b.dataset.p === per) return;
          per = b.dataset.p;
          pick($$('#dbSeg button'), b);
          $('#dbRange').textContent = PER[per].r;
          $('.db-ch b', v).textContent = per === '12' ? 'Faturamento por mês (R$)' : 'Faturamento por dia (R$)';
          kpis();
          chan(false);
          draw(true, 0);
        });
        if (window.ResizeObserver) new ResizeObserver(() => { if (performance.now() < animUntil) { pending = true; return; } draw(false); }).observe($('#dbFig'));
        else draw(false);
      },
      enter() {
        chan(true);
        setTimeout(() => chan(false), 450);
        draw(true, 380);
      }
    };
  })());

  /* ---------- identidade visual: Brisa Açaí ----------
     Every piece paints itself with --b1..--b4, so swapping a palette repaints the whole brand at once.
     Until the visitor touches it, the board cycles through the palettes once on its own. */
  api.def('identidade', (() => {
    const PAL = [
      { n: 'Açaí', c: ['#6a2c91', '#9bd65a', '#fff5e8', '#2a1238'], s: ['Açaí', 'Folha', 'Creme', 'Noite'] },
      { n: 'Tropical', c: ['#e85d22', '#1bb3a4', '#fff2dc', '#3a1d10'], s: ['Manga', 'Lagoa', 'Areia', 'Cacau'] },
      { n: 'Morango', c: ['#d6336c', '#ffcf3d', '#fff0f3', '#3d0c1f'], s: ['Morango', 'Banana', 'Leite', 'Vinho'] },
      { n: 'Menta', c: ['#0f8a7e', '#ffb84d', '#ecfaf5', '#06302c'], s: ['Menta', 'Mel', 'Gelo', 'Pinho'] }
    ];
    let v, board, cur = 0, auto = 0, touched = false;
    function apply(i, byUser) {
      cur = i;
      const p = PAL[i];
      p.c.forEach((c, k) => board.style.setProperty('--b' + (k + 1), c));
      const bs = $$('#idPal button');
      pick(bs, bs[i]);
      $$('#idSw li').forEach((li, k) => { $('b', li).textContent = p.s[k]; $('small', li).textContent = p.c[k].toUpperCase(); });
      if (!reduce()) restart($('#idCrea'), 'flash');
      if (byUser) vtoast(v, `Paleta “${p.n}” aplicada no logo e em todas as peças`);
    }
    function stopAuto() { clearInterval(auto); auto = 0; }
    function hold() { touched = true; stopAuto(); }
    return {
      init(el) {
        v = el;
        board = $('.idv', v);
        $('#idPal').innerHTML = PAL.map((p, i) => `<button type="button" style="--c1:${p.c[0]};--c2:${p.c[1]}" aria-pressed="${!i}"><i aria-hidden="true"></i>${p.n}</button>`).join('');
        $('#idSw').innerHTML = PAL[0].c.map(() => '<li><b></b><small></small></li>').join('');
        apply(0);
        $('#idPal').addEventListener('click', e => {
          const b = e.target.closest('button');
          if (!b) return;
          hold();
          const i = $$('#idPal button').indexOf(b);
          if (i !== cur) apply(i, true);
        });
        $('#idVer').addEventListener('click', e => {
          const b = e.target.closest('button[data-v]');
          if (!b) return;
          hold();
          pick($$('#idVer button'), b);
          $('#idLogo').dataset.ver = b.dataset.v;
          if (!reduce()) restart($('.id-lock', v), 'swap');
        });
        v.addEventListener('pointerdown', hold);
      },
      enter() {
        stopAuto();
        if (touched || reduce()) return;
        auto = setInterval(() => {
          const n = (cur + 1) % PAL.length;
          apply(n);
          if (n === 0) stopAuto();
        }, 3000);
      },
      leave() { stopAuto(); }
    };
  })());

  /* ---------- gato: Bigode ---------- */
  api.def('gato', (() => {
    const MSG = ['miau!', 'MIAU!!', 'mais um?', 'ronrom ronrom...', 'você é legal, humano', 'tô cheio... (mentira)', 'só mais um, juro', 'ok, agora é sério: só mais um', 'humano favorito desbloqueado', 'zzz... (sonhando com petiscos)'];
    let v, n = 0, hT = 0;
    return {
      init(el) {
        v = el;
        $('#ctBtn').addEventListener('click', () => {
          n++;
          $('#ctTreats').textContent = n;
          const b = $('#ctBubble');
          b.textContent = MSG[(n - 1) % MSG.length];
          restart(b, 'pop');
          restart(v, 'happy');
          clearTimeout(hT);
          hT = setTimeout(() => v.classList.remove('happy'), 1300);
          if (reduce()) return;
          const box = $('.ct-pops', v);
          for (let i = 0; i < 3; i++) {
            const p = document.createElement('span');
            p.className = 'ct-pop';
            p.innerHTML = ic(i === 1 ? 'i-fish' : 'i-heart');
            p.style.left = (40 + rnd(-8, 8)).toFixed(1) + '%';
            p.style.setProperty('--dx', rnd(-70, 70).toFixed(0) + 'px');
            p.style.animationDelay = i * 90 + 'ms';
            p.addEventListener('animationend', () => p.remove());
            box.append(p);
          }
        });
      }
    };
  })());

  /* ---------- segurança ---------- */
  api.def('seguranca', (() => {
    const L = window.I18N ? window.I18N.t : s => s;
    const IT = [
      ['i-lock', 'Certificado SSL (HTTPS)', 'Conexão criptografada de ponta a ponta'],
      ['i-shield', 'Proteção contra ataques comuns', 'Injeção de SQL, XSS e força bruta'],
      ['i-chat', 'Formulários anti-spam', 'Robôs barrados antes de chegar em você'],
      ['i-key', 'Senhas protegidas', 'Guardadas com hash forte, nunca em texto puro'],
      ['i-sliders', 'Configuração segura', 'Cabeçalhos de segurança e permissões revisados'],
      ['i-users', 'Revisão humana', 'Uma pessoa de verdade revisa cada camada']
    ].map(x => [x[0], L(x[1]), L(x[2])]);
    const C = 326.73;
    let v, timers = [], raf = 0, score = 0;
    function setScore(target) {
      cancelAnimationFrame(raf);
      const from = score, t0 = performance.now();
      $('#scProg').style.strokeDashoffset = C * (1 - target / 100);
      const f = now => {
        const k = Math.min(1, (now - t0) / 400);
        score = Math.round(from + (target - from) * k);
        $('#scScore').textContent = score;
        if (k < 1) raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    }
    function stop() { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); }
    function reset() {
      stop();
      score = 0;
      $('#scScore').textContent = '0';
      const ring = $('#scProg');
      ring.style.transition = 'none';
      ring.style.strokeDashoffset = C;
      void ring.getBoundingClientRect();
      ring.style.transition = '';
      $('#scState').textContent = L('Analisando…');
      v.classList.remove('safe');
      $$('.sc-it', v).forEach(li => { li.classList.remove('run', 'ok'); $('em', li).textContent = L('na fila'); });
    }
    return {
      init(el) {
        v = el;
        $('#scList').innerHTML = IT.map(x => `<li class="sc-it"><span class="sc-ico">${ic(x[0])}</span><div><b>${x[1]}</b><small>${x[2]}</small></div><em>${L('na fila')}</em></li>`).join('');
      },
      enter() {
        reset();
        $$('.sc-it', v).forEach((li, i) => {
          const at = 700 + i * 560;
          timers.push(setTimeout(() => { li.classList.add('run'); $('em', li).textContent = L('verificando…'); }, at));
          timers.push(setTimeout(() => {
            li.classList.remove('run');
            li.classList.add('ok');
            $('em', li).innerHTML = ic('i-check') + 'OK';
            setScore(Math.round((i + 1) / IT.length * 100));
            if (i === IT.length - 1) { $('#scState').textContent = L('Site protegido'); v.classList.add('safe'); }
          }, at + 430));
        });
      },
      leave() { stop(); }
    };
  })());

  /* ---------- manutenção: painel do cliente (planos reais da SiteGuard Web) ---------- */
  api.def('manutencao', (() => {
    const PL = [
      { n: 'Essencial', p: 99.9, usd: 29, h: 0, bk: ['Domingo, 03:00', 'Semanal'], sec: 'Atualizações em dia', sp: null,
        f: ['Monitoramento do funcionamento do site', 'Atualizações de segurança', 'Backups semanais', 'Correções de erros', 'Pequenas alterações de conteúdo', 'Suporte via WhatsApp'] },
      { n: 'Profissional', p: 199.9, usd: 59, h: 2, bk: ['Hoje, 03:00', 'Diário'], sec: 'Monitoramento reforçado', sp: ['0,8 s', 'Otimizada'],
        f: ['Tudo do plano Essencial', 'Backups diários', 'Otimização de velocidade e desempenho', 'Monitoramento adicional de segurança', 'Até 2 horas de alterações por mês', 'Atendimento prioritário'] },
      { n: 'Premium', p: 349.9, usd: 99, h: 5, bk: ['Hoje, 03:00', 'Diário'], sec: 'Revisão periódica feita', sp: ['0,6 s', 'Otimização contínua'],
        f: ['Tudo do plano Profissional', 'Até 5 horas de alterações por mês', 'Relatório mensal de desempenho', 'Revisões periódicas de segurança', 'Otimização contínua do site', 'Suporte com prioridade máxima'] }
    ];
    const ST = { new: 'Recebido', go: 'Em andamento', ok: 'Concluído' };
    let v, plan = 1, used = 0.5, timers = [];
    const fmtH = n => n.toLocaleString(LOC, { maximumFractionDigits: 1 }) + ' h';
    function hours() {
      const p = PL[plan];
      $('#mtHrs').textContent = p.h ? `${fmtH(Math.min(used, p.h))} de ${fmtH(p.h)} usadas` : 'Pequenas alterações incluídas';
      $('#mtMeter').hidden = !p.h;
      $('#mtMeter i').style.width = p.h ? Math.min(100, used / p.h * 100) + '%' : '0%';
    }
    function setPlan(i, anim) {
      plan = i;
      const p = PL[i];
      pick($$('#mtPlans button'), $$('#mtPlans button')[i]);
      $('#mtPn').textContent = p.n;
      $('#mtPr').textContent = LOC === 'pt-BR' ? brl(p.p) : brl0(p.usd);
      $('#mtFeat').innerHTML = p.f.map((t, k) => `<li style="${anim ? `animation:rowin .3s ease ${k * 40}ms backwards` : ''}">${ic('i-check')}${t}</li>`).join('');
      $('#mtBk').textContent = p.bk[0];
      $('#mtBkF').textContent = p.bk[1];
      $('#mtSec').textContent = p.sec;
      $('#mtSpK').classList.toggle('lock', !p.sp);
      $('#mtSp').textContent = p.sp ? p.sp[0] : '—';
      $('#mtSpN').textContent = p.sp ? p.sp[1] : 'Disponível no Profissional';
      hours();
    }
    function row(text, st) {
      const li = document.createElement('li');
      li.innerHTML = `<span>${esc(text)}</span><em class="${st}">${ST[st]}</em>`;
      return li;
    }
    function set(li, st) { const e = $('em', li); e.className = st; e.textContent = ST[st]; }
    function finish() {
      timers.forEach(clearTimeout); timers = [];
      $$('#mtList em:not(.ok)').forEach(e => { e.className = 'ok'; e.textContent = ST.ok; });
    }
    return {
      init(el) {
        v = el;
        $('#mtPlans').innerHTML = PL.map((p, i) => `<button type="button" aria-pressed="${i === plan}">${p.n}</button>`).join('');
        $('#mtList').append(row('Atualizar o preço do kit festa', 'ok'), row('Trocar a foto do bolo de pote', 'ok'));
        setPlan(plan, false);
        $('#mtPlans').addEventListener('click', e => {
          const b = e.target.closest('button');
          if (b) setPlan($$('#mtPlans button').indexOf(b), true);
        });
        $('#mtForm').addEventListener('submit', e => {
          e.preventDefault();
          const inp = $('#mtIn'), t = inp.value.trim();
          if (!t) { restart(inp, 'err'); focus(inp); return; }
          inp.value = '';
          const li = row(t, 'new');
          li.classList.add('in');
          $('#mtList').prepend(li);
          while ($$('#mtList li').length > 4) $('#mtList li:last-child').remove();
          timers.push(setTimeout(() => set(li, 'go'), 1100));
          timers.push(setTimeout(() => {
            set(li, 'ok');
            used += 0.5;
            hours();
            vtoast(v, 'Alteração publicada no site (demonstração)');
          }, 2700));
        });
        $('#mtBkNow').addEventListener('click', () => {
          const b = $('#mtBkNow');
          if (b.disabled) return;
          b.disabled = true;
          b.textContent = 'Fazendo…';
          timers.push(setTimeout(() => {
            $('#mtBk').textContent = 'Agora mesmo';
            b.textContent = 'Fazer agora';
            b.disabled = false;
            vtoast(v, 'Backup concluído: cópia completa do site guardada');
          }, 1400));
        });
      },
      leave() { finish(); const b = $('#mtBkNow'); b.disabled = false; b.textContent = 'Fazer agora'; }
    };
  })());

  /* ---------- sua vez: prévia com o nome do visitante ---------- */
  api.def('sua-vez', (() => {
    /* texts in the visitor's language (i18n.js); Portuguese when it is missing */
    const L = window.I18N ? window.I18N.t : s => s;
    const F = window.I18N ? window.I18N.fmt : (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => v[k]);
    const TLD = L('.com.br');
    const T = [
      { l: 'Loja virtual', m: 'loja virtual', nav: 'Produtos', tag: 'Os melhores produtos, entregues na sua porta.', btn: 'Ver produtos', icon: 'i-bag', f: ['Entrega para todo o Brasil', 'Pix e cartão', 'Compra segura'] },
      { l: 'Delivery', m: 'delivery', nav: 'Cardápio', tag: 'Peça agora e receba quentinho em casa.', btn: 'Ver cardápio', icon: 'i-pizza', f: ['Pedido pelo WhatsApp', 'Entrega rápida', 'Sem taxa de aplicativo'] },
      { l: 'Agendamento', m: 'agendamento online', nav: 'Serviços', tag: 'Agende seu horário em poucos cliques.', btn: 'Agendar agora', icon: 'i-calendar', f: ['Agenda 24 horas', 'Lembretes automáticos', 'Confirmação na hora'] },
      { l: 'Portfólio', m: 'portfólio', nav: 'Trabalhos', tag: 'Conheça meus trabalhos e vamos criar juntos.', btn: 'Ver trabalhos', icon: 'i-image', f: ['Galeria completa', 'Orçamento rápido', 'Contato direto'] },
      { l: 'Vídeos e cursos', m: 'vídeos e cursos', nav: 'Aulas', tag: 'Assista quando e onde quiser.', btn: 'Começar a assistir', icon: 'i-video', f: ['Área de membros', 'Player próprio', 'Acesso no celular'] },
      { l: 'Outra ideia', m: '', nav: 'Sobre', tag: 'Do jeitinho que você imaginou.', btn: 'Saiba mais', icon: 'i-sparkle', f: ['Feito sob medida', 'Pronto em até 1 semana', 'Segurança inclusa'] }
    ].map(t => ({ ...t, l: L(t.l), m: t.m && L(t.m), nav: L(t.nav), tag: L(t.tag), btn: L(t.btn), f: t.f.map(L) }));
    const COL = [['Roxo', '#8b5cf6'], ['Azul', '#2f6bff'], ['Verde', '#16a34a'], ['Laranja', '#f97316'], ['Rosa', '#ec4899'], ['Grafite', '#334155']].map(c => [L(c[0]), c[1]]);
    const BLANK = L('Seu Negócio');
    const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 22) || L('seunegocio');
    let ti = 0, ci = 0, inp;

    function link() {
      const name = inp.value.trim(), t = T[ti], who = name ? `"${name}"` : L('o meu negócio');
      const msg = t.m
        ? F('Olá! Fiz o tour da SiteGuard Web e quero um site de {m} para {who}. Pode me passar um orçamento?', { m: t.m, who })
        : F('Olá! Fiz o tour da SiteGuard Web e tenho uma ideia de site para {who}. Pode me passar um orçamento?', { who });
      const phone = (document.body.dataset.whatsapp || '').replace(/\D/g, '');
      return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    }
    function paint() {
      const name = inp.value.trim() || BLANK, t = T[ti];
      $('.bd').style.setProperty('--ac', COL[ci][1]);
      $('#bdBrand').textContent = name;
      $('#bdTitle').textContent = name;
      $('#bdInitial').textContent = (Array.from(name)[0] || 'S').toUpperCase();
      $('#bdPill').innerHTML = ic(t.icon) + esc(t.l);
      $('#bdTag').textContent = t.tag;
      $('#bdBtn').textContent = t.btn;
      $('#bdNav2').textContent = t.nav;
      $('#bdArt use').setAttribute('href', '#' + t.icon);
      $('#bdFeats').innerHTML = t.f.map(x => `<div>${ic('i-check')}${esc(x)}</div>`).join('');
      $('#ctaWa').href = link();
      if (window.TOUR) window.TOUR.setUrl(slug(inp.value.trim()) + TLD + api.nav.path('sua-vez'));
      if (X.suaVez.onPaint) X.suaVez.onPaint();
    }
    X.suaVez = { slug, onPaint: null, state: () => ({ name: inp.value.trim() || BLANK, t: T[ti], ti, c: COL[ci][1] }) };

    return {
      init() {
        inp = $('#bdName');
        $('#bdType').innerHTML = T.map((t, i) => `<button class="opt" type="button" data-t="${i}" aria-pressed="${i === ti}">${t.l}</button>`).join('');
        $('#bdColor').innerHTML = COL.map((c, i) => `<button class="sw" type="button" data-c="${i}" aria-pressed="${i === ci}" aria-label="${c[0]}" title="${c[0]}" style="--c:${c[1]}"></button>`).join('');
        $('#bdType').addEventListener('click', e => {
          const b = e.target.closest('[data-t]');
          if (!b) return;
          ti = +b.dataset.t;
          $$('#bdType .opt').forEach(x => x.setAttribute('aria-pressed', x === b));
          if (!reduce()) restart($('#bdArt'), 'swap');
          paint();
        });
        $('#bdColor').addEventListener('click', e => {
          const b = e.target.closest('[data-c]');
          if (!b) return;
          ci = +b.dataset.c;
          $$('#bdColor .sw').forEach(x => x.setAttribute('aria-pressed', x === b));
          paint();
        });
        inp.addEventListener('input', paint);
        $('#builder').addEventListener('submit', e => { e.preventDefault(); inp.blur(); });
        api.builderUrl = () => slug(inp.value.trim()) + TLD;
        paint();
      }
    };
  })());

  return api;
})();
