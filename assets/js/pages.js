/* Inner pages of the mini-sites (part 1: shared helpers, loja and delivery).
   Every name, price, address and number here is fictional demo data: nothing is charged, sent or stored. */
(() => {
  'use strict';
  const M = window.M, X = M.x;
  const { $, $$, brl, esc, ic, reduce, restart, focus, prng, pick, vtoast, setKey, dropKey } = M.u;
  const LOC = window.I18N ? window.I18N.loc : 'pt-BR';

  /* ---------- shared helpers (also used by pages2.js and pages3.js) ---------- */
  const fold = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const slug = s => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const seg = (g, arr, on, lab) => `<div class="ux-seg" role="group" aria-label="${lab}">${arr.map((x, i) => `<button type="button" data-g="${g}" data-v="${i}" class="${i === on ? 'on' : ''}" aria-pressed="${i === on}">${x}</button>`).join('')}</div>`;
  const stars = r => `<span class="ux-stars" style="--r:${r}" role="img" aria-label="${String(r).replace('.', ',')} de 5 estrelas"><i>★★★★★</i><i>★★★★★</i></span>`;
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const workDays = (d, n) => { const x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0 && x.getDay() !== 6) n--; } return x; };
  const dmy = (d, o) => d.toLocaleDateString(LOC, o || { day: 'numeric', month: 'short' }).replace('.', '');
  const hm = d => d.toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit' });
  const shake = el => { if (!el) return; restart(el, 'err'); focus(el); };
  const unerr = root => root.addEventListener('input', e => { if (e.target.classList) e.target.classList.remove('err'); });
  const empty = (icon, title, text, btn) => `<div class="ux-empty" data-a>${ic(icon)}<b>${title}</b><span>${text}</span>${btn || ''}</div>`;

  /* small dropdown panel tied to a header button: Escape, outside click and link clicks close it */
  function dropdown(btn, panel, onOpen) {
    let open = false;
    const onKey = e => { if (e.key === 'Escape') { set(false, true); return true; } };
    const outside = e => { if (!panel.contains(e.target) && !btn.contains(e.target)) set(false); };
    function set(on, back) {
      if (on === open) return;
      open = on;
      panel.hidden = !on;
      btn.setAttribute('aria-expanded', on);
      btn.classList.toggle('on', on);
      if (on) { setKey(onKey); document.addEventListener('pointerdown', outside, true); if (onOpen) onOpen(); }
      else {
        dropKey(onKey);
        document.removeEventListener('pointerdown', outside, true);
        if (back || panel.contains(document.activeElement)) focus(btn);
      }
    }
    panel.hidden = true;
    btn.addEventListener('click', () => set(!open));
    panel.addEventListener('click', e => { if (e.target.closest('[data-to], [data-back], [data-close]')) set(false); });
    return set;
  }
  M.ux = { fold, slug, seg, stars, addDays, workDays, dmy, hm, shake, unerr, empty, dropdown };

  /* ================= LOJA: Torra Nobre ================= */
  (() => {
    const L = X.loja;
    if (!L) return;
    const { P, W, G, price, bag } = L;
    const VAR = ['Bourbon Amarelo', 'Catuaí Vermelho', 'Bourbon e Catuaí', 'Geisha'];
    const FOR = ['Coado e prensa francesa', 'Espresso e moka', 'Coado e moka', 'Coado (V60)'];
    const REV = [
      [['Camila R.', 5, 'Chegou com 3 dias de torra. O aroma de mel é de verdade!'], ['Diego M.', 5, 'Virou o café oficial do escritório. Ninguém aceita outro.']],
      [['Renata P.', 5, 'Encorpado, lembra chocolate mesmo. Perfeito na moka.'], ['Lucas F.', 4, 'Muito bom no espresso. Só queria um pacote maior.']],
      [['Sônia A.', 5, 'O melhor custo-benefício. Compro todo mês.'], ['Pedro H.', 4, 'Café honesto, bem torrado, sem amargor.']],
      [['Bia T.', 5, 'Parece chá de flores. Experiência única!'], ['Marcos V.', 5, 'Caro, mas vale cada gota. Comprei dois.']]
    ];
    const SHIP = [{ n: 'PAC', d: '5 a 8 dias úteis' }, { n: 'Expressa', d: '1 a 2 dias úteis', p: 24.9 }];
    const CEP = ['Avenida Paulista · Bela Vista · São Paulo/SP', 'Avenida Paulista · Bela Vista · São Paulo/SP', 'Rua do Catete · Catete · Rio de Janeiro/RJ', 'Avenida Afonso Pena · Centro · Belo Horizonte/MG', 'Avenida Sete de Setembro · Centro · Salvador/BA', 'Avenida Boa Viagem · Boa Viagem · Recife/PE', 'Avenida Beira Mar · Meireles · Fortaleza/CE', 'Eixo Monumental · Asa Sul · Brasília/DF', 'Rua XV de Novembro · Centro · Curitiba/PR', 'Avenida Ipiranga · Centro · Porto Alegre/RS'];
    let v;

    /* --- product page --- */
    let pi = 0, pw = 0, pgd = 0, pq = 1;
    function prodHtml(i) {
      const p = P[i], rel = P.map((_, j) => j).filter(j => j !== i).slice(0, 3);
      const bar = (n, x) => `<div class="sp-bar"><span>${n}</span><i style="--v:${x / 5}"></i><b>${x}/5</b></div>`;
      return `<nav class="sp-crumb" data-a aria-label="Você está em"><button type="button" data-to="home">Cafés</button>${ic('i-chev-r')}<span>${p.n}</span></nav>
        <div class="sp-main">
          <div class="sp-gal" data-a style="--bag:${p.bag}">${p.tag ? `<span class="sh-tag">${p.tag}</span>` : ''}<div class="sp-bag">${bag(p)}</div><div class="sp-chips"><span>${ic('i-award')}${p.sc} pontos</span><span>${ic('i-flame')}${i === 3 ? 'Torra clara' : 'Torra média'}</span><span>${ic('i-leaf')}${p.pr}</span></div></div>
          <div class="sp-info" data-a>
            <p class="sp-or">${ic('i-pin')}${p.o}</p>
            <h3>${p.n}</h3>
            <p class="sp-rt">${stars(+p.r.replace(',', '.'))}<b>${p.r}</b><button type="button" data-to="cafe" data-arg="${i}" data-hash="spRev">${p.rv} avaliações</button></p>
            <p class="sp-notes">${p.d}</p>
            <p class="sp-s">${p.s}</p>
            <div class="sp-opt"><span>Peso</span>${M.ux.seg('w', W.map((w, k) => `${w.n}<small>${brl(price(i, k))}</small>`), 0, 'Peso')}</div>
            <div class="sp-opt"><span>Moagem</span>${M.ux.seg('g', G, 0, 'Moagem')}</div>
            <div class="sp-buy"><div class="ux-qty"><button type="button" data-q="-1" aria-label="Diminuir quantidade">${ic('i-minus')}</button><b class="sp-qn" aria-live="polite">1</b><button type="button" data-q="1" aria-label="Aumentar quantidade">${ic('i-plus')}</button></div><button class="sp-add" type="button"></button></div>
            <p class="sp-ship">${ic('i-truck')}<span>Torrado sob encomenda, sai em até 2 dias úteis. Frete grátis acima de R$ 150.</span></p>
          </div>
        </div>
        <div class="sp-more">
          <section class="sp-card" data-a><h4>Perfil sensorial</h4>${bar('Doçura', p.t[0])}${bar('Acidez', p.t[1])}${bar('Corpo', p.t[2])}<p class="sp-tip">${ic('i-coffee')}Melhor em: <b>${FOR[i]}</b> · <button type="button" data-to="metodos">ver receitas</button></p></section>
          <section class="sp-card" data-a><h4>Ficha do café</h4><dl class="sp-dl"><div><dt>Origem</dt><dd>${p.o}</dd></div><div><dt>Variedade</dt><dd>${VAR[i]}</dd></div><div><dt>Altitude</dt><dd>${p.alt}</dd></div><div><dt>Processo</dt><dd>${p.pr}</dd></div><div><dt>Pontuação</dt><dd>${p.sc} pontos (escala SCA)</dd></div></dl></section>
          <section class="sp-card sp-rev" id="spRev" data-a><h4>O que dizem os clientes</h4>${REV[i].map(r => `<blockquote><p>${stars(r[1])}<b>${r[0]}</b></p><span>“${r[2]}”</span></blockquote>`).join('')}</section>
        </div>
        <section class="sp-rel" data-a><h4>Você também vai gostar</h4><div>${rel.map(j => `<button class="sp-rc" type="button" data-to="cafe" data-arg="${j}">${bag(P[j])}<span><b>${P[j].n}</b><small>${P[j].d}</small><em>${brl(P[j].p)}</em></span></button>`).join('')}</div></section>`;
    }
    function prodFoot(el) {
      $('.sp-qn', el).textContent = pq;
      const b = $('.sp-add', el);
      if (!b.classList.contains('ok')) b.innerHTML = `${ic('i-bag')}Adicionar · ${brl(price(pi, pw) * pq)}`;
    }

    /* --- subscription --- */
    const PLANS = [
      { n: 'Essencial', d: '1 pacote de 250 g por entrega', p: 44.9, f: ['Café da torra da semana', 'Frete grátis', 'Pause quando quiser'] },
      { n: 'Duo', d: '2 pacotes: um clássico e um especial', p: 84.9, top: 1, f: ['Tudo do Essencial', '10% off em toda a loja', 'Cartão com notas de prova'] },
      { n: 'Barista', d: '4 pacotes, com microlotes raros', p: 159.9, f: ['Tudo do Duo', 'Microlotes antes de todo mundo', 'Brinde surpresa a cada 3 meses'] }
    ];
    let sp = 1, sf = 0, sgr = 0, subbed = null;
    function subSum(el) {
      const box = $('.ss-sum', el), pl = PLANS[sp];
      if (subbed) {
        box.innerHTML = `<div class="ss-ok">${ic('i-check')}<b>Assinatura criada!</b><span>Plano ${pl.n}, ${sf ? 'quinzenal' : 'mensal'}. Primeira entrega prevista para <b>${M.ux.dmy(subbed, { weekday: 'long', day: 'numeric', month: 'long' })}</b>.</span><button class="ux-lnk" type="button" data-sub="reset">Alterar ou montar outro plano</button></div>`;
        return;
      }
      const per = sf ? Math.round(pl.p * 95) / 100 : pl.p, month = sf ? per * 2 : per;
      box.innerHTML = `<div class="ss-tot"><small>Plano ${pl.n} · ${sf ? 'quinzenal' : 'mensal'} · ${G[sgr].toLowerCase()}</small><b>${brl(month)}<small>/mês</small></b><em>${sf ? `${brl(per)} por entrega · 2 entregas por mês` : '1 entrega por mês'}</em></div><button class="ss-go" type="button" data-sub="go">Assinar agora</button><small class="ss-fine">${ic('i-lock')}Cancele quando quiser, sem multa.</small>`;
    }

    /* --- brewing guide --- */
    const MET = [
      { n: 'Coado', s: 'V60, Melitta ou pano', r: 15, w: 180, t: 210, g: 'Média-fina', temp: '92 a 94 °C', max: 6, st: [[0, 'Molhe o pó com um pouco de água (pré-infusão)'], [30, 'Despeje o resto em círculos, devagar'], [90, 'Complete até a quantidade total'], [150, 'Deixe escoar sem pressa'], [210, 'Pronto! Sirva e aproveite']] },
      { n: 'Prensa', s: 'Prensa francesa', r: 12, w: 200, t: 240, g: 'Grossa', temp: '94 °C', max: 6, st: [[0, 'Coloque toda a água sobre o café'], [30, 'Mexa de leve e tampe'], [60, 'Deixe em infusão, sem mexer'], [225, 'Pressione o êmbolo devagar'], [240, 'Pronto! Sirva logo']] },
      { n: 'Espresso', s: 'Máquina de espresso', r: 2, w: 36, t: 28, g: 'Fina', temp: '93 °C', max: 4, dose: 1, st: [[0, 'Pré-infusão: a água molha o café'], [6, 'Extração: fluxo fino, cor de mel'], [22, 'A crema começa a clarear'], [28, 'Corte a extração: pronto!']] },
      { n: 'Moka', s: 'Cafeteira italiana', r: 8, w: 60, t: 300, g: 'Média-fina', temp: 'Fogo médio', max: 6, st: [[0, 'Água quente até a válvula'], [30, 'Café no funil, sem compactar'], [60, 'Fogo médio, tampa aberta'], [240, 'Quando chiar, tire do fogo'], [300, 'Pronto! Sirva na hora']] }
    ];
    const RING = 326.73;
    const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    let mi = 0, cups = 2, run = false, el0 = 0, last = 0, tmr = 0, fast = true;
    function metPaint(el) {
      const m = MET[mi], c = Math.min(cups, m.max), coffee = m.dose ? 18 * c : Math.round(m.w * c / m.r), water = m.w * c;
      $('.me-n', el).textContent = m.n;
      $('.me-s', el).textContent = m.s + ' · proporção 1:' + m.r;
      const rg = $('.me-range', el);
      rg.max = m.max;
      rg.value = c;
      $('.me-cn', el).textContent = c + (m.dose ? (c > 1 ? ' doses' : ' dose') : (c > 1 ? ' xícaras' : ' xícara'));
      $('.me-facts', el).innerHTML = [['Café', coffee + ' g'], [m.dose ? 'Bebida' : 'Água', water + ' ml'], ['Moagem', m.g], ['Temperatura', m.temp]].map(f => `<div><small>${f[0]}</small><b>${f[1]}</b></div>`).join('');
      $('.me-steps', el).innerHTML = m.st.map(s => `<li><em>${mmss(s[0])}</em><span>${s[1]}</span></li>`).join('');
      metTime(el);
    }
    function metTime(el) {
      const m = MET[mi], f = Math.min(1, el0 / m.t);
      $('.me-time', el).textContent = mmss(el0);
      $('.me-of', el).textContent = 'de ' + mmss(m.t);
      $('.me-prog', el).style.strokeDashoffset = RING * (1 - f);
      let k = 0;
      m.st.forEach((s, j) => { if (el0 >= s[0]) k = j; });
      $$('.me-steps li', el).forEach((li, j) => { li.classList.toggle('on', (run || el0 > 0) && j === k); li.classList.toggle('ok', j < k || (f >= 1 && j === k)); });
      const pb = $('.me-play', el);
      pb.innerHTML = run ? ic('i-pause') + 'Pausar' : ic('i-play') + (el0 > 0 && f < 1 ? 'Continuar' : 'Iniciar');
      el.classList.toggle('brewing', run);
    }
    function metStop() { run = false; cancelAnimationFrame(tmr); }
    function metTick(el) {
      const step = now => {
        if (!run) return;
        el0 = Math.min(MET[mi].t, el0 + (now - last) / 1000 * (fast ? 10 : 1));
        last = now;
        if (el0 >= MET[mi].t) { metStop(); metTime(el); vtoast(v, 'Café pronto! Bom proveito.'); return; }
        metTime(el);
        tmr = requestAnimationFrame(step);
      };
      tmr = requestAnimationFrame(step);
    }

    /* --- checkout --- */
    const ck = { step: 1, ship: 0, pay: 0, name: '', cep: '', addr: '', no: '', comp: '', snap: null, num: 0, exp: 0 };
    let expT = 0;
    const shipCost = (T, k) => k ? SHIP[1].p : T.ship;
    function calc(T) {
      const ship = shipCost(T, ck.ship), pix = ck.pay === 0 ? Math.round(T.after * 5) / 100 : 0;
      return { L: T.L, sub: T.sub, disc: T.disc, ship, pix, total: T.after - pix + ship };
    }
    function qr(seed) {
      const r = prng(seed), n = 25, s = 4;
      let d = '';
      const fin = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fin(x, y) && r() < .48) d += `M${x * s} ${y * s}h${s}v${s}h-${s}z`;
      const eye = (x, y) => `<rect x="${x * s + 2}" y="${y * s + 2}" width="${7 * s - 4}" height="${7 * s - 4}" rx="3" fill="none" stroke="#1d1b2b" stroke-width="4"/><rect x="${x * s + 8}" y="${y * s + 8}" width="${3 * s}" height="${3 * s}" rx="2" fill="#1d1b2b"/>`;
      return `<svg viewBox="0 0 ${n * s} ${n * s}" aria-label="QR Code Pix de demonstração" role="img"><path d="${d}" fill="#1d1b2b"/>${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}</svg>`;
    }
    function ckSum(el) {
      const box = $('.ck-sum', el), T = L.totals(), S = ck.step === 3 ? ck.snap : calc(T);
      if (!S || !S.L.length) { box.hidden = true; return; }
      box.hidden = false;
      box.innerHTML = `<h4>Resumo do pedido</h4><ul class="ck-items">${S.L.map(l => `<li>${bag(P[l.i])}<div><b>${l.n}</b><small>${l.d} · ${l.q}x</small></div><span>${brl(l.p * l.q)}</span></li>`).join('')}</ul>
        <div class="ck-tot"><div><span>Subtotal</span><span>${brl(S.sub)}</span></div>${S.disc ? `<div class="disc"><span>Cupom PRIMEIRA10</span><span>−${brl(S.disc)}</span></div>` : ''}<div><span>Frete ${SHIP[ck.ship].n}</span><span>${S.ship ? brl(S.ship) : 'Grátis'}</span></div>${S.pix ? `<div class="disc"><span>Desconto Pix (5%)</span><span>−${brl(S.pix)}</span></div>` : ''}<div class="tot"><span>Total</span><span>${brl(S.total)}</span></div></div>
        <p class="ck-safe">${ic('i-shield')}Compra protegida · site com HTTPS</p>`;
    }
    function ckSteps(el) {
      $$('.ck-steps li', el).forEach((li, i) => { li.classList.toggle('on', i + 1 === ck.step); li.classList.toggle('ok', i + 1 < ck.step); if (i + 1 === ck.step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    }
    function ckMain(el) {
      const box = $('.ck-main', el), T = L.totals();
      clearInterval(expT);
      ckSteps(el);
      $('.ck-steps', el).hidden = !T.L.length && ck.step < 3;
      if (!T.L.length && ck.step < 3) {
        box.innerHTML = M.ux.empty('i-bag', 'Seu carrinho está vazio', 'Escolha um café para continuar a compra.', '<button class="ck-go" type="button" data-to="home">Ver os cafés</button>');
        ckSum(el);
        return;
      }
      if (ck.step === 1) {
        box.innerHTML = `<form class="ck-form" novalidate>
          <h4>Para onde enviamos?</h4>
          <div class="ck-f2"><label class="ux-fld"><span>Nome completo</span><input name="name" autocomplete="off" value="${esc(ck.name)}"></label><label class="ux-fld"><span>CEP</span><input name="cep" inputmode="numeric" maxlength="9" placeholder="00000-000" autocomplete="off" value="${esc(ck.cep)}"></label></div>
          <p class="ck-addr" aria-live="polite"${ck.addr ? '' : ' hidden'}>${ic('i-pin')}<span>${esc(ck.addr)}</span></p>
          <div class="ck-f2"><label class="ux-fld"><span>Número</span><input name="no" autocomplete="off" value="${esc(ck.no)}"></label><label class="ux-fld"><span>Complemento <small>(opcional)</small></span><input name="comp" autocomplete="off" value="${esc(ck.comp)}"></label></div>
          <h4>Frete</h4>
          <div class="ck-ship" role="radiogroup" aria-label="Tipo de frete">${SHIP.map((s, i) => { const c = shipCost(T, i); return `<button type="button" role="radio" data-sh="${i}" aria-checked="${i === ck.ship}" class="${i === ck.ship ? 'on' : ''}"><i></i><span><b>${s.n}</b><small>${s.d}</small></span><em>${c ? brl(c) : 'Grátis'}</em></button>`; }).join('')}</div>
          <div class="ck-acts"><button class="ux-lnk" type="button" data-ck="fill">${ic('i-sparkle')}Preencher com exemplo</button><button class="ck-go" type="submit">Continuar para o pagamento${ic('i-chev-r')}</button></div>
        </form>`;
      } else if (ck.step === 2) {
        const S = calc(T);
        box.innerHTML = `<h4>Como você quer pagar?</h4>
          <div class="ck-pays" role="group" aria-label="Forma de pagamento"><button type="button" data-pay="0" class="${ck.pay ? '' : 'on'}" aria-pressed="${!ck.pay}">${ic('i-qr')}<b>Pix</b><em>5% de desconto</em></button><button type="button" data-pay="1" class="${ck.pay ? 'on' : ''}" aria-pressed="${!!ck.pay}">${ic('i-card')}<b>Cartão</b><em>até 3x sem juros</em></button></div>
          ${ck.pay === 0
            ? `<div class="ck-pix"><div class="ck-qr">${qr(ck.num || 7)}</div><div><p>Abra o app do seu banco e escaneie o código, ou use o Pix copia e cola. Valor: <b>${brl(S.total)}</b></p><div class="ck-code"><code>00020126580014BR.GOV.BCB.PIX0136torranobre-demo${ck.num}5204000053039865802BR</code><button type="button" data-ck="copy">${ic('i-copy')}Copiar</button></div><p class="ck-exp">${ic('i-clock')}O código expira em <b class="ck-cd">30:00</b></p></div></div>`
            : `<div class="ck-card"><div class="ck-cc"><span class="ck-chip"></span><b>•••• •••• •••• 4242</b><small>${esc((ck.name || 'Seu nome').toUpperCase())}</small><em>Torra Nobre</em></div><p>${ic('i-lock')}<span>No site de verdade, o cartão é digitado dentro do <b>Mercado Pago, PagSeguro ou Stripe</b>. Os dados do cartão nem passam pelo seu site: mais segurança para você e para o cliente.</span></p></div>`}
          <div class="ck-acts"><button class="ux-lnk" type="button" data-ck="back">${ic('i-chev-l')}Voltar para a entrega</button><button class="ck-go" type="button" data-ck="pay">${ic('i-check')}Simular pagamento aprovado</button></div>
          <p class="ck-demo">Demonstração: nenhuma cobrança é feita.</p>`;
        if (ck.pay === 0) {
          if (!ck.exp) ck.exp = Date.now() + 30 * 60e3;
          const cd = () => { const s = Math.max(0, (ck.exp - Date.now()) / 1000), c = $('.ck-cd', box); if (c) c.textContent = mmss(s).padStart(5, '0'); };
          cd();
          expT = setInterval(cd, 1000);
        }
      } else {
        const now = new Date(), first = (ck.name.trim().split(/\s+/)[0] || 'cliente');
        const fast = ck.ship === 1, eta = M.ux.workDays(now, fast ? 2 : 7);
        box.innerHTML = `<div class="ck-done"><svg class="ux-check" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="25"/><path d="M21 33l7 7 15-16"/></svg>
          <h4>Pedido confirmado!</h4><p>Obrigado, ${esc(first)}! Pedido <b>#TN-${ck.num}</b>. Os detalhes vão para o seu e-mail.</p>
          <ol class="ck-track"><li class="ok"><b>Pagamento aprovado</b><small>agora, ${M.ux.hm(now)}</small></li><li class="go"><b>Torra do seu café</b><small>${M.ux.dmy(M.ux.workDays(now, 1))}</small></li><li><b>Enviado</b><small>${M.ux.dmy(M.ux.workDays(now, fast ? 1 : 2))}</small></li><li><b>Entregue</b><small>previsão ${M.ux.dmy(eta)}</small></li></ol>
          <button class="ck-go" type="button" data-to="home">Voltar para a loja</button></div>`;
      }
      ckSum(el);
    }

    M.pages('loja', {
      pages: {
        cafe: {
          path: a => '/cafes/' + slug(P[+a || 0].n), nav: 'home', label: 'Detalhes do café',
          show(el, a) { pi = Math.max(0, Math.min(P.length - 1, +a || 0)); pw = 0; pgd = 0; pq = 1; el.innerHTML = prodHtml(pi); prodFoot(el); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.g) { if (b.dataset.g === 'w') pw = +b.dataset.v; else pgd = +b.dataset.v; pick($$(`[data-g="${b.dataset.g}"]`, el), b); prodFoot(el); }
              else if (b.dataset.q) { pq = Math.max(1, Math.min(9, pq + +b.dataset.q)); prodFoot(el); }
              else if (b.classList.contains('sp-add')) {
                L.add(`${pi}:${pw}:${pgd}`, pq, $('.sp-bag svg', el));
                b.classList.add('ok');
                b.innerHTML = ic('i-check') + 'No carrinho!';
                clearTimeout(b._t);
                b._t = setTimeout(() => { b.classList.remove('ok'); prodFoot(el); }, 1400);
              }
            });
          }
        },
        assinatura: {
          path: '/assinatura', label: 'Assinatura de café',
          html: () => `<section class="ss-hero" data-a><div><p class="ux-kick">Clube Torra Nobre</p><h3>Café fresquinho todo mês, sem precisar lembrar.</h3><p>Escolha o plano e a frequência: a gente torra, embala e entrega na sua porta.</p></div><div class="ss-bags" aria-hidden="true">${[2, 0, 3].map(j => bag(P[j])).join('')}</div></section>
            <div class="ss-plans" data-a role="group" aria-label="Planos">${PLANS.map((p, i) => `<button type="button" class="ss-pl${i === sp ? ' on' : ''}" data-pl="${i}" aria-pressed="${i === sp}">${p.top ? '<span class="ss-top">Mais escolhido</span>' : ''}<b>${p.n}</b><small>${p.d}</small><strong>${brl(p.p)}<small>/mês</small></strong>${p.f.map(f => `<span class="ss-f">${ic('i-check')}${f}</span>`).join('')}</button>`).join('')}</div>
            <div class="ss-cfg" data-a><div class="ss-opts"><div class="sp-opt"><span>Frequência</span>${seg('f', ['Mensal', 'Quinzenal <small>−5% em cada entrega</small>'], 0, 'Frequência')}</div><div class="sp-opt"><span>Moagem</span>${seg('g', G, 0, 'Moagem')}</div></div><div class="ss-sum" aria-live="polite"></div></div>
            <div class="ss-how" data-a>${[['i-coffee', 'Escolha o plano', 'E a moagem certa para o seu jeito de preparar.'], ['i-flame', 'A gente torra', 'Sempre na semana do envio, em lotes pequenos.'], ['i-truck', 'Chega em casa', 'Com frete grátis e rastreio pelo WhatsApp.']].map((s, i) => `<div><i>${i + 1}</i>${ic(s[0])}<b>${s[1]}</b><span>${s[2]}</span></div>`).join('')}</div>
            <div class="ss-faq" data-a><h4>Perguntas frequentes</h4>
              <details><summary>Posso pausar ou cancelar?</summary><p>Pode, a qualquer momento, direto pelo site. Sem multa e sem ligar para ninguém.</p></details>
              <details><summary>Quando a cobrança acontece?</summary><p>No dia da assinatura e depois a cada mês (ou a cada 15 dias, no plano quinzenal).</p></details>
              <details><summary>Posso trocar o café do mês?</summary><p>Sim. Até 3 dias antes do envio você escolhe outro café da loja, sem custo extra.</p></details>
            </div>`,
          show(el) { subSum(el); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.pl) { sp = +b.dataset.pl; subbed = null; pick($$('.ss-pl', el), b); subSum(el); }
              else if (b.dataset.g) { if (b.dataset.g === 'f') sf = +b.dataset.v; else sgr = +b.dataset.v; pick($$(`[data-g="${b.dataset.g}"]`, el), b); subbed = null; subSum(el); }
              else if (b.dataset.sub === 'go') { subbed = M.ux.workDays(new Date(), 3); subSum(el); focus($('.ss-ok', el)); vtoast(v, 'Bem-vindo ao Clube Torra Nobre! (demonstração)'); }
              else if (b.dataset.sub === 'reset') { subbed = null; subSum(el); focus($('.ss-go', el)); }
            });
          }
        },
        metodos: {
          path: '/metodos-de-preparo', label: 'Métodos de preparo',
          html: () => `<div class="me-head" data-a><p class="ux-kick">Guia de preparo</p><h3>Como fazer o café perfeito em casa</h3><p>Escolha o método, diga quantas xícaras e siga o cronômetro.</p></div>
            <div class="me-tabs" role="tablist" aria-label="Método" data-a>${MET.map((m, i) => `<button type="button" role="tab" data-m="${i}" aria-selected="${!i}" class="${i ? '' : 'on'}">${m.n}</button>`).join('')}</div>
            <div class="me-grid" data-a>
              <section class="me-rec"><h4 class="me-n"></h4><p class="me-s"></p>
                <label class="me-cups"><span>Quantidade: <b class="me-cn"></b></span><input class="me-range" type="range" min="1" max="6" value="2" aria-label="Quantidade de xícaras"></label>
                <div class="me-facts"></div>
                <p class="me-tip">${ic('i-sparkle')}Dica da casa: use água filtrada e café moído na hora. Faz toda a diferença.</p></section>
              <section class="me-tm"><div class="me-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="me-trk" cx="60" cy="60" r="52"/><circle class="me-prog" cx="60" cy="60" r="52"/></svg><div><b class="me-time">0:00</b><small class="me-of"></small></div><span class="me-steam" aria-hidden="true"><i></i><i></i><i></i></span></div>
                <div class="me-btns"><button class="me-play" type="button"></button><button class="me-rst" type="button">${ic('i-refresh')}Zerar</button><button class="me-spd on" type="button" aria-pressed="true">${ic('i-bolt')}10x mais rápido</button></div>
                <ol class="me-steps" aria-live="polite"></ol></section>
            </div>`,
          show(el) { metStop(); el0 = 0; metPaint(el); },
          hide() { metStop(); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.m) { metStop(); mi = +b.dataset.m; el0 = 0; $$('.me-tabs button', el).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); }); metPaint(el); if (!reduce()) restart($('.me-grid', el), 'swap'); }
              else if (b.classList.contains('me-play')) { if (run) metStop(); else { if (el0 >= MET[mi].t) el0 = 0; run = true; last = performance.now(); metTick(el); } metTime(el); }
              else if (b.classList.contains('me-rst')) { metStop(); el0 = 0; metTime(el); }
              else if (b.classList.contains('me-spd')) { fast = !fast; b.classList.toggle('on', fast); b.setAttribute('aria-pressed', fast); b.innerHTML = ic('i-bolt') + (fast ? '10x mais rápido' : 'Tempo real'); }
            });
            $('.me-range', el).addEventListener('input', e => { cups = +e.target.value; metPaint(el); });
          }
        },
        historia: {
          path: '/nossa-historia', label: 'Nossa história',
          html: () => `<section class="hs-hero" data-a><p class="ux-kick">Nossa história</p><h3>Do sítio da família direto pra sua xícara.</h3><p>Somos uma torrefação pequena do Sul de Minas. Compramos direto de quem planta, pagamos mais pelo café bom e torramos toda semana, em lotes pequenos.</p></section>
            <ol class="hs-line" data-a>${[['2016', 'A primeira torra', 'Num torrador de 1 kg, na garagem da casa da vó Inês.'], ['2018', 'Direto do produtor', 'Parceria com 12 sítios da região, pagando acima do mercado.'], ['2021', 'A loja online', 'O site começou a vender para todo o Brasil.'], ['2025', 'Café premiado', 'Nosso Geisha ficou entre os 10 melhores de um concurso regional.']].map(x => `<li><b>${x[0]}</b><h4>${x[1]}</h4><p>${x[2]}</p></li>`).join('')}</ol>
            <div class="hs-vals" data-a>${[['i-leaf', 'Comércio justo', 'Pagamos até 40% acima da média para quem produz café de qualidade.'], ['i-flame', 'Torra da semana', 'Nada de café parado na prateleira: torramos sob encomenda.'], ['i-award', 'Qualidade medida', 'Todo lote passa por prova de xícara antes de virar pacote.']].map(x => `<div>${ic(x[0])}<b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>
            <div class="hs-row" data-a>
              <section class="hs-visit"><h4>Venha nos visitar</h4><p>${ic('i-pin')}Rua das Acácias, 210 · Carmo de Minas (MG)</p><p>${ic('i-clock')}Terça a sábado, das 9h às 18h</p><p>${ic('i-coffee')}Prova de cafés grátis aos sábados</p></section>
              <form class="hs-news" novalidate><h4>Receba a torra da semana</h4><p>Um e-mail por semana com o café da vez e uma receita.</p><div class="hs-in"><input type="email" placeholder="seu@email.com" aria-label="Seu e-mail" autocomplete="off"><button type="submit">Quero receber</button></div><p class="hs-msg" role="status"></p></form>
            </div>`,
          init(el) {
            const f = $('.hs-news', el), inp = $('input', f), msg = $('.hs-msg', f);
            unerr(f);
            f.addEventListener('submit', e => {
              e.preventDefault();
              const val = inp.value.trim();
              if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) { shake(inp); msg.textContent = 'Confira o e-mail: falta o @ ou o domínio.'; msg.className = 'hs-msg bad'; return; }
              msg.textContent = 'Pronto! A próxima torra chega no seu e-mail. (demonstração)';
              msg.className = 'hs-msg ok';
              inp.value = '';
            });
          }
        },
        checkout: {
          path: '/checkout', nav: '-', label: 'Finalizar compra',
          html: () => `<div class="ck-top" data-a><button class="ux-lnk" type="button" data-back>${ic('i-chev-l')}Continuar comprando</button><ol class="ck-steps">${['Entrega', 'Pagamento', 'Confirmação'].map((s, i) => `<li><i>${i + 1}</i>${s}</li>`).join('')}</ol><span class="ck-lock">${ic('i-lock')}Ambiente seguro</span></div>
            <div class="ck-grid"><div class="ck-main" data-a></div><aside class="ck-sum" data-a aria-label="Resumo do pedido"></aside></div>`,
          show(el) { if (ck.step === 3 || !L.totals().L.length) ck.step = 1; ckMain(el); },
          hide() { clearInterval(expT); },
          init(el) {
            unerr(el);
            el.addEventListener('input', e => {
              const t = e.target;
              if (!t.name) return;
              if (t.name === 'cep') {
                const d = t.value.replace(/\D/g, '').slice(0, 8);
                t.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
                ck.cep = t.value;
                const out = $('.ck-addr', el);
                if (d.length === 8) {
                  out.hidden = false;
                  $('span', out).textContent = 'Buscando endereço…';
                  clearTimeout(out._t);
                  out._t = setTimeout(() => { ck.addr = CEP[+d[0]] + ' (exemplo)'; $('span', out).textContent = ck.addr; }, 450);
                } else { ck.addr = ''; out.hidden = true; }
              } else ck[t.name] = t.value;
            });
            el.addEventListener('submit', e => {
              e.preventDefault();
              const f = e.target, bad = [];
              if (ck.name.trim().length < 3) bad.push($('[name="name"]', f));
              if (ck.cep.replace(/\D/g, '').length !== 8) bad.push($('[name="cep"]', f));
              if (!ck.no.trim()) bad.push($('[name="no"]', f));
              if (bad.length) { bad.forEach(x => restart(x, 'err')); focus(bad[0]); vtoast(v, 'Preencha os campos destacados'); return; }
              ck.step = 2;
              ck.exp = 0;
              ckMain(el);
              focus($('.ck-pays button.on', el));
            });
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.sh) { ck.ship = +b.dataset.sh; $$('.ck-ship button', el).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); ckSum(el); }
              else if (b.dataset.pay) { ck.pay = +b.dataset.pay; ckMain(el); focus($(`[data-pay="${ck.pay}"]`, el)); }
              else if (b.dataset.ck === 'fill') {
                Object.assign(ck, { name: 'Marina Souza', cep: '30130-000', no: '1250', comp: 'Apto 402', addr: CEP[3] + ' (exemplo)' });
                ckMain(el);
              } else if (b.dataset.ck === 'back') { ck.step = 1; ckMain(el); }
              else if (b.dataset.ck === 'copy') {
                try { navigator.clipboard.writeText($('.ck-code code', el).textContent).catch(() => {}); } catch (_) {}
                b.innerHTML = ic('i-check') + 'Copiado';
                vtoast(v, 'Código Pix copiado (demonstração)');
              } else if (b.dataset.ck === 'pay') {
                const T = L.totals();
                ck.snap = calc(T);
                ck.num = 10400 + Math.floor(Math.random() * 500);
                ck.step = 3;
                L.clear();
                ckMain(el);
                focus($('.ck-done h4', el));
              }
            });
          }
        }
      },
      init(view) {
        v = view;
        const head = $('.sh-head', v);
        const find = document.createElement('div');
        find.className = 'ux-dd sh-dd sh-find';
        find.setAttribute('role', 'dialog');
        find.setAttribute('aria-label', 'Buscar cafés');
        find.innerHTML = `<label class="ux-search">${ic('i-search')}<input type="search" placeholder="Buscar por café, nota ou origem" aria-label="Buscar cafés" autocomplete="off"></label><p class="sh-rl">Sugestões</p><ul class="sh-res"></ul>`;
        const menu = document.createElement('div');
        menu.className = 'ux-dd sh-dd sh-menu';
        menu.innerHTML = `<nav aria-label="Menu da loja">${[['home', 'Cafés', 'i-coffee'], ['assinatura', 'Assinatura', 'i-refresh'], ['metodos', 'Métodos de preparo', 'i-flame'], ['historia', 'Nossa história', 'i-leaf']].map(x => `<button type="button" data-to="${x[0]}" data-nav="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}</nav><button class="sh-mgo" type="button" data-to="checkout">${ic('i-bag')}Finalizar compra</button>`;
        head.append(find, menu);
        const inp = $('input', find);
        const res = () => {
          const q = M.ux.fold(inp.value.trim());
          const hits = P.map((p, i) => ({ p, i })).filter(x => !q || M.ux.fold(x.p.n + ' ' + x.p.d + ' ' + x.p.o).includes(q));
          $('.sh-rl', find).textContent = q ? (hits.length ? `${hits.length} resultado${hits.length > 1 ? 's' : ''}` : '') : 'Sugestões';
          $('.sh-res', find).innerHTML = hits.length ? hits.map(x => `<li><button type="button" data-to="cafe" data-arg="${x.i}">${bag(x.p)}<span><b>${x.p.n}</b><small>${x.p.d}</small></span><em>${brl(x.p.p)}</em></button></li>`).join('') : `<li class="sh-none">Nada encontrado para “${esc(inp.value.trim())}”. Tente “chocolate” ou “floral”.</li>`;
        };
        inp.addEventListener('input', res);
        res();
        const closeFind = dropdown($('#shFindBtn', v), find, () => { closeMenu(false); res(); setTimeout(() => focus(inp), 30); });
        const closeMenu = dropdown($('#shBurger', v), menu, () => closeFind(false));
        v._dd = () => { closeFind(false); closeMenu(false); };
        L.onChange = () => {
          const el = $('.pg-checkout', v);
          if (!el || M.nav.cur('loja') !== 'checkout' || ck.step === 3) return;
          if (!L.totals().L.length || $('.ux-empty', el)) ckMain(el); else ckSum(el);
        };
      },
      leave(view) { if (view._dd) view._dd(); metStop(); }
    });
  })();

  /* ================= DELIVERY: Cantina da Nonna ================= */
  (() => {
    const D = X.delivery;
    if (!D) return;
    const FEE = 6.9, FREE = 80, MIN = 30;
    const PAY = [['Pix', 'i-qr'], ['Cartão na entrega', 'i-card'], ['Dinheiro', 'i-cash']];
    let v, mode = 0, pay = 0, tk = 0, rated = 0;

    function sum(el) {
      const L = D.lines(), T = D.totals(), box = $('.dk-sum', el), none = !L.length;
      $('.dk-grid', el).hidden = none;
      $('.dk-none', el).hidden = !none;
      if (none) return;
      const fee = mode ? 0 : T.sub >= FREE ? 0 : FEE;
      box.innerHTML = `<h4>Sua sacola <small>${T.n} ${T.n > 1 ? 'itens' : 'item'}</small></h4>
        <ul class="dk-lines">${L.map(l => `<li><div><b>${esc(l.n)}</b>${l.opt ? `<small>${esc(l.opt)}</small>` : ''}</div><div class="dk-st"><button type="button" data-l="${l.id}" data-dd="-1" aria-label="Tirar um ${esc(l.n)}">${ic(l.q > 1 ? 'i-minus' : 'i-trash')}</button><span>${l.q}</span><button type="button" data-l="${l.id}" data-dd="1" aria-label="Mais um ${esc(l.n)}">${ic('i-plus')}</button></div><em>${brl(l.q * l.p)}</em></li>`).join('')}</ul>
        <button class="ux-lnk dk-more" type="button" data-back>${ic('i-plus')}Adicionar mais itens</button>
        ${!mode && T.sub < FREE ? `<div class="dk-free"><span>Faltam <b>${brl(FREE - T.sub)}</b> para a entrega grátis</span><i style="--v:${Math.min(1, T.sub / FREE)}"></i></div>` : ''}
        <div class="dk-tot"><div><span>Subtotal</span><span>${brl(T.sub)}</span></div><div><span>${mode ? 'Retirada no balcão' : 'Taxa de entrega'}</span><span>${fee ? brl(fee) : 'Grátis'}</span></div><div class="tot"><span>Total</span><span>${brl(T.sub + fee)}</span></div></div>
        ${T.sub < MIN ? `<p class="dk-min">${ic('i-tag')}Faltam ${brl(MIN - T.sub)} para o pedido mínimo de ${brl(MIN)}</p>` : ''}
        <button class="dk-send" type="button"${T.sub < MIN ? ' disabled' : ''}>${ic('i-chat')}Enviar pedido pelo WhatsApp</button>
        <small class="dk-sm">Abre a conversa com a mensagem pronta. Demonstração: nada é enviado.</small>`;
    }

    /* tracking: the demo compresses ~35 minutes into ~21 seconds */
    const STEPS = {
      entrega: [['Pedido recebido', 'A Cantina confirmou o seu pedido', 0], ['No forno', 'Sua comida está sendo preparada', 3], ['Saiu para entrega', 'O entregador está a caminho', 9], ['Entregue', 'Buon appetito!', 21]],
      retirada: [['Pedido recebido', 'A Cantina confirmou o seu pedido', 0], ['No forno', 'Sua comida está sendo preparada', 3], ['Pronto para retirar', 'Pode vir buscar no balcão', 12]]
    };
    const ROUTE = 'M52 158V112H128V64H214V44H272';
    function track(el) {
      const o = D.order();
      $('.tr-wrap', el).hidden = !o || !o.t0;
      $('.tr-none', el).hidden = !!(o && o.t0);
      if (!o || !o.t0) return;
      const S = STEPS[o.mode], end = S[S.length - 1][2], s = Math.min(end, (Date.now() - o.t0) / 1000), done = s >= end;
      const mins = o.mode === 'entrega' ? 35 : 20, left = Math.max(0, Math.ceil(mins * (1 - s / end)));
      let k = 0;
      S.forEach((x, i) => { if (s >= x[2]) k = i; });
      $('.tr-min', el).textContent = done ? (o.mode === 'entrega' ? 'Entregue!' : 'Pronto!') : left + ' min';
      $('.tr-eta small', el).textContent = done ? (o.mode === 'entrega' ? 'Chegou às ' + M.ux.hm(new Date(o.t0 + end * 100e3)) : 'Retire no balcão') : (o.mode === 'entrega' ? 'Chega em' : 'Fica pronto em');
      const ol = $('.tr-steps', el);
      if (ol.children.length !== S.length) ol.innerHTML = S.map(x => `<li><i></i><div><b>${x[0]}</b><small>${x[1]}</small></div><em></em></li>`).join('');
      $$('li', ol).forEach((li, i) => {
        li.classList.toggle('ok', i < k || (done && i === k));
        li.classList.toggle('on', i === k && !done);
        $('em', li).textContent = s >= S[i][2] ? M.ux.hm(new Date(o.t0 + S[i][2] * 100e3)) : '';
      });
      const route = $('.tr-route', el), go = $('.tr-go', el), moto = $('.tr-moto', el);
      if (o.mode === 'entrega') {
        const a = S[2][2], f = Math.max(0, Math.min(1, (s - a) / (end - a)));
        try {
          const len = route.getTotalLength(), p = route.getPointAtLength(len * f);
          go.style.strokeDasharray = `${len * f} ${len}`;
          moto.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        } catch (_) { /* not laid out yet: the next tick draws it */ }
        moto.style.opacity = s >= a ? 1 : 0;
      }
      el.classList.toggle('pickup', o.mode !== 'entrega');
      el.classList.toggle('arrived', done);
      $('.tr-rate', el).hidden = !done;
      if (done) clearInterval(tk);
    }

    M.pages('delivery', {
      pages: {
        finalizar: {
          path: '/finalizar', label: 'Finalizar pedido',
          html: () => `<div class="dk-top" data-a><button class="dk-bk" type="button" data-back aria-label="Voltar ao cardápio">${ic('i-chev-l')}</button><div><h3>Finalizar pedido</h3><p>Confira tudo antes de enviar pelo WhatsApp</p></div></div>
            <div class="dk-grid">
              <div class="dk-col">
                <section class="dk-card" data-a><h4><i>1</i>Como você quer receber?</h4>
                  <div class="dk-mode">${[['Entrega', 'i-truck', '30 a 45 min'], ['Retirar no balcão', 'i-store', 'pronto em 20 min · sem taxa']].map((m, i) => `<button type="button" data-mode="${i}" class="${i ? '' : 'on'}" aria-pressed="${!i}">${ic(m[1])}<b>${m[0]}</b><small>${m[2]}</small></button>`).join('')}</div>
                  <div class="dk-addr"><label class="ux-fld"><span>Endereço de entrega</span><input class="dk-a1" value="Rua das Flores, 123" autocomplete="off"></label><label class="ux-fld"><span>Complemento e referência <small>(opcional)</small></span><input class="dk-a2" placeholder="Ex.: apto 42, portão azul" autocomplete="off"></label></div>
                  <p class="dk-store" hidden>${ic('i-pin')}<span>Retire na <b>Rua das Flores, 456 · Centro</b>. Avisamos no WhatsApp quando estiver pronto.</span></p>
                </section>
                <section class="dk-card" data-a><h4><i>2</i>Pagamento</h4>
                  <div class="dk-pay">${PAY.map((p, i) => `<button type="button" data-pay="${i}" class="${i ? '' : 'on'}" aria-pressed="${!i}">${ic(p[1])}${p[0]}</button>`).join('')}</div>
                  <label class="ux-fld dk-troco" hidden><span>Troco para quanto? <small>(opcional)</small></span><input class="dk-tr" inputmode="numeric" placeholder="Ex.: 100" autocomplete="off"></label>
                  <p class="dk-note">${ic('i-lock')}<span>Nada é cobrado agora: você paga só depois que a Cantina confirmar.</span></p>
                </section>
                <section class="dk-card" data-a><h4><i>3</i>Alguma observação?</h4><input class="ux-in dk-obs" maxlength="80" placeholder="Ex.: sem cebola, interfone quebrado" aria-label="Observação do pedido" autocomplete="off"></section>
              </div>
              <aside class="dk-card dk-sum" data-a aria-label="Resumo da sacola"></aside>
            </div>
            <div class="dk-none" hidden>${M.ux.empty('i-bag', 'Sua sacola está vazia', 'Volte ao cardápio e escolha seus pratos.', '<button class="dk-send" type="button" data-to="home">Ver o cardápio</button>')}</div>`,
          show(el) { sum(el); },
          init(el) {
            unerr(el);
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b || b.disabled) return;
              if (b.dataset.mode) {
                mode = +b.dataset.mode;
                pick($$('.dk-mode button', el), b);
                $('.dk-addr', el).hidden = !!mode;
                $('.dk-store', el).hidden = !mode;
                sum(el);
              } else if (b.dataset.pay) {
                pay = +b.dataset.pay;
                pick($$('.dk-pay button', el), b);
                $('.dk-troco', el).hidden = pay !== 2;
              } else if (b.dataset.l) {
                D.step(+b.dataset.l, +b.dataset.dd);
                const same = $(`[data-l="${b.dataset.l}"][data-dd="${b.dataset.dd}"]`, el);
                focus(same || $('.dk-more', el));
              } else if (b.classList.contains('dk-send') && !b.dataset.to) {
                const a1 = $('.dk-a1', el), a2 = $('.dk-a2', el).value.trim(), T = D.totals();
                if (!mode && !a1.value.trim()) { shake(a1); vtoast(v, 'Falta o endereço de entrega'); return; }
                const tr = $('.dk-tr', el).value.replace(/\D/g, '');
                D.send({
                  mode: mode ? 'retirada' : 'entrega',
                  fee: mode || T.sub >= FREE ? 0 : FEE,
                  addr: a1.value.trim() + (a2 ? ' · ' + a2 : ''),
                  pay: PAY[pay][0] + (pay === 2 && tr ? ` (troco para ${brl(+tr)})` : ''),
                  obs: $('.dk-obs', el).value.trim()
                });
              }
            });
          }
        },
        pedido: {
          path: () => { const o = D.order(); return '/pedido/' + (o ? o.no : ''); }, label: 'Acompanhar pedido',
          html: () => `<div class="tr-wrap"><div class="dk-top" data-a><button class="dk-bk" type="button" data-back aria-label="Voltar">${ic('i-chev-l')}</button><div><h3>Pedido <span class="tr-no"></span></h3><p class="tr-sub"></p></div><span class="tr-live"><i></i>ao vivo</span></div>
            <div class="tr-grid">
              <section class="dk-card tr-map" data-a><svg viewBox="0 0 320 200" aria-hidden="true">
                <rect width="320" height="200" fill="#f3eadb"/>
                <g fill="#e6d9c3">${[[0, 0, 40, 100], [64, 0, 52, 52], [140, 0, 62, 52], [226, 0, 94, 32], [64, 76, 52, 24], [140, 76, 62, 76], [226, 56, 94, 96], [0, 124, 40, 76], [64, 124, 52, 76], [140, 176, 180, 24]].map(r => `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="6"/>`).join('')}</g>
                <rect x="226" y="56" width="94" height="96" rx="6" fill="#cfe3b8"/><circle cx="262" cy="96" r="12" fill="#b4d39a"/><circle cx="292" cy="122" r="9" fill="#b4d39a"/>
                <path class="tr-route" d="${ROUTE}" fill="none" stroke="#e9c9a8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 9"/>
                <path class="tr-go" d="${ROUTE}" fill="none" stroke="#d63a2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 400"/>
                <g transform="translate(52 158)"><circle r="13" fill="#d63a2f"/><use href="#i-pizza" x="-8" y="-8" width="16" height="16" style="color:#fff"/></g>
                <g transform="translate(272 44)"><circle r="16" fill="#2a1a12" opacity=".12" class="tr-pulse"/><circle r="12" fill="#2a1a12"/><use href="#i-home" x="-7" y="-7" width="14" height="14" style="color:#fff"/></g>
                <g class="tr-moto" style="opacity:0"><circle r="11" fill="#fff" stroke="#d63a2f" stroke-width="3"/><use href="#i-truck" x="-7" y="-7" width="14" height="14" style="color:#d63a2f"/></g>
              </svg><div class="tr-eta"><small>Chega em</small><b class="tr-min">35 min</b></div></section>
              <section class="dk-card tr-info" data-a><ol class="tr-steps"></ol>
                <div class="tr-rate" hidden><b>Como foi o seu pedido?</b><div class="tr-stars" role="group" aria-label="Avaliação">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-star="${n}" aria-label="${n} estrela${n > 1 ? 's' : ''}">${ic('i-star')}</button>`).join('')}</div><p class="tr-thx" role="status"></p></div>
                <button class="dk-send tr-again" type="button" data-to="home">${ic('i-refresh')}Fazer outro pedido</button></section>
              <section class="dk-card tr-items" data-a><h4>Itens do pedido</h4><ul></ul><div class="dk-tot"></div></section>
            </div></div>
            <div class="tr-none" hidden>${M.ux.empty('i-truck', 'Nenhum pedido em andamento', 'Monte seu pedido e acompanhe tudo por aqui, em tempo real.', '<button class="dk-send" type="button" data-to="home">Ver o cardápio</button>')}</div>`,
          show(el) {
            const o = D.order();
            if (o && o.t0) {
              $('.tr-no', el).textContent = '#' + o.no;
              $('.tr-sub', el).textContent = o.mode === 'entrega' ? 'Entrega em ' + o.addr : 'Retirada no balcão · Rua das Flores, 456';
              $('.tr-items ul', el).innerHTML = o.lines.map(l => `<li><b>${l.q}x</b><span>${esc(l.n)}${l.opt ? `<small>${esc(l.opt)}</small>` : ''}</span><em>${brl(l.q * l.p)}</em></li>`).join('');
              $('.tr-items .dk-tot', el).innerHTML = `<div><span>${o.mode === 'entrega' ? 'Entrega' : 'Retirada'}</span><span>${o.fee ? brl(o.fee) : 'Grátis'}</span></div><div class="tot"><span>Total · ${esc(o.pay || 'Pix')}</span><span>${brl(o.sub + o.fee)}</span></div>`;
              if (rated !== o.no) { $$('.tr-stars button', el).forEach(b => b.classList.remove('on')); $('.tr-thx', el).textContent = ''; }
            }
            $('.tr-steps', el).innerHTML = '';
            track(el);
            clearInterval(tk);
            tk = setInterval(() => track(el), 250);
          },
          hide() { clearInterval(tk); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-star]');
              if (!b) return;
              const n = +b.dataset.star;
              $$('.tr-stars button', el).forEach((x, i) => x.classList.toggle('on', i < n));
              rated = D.order() ? D.order().no : 0;
              $('.tr-thx', el).textContent = n >= 4 ? 'Grazie mille! A nonna ficou feliz.' : 'Obrigado! Vamos melhorar no próximo.';
            });
          }
        }
      },
      init(view) {
        v = view;
        D.onTrack = () => { $('#dlTrk', v).hidden = false; M.nav.go('delivery', 'pedido'); };
        D.onChange = () => { if (M.nav.cur('delivery') === 'finalizar') sum($('.pg-finalizar', v)); };
      },
      leave() { clearInterval(tk); }
    });
  })();
})();
