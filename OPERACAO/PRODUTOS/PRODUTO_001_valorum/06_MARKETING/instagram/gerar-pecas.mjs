// Gera as imagens do Instagram da Valorum a partir de arquivos JSON em pecas/ (modelo visual v2, 22/12/2026).
// Uso: node gerar-pecas.mjs [arquivo.json ...]   (sem argumentos: todos os JSON de pecas/)
// Saída: saida/<id>/NN.png + legenda.txt; galeria em saida/index.html.
// Tamanhos: post e carrossel 1080x1350; story e capas de destaque 1080x1920; perfil 1080x1080.
// Usa o Playwright já instalado no app (variável VALORUM_APP ou o caminho padrão) e o Edge do Windows.
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL, fileURLToPath} from 'node:url';
import {ILUSTRACOES, ICONES} from './arte/ilustracoes.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const APP = process.env.VALORUM_APP || 'C:/Users/User/Documents/VALORUM/worktrees/candidata';
const {chromium} = createRequire(path.join(APP, 'package.json'))('@playwright/test');

const TAM = {post: [1080, 1350], carrossel: [1080, 1350], story: [1080, 1920], destaque: [1080, 1920], perfil: [1080, 1080]};
const LOGO = pathToFileURL(path.join(AQUI, 'marca', 'lockup.svg')).href;
const MARCA = fs.existsSync(path.join(AQUI, 'marca.json')) ? JSON.parse(fs.readFileSync(path.join(AQUI, 'marca.json'), 'utf8')) : {};
const SEGUIR = MARCA.arroba ? `Siga ${MARCA.arroba}` : 'Siga a Valorum';
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **trecho** = destaque dourado; __trecho__ = itálico serifado dourado; \n = quebra de linha
const rico = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b class="d">$1</b>').replace(/__(.+?)__/g, '<i class="s">$1</i>').replace(/\n/g, '<br>');
const icone = (n, cls = 'ico') => ICONES[n] ? `<svg class="${cls}" viewBox="0 0 24 24">${ICONES[n]}</svg>` : '';
const ilustra = (n, cls = 'ilus') => {
  if (!n) return '';
  if (!ILUSTRACOES[n]) throw new Error(`ilustração desconhecida "${n}". Disponíveis: ${Object.keys(ILUSTRACOES).join(', ')}`);
  return `<div class="${cls}"><div class="halo"><i></i><i></i><i></i></div>${ILUSTRACOES[n]}</div>`;
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Space+Grotesk:wght@500;600;700&display=block');
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:Inter,'Segoe UI',sans-serif;background:var(--bg);color:var(--tx);position:relative;-webkit-font-smoothing:antialiased}
.escuro{--bg:#08172b;--card:#12233d;--tx:#f8fafc;--mu:#a9b6c8;--ac:#c7aa70;--ac2:#dcc28c;--ln:rgba(199,170,112,.3);--faixa:#f3efe6;--faixa-tx:#08172b;--faixa-ic:#8a6a2b}
.claro{--bg:#ffffff;--card:#f6f4ef;--tx:#08172b;--mu:#4f5f74;--ac:#8a6a2b;--ac2:#a88b52;--ln:rgba(199,170,112,.45);--faixa:#08172b;--faixa-tx:#f8fafc;--faixa-ic:#dcc28c}
.fundo{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.escuro .fundo{background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:60px 60px}
.fundo .brilho{position:absolute;width:1000px;height:1000px;border-radius:50%;right:-420px;top:-460px;background:radial-gradient(circle,rgba(199,170,112,.2),transparent 62%)}
.claro .fundo .brilho{background:radial-gradient(circle,rgba(199,170,112,.18),transparent 62%)}
.listras{position:absolute;left:0;bottom:var(--listras);display:flex;flex-direction:column;gap:12px}
.listras i{display:block;height:12px;background:#c7aa70;border-radius:0 6px 6px 0}
.listras i:nth-child(1){width:120px}.listras i:nth-child(2){width:84px;opacity:.75}.listras i:nth-child(3){width:52px;opacity:.5}
.topo{position:absolute;left:72px;right:72px;top:var(--topo);display:flex;justify-content:space-between;align-items:center;z-index:3}
.logo{height:64px}
.topo .dir{display:flex;align-items:center;gap:22px}
.rot{font:600 22px 'Space Grotesk',sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--mu)}
.cont{font:700 24px 'Space Grotesk',sans-serif;padding:10px 22px;border-radius:999px;background:var(--tx);color:var(--bg)}
.miolo{position:absolute;left:72px;right:72px;top:var(--mt);bottom:var(--mb);display:flex;flex-direction:column;z-index:2}
.miolo.centro{justify-content:center}
.chamada{display:inline-flex;align-items:center;gap:14px;font:700 26px 'Space Grotesk',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--ac);margin-bottom:28px}
.chamada::before{content:'';width:44px;height:4px;background:var(--ac);border-radius:2px}
h1{font:700 96px/1.02 'Space Grotesk',sans-serif;letter-spacing:-.025em}
h2{font:700 70px/1.08 'Space Grotesk',sans-serif;letter-spacing:-.02em}
.barra{border-left:8px solid #c7aa70;padding-left:28px}
b.d{color:var(--ac2);font-weight:700}
.claro b.d{color:var(--ac)}
i.s{font-family:'Libre Baskerville',Georgia,serif;font-style:italic;font-weight:400;color:var(--ac2);letter-spacing:-.01em}
.claro i.s{color:var(--ac)}
.sub{font:400 36px/1.45 Inter,sans-serif;color:var(--mu);margin-top:30px;max-width:var(--txtw)}
.txt{font:400 36px/1.5 Inter,sans-serif;color:var(--tx);margin-top:30px;max-width:var(--txtw)}
.txt b,.sub b{font-weight:600}
.pontos{width:240px;border-top:4px dotted var(--ln);margin-top:36px}
.circ{width:116px;height:116px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:38px;flex:none}
.escuro .circ{background:linear-gradient(145deg,#dcc28c,#a88b52)}
.claro .circ{background:#08172b}
.circ .ico{width:56px;height:56px;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.escuro .circ .ico{stroke:#08172b}.claro .circ .ico{stroke:#dcc28c}
.numgrande{display:flex;align-items:center;gap:34px}
.numgrande .n{font:700 330px/.82 'Space Grotesk',sans-serif;letter-spacing:-.05em;background:linear-gradient(180deg,#e6d3a3,#a88b52);-webkit-background-clip:text;color:transparent}
.dado{font:700 220px/1 'Space Grotesk',sans-serif;letter-spacing:-.04em;background:linear-gradient(180deg,#e6d3a3,#a88b52);-webkit-background-clip:text;color:transparent;margin:6px 0 10px}
.fonte{position:absolute;left:72px;right:72px;bottom:var(--fonteb);font:400 22px/1.4 Inter,sans-serif;color:var(--mu);z-index:2}
ul.lista{list-style:none;margin-top:38px;display:flex;flex-direction:column;gap:20px;max-width:var(--txtw)}
ul.lista li{display:flex;align-items:center;gap:22px;font:500 34px/1.35 Inter,sans-serif;padding:22px 28px;background:var(--card);border:1.5px solid var(--ln);border-radius:20px}
ul.lista li .k{flex:none;width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 24px 'Space Grotesk',sans-serif}
.escuro ul.lista li .k{background:#c7aa70;color:#08172b}.claro ul.lista li .k{background:#08172b;color:#dcc28c}
.ilus{position:absolute;right:var(--ilr);bottom:var(--ilb);width:var(--ilw);height:var(--ilw);z-index:1}
.ilus svg{position:relative;width:100%;height:100%}
.ilus .halo{position:absolute;inset:-6%;border-radius:50%}
.escuro .ilus .halo{background:radial-gradient(circle,rgba(243,239,230,.30),rgba(243,239,230,.08) 55%,transparent 70%)}
.claro .ilus .halo{background:radial-gradient(circle,rgba(199,170,112,.16),rgba(199,170,112,.04) 55%,transparent 70%)}
.ilus .halo i{position:absolute;border-radius:50%;border:2px solid rgba(199,170,112,.22)}
.ilus .halo i:nth-child(1){inset:4%}.ilus .halo i:nth-child(2){inset:14%;border-color:rgba(199,170,112,.16)}.ilus .halo i:nth-child(3){inset:24%;border-color:rgba(199,170,112,.1)}
.ilus.fluxo{position:relative;right:auto;bottom:auto;align-self:center;margin-top:50px;flex:none}
.faixa{position:absolute;left:0;right:0;bottom:0;height:var(--faixah);background:var(--faixa);display:flex;align-items:center;gap:26px;padding:0 72px var(--faixapb);z-index:3}
.faixa .ico{width:46px;height:46px;fill:none;stroke:var(--faixa-ic);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.faixa span{font:500 30px/1.35 Inter,sans-serif;color:var(--faixa-tx)}
.escuro .faixa b.d{color:#8a6a2b}.claro .faixa b.d{color:#dcc28c}
.faixa .sep{width:2px;height:56px;background:rgba(199,170,112,.5);flex:none}
.rodape{position:absolute;left:72px;right:72px;bottom:var(--rod);display:flex;justify-content:space-between;align-items:center;z-index:3}
.pill{display:inline-flex;align-items:center;gap:14px;padding:16px 28px;border-radius:999px;border:2px solid var(--ln);font:600 24px 'Space Grotesk',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--tx);background:var(--bg)}
.pill .ico{width:28px;height:28px;fill:none;stroke:var(--ac);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.url{display:inline-flex;align-items:center;gap:10px;font:500 24px 'Space Grotesk',sans-serif;color:var(--mu);letter-spacing:.04em}
.url .ico{width:30px;height:30px;fill:none;stroke:var(--ac);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.botao{display:inline-flex;align-items:center;gap:18px;padding:30px 50px;border-radius:999px;font:700 36px 'Space Grotesk',sans-serif;letter-spacing:.02em;margin-top:44px}
.botao .ico{width:40px;height:40px;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.escuro .botao{background:linear-gradient(145deg,#dcc28c,#b8995c);color:#08172b}.escuro .botao .ico{stroke:#08172b}
.claro .botao{background:#08172b;color:#dcc28c}.claro .botao .ico{stroke:#dcc28c}
.acoes{display:flex;gap:18px;margin-top:30px;flex-wrap:wrap}
.aviso{margin-top:30px;font:400 24px/1.45 Inter,sans-serif;color:var(--mu);max-width:820px}
.cta{align-items:center;text-align:center}
.cta .acoes{justify-content:center}.cta .aviso{margin-left:auto;margin-right:auto}
.cta .ilus.fluxo{margin:0 0 30px;width:340px;height:340px}
.story .cta .ilus.fluxo{width:480px;height:480px}
.tela{margin-top:40px;border-radius:26px;border:1.5px solid var(--ln);overflow:hidden;box-shadow:0 30px 80px rgba(8,23,43,.35);max-height:620px;flex:none}
.tela img{display:block;width:100%}
.rotulo{margin-top:16px;font:400 22px Inter,sans-serif;color:var(--mu)}
.story h1{font-size:108px}.story h2{font-size:78px}.story .txt,.story .sub{font-size:44px}.story ul.lista li{font-size:40px}
.story .dado{font-size:260px}.story .chamada{font-size:30px}.story .botao{font-size:40px}.story .faixa span{font-size:34px}
.perfil{display:flex;align-items:center;justify-content:center;height:100%}
.perfil img{width:78%}
.destaque{display:flex;align-items:center;justify-content:center;height:100%;background:#fff}
.destaque .anel{width:760px;height:760px;border-radius:50%;background:#08172b;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;background-image:linear-gradient(rgba(199,170,112,.12) 2px,transparent 2px),linear-gradient(90deg,rgba(199,170,112,.12) 2px,transparent 2px);background-size:64px 64px}
.destaque .miolo-d{width:440px;height:440px;border-radius:50%;background:radial-gradient(circle,#ffffff 55%,#e9e3d4);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 14px rgba(199,170,112,.35),0 0 80px rgba(243,239,230,.35)}
.destaque svg{width:220px;height:220px;fill:none;stroke:#08172b;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
`;

function slideHTML(peca, s, i, total) {
  const [w, h] = TAM[peca.formato];
  const story = peca.formato === 'story';
  const base = peca.tema || 'escuro';
  const outro = base === 'escuro' ? 'claro' : 'escuro';
  const tema = s.tema || (peca.alternar === false ? base : (i % 2 === 0 ? base : outro));
  const temFaixa = !!s.dica;
  const ultimo = i === total - 1;
  // medidas: feed x story (story deixa livres ~250px no topo e ~340px na base para a interface do Instagram)
  const v = story
    ? {topo: '150px', mt: '300px', mb: temFaixa ? '520px' : '400px', rod: '360px', faixah: '470px', faixapb: '300px', fonteb: temFaixa ? '500px' : '440px', listras: '560px', ilw: '520px', ilr: '0', ilb: '0', txtw: '936px'}
    : {topo: '64px', mt: '190px', mb: temFaixa ? '200px' : '150px', rod: '58px', faixah: '150px', faixapb: '0px', fonteb: temFaixa ? '172px' : '120px', listras: temFaixa ? '190px' : '130px', ilw: s.tipo === 'capa' ? '540px' : '450px', ilr: '40px', ilb: temFaixa ? '170px' : '120px', txtw: s.ilustracao ? '540px' : '936px'};
  const contador = total > 1 ? `<span class="cont">${String(i + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}</span>` : '';
  const rotulo = peca.rotulo ? `<span class="rot">${esc(peca.rotulo)}</span>` : '';
  const chamada = s.chamada ? `<div class="chamada">${esc(s.chamada)}</div>` : '';
  let corpo = '';
  let centro = false;
  switch (s.tipo) {
    case 'capa':
      corpo = chamada + (s.numero
        ? `<div class="numgrande"><span class="n">${esc(s.numero)}</span><h1>${rico(s.titulo)}</h1></div>`
        : `<h1>${rico(s.titulo)}</h1>`) + (s.sub ? `<p class="sub">${rico(s.sub)}</p>` : '');
      break;
    case 'passo':
    case 'texto':
      corpo = `${s.icone ? `<div class="circ">${icone(s.icone)}</div>` : ''}${chamada}<h2 class="barra">${s.num ? `${esc(s.num)}. ` : ''}${rico(s.titulo)}</h2>${s.texto ? `<p class="txt">${rico(s.texto)}</p>` : ''}<div class="pontos"></div>`;
      break;
    case 'lista':
      corpo = `${s.icone ? `<div class="circ">${icone(s.icone)}</div>` : ''}${chamada}<h2>${rico(s.titulo)}</h2><ul class="lista">${(s.itens || []).map((t, k) => `<li><span class="k">${k + 1}</span><span>${rico(t)}</span></li>`).join('')}</ul>`;
      break;
    case 'dado':
      corpo = `${chamada}<div class="dado">${esc(s.numero)}</div><p class="txt">${rico(s.texto)}</p>`;
      break;
    case 'tela':
      corpo = `${chamada}<h2>${rico(s.titulo)}</h2><div class="tela"${s.altura ? ` style="max-height:${s.altura}px"` : ''}><img src="${pathToFileURL(path.resolve(AQUI, s.imagem)).href}"></div><p class="rotulo">${esc(s.rotulo || 'Tela do app com valores de exemplo')}</p>`;
      break;
    case 'cta':
      centro = true;
      corpo = `${s.ilustracao ? ilustra(s.ilustracao, 'ilus fluxo') : ''}${chamada}<h2>${rico(s.titulo)}</h2>${s.texto ? `<p class="txt" style="margin-left:auto;margin-right:auto">${rico(s.texto)}</p>` : ''}
<span class="botao">${esc(s.acao)}${icone('seta')}</span>
<div class="acoes"><span class="pill" style="text-transform:none;letter-spacing:.02em">${icone('pessoa')}${esc(s.seguir || SEGUIR)}</span>${story ? '' : `<span class="pill">${icone('salvar')}Salve este post</span>`}</div>${s.aviso ? `<p class="aviso">${rico(s.aviso)}</p>` : ''}`;
      break;
    default:
      throw new Error(`${peca.id}: tipo de slide desconhecido "${s.tipo}"`);
  }
  // ilustração: no story entra no fluxo do texto (centralizada); no feed fica no canto inferior direito
  const ilusFluxo = story && s.tipo !== 'cta' && s.ilustracao ? ilustra(s.ilustracao, 'ilus fluxo') : '';
  const ilusCanto = !story && s.tipo !== 'cta' && s.ilustracao ? ilustra(s.ilustracao, 'ilus') : '';
  const txtw = s.tipo === 'cta' ? '900px' : v.txtw;
  const faixa = temFaixa ? `<div class="faixa">${icone(s.dica_icone || 'lampada')}<span class="sep"></span><span>${rico(s.dica)}</span></div>` : '';
  const fonte = s.fonte ? `<p class="fonte">Fonte: ${esc(s.fonte)}</p>` : '';
  const capaCarrossel = s.tipo === 'capa' && peca.formato === 'carrossel';
  const rodape = temFaixa ? '' : `<div class="rodape">${capaCarrossel ? `<span class="pill">Arraste ${icone('seta')}</span><span class="pill">${icone('salvar')}Salve para depois</span>` : `<span class="url">valorumdash.com.br</span>${ultimo || story ? '' : `<span class="url">${icone('seta')}</span>`}`}</div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head>
<body class="${tema}${story ? ' story' : ''}" style="--w:${w}px;--h:${h}px;--topo:${v.topo};--mt:${v.mt};--mb:${v.mb};--rod:${v.rod};--faixah:${v.faixah};--faixapb:${v.faixapb};--fonteb:${v.fonteb};--listras:${v.listras};--ilw:${v.ilw};--ilr:${v.ilr};--ilb:${v.ilb};--txtw:${txtw}">
<div class="fundo"><div class="brilho"></div></div>${tema === 'claro' && !temFaixa && !s.fonte ? '<div class="listras"><i></i><i></i><i></i></div>' : ''}
<div class="topo"><img class="logo" src="${LOGO}"><div class="dir">${rotulo}${contador}</div></div>
${ilusCanto}<div class="miolo${centro ? ' centro cta' : ''}" id="miolo">${corpo}${ilusFluxo}</div>
${fonte}${faixa}${rodape}
</body></html>`;
}

function especialHTML(peca, s) {
  const [w, h] = TAM[peca.formato];
  const corpo = peca.formato === 'perfil'
    ? `<div class="perfil"><img src="${pathToFileURL(path.join(AQUI, 'marca', s.logo === 'simbolo' ? 'simbolo.svg' : 'lockup.svg')).href}"></div>`
    : `<div class="destaque"><div class="anel"><div class="miolo-d"><svg viewBox="0 0 24 24">${ICONES[s.icone] || ''}</svg></div></div></div>`;
  const tema = peca.formato === 'destaque' ? 'claro' : (s.tema || peca.tema || 'escuro');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body class="${tema}" style="--w:${w}px;--h:${h}px">${peca.formato === 'perfil' ? '<div class="fundo"><div class="brilho"></div></div>' : ''}${corpo}</body></html>`;
}

// Reduz o miolo até caber, sem cortar
async function ajustar(p) {
  return p.evaluate(() => {
    const m = document.getElementById('miolo');
    if (!m) return 1;
    let escala = 1;
    while (m.scrollHeight > m.clientHeight + 2 && escala > 0.55) {
      escala -= 0.04;
      m.style.zoom = escala;
    }
    return escala;
  });
}

const args = process.argv.slice(2);
const arquivos = args.length ? args.map(a => path.resolve(a)) : fs.readdirSync(path.join(AQUI, 'pecas')).filter(f => f.endsWith('.json')).map(f => path.join(AQUI, 'pecas', f));
const browser = await chromium.launch({channel: 'msedge', headless: true});
const tmp = path.join(AQUI, 'saida', '.tmp');
fs.mkdirSync(tmp, {recursive: true});
let total = 0;
const avisos = [];
try {
  for (const arq of arquivos) {
    const peca = JSON.parse(fs.readFileSync(arq, 'utf8'));
    if (!TAM[peca.formato]) throw new Error(`${arq}: formato inválido "${peca.formato}"`);
    const [w, h] = TAM[peca.formato];
    const slides = peca.slides || [];
    if (!['perfil', 'destaque'].includes(peca.formato)) {
      const ult = slides[slides.length - 1] || {};
      if (ult.tipo !== 'cta' || !/link na bio/i.test(ult.acao || '')) throw new Error(`${peca.id}: o último card precisa ser um CTA (tipo "cta") com "acao" levando ao link na bio`);
    }
    const dir = path.join(AQUI, 'saida', peca.id);
    fs.rmSync(dir, {recursive: true, force: true});
    fs.mkdirSync(dir, {recursive: true});
    const p = await browser.newPage({viewport: {width: w, height: h}});
    for (let i = 0; i < slides.length; i++) {
      const html = ['perfil', 'destaque'].includes(peca.formato) ? especialHTML(peca, slides[i]) : slideHTML(peca, slides[i], i, slides.length);
      const f = path.join(tmp, `${peca.id}-${i}.html`);
      fs.writeFileSync(f, html);
      await p.goto(pathToFileURL(f).href, {waitUntil: 'networkidle'});
      await p.evaluate(() => document.fonts.ready);
      const e = await ajustar(p);
      if (e < 0.8) avisos.push(`${peca.id} slide ${i + 1}: texto reduzido para ${Math.round(e * 100)}% — considere encurtar`);
      const nome = slides[i].arquivo || `${String(i + 1).padStart(2, '0')}.png`;
      await p.screenshot({path: path.join(dir, nome)});
      total++;
    }
    await p.close();
    if (peca.legenda) {
      const tags = (peca.hashtags || []).map(t => t.startsWith('#') ? t : '#' + t).join(' ');
      fs.writeFileSync(path.join(dir, 'legenda.txt'), peca.legenda.trim() + (tags ? '\n\n' + tags : '') + '\n');
    }
    console.log(`ok  ${peca.id} (${slides.length} imagem(ns))`);
  }
} finally {
  await browser.close();
  fs.rmSync(tmp, {recursive: true, force: true});
}
// Galeria para revisão: saida/index.html com todas as peças e legendas
const base = path.join(AQUI, 'saida');
const ids = fs.readdirSync(base, {withFileTypes: true}).filter(d => d.isDirectory() && !d.name.startsWith('.')).map(d => d.name).sort().reverse();
const blocos = ids.map(id => {
  const dir = path.join(base, id);
  const imgs = fs.readdirSync(dir).filter(f => f.endsWith('.png')).sort();
  const leg = fs.existsSync(path.join(dir, 'legenda.txt')) ? fs.readFileSync(path.join(dir, 'legenda.txt'), 'utf8') : '';
  return '<section><h2>' + esc(id) + '</h2><div class="imgs">' + imgs.map(f => '<a href="' + id + '/' + f + '" target="_blank"><img src="' + id + '/' + f + '"></a>').join('') + '</div>' + (leg ? '<pre>' + esc(leg) + '</pre>' : '') + '</section>';
}).join('');
fs.writeFileSync(path.join(base, 'index.html'), '<!doctype html><meta charset="utf-8"><title>Valorum · peças do Instagram</title><style>body{font-family:Segoe UI,sans-serif;background:#eef0f3;margin:0;padding:24px;color:#08172b}section{background:#fff;border-radius:12px;padding:18px;margin-bottom:22px}h2{margin:0 0 12px;font-size:18px}.imgs{display:flex;gap:10px;overflow-x:auto}.imgs img{height:340px;border-radius:6px;border:1px solid #ddd}pre{white-space:pre-wrap;background:#f6f4ef;padding:12px;border-radius:8px;font:14px/1.5 Segoe UI,sans-serif}</style><h1>Peças do Instagram — revisão</h1>' + blocos);
console.log('Galeria: ' + path.join(base, 'index.html'));
for (const a of avisos) console.log('AVISO ' + a);
console.log(`${total} imagem(ns) gerada(s) em ${base}`);
