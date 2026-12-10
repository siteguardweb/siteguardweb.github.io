/* Inner pages of the mini-sites (part 2: vídeos, arquivos and sistema). Fictional demo data only. */
(() => {
  'use strict';
  const M = window.M, X = M.x, ux = M.ux;
  const { $, $$, brl, brl0, num, esc, ic, restart, focus, prng, pick, vtoast } = M.u;
  const ago = t => {
    const s = (Date.now() - t) / 1000;
    if (s < 45) return 'agora mesmo';
    if (s < 3600) return `há ${Math.max(1, Math.round(s / 60))} min`;
    if (s < 86400) return `há ${Math.round(s / 3600)} h`;
    const d = Math.round(s / 86400);
    return d === 1 ? 'ontem' : `há ${d} dias`;
  };

  /* ================= VÍDEOS: Pipoca Play ================= */
  (() => {
    const V = X.videos;
    if (!V) return;
    const C = [
      { id: 'mares', t: 'Mares do Sul', ty: 's', g: 'Natureza', y: 2025, age: 'L', r: '9,1', ep: 390, k: ['#0d3b66', '#3fa7b8', '#e8f7ff', '#11607a', '#0b4459', '#062b3a'], d: 'Recifes, baleias e ilhas do litoral brasileiro, filmados ao longo de dois anos.', se: [['Ondas', 'Maré alta', 'Recife vivo', 'As jubartes', 'Ilhas perdidas', 'Mangue'], ['Profundezas', 'Noite no mar', 'Correntes', 'Os golfinhos']] },
      { id: 'cozinha', t: 'Cozinha de Vó', ty: 's', g: 'Culinária', y: 2024, age: 'L', r: '9,4', ep: 525, k: ['#3c7d5a', '#b9e3b0', '#fff8d6', '#3f7d4f', '#2c5e3a', '#1c3f27'], d: 'Receitas de família ensinadas por avós de todo o Brasil, com muita história e afeto.', se: [['Pão de queijo', 'Feijoada', 'Bolo de fubá', 'Moqueca'], ['Cuscuz', 'Galinhada', 'Pudim', 'Tapioca', 'Baião de dois'], ['Arroz-doce', 'Quindim', 'Pamonha', 'Vatapá', 'Torta de frango', 'Pé de moleque', 'Doce de leite']] },
      { id: 'turno', t: 'Turno da Noite', ty: 's', g: 'Suspense', y: 2026, age: '14', r: '8,7', ep: 2700, k: ['#10142e', '#3b3f7a', '#d9e1ff', '#262a55', '#181b3c', '#0b0d22'], d: 'Uma enfermeira descobre que algo estranho acontece no hospital toda madrugada, às 3h17.', se: [['Plantão', '3h17', 'O paciente do quarto 9', 'Apagão', 'A verdade']] },
      { id: 'gigantes', t: 'Pequenos Gigantes', ty: 's', g: 'Infantil', y: 2026, age: 'L', r: '9,0', ep: 660, k: ['#ffb84d', '#ffe8a3', '#fffbe6', '#7cb342', '#558b2f', '#33691e'], d: 'Formigas, abelhas e joaninhas vivem grandes aventuras num quintal enorme.', se: [['O formigueiro', 'Chuva!', 'A colmeia', 'Joaninha perdida', 'Festa no jardim', 'O grande salto']] },
      { id: 'horizonte', t: 'Além do Horizonte', ty: 'f', g: 'Documentário', y: 2026, age: 'L', r: '8,9', dur: 5880, k: ['#ff9a62', '#ffd29a', '#fff3c4', '#9b4f7a', '#5e2f63', '#2d1a3d'], d: 'Três amigos atravessam a América do Sul de bicicleta, do Atacama à Patagônia.', cast: ['Júlia Rocha', 'Tiago Lins', 'Ana Melo'] },
      { id: 'verao', t: 'O Último Verão', ty: 'f', g: 'Drama', y: 2025, age: '12', r: '8,4', dur: 6720, k: ['#f28f3b', '#ffd5a5', '#fff4e0', '#c8553d', '#8c2f39', '#461220'], d: 'Antes de se mudar para outro país, Lia passa um último verão na casa de praia da avó.', cast: ['Clara Duarte', 'Helena Prado', 'Rafael Nunes', 'Dona Zezé'] },
      { id: 'cometa', t: 'Rota do Cometa', ty: 'f', g: 'Ficção científica', y: 2026, age: '12', r: '8,8', dur: 7500, k: ['#090a1f', '#2e1b5b', '#b9a7ff', '#3d2b7a', '#24164d', '#120b2b'], d: 'Uma tripulação brasileira tenta desviar um cometa com uma nave montada às pressas.', cast: ['Bruno Teles', 'Iara Fontes', 'Caio Moura'] },
      { id: 'casorio', t: 'Tudo Errado no Casório', ty: 'f', g: 'Comédia', y: 2024, age: '10', r: '8,1', dur: 6060, k: ['#ff7eb3', '#ffd1e3', '#fff0f6', '#d65d8a', '#a83c68', '#6b1e42'], d: 'Um padrinho atrapalhado tem 24 horas para encontrar as alianças que perdeu.', cast: ['Pedro Alves', 'Nina Castro', 'Gui Ramos', 'Lu Vieira'] },
      { id: 'violao', t: 'Violão do Zero', ty: 'c', g: 'Música', y: 2026, age: 'L', r: '9,6', ls: 310, lv: 'Iniciante', prof: 'Prof. Caio Andrade', done: 3, k: ['#3a1f5c', '#c86fb5', '#ffe1f3', '#6a3585', '#47225f', '#2a143f'], d: 'Do primeiro acorde à primeira música completa, no seu ritmo.', les: ['Conhecendo o violão', 'Afinação sem mistério', 'Postura e mão direita', 'Acordes básicos', 'Trocando de acorde', 'Ritmo de pop', 'Sua primeira música', 'Pestana sem dor', 'Dedilhado simples', 'Tocando com metrônomo', 'Repertório da roda', 'Projeto final'] },
      { id: 'foto', t: 'Fotografia com Celular', ty: 'c', g: 'Criatividade', y: 2025, age: 'L', r: '9,3', ls: 420, lv: 'Todos os níveis', prof: 'Profa. Lúcia Prado', done: 0, k: ['#1f4e5f', '#7fc8d6', '#f2fbff', '#2d6e7e', '#1d4f5c', '#0f2f38'], d: 'Fotos com cara de profissional usando o celular que você já tem.', les: ['Luz natural', 'Composição', 'Retratos', 'Comida e produtos', 'Edição no app', 'Fotos à noite', 'Vídeos curtos', 'Seu portfólio'] },
      { id: 'confeitaria', t: 'Confeitaria para Vender', ty: 'c', g: 'Negócios', y: 2026, age: 'L', r: '9,5', ls: 480, lv: 'Iniciante', prof: 'Mari, da Mari Doces', done: 0, k: ['#8e3b5f', '#f7b7c8', '#fff3f6', '#c45b82', '#94385d', '#5e1f3b'], d: 'Bolos e doces que vendem, com preço certo e embalagem bonita.', les: ['Massas básicas', 'Recheios que não desandam', 'Cobertura lisa', 'Brigadeiro gourmet', 'Precificação', 'Fotos que vendem', 'Embalagens', 'Atendimento pelo WhatsApp', 'Encomendas grandes', 'Seu cardápio'] },
      { id: 'planilhas', t: 'Planilhas sem Medo', ty: 'c', g: 'Produtividade', y: 2025, age: 'L', r: '9,2', ls: 360, lv: 'Iniciante', prof: 'Prof. Rui Barros', done: 0, k: ['#0f5132', '#7dd3a8', '#eafff4', '#198754', '#146c43', '#0a3622'], d: 'Organize as contas da casa e do negócio em planilhas simples.', les: ['Primeiros passos', 'Fórmulas básicas', 'Somas e médias', 'Controle de gastos', 'Gráficos', 'Filtros', 'Fluxo de caixa', 'Estoque simples', 'Painel do mês'] }
    ];
    const TY = { s: 'Série', f: 'Filme', c: 'Curso' }, PAGE = { s: 'series', f: 'filmes', c: 'cursos' };
    const NOTI = [['cozinha', 'Episódio novo em Cozinha de Vó', 'Temporada 3 · Doce de leite', 'há 2 h'], ['violao', 'Aula liberada: Trocando de acorde', 'Violão do Zero · continue de onde parou', 'ontem'], ['turno', 'Estreia: Turno da Noite', 'Série nova de suspense, 5 episódios', 'há 3 dias']];
    const KK = ['k1', 'k2', 'sun', 'h1', 'h2', 'h3'];
    const byId = id => C.find(c => c.id === id) || C[0];
    const vars = c => KK.map((k, i) => `--${k}:${c.k[i]}`).join(';');
    const mins = s => Math.round(s / 60);
    const hmin = s => { const m = mins(s); return m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}` : m + ' min'; };
    const extra = c => c.ty === 's' ? `${c.se.length} temporada${c.se.length > 1 ? 's' : ''}` : c.ty === 'f' ? hmin(c.dur) : `${c.les.length} aulas`;
    const meta = c => `<span class="vc-r">★ ${c.r}</span><span>${c.y}</span><span>${c.g}</span>${c.ty === 'c' ? `<span>${c.lv}</span>` : `<em class="vc-age a${c.age}">${c.age}</em>`}<span>${extra(c)}</span>`;
    const liked = new Set();
    let v;

    const poster = c => `<button class="vc-post" type="button" data-to="titulo" data-arg="${c.id}"><span class="vc-art" style="${vars(c)}">${c.ty === 'c' && c.done ? `<i class="vc-pgb" style="--v:${c.done / c.les.length}"></i>` : ''}${V.mine.has(c.t) ? `<em class="vc-saved" title="Na minha lista">${ic('i-check')}</em>` : ''}</span><b>${c.t}</b><small>${c.g} · ${c.ty === 'c' ? (c.done ? `${c.done} de ${c.les.length} aulas` : c.lv) : c.y}</small></button>`;
    const FILT = {
      s: [['Todos', () => true], ['Lançamentos', c => c.y >= 2026], ['Mais bem avaliadas', c => parseFloat(c.r.replace(',', '.')) >= 9], ['Para toda a família', c => c.age === 'L']],
      f: [['Todos', () => true], ['Lançamentos', c => c.y >= 2026], ['Mais bem avaliados', c => parseFloat(c.r.replace(',', '.')) >= 8.8], ['Para toda a família', c => c.age === 'L']],
      c: [['Todos', () => true], ['Em andamento', c => c.done > 0], ['Para iniciantes', c => c.lv === 'Iniciante'], ['Mais bem avaliados', c => parseFloat(c.r.replace(',', '.')) >= 9.4]]
    };
    function catalog(ty) {
      const L = C.filter(c => c.ty === ty), f = L[0];
      return {
        path: '/' + PAGE[ty], label: TY[ty] + 's',
        html: () => `<section class="vc-hero vc-art" style="${vars(f)}" data-a><div class="vc-hi"><p class="vc-kick">${ty === 'c' ? 'Curso em destaque' : TY[ty] + ' em destaque'}</p><h3>${f.t}</h3><p class="vc-meta">${meta(f)}</p><p class="vc-desc">${f.d}</p><div class="vc-btns"><button class="vc-play" type="button" data-play="${f.id}">${ic('i-play')}${ty === 'c' ? 'Continuar curso' : 'Assistir'}</button><button class="vc-ghost" type="button" data-to="titulo" data-arg="${f.id}">${ic('i-eye')}Mais detalhes</button></div></div></section>
          <div class="vc-chips" data-a role="group" aria-label="Filtrar">${FILT[ty].map((x, i) => `<button type="button" data-fi="${i}" class="${i ? '' : 'on'}" aria-pressed="${!i}">${x[0]}</button>`).join('')}</div>
          <div class="vc-grid" data-a></div>`,
        show(el) { grid(el, ty); },
        init(el) {
          el.addEventListener('click', e => {
            const b = e.target.closest('button');
            if (!b) return;
            if (b.dataset.fi) { pick($$('.vc-chips button', el), b); el._fi = +b.dataset.fi; grid(el, ty); }
          });
        }
      };
    }
    function grid(el, ty) {
      const L = C.filter(c => c.ty === ty).filter(FILT[ty][el._fi || 0][1]), g = $('.vc-grid', el);
      g.innerHTML = L.length ? L.map(poster).join('') : `<p class="vc-none">Nada por aqui com esse filtro. Que tal ver todos?</p>`;
    }
    function play(c, a, b) {
      const base = { b: c.t, t: c.t, k1: c.k[0], k2: c.k[1], sun: c.k[2], h1: c.k[3], h2: c.k[4], h3: c.k[5] };
      let e;
      if (c.ty === 's') e = Object.assign(base, { id: `${c.id}:${a}:${b}`, m: `Temporada ${a + 1} · Episódio ${b + 1} · ${c.se[a][b]}`, s: `T${a + 1} · Ep. ${b + 1} · ${c.g}`, d: c.ep });
      else if (c.ty === 'f') e = Object.assign(base, { id: c.id, m: `Filme · ${c.g} · ${c.y}`, s: `Filme · ${c.g}`, d: c.dur });
      else {
        const l = a == null ? Math.min(c.done, c.les.length - 1) : a;
        if (l >= c.done && l < c.les.length) c.done = l + 1;
        e = Object.assign(base, { id: `${c.id}:${l}`, m: `Curso · Aula ${l + 1} · ${c.les[l]}`, s: `Curso · Aula ${l + 1}`, d: c.ls });
      }
      M.nav.go('videos', 'home');
      V.load(e);
      vtoast(v, 'Reproduzindo: ' + e.m);
    }
    const playFirst = c => c.ty === 's' ? play(c, 0, 0) : play(c);

    function titulo(el, id) {
      const c = byId(id), on = V.mine.has(c.t), lk = liked.has(c.id);
      let body = '';
      if (c.ty === 's') {
        body = `<div class="vt-sea" role="tablist" aria-label="Temporadas">${c.se.map((_, i) => `<button type="button" role="tab" data-sea="${i}" aria-selected="${!i}" class="${i ? '' : 'on'}">Temporada ${i + 1}</button>`).join('')}</div><ol class="vt-eps"></ol>`;
      } else if (c.ty === 'f') {
        const rel = C.filter(x => x.id !== c.id && x.ty !== 'c').slice(0, 4);
        body = `<section class="vt-sec"><h4>Elenco</h4><div class="vt-cast">${c.cast.map((p, i) => `<span><i style="--h:${(i * 77 + c.y) % 360}">${p.split(' ').map(w => w[0]).join('').slice(0, 2)}</i>${p}</span>`).join('')}</div></section><section class="vt-sec"><h4>Mais como este</h4><div class="vc-grid">${rel.map(poster).join('')}</div></section>`;
      } else {
        const n = c.les.length;
        body = `<div class="vt-prog"><div><b>${c.done} de ${n} aulas concluídas</b><i style="--v:${c.done / n}"></i></div><span>${Math.round(c.done / n * 100)}%</span></div>
          <ol class="vt-les">${c.les.map((l, i) => `<li><button type="button" data-les="${i}" class="${i < c.done ? 'ok' : i === c.done ? 'next' : ''}"><i>${i < c.done ? ic('i-check') : i + 1}</i><span><b>${l}</b><small>${mins(c.ls) + (i % 3) * 2} min${i === c.done ? ' · próxima aula' : ''}</small></span>${ic('i-play')}</button></li>`).join('')}</ol>
          <div class="vt-cert${c.done >= n ? ' on' : ''}">${ic('i-award')}<div><b>${c.done >= n ? 'Certificado liberado!' : 'Certificado de conclusão'}</b><small>${c.done >= n ? `Parabéns! ${c.t} · ${c.les.length * mins(c.ls) / 60 | 0} horas · emitido em ${ux.dmy(new Date(), { day: 'numeric', month: 'long', year: 'numeric' })}` : `Conclua as ${n} aulas para liberar. Faltam ${n - c.done}.`}</small></div><button type="button" class="vc-ghost" data-cert>${c.done >= n ? ic('i-download') + 'Baixar PDF' : 'Simular conclusão'}</button></div>`;
      }
      el.innerHTML = `<div class="vt-hero vc-art" style="${vars(c)}" data-a><button class="vt-back" type="button" data-back aria-label="Voltar">${ic('i-chev-l')}</button><div class="vc-hi"><p class="vc-kick">${TY[c.ty]}${c.ty === 'c' ? ' · ' + c.prof : ''}</p><h3>${c.t}</h3><p class="vc-meta">${meta(c)}</p><p class="vc-desc">${c.d}</p>
        <div class="vc-btns"><button class="vc-play" type="button" data-play="${c.id}">${ic('i-play')}${c.ty === 'c' ? (c.done ? `Continuar: aula ${Math.min(c.done + 1, c.les.length)}` : 'Começar curso') : c.ty === 's' ? 'Assistir T1 · Ep. 1' : 'Assistir filme'}</button><button class="vc-ghost vt-mine${on ? ' on' : ''}" type="button" aria-pressed="${on}">${ic(on ? 'i-check' : 'i-plus')}<span>${on ? 'Na minha lista' : 'Minha lista'}</span></button><button class="vc-ghost vt-like${lk ? ' on' : ''}" type="button" aria-pressed="${lk}" aria-label="Curtir">${ic('i-heart')}</button></div></div></div>
        <div class="vt-body" data-a>${body}</div>`;
      if (c.ty === 's') eps(el, c, 0);
    }
    function eps(el, c, s) {
      $('.vt-eps', el).innerHTML = c.se[s].map((n, i) => `<li><button type="button" data-ep="${s}:${i}"><span class="vt-th vc-art" style="${vars(c)}"><em>${mins(c.ep) + (i % 3)} min</em>${ic('i-play')}</span><span class="vt-et"><b>${i + 1}. ${n}</b><small>${c.g} · Temporada ${s + 1}</small></span></button></li>`).join('');
    }
    function lista(el) {
      const L = C.filter(c => V.mine.has(c.t));
      el.innerHTML = `<div class="vl-head" data-a><h3>Minha lista</h3><p>${L.length ? `${L.length} título${L.length > 1 ? 's' : ''} para ver quando quiser` : 'Salve títulos para assistir depois'}</p></div>` +
        (L.length ? `<div class="vc-grid" data-a>${L.map(c => `<div class="vl-it">${poster(c)}<button class="vl-x" type="button" data-rm="${c.id}" aria-label="Tirar ${esc(c.t)} da lista">${ic('i-x')}</button></div>`).join('')}</div>`
          : ux.empty('i-plus', 'Sua lista está vazia', 'Toque em “Minha lista” em qualquer série, filme ou curso para guardar aqui.', '<button class="vc-play" type="button" data-to="series">Explorar séries</button>'));
      M.u.stagger(el);
    }
    function count() {
      const b = $('#vdCnt', v), n = V.mine.size;
      b.textContent = n;
      b.hidden = !n;
      if (n) restart(b, 'bump');
    }

    M.pages('videos', {
      pages: {
        home: { hide: () => V.pause() },
        series: catalog('s'),
        filmes: catalog('f'),
        cursos: catalog('c'),
        titulo: {
          path: a => '/titulo/' + byId(a).id, nav: a => PAGE[byId(a).ty], label: 'Detalhes do título',
          show(el, a) { el._id = byId(a).id; titulo(el, el._id); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              const c = byId(el._id);
              if (b.dataset.sea) { pick($$('.vt-sea button', el), b); $$('.vt-sea button', el).forEach(x => x.setAttribute('aria-selected', x === b)); eps(el, c, +b.dataset.sea); }
              else if (b.dataset.ep) { const [s, i] = b.dataset.ep.split(':').map(Number); play(c, s, i); }
              else if (b.dataset.les) play(c, +b.dataset.les);
              else if (b.classList.contains('vt-mine')) {
                const on = V.toggleMine(c.t);
                b.classList.toggle('on', on);
                b.setAttribute('aria-pressed', on);
                b.innerHTML = ic(on ? 'i-check' : 'i-plus') + `<span>${on ? 'Na minha lista' : 'Minha lista'}</span>`;
                vtoast(v, on ? 'Salvo em Minha lista' : 'Removido de Minha lista');
              } else if (b.classList.contains('vt-like')) {
                const on = !liked.has(c.id);
                if (on) liked.add(c.id); else liked.delete(c.id);
                b.classList.toggle('on', on);
                b.setAttribute('aria-pressed', on);
                if (on && !M.u.reduce()) restart(b, 'pop2');
              } else if (b.hasAttribute('data-cert')) {
                if (c.done >= c.les.length) { vtoast(v, 'Certificado baixado (demonstração)'); return; }
                c.done = c.les.length;
                titulo(el, c.id);
                M.u.stagger(el);
                vtoast(v, 'Curso concluído! Certificado liberado.');
                focus($('.vt-cert', el));
              }
            });
          }
        },
        lista: {
          path: '/minha-lista', label: 'Minha lista',
          show(el) { lista(el); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-rm]');
              if (!b) return;
              const c = byId(b.dataset.rm), it = b.closest('.vl-it');
              it.classList.add('out');
              setTimeout(() => { V.toggleMine(c.t); }, M.u.reduce() ? 0 : 250);
              vtoast(v, `${c.t} saiu da sua lista`);
            });
          }
        }
      },
      init(view) {
        v = view;
        v.addEventListener('click', e => {
          const b = e.target.closest('[data-play]');
          if (b) playFirst(byId(b.dataset.play));
        });
        V.onMine = () => {
          count();
          if (M.nav.cur('videos') === 'lista') lista($('.pg-lista', v));
          const cur = M.nav.cur('videos');
          if (cur === 'series' || cur === 'filmes' || cur === 'cursos') grid($('.pg-' + cur, v), { series: 's', filmes: 'f', cursos: 'c' }[cur]);
        };
        const head = $('.vd-head', v);
        const bell = document.createElement('div');
        bell.className = 'ux-dd vd-dd vd-noti';
        bell.innerHTML = `<p class="vd-ddh">Notificações</p><ul>${NOTI.map(n => `<li><button type="button" data-to="titulo" data-arg="${n[0]}"><span class="vt-th vc-art" style="${vars(byId(n[0]))}"></span><span><b>${n[1]}</b><small>${n[2]} · ${n[3]}</small></span></button></li>`).join('')}</ul>`;
        const find = document.createElement('div');
        find.className = 'ux-dd vd-dd vd-find';
        find.setAttribute('role', 'dialog');
        find.setAttribute('aria-label', 'Buscar títulos');
        find.innerHTML = `<label class="ux-search">${ic('i-search')}<input type="search" placeholder="Séries, filmes, cursos…" aria-label="Buscar títulos" autocomplete="off"></label><ul class="vd-res"></ul>`;
        head.append(bell, find);
        const inp = $('input', find);
        const res = () => {
          const q = ux.fold(inp.value.trim()), hits = C.filter(c => !q || ux.fold(c.t + ' ' + c.g + ' ' + TY[c.ty]).includes(q)).slice(0, 6);
          $('.vd-res', find).innerHTML = hits.length ? hits.map(c => `<li><button type="button" data-to="titulo" data-arg="${c.id}"><span class="vt-th vc-art" style="${vars(c)}"></span><span><b>${c.t}</b><small>${TY[c.ty]} · ${c.g}</small></span></button></li>`).join('') : `<li class="vd-none">Nada encontrado para “${esc(inp.value.trim())}”.</li>`;
        };
        inp.addEventListener('input', res);
        res();
        let closeBell;
        const closeFind = ux.dropdown($('#vdFindBtn', v), find, () => { closeBell(false); res(); setTimeout(() => focus(inp), 30); });
        closeBell = ux.dropdown($('#vdBell', v), bell, () => { closeFind(false); const d = $('.vd-dot', v); if (d) d.hidden = true; });
        v._dd = () => { closeFind(false); closeBell(false); };
      },
      leave(view) { if (view._dd) view._dd(); }
    });
  })();

  /* ================= ARQUIVOS: Gaveta ================= */
  (() => {
    const A = X.arquivos;
    if (!A) return;
    const { size, ext, kind } = A;
    const ico = n => { const e = ext(n); return `<i class="fl-ico ${kind(e)}">${esc((e || 'arq').slice(0, 4).toUpperCase())}</i>`; };
    const PPL = { ana: ['Ana Lima', '#f59e0b'], rui: ['Rui Barros', '#10b981'], bia: ['Bia Costa', '#8b5cf6'], leo: ['Léo Martins', '#ef4444'], carlos: ['Carlos Mendes', '#0ea5e9'] };
    const av = k => `<i class="flp-av" style="--c:${PPL[k][1]}" title="${PPL[k][0]}">${PPL[k][0][0]}</i>`;
    const EXP = ['Sem prazo', 'Expira em 7 dias', 'Expira em 24 h'];
    const VERB = { up: 'Você enviou', del: 'Você moveu para a Lixeira', share: 'Você compartilhou', in: 'Você restaurou', gone: 'Você apagou para sempre', save: 'Você salvou', stop: 'Você parou de compartilhar' };
    const now = Date.now();
    let sid = 2, unseen = 0, saving = false, v;
    const shares = [
      { id: 1, n: 'contrato_final_FINAL_v3.pdf', who: ['ana', 'rui'], edit: false, exp: 1 },
      { id: 2, n: 'fotos_da_viagem.zip', who: ['bia', 'leo', 'ana'], edit: true, exp: 0 }
    ];
    const withMe = [{ n: 'orcamento_reforma.pdf', s: 1.1e6, from: 'carlos', t: 'há 2 dias' }, { n: 'planilha_churrasco.xlsx', s: 48e3, from: 'leo', t: 'semana passada' }];
    const feed = [
      { t: 'up', n: 'receita_secreta_da_vó.docx', icon: 'i-upload', at: now - 26 * 36e5 },
      { t: 'up', n: 'contrato_final_FINAL_v3.pdf', icon: 'i-upload', at: now - 27 * 36e5 },
      { t: 'share', n: 'fotos_da_viagem.zip', icon: 'i-link', at: now - 3 * 864e5 }
    ];
    let bin = [
      { n: 'rascunho_antigo.docx', s: 1.2e6, at: now - 3 * 864e5 },
      { n: 'print_da_tela_final2.png', s: 840e3, at: now - 12 * 864e5 }
    ];
    const cur = () => M.nav.cur('arquivos');
    function badges() {
      const n = $('#flNew', v), b = $('#flBin', v);
      n.textContent = unseen;
      n.hidden = !unseen;
      b.textContent = bin.length;
      b.hidden = !bin.length;
    }
    function rowOut(li, fn) {
      li.classList.add('out');
      setTimeout(fn, M.u.reduce() ? 0 : 260);
    }

    function shared(el) {
      el.innerHTML = `<div class="flp-top" data-a><div><h3>Compartilhados</h3><p>Você decide quem vê, quem edita e até quando o link funciona.</p></div></div>
        <section class="flp-sec" data-a><h4>Compartilhados por você <small>${shares.length}</small></h4>${shares.length ? `<ul class="flp-list">${shares.map(s => `<li class="flp-row flp-sh" data-id="${s.id}">${ico(s.n)}<div class="flp-nm"><b>${esc(s.n)}</b><span class="flp-ppl">${s.who.length ? s.who.map(av).join('') + `<small>${s.who.length} pessoa${s.who.length > 1 ? 's' : ''}</small>` : '<small>Qualquer pessoa com o link e a senha</small>'}</span></div><div class="flp-acts"><button type="button" class="flp-chip" data-sh="perm" title="Mudar permissão">${ic(s.edit ? 'i-wrench' : 'i-eye')}${s.edit ? 'Pode editar' : 'Só ver'}</button><button type="button" class="flp-chip" data-sh="exp" title="Mudar validade">${ic('i-clock')}${EXP[s.exp]}</button><button type="button" class="flp-ib flc-copy" data-sh="copy" aria-label="Copiar link de ${esc(s.n)}">${ic('i-copy')}</button><button type="button" class="flp-ib flp-stop" data-sh="stop" aria-label="Parar de compartilhar ${esc(s.n)}">${ic('i-x')}</button></div></li>`).join('')}</ul>` : `<p class="flp-zero">Nenhum link ativo. Use o botão ${ic('i-link')} em Meus arquivos para compartilhar.</p>`}</section>
        <section class="flp-sec" data-a><h4>Compartilhados com você <small>${withMe.length}</small></h4>${withMe.length ? `<ul class="flp-list">${withMe.map((w, i) => `<li class="flp-row">${ico(w.n)}<div class="flp-nm"><b>${esc(w.n)}</b><span class="flp-ppl">${av(w.from)}<small>${PPL[w.from][0]} · ${w.t} · ${size(w.s)}</small></span></div><div class="flp-acts"><button type="button" class="flp-chip flp-save" data-wm="${i}">${ic('i-download')}Salvar em Meus arquivos</button></div></li>`).join('')}</ul>` : '<p class="flp-zero">Tudo salvo por aqui.</p>'}</section>
        <p class="flp-note" data-a>${ic('i-lock')}Todo link tem senha e pode ser desativado na hora. Ninguém acessa seus arquivos sem você deixar.</p>`;
    }
    function recent(el) {
      const t0 = new Date(); t0.setHours(0, 0, 0, 0);
      let h = '', grp = '';
      feed.slice(0, 14).forEach(f => {
        const g = f.at >= t0.getTime() ? 'Hoje' : 'Antes';
        if (g !== grp) { h += `<li class="flp-day">${g}</li>`; grp = g; }
        h += `<li class="flp-ev ev-${f.t}"><i>${ic(f.icon)}</i><div><span><b>${VERB[f.t]}</b> ${esc(f.n)}</span><small>${ago(f.at)}</small></div></li>`;
      });
      el.innerHTML = `<div class="flp-top" data-a><div><h3>Atividade recente</h3><p>Tudo o que acontece na sua Gaveta, com data e hora.</p></div></div><ol class="flp-feed" data-a>${h}</ol>`;
    }
    function trash(el) {
      const d = x => Math.max(1, 30 - Math.floor((Date.now() - x.at) / 864e5));
      el.innerHTML = `<div class="flp-top" data-a><div><h3>Lixeira</h3><p>Itens apagados ficam aqui por 30 dias, caso você mude de ideia.</p></div>${bin.length ? `<button type="button" class="flp-btn flp-danger" data-bin="ask">${ic('i-trash')}Esvaziar lixeira</button>` : ''}</div>
        <div class="flp-confirm" role="alertdialog" aria-label="Confirmar" hidden><p>${ic('i-trash')}<span>Apagar <b>${bin.length} ${bin.length > 1 ? 'itens' : 'item'}</b> para sempre? Isso não pode ser desfeito.</span></p><div><button type="button" class="flp-btn" data-bin="no">Cancelar</button><button type="button" class="flp-btn flp-danger on" data-bin="all">Apagar para sempre</button></div></div>` +
        (bin.length ? `<ul class="flp-list" data-a>${bin.map((b, i) => `<li class="flp-row" data-i="${i}">${ico(b.n)}<div class="flp-nm"><b>${esc(b.n)}</b><small>${size(b.s)} · apagado ${ago(b.at)} · some em ${d(b)} dias</small></div><div class="flp-acts"><button type="button" class="flp-chip" data-bin="back">${ic('i-refresh')}Restaurar</button><button type="button" class="flp-ib flp-stop" data-bin="kill" aria-label="Apagar ${esc(b.n)} para sempre">${ic('i-x')}</button></div></li>`).join('')}</ul>`
          : ux.empty('i-trash', 'A lixeira está vazia', 'Quando você apagar um arquivo, ele fica aqui por 30 dias antes de sumir de vez.'));
    }

    M.pages('arquivos', {
      pages: {
        compartilhados: {
          path: '/compartilhados', label: 'Compartilhados',
          show(el) { shared(el); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.wm) {
                const i = +b.dataset.wm, w = withMe[i];
                saving = true;
                A.restore({ n: w.n, s: w.s });
                saving = false;
                withMe.splice(i, 1);
                shared(el);
                M.u.stagger(el);
                vtoast(v, `${w.n} salvo em Meus arquivos`);
                return;
              }
              const li = b.closest('.flp-sh'), s = li && shares.find(x => x.id === +li.dataset.id);
              if (!s) return;
              const act = b.dataset.sh;
              if (act === 'perm') { s.edit = !s.edit; b.innerHTML = ic(s.edit ? 'i-wrench' : 'i-eye') + (s.edit ? 'Pode editar' : 'Só ver'); restart(b, 'flp-pop'); }
              else if (act === 'exp') { s.exp = (s.exp + 1) % EXP.length; b.innerHTML = ic('i-clock') + EXP[s.exp]; restart(b, 'flp-pop'); }
              else if (act === 'copy') {
                const code = Math.random().toString(36).slice(2, 7);
                try { navigator.clipboard.writeText('https://gaveta.app/s/' + code).catch(() => {}); } catch (_) {}
                vtoast(v, `Link copiado: gaveta.app/s/${code} · com senha`);
              } else if (act === 'stop') {
                rowOut(li, () => { shares.splice(shares.indexOf(s), 1); shared(el); });
                A.onLog('stop', s.n, 'i-x');
                vtoast(v, 'Link desativado: ninguém mais acessa por ele');
              }
            });
          }
        },
        recentes: {
          path: '/recentes', label: 'Atividade recente',
          show(el) { unseen = 0; badges(); recent(el); }
        },
        lixeira: {
          path: '/lixeira', label: 'Lixeira',
          show(el) { trash(el); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('[data-bin]');
              if (!b) return;
              const act = b.dataset.bin, cf = $('.flp-confirm', el);
              if (act === 'ask') { cf.hidden = false; restart(cf, 'flp-pop'); focus($('[data-bin="no"]', cf)); return; }
              if (act === 'no') { cf.hidden = true; focus($('[data-bin="ask"]', el)); return; }
              if (act === 'all') {
                const n = bin.length;
                bin.forEach(x => A.onLog('gone', x.n, 'i-trash'));
                bin = [];
                badges();
                trash(el);
                M.u.stagger(el);
                vtoast(v, `${n} ${n > 1 ? 'itens apagados' : 'item apagado'} para sempre`);
                return;
              }
              const li = b.closest('.flp-row'), it = bin[+li.dataset.i];
              if (!it) return;
              if (act === 'back') {
                A.restore({ n: it.n, s: it.s, q: 'De volta, são e salvo.' });
                vtoast(v, `${it.n} voltou para Meus arquivos`);
              } else {
                A.onLog('gone', it.n, 'i-trash');
                vtoast(v, `${it.n} foi apagado para sempre`);
              }
              rowOut(li, () => { bin.splice(bin.indexOf(it), 1); badges(); trash(el); M.u.stagger(el); focus($('[data-bin="back"]', el) || el); });
            });
          }
        }
      },
      init(view) {
        v = view;
        A.onLog = (t, n, icon) => {
          if (t === 'in' && saving) t = 'save';
          feed.unshift({ t, n, icon, at: Date.now() });
          if (t === 'share' && !shares.some(s => s.n === n)) shares.unshift({ id: ++sid, n, who: [], edit: false, exp: 1 });
          const c = cur();
          if (c === 'recentes') recent($('.pg-recentes', v));
          else { unseen++; badges(); restart($('#flNew', v), 'bump'); }
          if (c === 'compartilhados' && t === 'share') shared($('.pg-compartilhados', v));
        };
        A.onTrash = f => {
          bin.unshift({ n: f.n, s: f.s, at: Date.now() });
          badges();
          restart($('#flBin', v), 'bump');
          if (cur() === 'lixeira') trash($('.pg-lixeira', v));
        };
        badges();
      }
    });
  })();

  /* ================= SISTEMA: Atlas Gestão ================= */
  (() => {
    const ST = { ok: ['Pago', 'i-check'], go: ['Enviado', 'i-box'], wait: ['Pendente', 'i-clock'], x: ['Cancelado', 'i-x'] };
    const badge = s => `<span class="db-st ${s}">${ic(ST[s][1])}${ST[s][0]}</span>`;
    const PR = [['Kit Café da Manhã', 89.9], ['Caneca Atlas', 40], ['Camiseta Básica', 59.9], ['Ecobag', 29.9], ['Garrafa Térmica', 79.9], ['Agenda 2027', 49.9], ['Vela Aromática', 34.6], ['Quadro Decorativo', 132.1]];
    const NM = ['Rafael T.', 'Camila R.', 'Diego M.', 'Ana C.', 'Lucas F.', 'Sônia A.', 'Pedro H.', 'Bia T.', 'Marcos V.', 'Júlia N.', 'Tiago O.'];
    const CH = ['Site', 'WhatsApp', 'Instagram', 'Loja física'];
    const r = prng(1042), now = Date.now();
    const O = [
      { no: 1042, who: 'Marina S.', ch: 'Site', it: [[0, 1], [1, 1]], st: 'ok', at: now - 25 * 6e4 },
      { no: 1041, who: 'João P.', ch: 'WhatsApp', it: [[6, 1], [3, 1]], st: 'go', at: now - 2.2 * 36e5 },
      { no: 1040, who: 'Bruna L.', ch: 'Instagram', it: [[7, 1], [4, 1]], st: 'wait', at: now - 5.4 * 36e5 }
    ];
    for (let i = 0; i < NM.length; i++) {
      const it = [], n = 1 + Math.floor(r() * 3);
      for (let j = 0; j < n; j++) it.push([Math.floor(r() * PR.length), 1 + Math.floor(r() * 2)]);
      const x = r();
      O.push({ no: 1039 - i, who: NM[i], ch: CH[Math.floor(r() * 4)], it, st: x < .55 ? 'go' : x < .8 ? 'ok' : x < .93 ? 'wait' : 'x', at: now - (8 + i * 9 + r() * 6) * 36e5 });
    }
    const val = o => o.it.reduce((a, x) => a + PR[x[0]][1] * x[1], 0);
    const when = t => { const d = new Date(t), td = new Date(); return d.toDateString() === td.toDateString() ? 'Hoje, ' + ux.hm(d) : ux.dmy(d) + ', ' + ux.hm(d); };
    const CL = [
      { n: 'Marina Souza', c: 'Belo Horizonte, MG', o: 12, t: 1840.5, d: 0, vip: true, ch: 'Site', ph: '(31) 9••••-4821', em: 'ma•••@email.com' },
      { n: 'João Pereira', c: 'Contagem, MG', o: 4, t: 312.4, d: 0, vip: false, ch: 'WhatsApp', ph: '(31) 9••••-1180', em: 'jo•••@email.com' },
      { n: 'Bruna Lopes', c: 'São Paulo, SP', o: 7, t: 1205.9, d: 0, vip: false, ch: 'Instagram', ph: '(11) 9••••-7702', em: 'br•••@email.com' },
      { n: 'Rafael Teixeira', c: 'Curitiba, PR', o: 21, t: 3420, d: 1, vip: true, ch: 'Site', ph: '(41) 9••••-3394', em: 'ra•••@email.com' },
      { n: 'Camila Ribeiro', c: 'Salvador, BA', o: 3, t: 189.7, d: 2, vip: false, ch: 'Instagram', ph: '(71) 9••••-5521', em: 'ca•••@email.com' },
      { n: 'Diego Martins', c: 'Recife, PE', o: 9, t: 980.3, d: 3, vip: false, ch: 'WhatsApp', ph: '(81) 9••••-2048', em: 'di•••@email.com' },
      { n: 'Sônia Alves', c: 'Porto Alegre, RS', o: 15, t: 2210.8, d: 4, vip: true, ch: 'Loja física', ph: '(51) 9••••-6630', em: 'so•••@email.com' },
      { n: 'Pedro Henrique', c: 'Fortaleza, CE', o: 2, t: 129.8, d: 6, vip: false, ch: 'Site', ph: '(85) 9••••-9012', em: 'pe•••@email.com' }
    ];
    const SK = [
      { n: 'Kit Café da Manhã', sku: 'KCM-01', q: 14, min: 5 }, { n: 'Caneca Atlas', sku: 'CAN-02', q: 3, min: 6 }, { n: 'Camiseta Básica', sku: 'CAM-03', q: 42, min: 10 },
      { n: 'Ecobag', sku: 'ECO-04', q: 0, min: 8 }, { n: 'Garrafa Térmica', sku: 'GAR-05', q: 9, min: 5 }, { n: 'Agenda 2027', sku: 'AGE-06', q: 27, min: 10 },
      { n: 'Vela Aromática', sku: 'VEL-07', q: 11, min: 6 }, { n: 'Quadro Decorativo', sku: 'QUA-08', q: 4, min: 3 }
    ];
    const FS = [['all', 'Todos'], ['ok', 'Pagos'], ['go', 'Enviados'], ['wait', 'Pendentes'], ['x', 'Cancelados']];
    let v, fs = 'all', q = '', open = null, ci = 0, sf = 0;
    const low = () => SK.filter(s => s.q <= s.min).length;
    function syncHome() {
      $$('.pg[data-pg="home"] .db-orders tbody tr', v).forEach(tr => {
        const o = O.find(x => '#' + x.no === tr.cells[0].textContent.trim());
        if (o) tr.cells[tr.cells.length - 1].innerHTML = badge(o.st);
      });
      const a = $('#dbLow', v), n = low();
      a.textContent = n;
      a.hidden = !n;
    }

    function sales(el) {
      const L = O.filter(o => (fs === 'all' || o.st === fs) && (!q || ux.fold(o.who + ' #' + o.no + ' ' + o.ch).includes(ux.fold(q))));
      const paid = O.filter(o => o.st === 'ok' || o.st === 'go'), tot = paid.reduce((a, o) => a + val(o), 0);
      $('.dbp-kpis', el).innerHTML = [['Faturamento (7 dias)', brl(tot)], ['Pedidos', num(O.length)], ['Aguardando envio', num(O.filter(o => o.st === 'ok').length)], ['Ticket médio', brl(tot / Math.max(1, paid.length))]].map(k => `<div class="db-kpi"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('');
      $('.dbp-fil', el).innerHTML = FS.map(f => `<button type="button" data-fs="${f[0]}" class="${fs === f[0] ? 'on' : ''}" aria-pressed="${fs === f[0]}">${f[1]}<em>${f[0] === 'all' ? O.length : O.filter(o => o.st === f[0]).length}</em></button>`).join('');
      $('tbody', el).innerHTML = L.map(o => {
        const x = open === o.no;
        return `<tr class="dbp-r${x ? ' open' : ''}" data-no="${o.no}" tabindex="0" aria-expanded="${x}"><td><b>#${o.no}</b></td><td>${o.who}</td><td class="hide-n">${o.ch}</td><td class="hide-n">${when(o.at)}</td><td class="n">${brl(val(o))}</td><td>${badge(o.st)}</td></tr>` +
          (x ? `<tr class="dbp-d"><td colspan="6"><div class="dbp-det"><ul>${o.it.map(i => `<li><span>${i[1]}x ${PR[i[0]][0]}</span><b>${brl(PR[i[0]][1] * i[1])}</b></li>`).join('')}</ul><div class="dbp-meta"><span>${ic('i-user')}${o.who} · ${o.ch}</span><span>${ic('i-clock')}${when(o.at)}</span>${o.st === 'go' ? `<span>${ic('i-truck')}Rastreio BR${(o.no * 7919) % 1e8}BR</span>` : ''}</div><div class="dbp-acts">${o.st === 'wait' ? '<button type="button" data-st="ok">Confirmar pagamento</button>' : ''}${o.st === 'ok' ? '<button type="button" data-st="go">Marcar como enviado</button>' : ''}${o.st === 'wait' || o.st === 'ok' ? '<button type="button" class="ghost" data-st="x">Cancelar pedido</button>' : ''}${o.st === 'go' ? '<button type="button" class="ghost" data-st="nf">Emitir nota fiscal</button>' : ''}${o.st === 'x' ? '<button type="button" class="ghost" data-st="wait">Reabrir pedido</button>' : ''}</div></div></td></tr>` : '');
      }).join('');
      const none = $('.dbp-none', el);
      none.hidden = !!L.length;
      none.textContent = q ? `Nenhum pedido com “${q}”.` : 'Nenhum pedido com esse status.';
    }
    function clients(el) {
      const qq = ux.fold($('.dbp-cq', el).value.trim()), L = CL.map((c, i) => ({ c, i })).filter(x => !qq || ux.fold(x.c.n + ' ' + x.c.c).includes(qq));
      $('.dbp-cl', el).innerHTML = L.length ? L.map(({ c, i }) => `<li><button type="button" data-ci="${i}" class="${i === ci ? 'on' : ''}" aria-pressed="${i === ci}"><i class="dbp-av" style="--h:${(i * 53) % 360}">${c.n.split(' ').map(w => w[0]).join('').slice(0, 2)}</i><span><b>${c.n}${c.vip ? ' <em>VIP</em>' : ''}</b><small>${c.c} · ${c.o} pedidos</small></span><strong>${brl0(c.t)}</strong></button></li>`).join('') : `<li class="dbp-zero">Nenhum cliente encontrado.</li>`;
      detail(el);
    }
    function detail(el) {
      const c = CL[ci], last = c.d === 0 ? 'hoje' : c.d === 1 ? 'ontem' : `há ${c.d} dias`, mine = O.filter(o => c.n.startsWith(o.who.split(' ')[0])).slice(0, 3);
      $('.dbp-cd', el).innerHTML = `<div class="dbp-ch"><i class="dbp-av lg" style="--h:${(ci * 53) % 360}">${c.n.split(' ').map(w => w[0]).join('').slice(0, 2)}</i><div><h4>${c.n}</h4><p>${ic('i-pin')}${c.c} · cliente pelo ${c.ch}</p></div></div>
        <div class="dbp-cs"><div><small>Pedidos</small><b>${c.o}</b></div><div><small>Total gasto</small><b>${brl0(c.t)}</b></div><div><small>Ticket médio</small><b>${brl0(c.t / c.o)}</b></div><div><small>Última compra</small><b>${last}</b></div></div>
        <div class="dbp-ct"><span>${ic('i-phone')}${c.ph}</span><span>${ic('i-mail')}${c.em}</span><small>${ic('i-lock')}Contato mascarado: dados protegidos conforme a LGPD</small></div>
        ${mine.length ? `<p class="dbp-sub">Últimos pedidos</p><ul class="dbp-mini">${mine.map(o => `<li><span>#${o.no} · ${when(o.at)}</span>${badge(o.st)}</li>`).join('')}</ul>` : ''}
        <button type="button" class="dbp-tg" role="switch" aria-checked="${c.vip}" data-vip><span><b>Cliente VIP</b><small>Ganha frete grátis e acesso antecipado</small></span><i></i></button>
        <button type="button" class="dbp-btn wide" data-coupon>${ic('i-tag')}Enviar cupom de 10% pelo WhatsApp</button>`;
    }
    function stock(el) {
      const L = SK.map((s, i) => ({ s, i })).filter(x => !sf || x.s.q <= x.s.min), tot = SK.reduce((a, s) => a + s.q, 0), n = low();
      $('.dbp-sk', el).innerHTML = `<span><b>${SK.length}</b> produtos</span><span><b>${num(tot)}</b> unidades</span><span class="${n ? 'warn' : ''}"><b>${n}</b> com estoque baixo</span>`;
      $('.dbp-skf', el).innerHTML = [['Todos', 0], [`Estoque baixo (${n})`, 1]].map(f => `<button type="button" data-sf="${f[1]}" class="${sf === f[1] ? 'on' : ''}" aria-pressed="${sf === f[1]}">${f[0]}</button>`).join('');
      $('.dbp-items', el).innerHTML = L.length ? L.map(({ s, i }) => {
        const k = s.q === 0 ? ['x', 'Esgotado'] : s.q <= s.min ? ['wait', 'Baixo'] : ['ok', 'OK'];
        return `<li class="dbp-it${s.q <= s.min ? ' low' : ''}"><i class="dbp-pi">${ic('i-box')}</i><div class="dbp-pn"><b>${s.n}</b><small>${s.sku} · mínimo ${s.min}</small><span class="db-bar"><i style="width:${Math.min(100, s.q / 50 * 100)}%"></i></span></div><div class="ux-qty"><button type="button" data-sk="${i}" data-dq="-1" aria-label="Tirar uma unidade de ${s.n}">${ic('i-minus')}</button><b>${s.q}</b><button type="button" data-sk="${i}" data-dq="1" aria-label="Somar uma unidade de ${s.n}">${ic('i-plus')}</button></div><span class="db-st ${k[0]}">${k[1]}</span><button type="button" class="dbp-btn sm" data-sk="${i}" data-dq="20">+20</button></li>`;
      }).join('') : `<li class="dbp-zero">${ic('i-check')}Tudo certo! Nenhum produto com estoque baixo.</li>`;
    }

    M.pages('sistema', {
      pages: {
        vendas: {
          path: '/vendas', label: 'Vendas',
          html: () => `<header class="dbp-top" data-a><div><h3>Vendas</h3><p>Pedidos de todos os canais num lugar só</p></div><button type="button" class="dbp-btn" data-exp>${ic('i-download')}Exportar planilha</button></header>
            <div class="db-kpis dbp-kpis" data-a></div>
            <div class="dbp-bar" data-a><div class="dbp-fil" role="group" aria-label="Filtrar por status"></div><label class="dbp-find">${ic('i-search')}<input type="search" placeholder="Buscar pedido ou cliente" aria-label="Buscar pedido ou cliente" autocomplete="off"></label></div>
            <section class="db-card db-orders dbp-tab" data-a><table><thead><tr><th>Pedido</th><th>Cliente</th><th class="hide-n">Canal</th><th class="hide-n">Data</th><th class="n">Valor</th><th>Status</th></tr></thead><tbody></tbody></table><p class="dbp-none" hidden></p></section>`,
          show(el) { sales(el); },
          init(el) {
            $('.dbp-find input', el).addEventListener('input', e => { q = e.target.value.trim(); sales(el); });
            const toggle = tr => { const n = +tr.dataset.no; open = open === n ? null : n; sales(el); focus($(`tr[data-no="${n}"]`, el)); };
            el.addEventListener('keydown', e => { const tr = e.target.closest && e.target.closest('tr.dbp-r'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(tr); } });
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (b && b.dataset.fs) { fs = b.dataset.fs; open = null; sales(el); return; }
              if (b && b.hasAttribute('data-exp')) { vtoast(v, 'Planilha de vendas exportada (demonstração)'); return; }
              if (b && b.dataset.st) {
                const o = O.find(x => x.no === open);
                if (!o) return;
                if (b.dataset.st === 'nf') { vtoast(v, `Nota fiscal do pedido #${o.no} emitida (demonstração)`); return; }
                o.st = b.dataset.st;
                sales(el);
                syncHome();
                vtoast(v, `Pedido #${o.no}: ${ST[o.st][0].toLowerCase()}`);
                return;
              }
              const tr = e.target.closest('tr.dbp-r');
              if (tr) toggle(tr);
            });
          }
        },
        clientes: {
          path: '/clientes', label: 'Clientes',
          html: () => `<header class="dbp-top" data-a><div><h3>Clientes</h3><p>${CL.length} clientes · ${CL.filter(c => c.vip).length} VIP</p></div></header>
            <div class="dbp-cgrid" data-a><section class="db-card dbp-clist"><label class="dbp-find">${ic('i-search')}<input class="dbp-cq" type="search" placeholder="Buscar por nome ou cidade" aria-label="Buscar cliente" autocomplete="off"></label><ul class="dbp-cl"></ul></section><section class="db-card dbp-cd" aria-live="polite"></section></div>`,
          show(el) { clients(el); },
          init(el) {
            $('.dbp-cq', el).addEventListener('input', () => clients(el));
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.ci) {
                ci = +b.dataset.ci;
                pick($$('.dbp-cl button', el), b);
                detail(el);
                restart($('.dbp-cd', el), 'flp-pop');
                if ($('.views').clientWidth <= 430) M.nav.scrollTo('sistema', $('.dbp-cd', el));
              } else if (b.hasAttribute('data-vip')) {
                const c = CL[ci];
                c.vip = !c.vip;
                b.setAttribute('aria-checked', c.vip);
                $('header p', el).textContent = `${CL.length} clientes · ${CL.filter(x => x.vip).length} VIP`;
                const li = $(`[data-ci="${ci}"] b`, el);
                if (li) li.innerHTML = c.n + (c.vip ? ' <em>VIP</em>' : '');
                vtoast(v, c.vip ? `${c.n.split(' ')[0]} agora é cliente VIP` : `${c.n.split(' ')[0]} saiu da lista VIP`);
              } else if (b.hasAttribute('data-coupon')) vtoast(v, `Cupom VOLTA10 enviado para ${CL[ci].n.split(' ')[0]} (demonstração)`);
            });
          }
        },
        estoque: {
          path: '/estoque', label: 'Estoque',
          html: () => `<header class="dbp-top" data-a><div><h3>Estoque</h3><p class="dbp-sk"></p></div><div class="dbp-skf ux-seg" role="group" aria-label="Filtrar"></div></header>
            <section class="db-card" data-a><ul class="dbp-items"></ul></section>
            <p class="dbp-tip" data-a>${ic('i-bell')}Quando um produto passa do mínimo, o sistema avisa você no WhatsApp.</p>`,
          show(el) { stock(el); },
          init(el) {
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.sf) { sf = +b.dataset.sf; stock(el); return; }
              if (!b.dataset.sk) return;
              const s = SK[+b.dataset.sk], d = +b.dataset.dq, was = s.q <= s.min;
              s.q = Math.max(0, s.q + d);
              stock(el);
              syncHome();
              const again = $(`[data-sk="${b.dataset.sk}"][data-dq="${d}"]`, el);
              focus(again || $('.dbp-skf button', el));
              if (d === 20) vtoast(v, `${s.n}: +20 unidades no estoque`);
              else if (!was && s.q <= s.min) vtoast(v, `Atenção: ${s.n} está com estoque baixo`);
            });
          }
        },
        ajustes: {
          path: '/ajustes', label: 'Ajustes',
          html: () => `<header class="dbp-top" data-a><div><h3>Ajustes</h3><p>Deixe o sistema com a cara da sua loja</p></div></header>
            <div class="dbp-sets">
              <section class="db-card dbp-set" data-a><h4>Sua loja</h4><label class="ux-fld"><span>Nome da loja</span><input class="dbp-store" value="Atlas Gestão" maxlength="26" autocomplete="off"></label><label class="ux-fld"><span>Seu nome</span><input class="dbp-user" value="Carla" maxlength="16" autocomplete="off"></label></section>
              <section class="db-card dbp-set" data-a><h4>Preferências</h4>
                <button type="button" class="dbp-tg" role="switch" aria-checked="false" data-tg="dark"><span><b>${ic('i-moon')}Modo escuro</b><small>Mais conforto para os olhos à noite</small></span><i></i></button>
                <button type="button" class="dbp-tg" role="switch" aria-checked="true" data-tg="wa"><span><b>${ic('i-chat')}Avisos no WhatsApp</b><small>Novo pedido, pagamento e estoque baixo</small></span><i></i></button>
                <button type="button" class="dbp-tg" role="switch" aria-checked="true" data-tg="rep"><span><b>${ic('i-mail')}Relatório semanal</b><small>Resumo das vendas toda segunda-feira</small></span><i></i></button></section>
              <section class="db-card dbp-set" data-a><h4>Segurança</h4>
                <button type="button" class="dbp-tg" role="switch" aria-checked="false" data-tg="2fa"><span><b>${ic('i-key')}Verificação em duas etapas</b><small>Código no celular a cada login novo</small></span><i></i></button>
                <button type="button" class="dbp-tg" role="switch" aria-checked="true" data-tg="new"><span><b>${ic('i-shield')}Avisar login em aparelho novo</b><small>Você sabe na hora se alguém tentar entrar</small></span><i></i></button>
                <p class="dbp-last">${ic('i-lock')}Último acesso: hoje às ${ux.hm(new Date(Date.now() - 36e5))} · Chrome no Windows · backup diário ativo</p></section>
            </div>
            <div class="dbp-save" data-a><button type="button" class="dbp-btn" data-save>${ic('i-check')}Salvar alterações</button></div>`,
          init(el) {
            const store = $('.dbp-store', el), user = $('.dbp-user', el);
            store.addEventListener('input', () => { const t = store.value.trim() || 'Atlas Gestão'; $$('.db-store', v).forEach(s => { s.textContent = t; }); });
            user.addEventListener('input', () => { const t = user.value.trim() || 'Carla'; $('.db-top h3', v).textContent = 'Olá, ' + t; });
            el.addEventListener('click', e => {
              const b = e.target.closest('button');
              if (!b) return;
              if (b.dataset.tg) {
                const on = b.getAttribute('aria-checked') !== 'true';
                b.setAttribute('aria-checked', on);
                if (b.dataset.tg === 'dark') v.classList.toggle('dark', on);
                if (b.dataset.tg === '2fa') vtoast(v, on ? 'Verificação em duas etapas ativada: conta mais segura' : 'Verificação em duas etapas desativada');
              } else if (b.hasAttribute('data-save')) { b.innerHTML = ic('i-check') + 'Salvo!'; b.classList.add('ok'); vtoast(v, 'Ajustes salvos'); setTimeout(() => { b.innerHTML = ic('i-check') + 'Salvar alterações'; b.classList.remove('ok'); }, 1600); }
            });
          }
        }
      },
      init(view) { v = view; syncHome(); }
    });
  })();
})();
