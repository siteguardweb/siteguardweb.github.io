/* Inner pages of the mini-sites (part 3: agendamento, portfólio, casamento, link na bio, gato and sua vez).
   Names, addresses, prices and reviews are fictional demo data: nothing is booked, charged or sent. */
(() => {
  'use strict';
  const M = window.M, X = M.x, ux = M.ux;
  const { $, $$, brl, brl0, esc, ic, view, cap, reduce, restart, focus, pick, vtoast, setKey, dropKey } = M.u;
  const LOC = window.I18N ? window.I18N.loc : 'pt-BR';
  const { seg, stars, addDays, dmy, shake, unerr, empty } = ux;
  const WD = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const CHECK = '<svg class="ux-check" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="25"/><path d="M21 33l7 7 15-16"/></svg>';
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const isOpen = H => { const d = new Date(), h = H[d.getDay()], t = d.getHours() + d.getMinutes() / 60; return !!h && t >= h[0] && t < h[1]; };
  const hours = H => {
    const td = new Date().getDay(), o = isOpen(H);
    return `<div class="ux-hh"><b>Horário de funcionamento</b><span class="ux-open${o ? ' yes' : ''}"><i></i>${o ? 'Aberto agora' : 'Fechado agora'}</span></div><ul class="ux-hours">${[1, 2, 3, 4, 5, 6, 0].map(i => `<li${i === td ? ' class="today"' : ''}><span>${WD[i]}${i === td ? '<em>hoje</em>' : ''}</span><b>${H[i] ? `${H[i][0]}h às ${H[i][1]}h` : 'Fechado'}</b></li>`).join('')}</ul>`;
  };
  /* small stylised street map with a pin, painted with the site's own colours */
  function map(k, street, label) {
    const xs = [0, 70, 160, 260, 340, 400], ys = [0, 40, 110, 180, 220];
    let b = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
      const r = `x="${xs[i] + 6}" y="${ys[j] + 6}" width="${xs[i + 1] - xs[i] - 12}" height="${ys[j + 1] - ys[j] - 12}" rx="5"`;
      b += i === 1 && j === 2 ? `<rect ${r} fill="${k.park}"/>` : `<rect ${r}/>`;
    }
    return `<svg class="ux-map" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}"><rect width="400" height="220" fill="${k.bg}"/><g fill="${k.blk}">${b}</g><g stroke="${k.rd}" stroke-width="6">${[70, 160, 260, 340].map(x => `<path d="M${x} 0V220"/>`).join('')}<path d="M0 40H400M0 180H400"/></g><path d="M0 110H400" stroke="${k.mj}" stroke-width="11"/><text x="236" y="113" font-size="8" font-weight="700" fill="${k.tx}">${street}</text><g transform="translate(212 110)"><circle class="ux-pulse" r="22" fill="${k.pin}"/><path d="M0 0C-9-11-14-18-14-25a14 14 0 0 1 28 0C14-18 9-11 0 0z" fill="${k.pin}"/><circle cy="-25" r="5" fill="#fff"/></g></svg>`;
  }
  /* any button with data-toast shows its message in the mini-site's own toast */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-toast]');
    const v = b && b.closest('.view');
    if (v) vtoast(v, b.dataset.toast);
  });

  /* ================= AGENDAMENTO: Navalha Barber Co. ================= */
  (() => {
    const A = X.agendamento;
    if (!A || !view('agendamento')) return;
    const DESC = ['Tesoura e máquina, lavagem e finalização com pomada.', 'Toalha quente, navalha e óleo para hidratar.', 'O combo completo, com toalha quente e massagem facial.', 'Alinhamento rápido na navalha e na pinça.'];
    const SI = ['i-scissors', 'i-sparkle', 'i-award', 'i-eye'];
    const TEAM = [
      { n: 'Rafa', full: 'Rafael Souza', role: 'Barbeiro e fundador', y: 9, r: 4.9, rv: 312, sp: ['Degradê', 'Corte clássico', 'Navalhado'], q: 'Corte bom é aquele que continua bonito na segunda semana.', days: 'Terça a sábado', g: ['#d8b46d', '#8a6a2f'] },
      { n: 'Léo', full: 'Leonardo Lima', role: 'Especialista em barba', y: 5, r: 4.8, rv: 187, sp: ['Barba desenhada', 'Toalha quente', 'Pigmentação'], q: 'Barba é moldura: muda o rosto inteiro.', days: 'Segunda a sexta', g: ['#b9a37a', '#5b4a2c'] }
    ];
    const H = [null, [9, 20], [9, 20], [9, 20], [9, 20], [9, 20], [9, 18]];
    const AM = [['i-coffee', 'Café e cerveja artesanal'], ['i-bolt', 'Wi-Fi rápido'], ['i-pin', 'Estacionamento conveniado'], ['i-card', 'Pix e cartão'], ['i-music', 'Playlist da casa'], ['i-users', 'Espaço kids aos sábados']];
    const DARK = { bg: '#151515', blk: '#1f1f1f', rd: '#2a2a2a', mj: '#3b3427', park: '#1b241b', pin: '#c9a35b', tx: '#b9ad94' };
    let mineEl = null;
    const top = (k, t, p) => `<div class="bkp-top" data-a><p class="ux-kick">${k}</p><h3>${t}</h3>${p ? `<p>${p}</p>` : ''}</div>`;
    const acts = cf => cf
      ? `<span>Cancelar este horário?</span><button type="button" class="bkp-sm bkp-red" data-mk="yes">Sim, cancelar</button><button type="button" class="bkp-sm" data-mk="no">Não</button>`
      : `<button type="button" class="bkp-sm" data-mk="cal">${ic('i-calendar')}Salvar na agenda</button><button type="button" class="bkp-sm" data-mk="ask">Cancelar</button>`;
    function mine(anim) {
      const box = $('.bkp-mine', mineEl), L = A.list, a = anim ? ' data-a' : '';
      if (!L.length) {
        box.innerHTML = empty('i-calendar', 'Nenhum horário marcado', 'Escolha o serviço, o dia e o horário. Leva menos de um minuto.', '<button type="button" class="bkp-gold" data-to="home">Agendar agora</button>');
        return;
      }
      box.innerHTML = `<ul class="bkp-list">${L.map(r => {
        const s = A.S[r.svc], who = r.pro === 2 ? 'primeiro barbeiro livre' : 'com ' + A.PROS[r.pro].n;
        return `<li class="bkp-bk"${a} data-id="${r.id}"><div class="bkp-date"><small>${dmy(r.date, { month: 'short' })}</small><b>${r.date.getDate()}</b><small>${dmy(r.date, { weekday: 'short' })}</small></div><div class="bkp-bi"><b>${s.n}</b><span>${ic('i-clock')}${r.time.replace(':00', 'h')} · ${s.t} · ${who}</span><em>${brl0(s.p)} · pagamento na barbearia</em></div><div class="bkp-acts">${acts(false)}</div></li>`;
      }).join('')}</ul><p class="bkp-note"${a}>${ic('i-bell')}Lembrete automático no WhatsApp 1 hora antes de cada horário.</p><button type="button" class="bkp-more"${a} data-to="home">${ic('i-plus')}Agendar outro horário</button>`;
    }
    function count() {
      const c = $('#bkCnt'), n = A.list.length;
      if (!c) return;
      c.textContent = n;
      c.hidden = !n;
      if (n && !reduce()) restart(c, 'bump');
    }
    A.onChange = () => { count(); if (mineEl && M.nav.cur('agendamento') === 'meus') mine(false); };

    M.pages('agendamento', {
      pages: {
        servicos: {
          path: '/servicos', label: 'Serviços e preços',
          html: () => `<div class="bkp">${top('Tabela de preços', 'Serviços', 'Tudo com hora marcada: sem fila e sem espera.')}
            <div class="bkp-svcs">${A.S.map((s, i) => `<article class="bkp-svc" data-a><i>${ic(SI[i])}</i><div class="bkp-si"><h4>${s.n}</h4><p>${DESC[i]}</p><small>${ic('i-clock')}${s.t}</small></div><div class="bkp-pr"><b>${brl0(s.p)}</b><button type="button" class="bkp-gold" data-svc="${i}">Agendar</button></div></article>`).join('')}</div>
            <section class="bkp-club" data-a><div><p class="ux-kick">Clube Navalha</p><h4>Até 4 cortes por mês por R$ 119</h4><p>E 10% de desconto em todos os outros serviços.</p></div><button type="button" class="bkp-gold" data-club>Quero participar</button></section></div>`,
          init(el, ctx) {
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-svc]'), c = e.target.closest('[data-club]');
              if (b) {
                const i = +b.dataset.svc;
                A.setSvc(i);
                ctx.go('home', null, { hash: 'bkServices' });
                ctx.toast(`${A.S[i].n} selecionado. Agora escolha o dia e o horário`);
              } else if (c && !c.disabled) {
                c.disabled = true;
                c.innerHTML = ic('i-check') + 'Pedido enviado';
                ctx.toast('A barbearia vai te chamar no WhatsApp (demonstração)');
              }
            });
          }
        },
        equipe: {
          path: '/equipe', label: 'Equipe',
          html: () => `<div class="bkp">${top('Quem cuida de você', 'Equipe')}
            <div class="bkp-team">${TEAM.map((t, i) => `<article class="bkp-pro" data-a><div class="bkp-ph" style="--g1:${t.g[0]};--g2:${t.g[1]}"><b>${t.n[0]}</b>${ic('i-scissors')}</div><div class="bkp-pb"><h4>${t.full}</h4><small>${t.role} · ${t.y} anos de navalha</small><p class="bkp-q">“${t.q}”</p><div class="bkp-tags">${t.sp.map(s => `<span>${s}</span>`).join('')}</div><p class="bkp-meta">${stars(t.r)}<b>${String(t.r).replace('.', ',')}</b><span>${t.rv} avaliações · ${t.days}</span></p><button type="button" class="bkp-gold" data-pro="${i}">Agendar com ${t.n}</button></div></article>`).join('')}</div></div>`,
          init(el, ctx) {
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-pro]');
              if (!b) return;
              const i = +b.dataset.pro;
              A.setPro(i);
              ctx.go('home', null, { hash: 'bkPros' });
              ctx.toast(`${TEAM[i].n} selecionado. Escolha o serviço e o horário`);
            });
          }
        },
        local: {
          path: '/localizacao', label: 'Localização',
          html: () => `<div class="bkp">${top('Como chegar', 'Localização')}
            <div class="bkp-loc"><div class="bkp-map" data-a>${map(DARK, 'RUA DAS ACÁCIAS', 'Mapa com a localização da barbearia')}</div>
            <div class="bkp-info" data-a><h4>Navalha Barber Co.</h4><p>Rua das Acácias, 210 · Centro</p><p class="bkp-ref">Em frente à praça, ao lado da padaria</p>
            <div class="bkp-btns"><button type="button" class="bkp-gold" data-toast="Abriria a rota no Google Maps ou no Waze (demonstração)">${ic('i-pin')}Abrir rota</button><button type="button" class="bkp-sm" data-toast="Abriria a conversa no WhatsApp da barbearia (demonstração)">${ic('i-chat')}WhatsApp</button></div>
            <div class="bkp-hrs"></div></div></div>
            <div class="bkp-am" data-a>${AM.map(x => `<span>${ic(x[0])}${x[1]}</span>`).join('')}</div></div>`,
          show(el) { $('.bkp-hrs', el).innerHTML = hours(H); }
        },
        meus: {
          path: '/meus-horarios', label: 'Meus horários',
          html: () => `<div class="bkp">${top('Sua agenda', 'Meus horários')}<div class="bkp-mine"></div></div>`,
          init(el, ctx) {
            mineEl = el;
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-mk]');
              if (!b) return;
              const li = b.closest('.bkp-bk'), id = +li.dataset.id, k = b.dataset.mk, box = $('.bkp-acts', li);
              if (k === 'cal') return ctx.toast('Lembrete salvo na agenda do celular (demonstração)');
              if (k === 'ask' || k === 'no') {
                box.innerHTML = acts(k === 'ask');
                li.classList.toggle('ask', k === 'ask');
                return focus($(k === 'ask' ? '[data-mk="no"]' : '[data-mk="ask"]', li));
              }
              li.classList.add('out');
              setTimeout(() => {
                A.cancel(id);
                ctx.toast('Horário cancelado. Ele já está livre de novo na agenda');
                focus($('.bkp-more, .ux-empty button', mineEl));
              }, reduce() ? 0 : 260);
            });
          },
          show() { mine(true); }
        }
      }
    });
  })();

  /* ================= PORTFÓLIO: Estúdio Lume ================= */
  (() => {
    if (!view('portfolio')) return;
    const REV = [
      { q: 'A Lúcia deixou todo mundo à vontade. As fotos do nosso casamento parecem cenas de filme.', n: 'Carla e Diego', t: 'Casamento' },
      { q: 'Fiz o ensaio para o meu site profissional e recebi elogios de clientes já na primeira semana.', n: 'Renata Alves', t: 'Retrato profissional' },
      { q: 'Ela captou a bagunça boa da nossa família. As fotos viraram os quadros da sala!', n: 'Família Moreira', t: 'Ensaio de família' }
    ];
    const STEPS = [['i-chat', 'Conversa', 'Combinamos o estilo, o local e o melhor horário de luz.'], ['i-camera', 'Ensaio', 'Sem pressa e sem pose forçada: eu conduzo tudo.'], ['i-image', 'Seleção', 'Você escolhe as favoritas numa galeria online.'], ['i-download', 'Entrega', 'Fotos editadas em alta resolução em até 15 dias.']];
    const TY = ['Ensaio pessoal', 'Casamento', 'Família', 'Marca ou empresa'];
    const PK = [
      { n: 'Essencial', p: 450, f: ['1 hora de ensaio', '30 fotos editadas', '1 local'] },
      { n: 'Completo', p: 890, f: ['2 horas de ensaio', '60 fotos editadas', '2 locais e troca de roupa'], tag: 'Mais escolhido' },
      { n: 'Premium', p: 1490, f: ['4 horas de ensaio', '120 fotos editadas', 'Vídeo curto dos bastidores'] }
    ];
    const EX = [['Álbum impresso 20×30', 350], ['Maquiagem no dia', 180], ['+20 fotos editadas', 120]];
    const PORTRAIT = `<svg viewBox="0 0 240 300" role="img" aria-label="Ilustração da fotógrafa Lúcia Prado com a câmera"><defs><linearGradient id="pfpBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcc8"/><stop offset="1" stop-color="#e7b896"/></linearGradient></defs><rect width="240" height="300" fill="url(#pfpBg)"/><circle cx="184" cy="66" r="30" fill="#fff6ea" opacity=".85"/><ellipse cx="120" cy="158" rx="58" ry="84" fill="#4a2c1d"/><path d="M36 300c4-60 38-90 84-90s80 30 84 90z" fill="#3d3a35"/><rect x="107" y="178" width="26" height="36" rx="10" fill="#c98f6c"/><ellipse cx="120" cy="138" rx="42" ry="50" fill="#d9a07c"/><path d="M76 134Q78 84 120 84T166 136Q150 104 122 100Q96 104 76 134Z" fill="#4a2c1d"/><circle cx="105" cy="140" r="3.6" fill="#3d2418"/><circle cx="135" cy="140" r="3.6" fill="#3d2418"/><ellipse cx="97" cy="156" rx="7" ry="4" fill="#e98b7a" opacity=".45"/><ellipse cx="143" cy="156" rx="7" ry="4" fill="#e98b7a" opacity=".45"/><path d="M109 162q11 9 22 0" stroke="#8a4a35" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(82 226)"><rect x="12" y="-8" width="20" height="10" rx="3" fill="#1d1d1f"/><rect width="76" height="48" rx="9" fill="#1d1d1f"/><circle cx="38" cy="24" r="17" fill="#3a3a3f"/><circle cx="38" cy="24" r="11" fill="#6b8fb5"/><circle cx="34" cy="20" r="3" fill="#fff" opacity=".75"/><circle cx="64" cy="10" r="3" fill="#e2513b"/></g></svg>`;
    let rv = 0, rvT = 0, ty = 0, pk = 1;
    const ex = new Set();
    function rvSet(el, i, anim) {
      rv = (i + REV.length) % REV.length;
      const r = REV[rv], q = $('.pfp-rq', el);
      q.innerHTML = `${ic('i-quote')}<p>${r.q}</p><b>${r.n}</b><small>${r.t}</small>`;
      if (anim && !reduce()) restart(q, 'pfp-fade');
      $$('.pfp-dots button', el).forEach((b, k) => { b.classList.toggle('on', k === rv); b.setAttribute('aria-current', k === rv); });
    }
    const rvStop = () => { clearInterval(rvT); rvT = 0; };
    const rvAuto = el => { rvStop(); if (!reduce()) rvT = setInterval(() => rvSet(el, rv + 1, true), 6000); };
    function est(el, bump) {
      const p = PK[pk], L = [[`Pacote ${p.n}`, p.p], ...[...ex].sort().map(i => EX[i])];
      const tot = L.reduce((a, x) => a + x[1], 0), b = $('.pfp-tot b', el);
      $('.pfp-el', el).innerHTML = `<p class="pfp-ty">${TY[ty]}</p><ul>${L.map(x => `<li><span>${x[0]}</span><b>${brl0(x[1])}</b></li>`).join('')}</ul>`;
      b.textContent = brl0(tot);
      $('.pfp-sig', el).textContent = brl0(Math.round(tot * .3));
      if (bump && !reduce()) restart(b, 'bump');
      return tot;
    }

    M.pages('portfolio', {
      pages: {
        sobre: {
          path: '/sobre', label: 'Sobre a fotógrafa',
          html: () => `<div class="pfp">
            <section class="pfp-hero"><div class="pfp-pt" data-a>${PORTRAIT}</div><div class="pfp-bio" data-a><p class="pfp-kick">Sobre</p><h3>Oi, eu sou a <em>Lúcia Prado.</em></h3><p>Fotógrafa há 9 anos, apaixonada por luz natural e por gente de verdade. Fotografo casamentos, famílias e marcas que querem mostrar quem são, sem pose forçada.</p><div class="pfp-stats"><div><b>9</b><small>anos de estrada</small></div><div><b>320+</b><small>ensaios feitos</small></div><div><b>48</b><small>casamentos</small></div></div></div></section>
            <section class="pfp-steps" data-a><h4>Como funciona</h4><ol>${STEPS.map((s, i) => `<li><i>${ic(s[0])}</i><b>${i + 1}. ${s[1]}</b><span>${s[2]}</span></li>`).join('')}</ol></section>
            <section class="pfp-rev" data-a data-noswipe><div class="pfp-rq" aria-live="polite"></div><div class="pfp-rn"><button type="button" data-rvs="-1" aria-label="Depoimento anterior">${ic('i-chev-l')}</button><div class="pfp-dots">${REV.map((r, i) => `<button type="button" data-rv="${i}" aria-label="Depoimento ${i + 1}"></button>`).join('')}</div><button type="button" data-rvs="1" aria-label="Próximo depoimento">${ic('i-chev-r')}</button></div></section>
            <div class="pf-band pfp-band" data-a><p>Vamos criar algo juntos? <b>Agenda aberta para 2027.</b></p><button class="pf-cta" type="button" data-to="contato">Pedir orçamento${ic('i-right')}</button></div>
          </div>`,
          init(el) {
            rvSet(el, 0, false);
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-rv], [data-rvs]');
              if (!b) return;
              rvSet(el, b.dataset.rv != null ? +b.dataset.rv : rv + +b.dataset.rvs, true);
              rvAuto(el);
            });
          },
          show(el) { rvAuto(el); },
          hide() { rvStop(); }
        },
        contato: {
          path: '/orcamento', label: 'Pedir orçamento',
          html: () => `<div class="pfp">
            <div class="pfp-cth" data-a><p class="pfp-kick">Orçamento</p><h3>Vamos marcar seu <em>ensaio?</em></h3><p>Leva 1 minuto. A Lúcia responde com a proposta em até 24 horas.</p></div>
            <div class="pfp-cgrid">
              <form class="pfp-form" novalidate data-a>
                <div class="pfp-fs"><span class="pfp-lb">Tipo de ensaio</span>${seg('ty', TY, ty, 'Tipo de ensaio')}</div>
                <div class="pfp-fs"><span class="pfp-lb">Pacote</span><div class="pfp-pks" role="group" aria-label="Pacote">${PK.map((p, i) => `<button type="button" class="pfp-pk${i === pk ? ' on' : ''}" data-pk="${i}" aria-pressed="${i === pk}">${p.tag ? `<em>${p.tag}</em>` : ''}<b>${p.n}</b><strong>${brl0(p.p)}</strong><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul></button>`).join('')}</div></div>
                <div class="pfp-fs"><span class="pfp-lb">Extras</span><div class="pfp-ex">${EX.map((x, i) => `<label class="pfp-x"><input type="checkbox" data-ex="${i}"><span>${x[0]}</span><b>+ ${brl0(x[1])}</b></label>`).join('')}</div></div>
                <div class="pfp-row"><label class="ux-fld"><span>Seu nome</span><input name="nome" maxlength="40" autocomplete="off"></label><label class="ux-fld"><span>WhatsApp ou e-mail</span><input name="contato" maxlength="60" autocomplete="off"></label></div>
                <div class="pfp-row"><label class="ux-fld"><span>Data desejada <small>(opcional)</small></span><input name="data" type="date"></label><label class="ux-fld"><span>Cidade <small>(opcional)</small></span><input name="cidade" maxlength="40" autocomplete="off"></label></div>
                <label class="ux-fld"><span>Conte um pouco da sua ideia <small>(opcional)</small></span><textarea name="msg" rows="3" maxlength="300"></textarea></label>
              </form>
              <aside class="pfp-est" data-a><p class="pfp-kick">Estimativa</p><div class="pfp-el"></div><div class="pfp-tot"><span>Total estimado</span><b></b></div><p class="pfp-pay">Sinal de <b class="pfp-sig"></b> (30%) para reservar a data. O restante, no dia do ensaio.</p><button type="button" class="pfp-send">Enviar pedido de orçamento</button><p class="pfp-fine">Valores de exemplo, só para esta demonstração.</p></aside>
            </div>
            <div class="pfp-done" role="status" hidden></div>
          </div>`,
          init(el, ctx) {
            const f = $('.pfp-form', el);
            unerr(f);
            est(el, false);
            const send = () => {
              const nm = f.elements.nome, ct = f.elements.contato, name = nm.value.trim(), c = ct.value.trim();
              if (name.length < 2) { shake(nm); ctx.toast('Diga seu nome para a Lúcia saber com quem falar'); return; }
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c) && c.replace(/\D/g, '').length < 10) { shake(ct); ctx.toast('Informe um WhatsApp com DDD ou um e-mail válido'); return; }
              const tot = est(el, false), done = $('.pfp-done', el), when = f.elements.data.value;
              done.innerHTML = `${CHECK}<h4>Pedido enviado, ${esc(cap(name.split(/\s+/)[0]))}!</h4><p>A Lúcia responde em até 24 horas pelo contato que você deixou.</p><p class="pfp-sum">${TY[ty]} · Pacote ${PK[pk].n}${when ? ' · ' + dmy(new Date(when + 'T12:00'), { day: 'numeric', month: 'long' }) : ''} · <b>${brl0(tot)}</b></p><button type="button" class="pfp-again" data-again>Fazer outro pedido</button>`;
              $('.pfp-cgrid', el).hidden = true;
              $('.pfp-cth', el).hidden = true;
              done.hidden = false;
              focus($('[data-again]', done));
            };
            f.addEventListener('submit', e => { e.preventDefault(); send(); });
            f.addEventListener('change', e => {
              const x = e.target.closest('[data-ex]');
              if (!x) return;
              if (x.checked) ex.add(+x.dataset.ex); else ex.delete(+x.dataset.ex);
              est(el, true);
            });
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.g === 'ty') { ty = +b.dataset.v; pick($$('[data-g="ty"]', el), b); est(el, false); }
              else if (b.dataset.pk != null) { pk = +b.dataset.pk; pick($$('.pfp-pk', el), b); est(el, true); }
              else if (b.classList.contains('pfp-send')) send();
              else if (b.dataset.again != null) {
                f.reset();
                ex.clear();
                est(el, false);
                $('.pfp-done', el).hidden = true;
                $('.pfp-cgrid', el).hidden = false;
                $('.pfp-cth', el).hidden = false;
                focus(f.elements.nome);
              }
            });
          },
          show(el) { $('.pfp-form', el).elements.data.min = iso(new Date()); }
        }
      },
      leave() { rvStop(); }
    });
  })();

  /* ================= CASAMENTO: Ana & Pedro ================= */
  (() => {
    const C = X.casamento, v = view('casamento');
    if (!C || !v) return;
    const TL = [
      ['2019', 'O primeiro encontro', 'Um amigo em comum, uma roda de chorinho e uma conversa que só acabou quando o bar fechou.', 'i-music'],
      ['2021', 'A primeira viagem', 'Quatro dias de trilha na serra e a certeza de que viajar juntos dava muito certo.', 'i-pin'],
      ['2023', 'Um lar (e uma gata)', 'Mudaram para o mesmo apê e adotaram a Pipoca, que manda na casa desde então.', 'i-home'],
      ['2025', 'O pedido', 'Ao pôr do sol, na praia do primeiro réveillon juntos. Ela disse sim antes de ele terminar a pergunta.', 'i-ring']
    ];
    const AG = [['16h', 'Cerimônia', 'No jardim, ao ar livre. Chegue 20 minutos antes.', 'i-ring'], ['17h', 'Coquetel e fotos', 'Drinks, petiscos e fotos com os noivos.', 'i-camera'], ['19h', 'Jantar', 'Servido à mesa, com opção vegetariana.', 'i-sparkle'], ['21h', 'Pista aberta', 'Banda ao vivo e DJ até a última música.', 'i-music']];
    const INFO = [['i-sparkle', 'Traje', 'Esporte fino. Cores claras são bem-vindas, só o branco fica com a noiva.'], ['i-pin', 'Estacionamento', 'Gratuito no local, com manobrista.'], ['i-home', 'Hospedagem', 'Pousada Vale Verde, a 2 km: 10% de desconto com o código ANAEPEDRO.'], ['i-users', 'Crianças', 'Muito bem-vindas! Teremos espaço kids com monitoras.']];
    const SAGE = { bg: '#f4efe4', blk: '#e9e1d1', rd: '#fbf7f0', mj: '#ffffff', park: '#cfd8c3', pin: '#7f9070', tx: '#9a9080' };
    const G = [
      { n: 'Lua de mel em Portugal', d: 'Passagens, hospedagem e muitos pastéis de nata.', p: 150, goal: 9000, got: 5550, k: 'i-pin', c: ['#9db4c8', '#e6eef4'], q: 1 },
      { n: 'Air fryer', d: 'Para as batatinhas de domingo.', p: 450, goal: 450, got: 450, k: 'i-flame', c: ['#d8a7a0', '#f6e6e3'] },
      { n: 'Jogo de panelas', d: 'Inox, para durar até as bodas de ouro.', p: 680, goal: 680, got: 0, k: 'i-sparkle', c: ['#b89b5e', '#f3ead6'] },
      { n: 'Cota “pizza de sexta”', d: 'A tradição mais sagrada da casa.', p: 60, goal: 1200, got: 480, k: 'i-pizza', c: ['#e0a26b', '#f8eadb'], q: 1 },
      { n: 'Aulas de dança', d: 'Para a valsa não virar meme.', p: 150, goal: 600, got: 300, k: 'i-music', c: ['#c3a6c9', '#f1e8f3'], q: 1 },
      { n: 'Plantinhas para o apê', d: 'A Pipoca promete não comer (muito).', p: 45, goal: 360, got: 90, k: 'i-leaf', c: ['#8fae7d', '#e7efe1'], q: 1 }
    ];
    const fmt = () => cap(C.date().toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
    let gEl = null, gm = null, gi = 0, gq = 1, opener = null;
    const onKey = e => { if (e.key === 'Escape') { gClose(); return true; } };
    function gifts(anim) {
      const a = anim ? ' data-a' : '';
      $('.wdp-gifts', gEl).innerHTML = G.map((g, i) => {
        const pc = Math.min(100, Math.round(g.got / g.goal * 100)), full = g.got >= g.goal;
        return `<article class="wdp-g${full ? ' full' : ''}"${a}><div class="wdp-gi" style="--g1:${g.c[0]};--g2:${g.c[1]}">${ic(g.k)}</div><h4>${g.n}</h4><p>${g.d}</p><div class="wdp-bar" role="img" aria-label="${pc}% do presente já garantido"><i style="width:${pc}%"></i></div><small>${g.q ? `${brl0(g.got)} de ${brl0(g.goal)} · cota de ${brl0(g.p)}` : full ? 'Já foi presenteado' : brl0(g.p)}</small><button type="button" data-gi="${i}"${full ? ' disabled' : ''}>${full ? ic('i-check') + 'Presenteado' : 'Presentear'}</button></article>`;
      }).join('');
    }
    function gOpen(i, btn) {
      const g = G[i], left = g.goal - g.got;
      const opts = g.q ? [1, 2, 3, 5].filter(n => n === 1 || n * g.p <= left) : [1];
      gi = i; gq = 1; opener = btn;
      $('.wdp-gb', gm).innerHTML = `<div class="wdp-gh"><div class="wdp-gi" style="--g1:${g.c[0]};--g2:${g.c[1]}">${ic(g.k)}</div><div><p class="wdp-k">Presente para Ana &amp; Pedro</p><h4 id="wdGmT">${g.n}</h4><p>${g.d}</p></div></div>
        ${g.q ? `<p class="wdp-l">Quantas cotas?</p>${seg('q', opts.map(n => `${n} ${n > 1 ? 'cotas' : 'cota'}<small>${brl0(n * g.p)}</small>`), 0, 'Quantidade de cotas')}` : ''}
        <form class="wdp-gf" novalidate><label class="ux-fld"><span>Seu nome</span><input name="nome" maxlength="30" autocomplete="off"></label><label class="ux-fld"><span>Recado para os noivos <small>(opcional)</small></span><textarea name="msg" rows="2" maxlength="140" placeholder="Muitas felicidades!"></textarea></label><button type="submit" class="wdp-go">Presentear com <b>${brl0(g.p)}</b></button></form>
        <p class="wdp-fine">${ic('i-lock')}Na versão real, o pagamento é feito por Pix ou cartão, em ambiente seguro. Nada é cobrado nesta demonstração.</p>`;
      $('.wdp-gb', gm)._opts = opts;
      v.classList.add('gm-open');
      gm.inert = false;
      setKey(onKey);
      focus($('input', gm));
    }
    function gClose() {
      if (!gm || !v.classList.contains('gm-open')) return;
      v.classList.remove('gm-open');
      gm.inert = true;
      dropKey(onKey);
      if (opener && opener.isConnected && !opener.disabled) focus(opener);
      else if (gEl) focus($('.wdp-g:not(.full) button', gEl));
    }
    function gSend() {
      const f = $('.wdp-gf', gm), nm = f.elements.nome, name = nm.value.trim();
      if (!name) { shake(nm); return; }
      const g = G[gi], amt = gq * g.p, msg = f.elements.msg.value.trim(), first = esc(cap(name.split(/\s+/)[0]));
      g.got = Math.min(g.goal, g.got + amt);
      gifts(false);
      $('.wdp-gb', gm).innerHTML = `<div class="wdp-thx">${ic('i-heart')}<h4>Obrigado, ${first}!</h4><p>${g.q ? `${gq} ${gq > 1 ? 'cotas' : 'cota'} de “${g.n}”` : `“${g.n}”`} · ${brl0(amt)}</p>${msg ? `<blockquote>“${esc(msg)}”</blockquote>` : ''}<p>Ana e Pedro recebem o seu recado na hora.</p><button type="button" class="wdp-go" data-gx>Voltar para a lista</button></div>`;
      focus($('[data-gx].wdp-go', gm));
      C.hearts();
    }

    M.pages('casamento', {
      pages: {
        historia: {
          path: '/nossa-historia', label: 'Nossa história',
          html: () => `<div class="wdp"><header class="wdp-h" data-a><p class="wd-pre">Desde 2019</p><h3>Nossa história</h3><p>Seis anos, uma gata e muitas pizzas de sexta depois…</p></header>
            <ol class="wdp-tl">${TL.map((t, i) => `<li class="${i % 2 ? 'r' : ''}" data-a><i>${ic(t[3])}</i><div><small>${t[0]}</small><h4>${t[1]}</h4><p>${t[2]}</p></div></li>`).join('')}</ol>
            <div class="wdp-end" data-a>${ic('i-heart')}<p>E agora, o próximo capítulo: <b class="wdp-dt"></b></p><button type="button" class="wdp-btn" data-to="home" data-hash="wdRsvp">Confirmar presença</button></div></div>`,
          show(el) { $('.wdp-dt', el).textContent = fmt(); }
        },
        cerimonia: {
          path: '/cerimonia', label: 'Cerimônia e festa',
          html: () => `<div class="wdp"><header class="wdp-h" data-a><p class="wd-pre">O grande dia</p><h3>Cerimônia e festa</h3><p class="wdp-dt"></p></header>
            <div class="wdp-cg"><section class="wdp-card" data-a><h4>Programação</h4><ol class="wdp-ag">${AG.map(x => `<li><b>${x[0]}</b><i>${ic(x[3])}</i><div><strong>${x[1]}</strong><span>${x[2]}</span></div></li>`).join('')}</ol><button type="button" class="wdp-btn ghost" data-toast="Evento salvo na sua agenda, com lembrete um dia antes (demonstração)">${ic('i-calendar')}Salvar na minha agenda</button></section>
            <section class="wdp-card" data-a><div class="wdp-map">${map(SAGE, 'ESTRADA DO VALE', 'Mapa do Espaço Jardim das Oliveiras')}</div><h4>Espaço Jardim das Oliveiras</h4><p>Estrada do Vale, km 4</p><button type="button" class="wdp-btn" data-toast="Abriria a rota no Google Maps ou no Waze (demonstração)">${ic('i-pin')}Como chegar</button></section></div>
            <div class="wdp-info">${INFO.map(x => `<div data-a>${ic(x[0])}<b>${x[1]}</b><p>${x[2]}</p></div>`).join('')}</div></div>`,
          show(el) { $('.wdp-dt', el).textContent = fmt() + ' · 16h'; }
        },
        presentes: {
          path: '/presentes', label: 'Lista de presentes',
          html: () => `<div class="wdp"><header class="wdp-h" data-a><p class="wd-pre">Lista de presentes</p><h3>Escolha com carinho</h3><p>A sua presença já é o maior presente. Mas, se quiser nos mimar…</p></header><div class="wdp-gifts"></div></div>`,
          init(el) {
            gEl = el;
            gm = document.createElement('div');
            gm.className = 'wdp-gm';
            gm.dataset.noswipe = '';
            gm.inert = true;
            gm.innerHTML = `<div class="wdp-gc" role="dialog" aria-modal="true" aria-labelledby="wdGmT"><button type="button" class="wdp-x" data-gx aria-label="Fechar">${ic('i-x')}</button><div class="wdp-gb"></div></div>`;
            v.append(gm);
            gm.addEventListener('click', e => {
              if (e.target === gm || e.target.closest('[data-gx]')) return gClose();
              const b = e.target.closest('[data-g="q"]');
              if (!b) return;
              gq = $('.wdp-gb', gm)._opts[+b.dataset.v];
              pick($$('[data-g="q"]', gm), b);
              $('.wdp-go b', gm).textContent = brl0(gq * G[gi].p);
            });
            gm.addEventListener('submit', e => { e.preventDefault(); gSend(); });
            unerr(gm);
            el.addEventListener('click', e => { const b = e.target.closest('[data-gi]'); if (b && !b.disabled) gOpen(+b.dataset.gi, b); });
          },
          show() { gifts(true); },
          hide() { gClose(); }
        }
      },
      leave() { gClose(); }
    });
  })();

  /* ================= LINK NA BIO: Mari Doces ================= */
  (() => {
    const v = view('link-na-bio');
    if (!v) return;
    const CK = [
      { n: 'Ninho com morango', d: 'Massa branca, creme de leite Ninho e morangos frescos.', p: 95, c: ['#fff1f4', '#f59ab5'], f: 'fr', tag: 'Mais pedido' },
      { n: 'Red velvet', d: 'Massa aveludada com recheio de cream cheese.', p: 110, c: ['#b8324f', '#fbeee8'], f: 'cl' },
      { n: 'Chocolate belga', d: 'Massa de cacau, ganache 54% e raspas de chocolate.', p: 105, c: ['#5a2f1f', '#9c5b3a'], f: 'ch' },
      { n: 'Cenoura com brigadeiro', d: 'O clássico da vó, com cobertura de brigadeiro mole.', p: 75, c: ['#f29a3a', '#5a2f1f'], f: 'cl' },
      { n: 'Limão siciliano', d: 'Mousse de limão e merengue maçaricado.', p: 85, c: ['#fbf3cf', '#e6cf45'], f: 'fr' },
      { n: 'Prestígio', d: 'Chocolate com recheio cremoso de coco.', p: 90, c: ['#4a2a1f', '#f7f1e8'], f: 'ch' }
    ];
    const FL = [['all', 'Todos'], ['fr', 'Frutas'], ['ch', 'Chocolate'], ['cl', 'Clássicos']];
    const SZ = [[1, 'serve 10'], [2, 'serve 20'], [3, 'serve 30']];
    const KT = [
      { n: 'Kit Festa P', s: 15, p: 230, f: ['Bolo de 1,5 kg', '50 docinhos', '15 copinhos de doce'] },
      { n: 'Kit Festa M', s: 30, p: 420, f: ['Bolo de 3 kg', '100 docinhos', '30 copinhos de doce'], tag: 'Mais vendido' },
      { n: 'Kit Festa G', s: 50, p: 650, f: ['Bolo de 5 kg', '200 docinhos', '50 copinhos', 'Topper personalizado'] }
    ];
    const DOC = ['Brigadeiro', 'Beijinho', 'Bicho-de-pé', 'Casadinho', 'Ninho com Nutella', 'Churros', 'Limão', 'Paçoca'];
    const RV = [
      { n: 'Juliana R.', r: 5, t: 'Bolo de ninho com morango perfeito. Todo mundo na festa pediu o contato da Mari!', d: 'há 2 dias' },
      { n: 'Carlos M.', r: 5, t: 'Encomendei o kit M para o aniversário da minha filha. Chegou lindo e no horário.', d: 'há 1 semana' },
      { n: 'Patrícia S.', r: 4, t: 'Red velvet maravilhoso. Só queria que tivesse ainda mais recheio, de tão bom.', d: 'há 2 semanas' },
      { n: 'Ana Paula F.', r: 5, t: 'Atendimento pelo WhatsApp super rápido e o topper ficou um charme.', d: 'há 3 semanas' }
    ];
    const D = [0, 1, 3, 14, 196];
    const H = [null, null, [10, 19], [10, 19], [10, 19], [10, 19], [9, 14]];
    const PINK = { bg: '#fff3ec', blk: '#ffe4ea', rd: '#ffffff', mj: '#ffd0dd', park: '#dff2e6', pin: '#d94a77', tx: '#b0627d' };
    const cake = k => `<svg class="lbp-cake" viewBox="0 0 120 100" aria-hidden="true"><ellipse cx="60" cy="92" rx="48" ry="5" fill="#000" opacity=".08"/><path d="M16 50h88v34q-44 10-88 0z" fill="${k.c[0]}"/><rect x="16" y="64" width="88" height="6" fill="${k.c[1]}" opacity=".85"/><path d="M16 46q44-12 88 0v10q-5 6-11 0t-11 0-11 0-11 0-11 0-11 0-11 0-11 0z" fill="${k.c[1]}"/><circle cx="60" cy="34" r="7" fill="#e23b5c"/><path d="M60 27q2-6 8-7" stroke="#3f8f4f" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
    const head = (t, sub) => `<header class="lbp-head" data-a><button type="button" class="lbp-back" data-back aria-label="Voltar">${ic('i-chev-l')}</button><div><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</div><span class="lbp-av" aria-hidden="true">${ic('i-cake')}</span></header>`;
    const avg = () => { let s = 0, n = 0; D.forEach((c, i) => { s += c * (i + 1); n += c; }); return { a: s / n, n }; };
    const f1 = x => x.toLocaleString(LOC, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    let ck = 0, sz = 0, rt = 0, kt = 1, rs = 0;
    const dc = new Set([0, 1]);

    /* encomendar */
    function order(el) {
      const f = $('.lbp-form', el), k = CK[ck], tp = f.elements.topper.value.trim(), name = f.elements.nome.value.trim(), dt = f.elements.data.value;
      const tot = k.p * SZ[sz][0] + (tp ? 15 : 0) + (rt ? 12 : 0);
      $('.lbp-prev', el).innerHTML = `${tp ? `<span class="lbp-topper"><b>${esc(tp)}</b><i></i></span>` : ''}${cake(k)}`;
      $('.lbp-tot b', el).textContent = brl0(tot);
      const when = dt ? dmy(new Date(dt + 'T12:00'), { day: '2-digit', month: '2-digit' }) : '___';
      const I = window.I18N;
      $('.lbp-msg', el).innerHTML = I && I.lang !== 'pt'
        ? I.fmt('Oi, Mari! Quero encomendar um bolo de <b>{cake}</b> de <b>{kg} kg</b> para {how} no dia <b>{when}</b>.', { cake: esc(I.site(k.n)), kg: SZ[sz][0], how: I.site(rt ? 'entrega' : 'retirar'), when }) +
          (tp ? ' ' + I.fmt('Topper: “{tp}”.', { tp: esc(tp) }) : '') + ` Total: <b>${brl0(tot)}</b>. ${name ? I.fmt('Sou {name}.', { name: esc(name) }) : ''}<small>${ux.hm(new Date())}</small>`
        : `Oi, Mari! Quero encomendar um bolo de <b>${k.n}</b> de <b>${SZ[sz][0]} kg</b> para ${rt ? 'entrega' : 'retirar'} no dia <b>${when}</b>.${tp ? ` Topper: “${esc(tp)}”.` : ''} Total: <b>${brl0(tot)}</b>. ${name ? `Sou ${esc(name)}.` : ''}<small>${ux.hm(new Date())}</small>`;
      return tot;
    }
    /* avaliações */
    function rate(el) {
      const { a, n } = avg(), mx = Math.max(...D);
      $('.lbp-avg', el).innerHTML = `<b>${f1(a)}</b>${stars(Math.round(a * 10) / 10)}<small>${n} avaliações</small>`;
      $('.lbp-dist', el).innerHTML = [5, 4, 3, 2, 1].map(s => `<li><span>${s}★</span><i><em style="width:${(D[s - 1] / mx * 100).toFixed(1)}%"></em></i><small>${D[s - 1]}</small></li>`).join('');
      const r = $('#lbRate');
      if (r) r.textContent = f1(a);
    }
    const rvItem = (r, a) => `<li class="lbp-rv"${a ? ' data-a' : ''}><div><b>${esc(r.n)}</b>${stars(r.r)}<small>${r.d}</small></div><p>${esc(r.t)}</p></li>`;
    function kit(el) {
      const k = KT[kt], L = [...dc].sort().map(i => DOC[i]);
      const nm = L.length > 1 ? L.slice(0, -1).join(', ') + ' e ' + L[L.length - 1] : (L[0] || 'escolha os sabores');
      $('.lbp-ks', el).innerHTML = `<div><b>${k.n} · serve ${k.s}</b><span>Docinhos: ${nm}</span></div><strong>${brl0(k.p)}</strong>`;
      $$('[data-dc]', el).forEach(b => { const on = dc.has(+b.dataset.dc); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    }

    M.pages('link-na-bio', {
      pages: {
        cardapio: {
          path: '/cardapio', label: 'Cardápio de bolos',
          html: () => `<div class="lbp">${head('Cardápio de bolos', 'Preço por quilo · massa fresquinha')}
            <div class="lbp-chips" data-a data-noswipe>${FL.map((x, i) => `<button type="button" data-fl="${x[0]}" class="${i ? '' : 'on'}" aria-pressed="${!i}">${x[1]}</button>`).join('')}</div>
            <ul class="lbp-cks">${CK.map((k, i) => `<li class="lbp-ck" data-a data-f="${k.f}">${cake(k)}<div><b>${k.n}</b>${k.tag ? `<em>${k.tag}</em>` : ''}<p>${k.d}</p><strong>${brl0(k.p)}<small>/kg</small></strong></div><button type="button" class="lbp-go" data-to="encomendar" data-arg="${i}">Encomendar</button></li>`).join('')}</ul></div>`,
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-fl]');
              if (!b) return;
              pick($$('[data-fl]', el), b);
              $$('.lbp-ck', el).forEach(li => { li.hidden = b.dataset.fl !== 'all' && li.dataset.f !== b.dataset.fl; });
            });
          }
        },
        encomendar: {
          path: '/encomendar', label: 'Encomendar bolo',
          html: () => `<div class="lbp">${head('Encomendar pelo WhatsApp', 'Com 3 dias de antecedência')}
            <div class="lbp-prevw" data-a><div class="lbp-prev"></div></div>
            <form class="lbp-form" novalidate data-a>
              <label class="ux-fld"><span>Sabor</span><select name="bolo">${CK.map((k, i) => `<option value="${i}">${k.n} · ${brl0(k.p)}/kg</option>`).join('')}</select></label>
              <div class="lbp-fs"><span class="lbp-l">Tamanho</span>${seg('sz', SZ.map(s => `${s[0]} kg<small>${s[1]}</small>`), sz, 'Tamanho do bolo')}</div>
              <div class="lbp-fs"><span class="lbp-l">Como prefere?</span>${seg('rt', ['Retirar na loja<small>grátis</small>', 'Entrega<small>+ R$ 12</small>'], rt, 'Retirada ou entrega')}</div>
              <label class="ux-fld"><span>Data</span><input name="data" type="date"></label>
              <label class="ux-fld"><span>Topper personalizado <small>(opcional, + R$ 15)</small></span><input name="topper" maxlength="22" placeholder="Feliz aniversário, Ana!" autocomplete="off"></label>
              <label class="ux-fld"><span>Seu nome</span><input name="nome" maxlength="30" autocomplete="off"></label>
            </form>
            <div class="lbp-wa" data-a><div class="lbp-wh"><span class="lbp-av">${ic('i-cake')}</span><div><b>Mari Doces</b><small>online</small></div></div><div class="lbp-chat"><p class="lbp-msg"></p></div></div>
            <div class="lbp-tot" data-a><span>Total</span><b></b></div>
            <button type="button" class="lbp-send" data-a>${ic('i-chat')}Enviar pelo WhatsApp</button></div>`,
          init(el, ctx) {
            const f = $('.lbp-form', el);
            unerr(f);
            f.addEventListener('submit', e => e.preventDefault());
            f.addEventListener('input', () => order(el));
            f.addEventListener('change', e => { if (e.target.name === 'bolo') { ck = +e.target.value; order(el); } });
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.g === 'sz' || b.dataset.g === 'rt') {
                if (b.dataset.g === 'sz') sz = +b.dataset.v; else rt = +b.dataset.v;
                pick($$(`[data-g="${b.dataset.g}"]`, el), b);
                order(el);
              } else if (b.classList.contains('lbp-send')) {
                const d = f.elements.data, nm = f.elements.nome, min = addDays(new Date(), 3);
                min.setHours(0, 0, 0, 0);
                if (!d.value || new Date(d.value + 'T12:00') < min) { shake(d); ctx.toast('Escolha uma data a partir de ' + dmy(min, { day: 'numeric', month: 'long' })); return; }
                if (!nm.value.trim()) { shake(nm); ctx.toast('Diga seu nome para a Mari'); return; }
                const chat = $('.lbp-chat', el);
                $$('.lbp-sent, .lbp-reply', chat).forEach(x => x.remove());
                const m = $('.lbp-msg', el);
                m.classList.add('sent');
                chat.insertAdjacentHTML('beforeend', `<span class="lbp-sent">${ic('i-check')}${ic('i-check')}Enviada</span>`);
                b.disabled = true;
                setTimeout(() => {
                  chat.insertAdjacentHTML('beforeend', `<p class="lbp-reply">Oba, ${esc(cap(nm.value.trim().split(/\s+/)[0]))}! Data reservada. Já te mando o Pix do sinal para confirmar.</p>`);
                  b.disabled = false;
                  ctx.toast('Na versão real, o botão abre o WhatsApp da loja com a mensagem pronta');
                }, reduce() ? 0 : 1100);
              }
            });
          },
          show(el, arg) {
            const f = $('.lbp-form', el), min = addDays(new Date(), 3);
            if (arg != null) ck = Math.max(0, Math.min(CK.length - 1, +arg));
            f.elements.bolo.value = ck;
            f.elements.data.min = iso(min);
            $('.lbp-msg', el).classList.remove('sent');
            $$('.lbp-sent, .lbp-reply', el).forEach(x => x.remove());
            order(el);
          }
        },
        local: {
          path: '/como-chegar', label: 'Como chegar',
          html: () => `<div class="lbp">${head('Como chegar', 'Loja e retirada de encomendas')}
            <div class="lbp-map" data-a>${map(PINK, 'RUA DAS HORTÊNSIAS', 'Mapa com a localização da Mari Doces')}</div>
            <div class="lbp-box" data-a><b>Mari Doces · ateliê</b><p>Rua das Hortênsias, 88 · Jardim das Flores</p><div class="lbp-btns"><button type="button" class="lbp-go" data-toast="Abriria a rota no Google Maps ou no Waze (demonstração)">${ic('i-pin')}Abrir rota</button><button type="button" class="lbp-go ghost" data-toast="Abriria a conversa no WhatsApp da Mari (demonstração)">${ic('i-chat')}WhatsApp</button></div></div>
            <div class="lbp-box lbp-hrs" data-a></div>
            <p class="lbp-tip" data-a>${ic('i-store')}Retirada no balcão. Tem vaga para encostar o carro na porta.</p></div>`,
          show(el) { $('.lbp-hrs', el).innerHTML = hours(H); }
        },
        kits: {
          path: '/kits', label: 'Kits para festas',
          html: () => `<div class="lbp">${head('Kits para festas', 'Bolo, docinhos e copinhos num pedido só')}
            <div class="lbp-kits" role="group" aria-label="Escolha o kit">${KT.map((k, i) => `<button type="button" class="lbp-kit${i === kt ? ' on' : ''}" data-kt="${i}" aria-pressed="${i === kt}" data-a>${k.tag ? `<em>${k.tag}</em>` : ''}<b>${k.n}</b><small>serve ${k.s} pessoas</small><ul>${k.f.map(x => `<li>${ic('i-check')}${x}</li>`).join('')}</ul><strong>${brl0(k.p)}</strong></button>`).join('')}</div>
            <div class="lbp-fs" data-a><span class="lbp-l">Escolha até 3 sabores de docinho</span><div class="lbp-chips wrap">${DOC.map((x, i) => `<button type="button" data-dc="${i}">${x}</button>`).join('')}</div></div>
            <div class="lbp-ks" data-a></div>
            <button type="button" class="lbp-send" data-kgo data-a>${ic('i-chat')}Encomendar este kit</button></div>`,
          init(el, ctx) {
            kit(el);
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.kt != null) { kt = +b.dataset.kt; pick($$('.lbp-kit', el), b); kit(el); }
              else if (b.dataset.dc != null) {
                const i = +b.dataset.dc;
                if (dc.has(i)) dc.delete(i);
                else if (dc.size >= 3) { restart(b, 'err'); ctx.toast('Até 3 sabores por kit. Tire um para escolher outro'); return; }
                else dc.add(i);
                kit(el);
              } else if (b.dataset.kgo != null) {
                if (!dc.size) { ctx.toast('Escolha pelo menos um sabor de docinho'); return; }
                ctx.toast(`${KT[kt].n} reservado! A Mari confirma pelo WhatsApp (demonstração)`);
              }
            });
          }
        },
        avaliacoes: {
          path: '/avaliacoes', label: 'Avaliações de clientes',
          html: () => `<div class="lbp">${head('Avaliações', 'O que os clientes dizem')}
            <div class="lbp-sum" data-a><div class="lbp-avg"></div><ul class="lbp-dist"></ul></div>
            <form class="lbp-rf" novalidate data-a><b>Deixe a sua avaliação</b><div class="lbp-pick" role="group" aria-label="Sua nota">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-rs="${n}" aria-label="${n} estrela${n > 1 ? 's' : ''}" aria-pressed="false">★</button>`).join('')}</div><input class="ux-in" name="nome" maxlength="30" placeholder="Seu nome" aria-label="Seu nome" autocomplete="off"><textarea class="ux-in" name="txt" rows="2" maxlength="200" placeholder="Como foi a sua experiência?" aria-label="Sua avaliação"></textarea><button type="submit" class="lbp-send">Publicar avaliação</button></form>
            <ul class="lbp-rvs">${RV.map(r => rvItem(r, true)).join('')}</ul></div>`,
          init(el, ctx) {
            const f = $('.lbp-rf', el);
            unerr(f);
            rate(el);
            const paint = n => $$('[data-rs]', el).forEach(b => { const on = +b.dataset.rs <= n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', +b.dataset.rs === n); });
            el.addEventListener('click', e => { const b = e.target.closest('[data-rs]'); if (b) { rs = +b.dataset.rs; paint(rs); } });
            el.addEventListener('pointerover', e => { const b = e.target.closest('[data-rs]'); if (b) paint(+b.dataset.rs); });
            $('.lbp-pick', el).addEventListener('pointerleave', () => paint(rs));
            f.addEventListener('submit', e => {
              e.preventDefault();
              const nm = f.elements.nome, tx = f.elements.txt;
              if (!rs) { restart($('.lbp-pick', el), 'err'); ctx.toast('Toque nas estrelas para dar a sua nota'); return; }
              if (!nm.value.trim()) return shake(nm);
              if (tx.value.trim().length < 4) return shake(tx);
              D[rs - 1]++;
              $('.lbp-rvs', el).insertAdjacentHTML('afterbegin', rvItem({ n: nm.value.trim(), r: rs, t: tx.value.trim(), d: 'agora mesmo' }, false).replace('class="lbp-rv"', 'class="lbp-rv new"'));
              rate(el);
              f.reset();
              rs = 0;
              paint(0);
              ctx.toast('Obrigada pela avaliação! Ela já aparece no topo');
            });
          }
        }
      }
    });
  })();

  /* ================= GATO: Bigode ================= */
  (() => {
    if (!view('gato')) return;
    const FT = [['Nome completo', 'Sir Bigode de Laranjeiras'], ['Idade', '4 anos (uns 32 em anos de gato)'], ['Raça', 'Vira-lata laranja, com muito orgulho'], ['Peso', '5,2 kg (ele jura que é pelo)'], ['Comida favorita', 'Sachê de salmão'], ['Maior inimigo', 'O aspirador de pó'], ['Hobby', 'Derrubar coisas da mesa'], ['Superpoder', 'Ouvir a lata de sachê de outro cômodo']];
    const BT = [['2022', 'Adotado numa feira', 'Era o menor da ninhada e o único que miou de volta.'], ['2023', 'Descobre as caixas de papelão', 'Nunca mais foi o mesmo.'], ['2024', 'Primeiro vaso derrubado', 'O primeiro de muitos. Ele não se arrepende.'], ['2025', 'Celebridade do prédio', 'O porteiro guarda petisco só para ele.'], ['2026', 'Ganha o próprio site', 'Feito pela SiteGuard Web, claro.']];
    const SL = [['Seg', 'Segunda', 14], ['Ter', 'Terça', 15], ['Qua', 'Quarta', 13], ['Qui', 'Quinta', 16], ['Sex', 'Sexta', 14], ['Sáb', 'Sábado', 17], ['Dom', 'Domingo', 18]];
    const SPOT = [['Sofá da sala', 38], ['Caixa de papelão', 31], ['Teclado do notebook', 19], ['Em cima da geladeira', 12]];
    const WAKE = ['Ele abriu um olho… e fechou de novo.', 'Uma orelha se mexeu. Só isso.', 'Ele se espreguiçou e virou para o outro lado.', 'Fez “mrrr” sem abrir os olhos. Isso foi um não.', 'Acordou! Mudou de lugar… e dormiu de novo.'];
    const PLACES = ['no sofá', 'na caixa de papelão'];
    const WALL = [['Tia Neide', 'Esse gato é o neto que eu pedi a Deus.'], ['Lucas, do 302', 'Ele derrubou meu vaso também. Valeu a pena.'], ['Bia', 'Ronrona mais alto que o meu ventilador!']];
    const LV = ['Fã', 'Superfã', 'Petisqueiro oficial'];
    const td = (new Date().getDay() + 6) % 7, avgH = SL.reduce((a, x) => a + x[2], 0) / SL.length;
    let wk = 0, pl = 0, since = Date.now() - 72 * 60000, voted = -1, lv = 0, nCard = 1247, sT = 0;
    const ago = () => { const m = Math.max(0, Math.round((Date.now() - since) / 60000)); return m < 1 ? 'agora mesmo' : m < 60 ? `há ${m} min` : `há ${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}min`; };
    const fmtH = n => n.toLocaleString(LOC, { maximumFractionDigits: 1 });
    function votes(el) {
      const box = $('.ctp-vote', el), tot = SPOT.reduce((a, x) => a + x[1], 0);
      if (voted < 0) {
        box.innerHTML = `<div class="ctp-opts">${SPOT.map((s, i) => `<button type="button" data-vt="${i}">${s[0]}</button>`).join('')}</div>`;
        return;
      }
      box.innerHTML = `<ul class="ctp-res">${SPOT.map((s, i) => { const pc = Math.round(s[1] / tot * 100); return `<li class="${i === voted ? 'me' : ''}"><span>${s[0]}${i === voted ? ' <em>seu voto</em>' : ''}</span><i><b style="width:${pc}%"></b></i><strong>${pc}%</strong></li>`; }).join('')}</ul><p class="ctp-thx">Obrigado pelo voto! Ele não liga, mas a gente sim.</p>`;
    }
    function card(el, pop) {
      const nm = $('.ctp-gf input', el).value.trim() || 'Seu nome aqui', c = $('.ctp-card', el);
      $('.ctp-cn', el).textContent = nm;
      $('.ctp-cl', el).textContent = LV[lv];
      $('.ctp-cnum', el).textContent = 'Nº ' + nCard;
      c.dataset.lv = lv;
      if (pop && !reduce()) restart(c, 'ctp-pop');
    }
    const wallItem = (n, t, a) => `<li${a ? ' data-a' : ' class="new"'}><b>${esc(n)}</b><p>${esc(t)}</p></li>`;

    M.pages('gato', {
      pages: {
        biografia: {
          path: '/biografia', label: 'Biografia do Bigode',
          html: () => `<div class="ctp"><div class="ctp-top" data-a><h3>Biografia</h3><p>A vida e a obra de um gato muito ocupado (dormindo).</p></div>
            <div class="ctp-bio"><section class="ctp-ficha" data-a><div class="ctp-fh"><span>${ic('i-paw')}</span><div><b>Ficha técnica</b><small>Documento oficialíssimo</small></div></div><dl>${FT.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></section>
            <ol class="ctp-tl">${BT.map(x => `<li data-a><b>${x[0]}</b><div><h4>${x[1]}</h4><p>${x[2]}</p></div></li>`).join('')}</ol></div></div>`
        },
        sonecas: {
          path: '/sonecas', label: 'Sonecas',
          html: () => `<div class="ctp"><div class="ctp-top" data-a><h3>Central de sonecas</h3><p>Monitoramento em tempo real do esporte favorito do Bigode.</p></div>
            <div class="ctp-sg">
              <section class="ctp-box ctp-chart" data-a><div class="ctp-ch"><b>Horas de soneca por dia</b><small>esta semana · média de ${fmtH(avgH)} h</small></div>
                <div class="ctp-plot" data-noswipe><div class="ctp-grid" aria-hidden="true">${[18, 12, 6, 0].map(h => `<span><small>${h} h</small></span>`).join('')}</div>
                <div class="ctp-bars">${SL.map((x, i) => `<button type="button" class="ctp-bar${i === td ? ' today' : ''}" style="--v:${(x[2] / 18).toFixed(3)};--i:${i}" aria-label="${x[1]}: ${x[2]} horas de soneca"><i></i><em>${x[2]} h</em><small>${x[0]}</small></button>`).join('')}</div></div>
                <p class="ctp-rec">${ic('i-award')}Recorde da semana: <b>18 h no domingo</b>. Ninguém ficou surpreso.</p></section>
              <div class="ctp-side">
                <section class="ctp-box ctp-now" data-a><p class="ctp-z" aria-hidden="true"><span>z</span><span>z</span><span>z</span></p><b class="ctp-st"></b><small class="ctp-since"></small><button type="button" class="ct-btn ctp-wake" data-wake>${ic('i-bell')}Tentar acordar</button><p class="ctp-wr" aria-live="polite"></p></section>
                <section class="ctp-box" data-a><b>Lugar favorito para dormir?</b><small class="ctp-sub">Vote e veja o resultado</small><div class="ctp-vote"></div></section>
              </div>
            </div></div>`,
          init(el, ctx) {
            votes(el);
            el.addEventListener('click', e => {
              const v = e.target.closest('[data-vt]'), w = e.target.closest('[data-wake]');
              if (v) { voted = +v.dataset.vt; SPOT[voted][1]++; votes(el); focus($('.ctp-vote', el)); }
              else if (w) {
                const r = $('.ctp-wr', el);
                r.textContent = WAKE[wk % WAKE.length];
                if (!reduce()) restart(r, 'pop');
                if (wk % WAKE.length === WAKE.length - 1) { pl = (pl + 1) % PLACES.length; since = Date.now(); now(el); ctx.toast('Ele já voltou a dormir. Missão impossível!'); }
                wk++;
              }
            });
          },
          show(el) { now(el); clearInterval(sT); sT = setInterval(() => now(el), 30000); },
          hide() { clearInterval(sT); sT = 0; }
        },
        fas: {
          path: '/fa-clube', label: 'Fã-clube',
          html: () => `<div class="ctp"><div class="ctp-top" data-a><h3>Fã-clube oficial</h3><p>Faça sua carteirinha e deixe um recado para o Bigode.</p></div>
            <div class="ctp-fg">
              <section class="ctp-box" data-a><b>Sua carteirinha</b>
                <div class="ctp-card" data-lv="0"><div class="ctp-ct"><span>${ic('i-paw')}</span><div><small>Fã-clube oficial do</small><b>Bigode</b></div><em class="ctp-cnum"></em></div><p class="ctp-cn"></p><div class="ctp-cb"><span class="ctp-cl"></span><small>membro desde ${dmy(new Date(), { month: 'short', year: 'numeric' })}</small><i aria-hidden="true">${ic('i-paw')}</i></div></div>
                <form class="ctp-gf" novalidate><input class="ux-in" maxlength="24" placeholder="Seu nome" aria-label="Nome na carteirinha" autocomplete="off">${seg('lv', LV, lv, 'Nível de fã')}<button type="submit" class="ct-btn">${ic('i-award')}Emitir carteirinha</button></form>
              </section>
              <section class="ctp-box" data-a><b>Mural de recados</b>
                <form class="ctp-wf" novalidate><input class="ux-in" name="nome" maxlength="20" placeholder="Seu nome" aria-label="Seu nome" autocomplete="off"><input class="ux-in" name="txt" maxlength="90" placeholder="Seu recado para o Bigode" aria-label="Seu recado" autocomplete="off"><button type="submit" aria-label="Publicar recado">${ic('i-send')}</button></form>
                <ul class="ctp-wall">${WALL.map(x => wallItem(x[0], x[1], true)).join('')}</ul>
              </section>
            </div></div>`,
          init(el, ctx) {
            const g = $('.ctp-gf', el), w = $('.ctp-wf', el);
            unerr(el);
            card(el, false);
            $('input', g).addEventListener('input', () => card(el, false));
            el.addEventListener('click', e => { const b = e.target.closest('[data-g="lv"]'); if (b) { lv = +b.dataset.v; pick($$('[data-g="lv"]', el), b); card(el, true); } });
            g.addEventListener('submit', e => {
              e.preventDefault();
              const i = $('input', g);
              if (!i.value.trim()) return shake(i);
              nCard++;
              card(el, true);
              ctx.toast('Carteirinha emitida! Na versão real, dá para baixar e compartilhar');
            });
            w.addEventListener('submit', e => {
              e.preventDefault();
              const n = w.elements.nome, t = w.elements.txt;
              if (!n.value.trim()) return shake(n);
              if (!t.value.trim()) return shake(t);
              $('.ctp-wall', el).insertAdjacentHTML('afterbegin', wallItem(n.value.trim(), t.value.trim(), false));
              t.value = '';
              ctx.toast('Recado publicado! O Bigode leu e foi dormir');
            });
          }
        }
      },
      leave() { clearInterval(sT); sT = 0; }
    });
    function now(el) {
      $('.ctp-st', el).textContent = 'Dormindo ' + PLACES[pl];
      $('.ctp-since', el).textContent = ago();
    }
  })();

  /* ================= SUA VEZ: prévia com o nome do visitante ================= */
  (() => {
    const S = X.suaVez;
    if (!S || !view('sua-vez')) return;
    /* this preview is part of the pitch, so it follows the visitor's language (i18n.js) */
    const I = window.I18N, L = I ? I.t : s => s, F = I ? I.fmt : (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);
    const money = n => !I || I.lang === 'pt' ? brl(n) : n.toLocaleString(I.lang === 'es' ? 'es-419' : 'en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' });
    const IT = [
      { h: 'Nossos produtos', p: 'Escolha, pague com Pix ou cartão e receba em casa.', b: 'Adicionar', ok: 'No site de verdade, isso vai direto para o carrinho', items: [['Kit presente', 'Embalagem especial inclusa', 129.9, 'i-gift'], ['Mais vendido', 'O favorito dos clientes', 89.9, 'i-star'], ['Lançamento', 'Acabou de chegar', 99.9, 'i-sparkle'], ['Edição limitada', 'Poucas unidades', 149.9, 'i-award']] },
      { h: 'Cardápio', p: 'Peça em poucos toques e acompanhe a entrega.', b: 'Pedir', ok: 'No site de verdade, isso entra no pedido', items: [['Combo da casa', 'Prato, bebida e sobremesa', 49.9, 'i-pizza'], ['Prato do dia', 'Feito na hora', 32.9, 'i-flame'], ['Porção para dividir', 'Serve 2 a 3 pessoas', 44.9, 'i-users'], ['Sobremesa', 'Para fechar com chave de ouro', 16.9, 'i-cake']] },
      { h: 'Serviços', p: 'Escolha o serviço e marque seu horário na hora.', b: 'Agendar', ok: 'No site de verdade, isso abre a agenda com os horários livres', items: [['Atendimento completo', '1 hora', 120, 'i-calendar'], ['Sessão rápida', '30 minutos', 70, 'i-clock'], ['Primeira visita', '45 minutos', 90, 'i-chat'], ['Pacote mensal', '4 sessões', 399, 'i-award']] },
      { h: 'Trabalhos', p: 'Uma seleção dos projetos mais recentes.', gal: [['Projeto Aurora', 'Identidade visual'], ['Casa Jardim', 'Fotografia'], ['Revista Norte', 'Editorial'], ['Café Bonito', 'Marca'], ['Festival Sol', 'Cartazes'], ['Ateliê Pano', 'Site']] },
      { h: 'Aulas', p: 'Assista no seu ritmo, no celular ou no computador.', mods: [['Boas-vindas', 3, 1], ['Primeiros passos', 6, .5], ['Na prática', 8, 0], ['Projeto final', 4, 0]] },
      { h: 'Sobre', p: 'Do jeitinho que você imaginou, feito sob medida.', about: [['i-sparkle', 'Feito sob medida', 'Cada detalhe pensado para o seu público.'], ['i-chat', 'Atendimento próximo', 'Fale direto com quem faz, sem robô.'], ['i-shield', 'Segurança inclusa', 'Site protegido desde o primeiro dia.']] }
    ].map(t => ({
      ...t, h: L(t.h), p: L(t.p), b: t.b && L(t.b), ok: t.ok && L(t.ok),
      items: t.items && t.items.map(x => [L(x[0]), L(x[1]), x[2], x[3]]),
      gal: t.gal && t.gal.map(x => [L(x[0]), L(x[1])]),
      mods: t.mods && t.mods.map(x => [L(x[0]), x[1], x[2]]),
      about: t.about && t.about.map(x => [x[0], L(x[1]), L(x[2])])
    }));
    const RIB = L('Prévia ilustrativa · o seu fica ainda melhor');
    let itEl = null, ctEl = null;
    const top = (kick, h, p, a) => `<div class="bdp-top"${a}><p class="bdp-kick">${kick}</p><h3>${h}</h3><p>${p}</p></div>`;
    function items(anim) {
      const s = S.state(), t = IT[s.ti], a = anim ? ' data-a' : '', nm = esc(s.name);
      let body;
      if (t.items) body = `<div class="bdp-grid">${t.items.map((x, i) => `<article class="bdp-it"${a}><i>${ic(x[3])}</i><b>${x[0]}</b><small>${x[1]}</small><div><strong>${money(x[2])}</strong><button type="button" data-bi="${i}">${t.b}</button></div></article>`).join('')}</div>`;
      else if (t.gal) body = `<div class="bdp-gal">${t.gal.map((x, i) => `<button type="button" class="bdp-ph" style="--k:${i}"${a} data-toast="${esc(F('No site de verdade, abre o projeto “{x}” com todas as fotos', { x: x[0] }))}"><span><b>${x[0]}</b><small>${x[1]}</small></span></button>`).join('')}</div>`;
      else if (t.mods) body = `<ol class="bdp-mods">${t.mods.map((x, i) => `<li${a}><i>${i + 1}</i><div><b>${x[0]}</b><small>${F('{n} aulas', { n: x[1] })}${x[2] >= 1 ? L(' · concluído') : x[2] ? L(' · em andamento') : ''}</small><span class="bdp-pb"><em style="width:${x[2] * 100}%"></em></span></div><button type="button" data-toast="${esc(L('No site de verdade, abre o player na aula certa'))}">${ic('i-play')}${x[2] >= 1 ? L('Rever') : L('Assistir')}</button></li>`).join('')}</ol>`;
      else body = `<div class="bdp-ab"${a}><p>${F('A <b>{nm}</b> nasceu de uma ideia simples: fazer bem feito e atender de perto. Aqui você encontra tudo sobre o nosso trabalho e fala com a gente em um clique.', { nm })}</p></div><div class="bdp-vals">${t.about.map(x => `<div${a}>${ic(x[0])}<b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div>`;
      itEl.innerHTML = `<div class="bdp">${top(nm, t.h, t.p, a)}${body}<p class="bd-rib">${RIB}</p></div>`;
    }
    function contact() {
      const s = S.state(), sl = S.slug(s.name === L('Seu Negócio') ? '' : s.name), tld = I ? I.tld : '.com.br';
      $('.bdp-kick', ctEl).textContent = s.name;
      $('.bdp-cards', ctEl).innerHTML = [['i-chat', 'WhatsApp', L('Resposta em poucos minutos')], ['i-mail', L('E-mail'), `${L('contato')}@${sl}${tld}`], ['i-camera', 'Instagram', '@' + sl], ['i-clock', L('Horário'), L('Seg a sex, 9h às 18h')]].map(x => `<div>${ic(x[0])}<span><b>${x[1]}</b><small>${esc(x[2])}</small></span></div>`).join('');
    }
    S.onPaint = () => {
      const c = M.nav.cur('sua-vez');
      if (c === 'itens' && itEl) items(false);
      if (c === 'contato' && ctEl) contact();
    };
    M.pages('sua-vez', {
      pages: {
        itens: {
          path: () => '/' + ux.slug(S.state().t.nav), nav: 'itens', label: L('Página interna'),
          init(el, ctx) {
            itEl = el;
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-bi]');
              if (!b) return;
              const t = IT[S.state().ti];
              b.classList.add('on');
              b.innerHTML = ic('i-check') + t.b;
              ctx.toast(t.ok + L(' (prévia)'));
            });
          },
          show() { items(true); }
        },
        contato: {
          path: '/' + L('contato'), label: L('Contato'),
          html: () => `<div class="bdp">${top('', L('Fale com a gente'), L('A gente responde rapidinho, em horário comercial.'), ' data-a')}
            <div class="bdp-cg"><div class="bdp-cards" data-a></div>
            <form class="bdp-form" novalidate data-a><label class="ux-fld"><span>${L('Seu nome')}</span><input name="nome" maxlength="40" autocomplete="off"></label><label class="ux-fld"><span>${L('Mensagem')}</span><textarea name="msg" rows="4" maxlength="300" placeholder="${esc(L('Oi! Gostaria de saber mais sobre…'))}"></textarea></label><button type="submit" class="bdp-send">${ic('i-send')}${L('Enviar mensagem')}</button><p class="bdp-ok" role="status" hidden></p></form></div>
            <p class="bd-rib">${RIB}</p></div>`,
          init(el, ctx) {
            ctEl = el;
            const f = $('.bdp-form', el);
            unerr(f);
            f.addEventListener('submit', e => {
              e.preventDefault();
              const n = f.elements.nome, m = f.elements.msg;
              if (!n.value.trim()) return shake(n);
              if (m.value.trim().length < 3) return shake(m);
              const ok = $('.bdp-ok', f);
              ok.innerHTML = ic('i-check') + F('Mensagem enviada, {n}! No seu site, ela chega direto no seu WhatsApp ou e-mail.', { n: esc(cap(n.value.trim().split(/\s+/)[0])) });
              ok.hidden = false;
              if (!reduce()) restart(ok, 'pop');
              f.reset();
              ctx.toast(L('Prévia: nenhuma mensagem foi enviada de verdade'));
            });
          },
          show(el) { contact(); $('.bdp-ok', el).hidden = true; }
        }
      }
    });
  })();
})();
