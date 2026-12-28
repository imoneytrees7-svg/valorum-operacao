/* Página de Planos (T-0057, decisão D-028). */

/* =========================================================
   PLANOS_CONFIG: o único lugar para mudar planos, preços e recursos.
   Preço = valor por mês em reais, em cada ciclo.
   Itens: ['sim', texto] já funciona no app · ['breve', texto] ainda não existe (etiqueta "Em breve")
          ['nao', texto] não incluído neste plano.
   Regra (CDC): só marcar 'sim' o que o app já faz. Mudança de preço exige decisão do titular
   em DIRETORIA/DECISOES.md e pedido de aprovação próprio para publicar.
   ========================================================= */
var PLANOS_CONFIG = {
  pessoal: [
    { id: 'essencial', nome: 'Essencial', desc: 'Organização mensal e controle de gastos.',
      preco: { mensal: 29, semestral: 26, anual: 23 },
      itens: [
        ['sim', 'Visão geral do mês'],
        ['sim', 'Meses com previsto e real: entradas, custos fixos e custos variáveis'],
        ['sim', 'Cartões e compras parceladas'],
        ['sim', 'Online e offline, com cópia local criptografada'],
        ['sim', 'Importação de extratos (CSV e OFX)'],
        ['nao', 'Patrimônio e investimentos'],
        ['nao', 'Auditoria e projeções de cenários'],
        ['nao', 'Ambiente Empresarial']
      ] },
    { id: 'pro', nome: 'Patrimônio Pro', desc: 'Para acompanhar o mês e o patrimônio no mesmo lugar.', destaque: true,
      preco: { mensal: 49, semestral: 43, anual: 39 },
      itens: [
        ['sim', 'Tudo do Essencial'],
        ['sim', 'Patrimônio e investimentos: ações, FIIs, renda fixa, proventos e alertas'],
        ['sim', 'Termômetro de saúde financeira'],
        ['sim', 'Auditoria e projeções, com simulador de inflação e retorno'],
        ['sim', 'Exportação do mês em PDF e planilha (CSV)'],
        ['nao', 'Ambiente Empresarial']
      ] },
    { id: 'private', nome: 'Private', desc: 'Para planejamento patrimonial mais detalhado.',
      preco: { mensal: 89, semestral: 79, anual: 69 },
      itens: [
        ['sim', 'Tudo do Patrimônio Pro'],
        ['sim', 'Planejador de renda e aportes'],
        ['breve', 'Vários cenários de projeção patrimonial'],
        ['breve', 'Suporte prioritário'],
        ['nao', 'Ambiente Empresarial']
      ] }
  ],
  empresarial: [
    { id: 'business', nome: 'Business', desc: 'Para MEI, autônomos e pequenas operações.',
      preco: { mensal: 97, semestral: 87, anual: 77 },
      itens: [
        ['sim', 'Ambiente Pessoal completo incluído (Patrimônio Pro)'],
        ['sim', 'Modo simples e modo avançado'],
        ['sim', 'Contas a pagar e a receber'],
        ['sim', 'Contas bancárias da empresa'],
        ['sim', 'Projeção de caixa em 7, 15 e 30 dias'],
        ['sim', 'Custo fixo mensal e fôlego de caixa (runway)'],
        ['nao', 'Várias empresas (CNPJs)'],
        ['nao', 'Vários usuários']
      ] },
    { id: 'corporate', nome: 'Corporate', desc: 'Para pequenas e médias empresas em crescimento.', destaque: true,
      preco: { mensal: 167, semestral: 147, anual: 129 },
      itens: [
        ['sim', 'Tudo do Business'],
        ['sim', 'Ambiente Pessoal completo incluído'],
        ['sim', 'Escala: CAC e LTV, ROAS e resultado dos anúncios'],
        ['sim', 'Margem de contribuição por produto ou serviço'],
        ['sim', 'Simulador de cenários (e se?)'],
        ['sim', 'Exportação do mês da empresa em PDF e planilha (CSV)'],
        ['nao', 'Várias unidades ou holdings'],
        ['nao', 'Permissões personalizadas de equipe']
      ] },
    { id: 'enterprise', nome: 'Enterprise', desc: 'Para operações com várias unidades e equipes.',
      preco: { mensal: 297, semestral: 267, anual: 237 },
      itens: [
        ['sim', 'Tudo do Corporate'],
        ['sim', 'Ambiente Pessoal completo incluído'],
        ['breve', 'Várias unidades e CNPJs'],
        ['breve', 'Vários usuários com níveis de permissão'],
        ['breve', 'Histórico auditável']
      ] }
  ]
};

(function () {
  'use strict';
  document.body.classList.remove('no-js');
  document.body.classList.add('js');
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  var MESES = { mensal: 1, semestral: 6, anual: 12 };
  var NOME_CICLO = { semestral: 'semestral', anual: 'anual' };
  var reais = function (v, casas) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: casas || 0, maximumFractionDigits: casas || 0 }); };
  /* Desconto arredondado para baixo: nunca anunciar mais do que o real. */
  var desconto = function (p, c) { return p.mensal > p[c] ? Math.floor((1 - p[c] / p.mensal) * 100) : 0; };

  var estado = { seg: 'pessoal', ciclo: 'mensal' };
  var q = new URLSearchParams(location.search);
  if (q.get('tab') === 'empresarial') estado.seg = 'empresarial';
  if (MESES[q.get('ciclo')]) estado.ciclo = q.get('ciclo');

  /* ---------- Menu no celular ---------- */
  var menu = document.getElementById('menu-btn'), nav = document.getElementById('nav');
  menu.addEventListener('click', function () {
    var aberto = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(aberto));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.focus(); }
  });

  /* ---------- Cartões, montados a partir da configuração ---------- */
  var el = function (tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  var ICONE = { sim: '#i-ok', nao: '#i-x', breve: '#i-clock' };
  function icone(id) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true');
    var u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', id); s.appendChild(u);
    return s;
  }
  function cartao(plano) {
    var c = el('article', 'card' + (plano.destaque ? ' card--gold' : ''));
    c.setAttribute('aria-labelledby', 'nome-' + plano.id);
    var head = el('div', 'card-head');
    var h = el('h2', null, plano.nome); h.id = 'nome-' + plano.id; head.appendChild(h);
    if (plano.destaque) head.appendChild(el('span', 'tag', 'Recomendado'));
    c.appendChild(head);
    c.appendChild(el('p', 'card-desc', plano.desc));
    var price = el('div', 'price');
    var linha = el('p', 'price-val');
    var num = el('span', 'num'); num.dataset.valor = '0';
    linha.appendChild(num); linha.appendChild(el('small', null, '/mês'));
    var cheio = el('s', 'cheio'); cheio.setAttribute('aria-label', 'valor do plano mensal'); linha.appendChild(cheio);
    price.appendChild(linha);
    price.appendChild(el('div', 'pills'));
    c.appendChild(price);
    var cta = el('a', 'cta' + (plano.destaque ? '' : ' cta--ghost'), 'Solicitar convite'); cta.href = '/login';
    c.appendChild(cta);
    c.appendChild(el('p', 'cta-note', 'Assinaturas em breve. Hoje o acesso é por convite.'));
    c.appendChild(el('h3', null, 'O que está incluído'));
    var ul = el('ul', 'inc');
    plano.itens.forEach(function (it) {
      var li = el('li', it[0]);
      li.appendChild(icone(ICONE[it[0]]));
      var t = el('span');
      if (it[0] === 'nao') t.appendChild(el('span', 'sr-only', 'Não incluído: '));
      t.appendChild(document.createTextNode(it[1]));
      if (it[0] === 'breve') t.appendChild(el('span', 'soon soon--item', 'Em breve'));
      li.appendChild(t); ul.appendChild(li);
    });
    c.appendChild(ul);
    c._plano = plano;
    return c;
  }
  ['pessoal', 'empresarial'].forEach(function (seg) {
    var grid = document.querySelector('#painel-' + seg + ' .grid');
    PLANOS_CONFIG[seg].forEach(function (p) { grid.appendChild(cartao(p)); });
  });

  /* ---------- Abas (WAI-ARIA: setas, Home, End) ---------- */
  function abas(lista, ao) {
    var tabs = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { ao(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); tabs[n].focus(); ao(tabs[n]); }
      });
    });
    return tabs;
  }
  function marcar(tabs, ativa) {
    tabs.forEach(function (t) { var on = t === ativa; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
  }
  function deslizar(marca, alvo, lista) {
    if (!marca || !alvo) return;
    var a = alvo.getBoundingClientRect(), l = lista.getBoundingClientRect();
    var pad = marca.classList.contains('cycle-line') ? 14 : 0;
    marca.style.width = (a.width - pad * 2) + 'px';
    marca.style.transform = 'translateX(' + (a.left - l.left + pad) + 'px)';
  }
  var seg = document.querySelector('.seg'), cic = document.querySelector('.cycle');
  var segTabs = abas(seg, function (t) { estado.seg = t.dataset.seg; mostrar(true); });
  var cicTabs = abas(cic, function (t) { estado.ciclo = t.dataset.ciclo; mostrar(false); });

  /* ---------- Preços com transição numérica ---------- */
  function contar(span, para) {
    var de = Number(span.dataset.valor) || 0;
    span.dataset.valor = String(para);
    if (reduz.matches || de === para || !de) { span.textContent = reais(para); return; }
    var t0 = null, dur = 420;
    function passo(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      span.textContent = reais(Math.round(de + (para - de) * e));
      if (k < 1 && span.dataset.valor === String(para)) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }
  function precos(card) {
    var p = card._plano.preco, c = estado.ciclo, v = p[c];
    contar(card.querySelector('.num'), v);
    var cheio = card.querySelector('.cheio');
    cheio.textContent = c === 'mensal' ? '' : reais(p.mensal);
    var pills = card.querySelector('.pills'); pills.innerHTML = '';
    var pill = function (txt) { pills.appendChild(el('span', 'pill', txt)); };
    if (c === 'mensal') pill('Cobrança mensal');
    else {
      pill(reais(v * MESES[c]) + (c === 'anual' ? ' por ano' : ' a cada 6 meses'));
      var d = desconto(p, c); if (d) pill(d + '% a menos');
    }
  }
  function textoEconomia() {
    var planos = PLANOS_CONFIG[estado.seg];
    var max = function (c) { return planos.reduce(function (m, p) { return Math.max(m, desconto(p.preco, c)); }, 0); };
    if (estado.ciclo === 'mensal') return 'Economize até ' + max('anual') + '% no anual';
    return 'Economize até ' + max(estado.ciclo) + '% no ' + NOME_CICLO[estado.ciclo];
  }

  function mostrar(trocouSeg) {
    var segAtiva = segTabs.filter(function (t) { return t.dataset.seg === estado.seg; })[0];
    var cicAtivo = cicTabs.filter(function (t) { return t.dataset.ciclo === estado.ciclo; })[0];
    marcar(segTabs, segAtiva); marcar(cicTabs, cicAtivo);
    deslizar(seg.querySelector('.seg-pill'), segAtiva, seg);
    deslizar(cic.querySelector('.cycle-line'), cicAtivo, cic);
    Array.prototype.forEach.call(document.querySelectorAll('.panel'), function (painel) {
      var on = painel.id === 'painel-' + estado.seg;
      painel.hidden = !on;
      if (on && trocouSeg && !reduz.matches) { painel.classList.remove('in'); void painel.offsetWidth; painel.classList.add('in'); }
      Array.prototype.forEach.call(painel.querySelectorAll('.card'), precos);
    });
    document.getElementById('economia').textContent = textoEconomia();
    var url = new URL(location.href);
    if (estado.seg === 'empresarial') url.searchParams.set('tab', 'empresarial'); else url.searchParams.delete('tab');
    if (estado.ciclo !== 'mensal') url.searchParams.set('ciclo', estado.ciclo); else url.searchParams.delete('ciclo');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }
  mostrar(false);

  var realinhar = function () {
    deslizar(seg.querySelector('.seg-pill'), seg.querySelector('[aria-selected="true"]'), seg);
    deslizar(cic.querySelector('.cycle-line'), cic.querySelector('[aria-selected="true"]'), cic);
  };
  window.addEventListener('resize', realinhar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(realinhar);
})();
