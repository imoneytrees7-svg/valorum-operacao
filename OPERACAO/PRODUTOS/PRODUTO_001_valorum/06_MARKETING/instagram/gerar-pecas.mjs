// Gera as imagens do Instagram da Valorum a partir de arquivos JSON em pecas/.
// Uso: node gerar-pecas.mjs [arquivo.json ...]   (sem argumentos: todos os JSON de pecas/)
// Saída: saida/<id>/NN.png  (post e carrossel 1080x1350; story e capas de destaque 1080x1920; perfil 1080x1080)
// Usa o Playwright já instalado no app (variável VALORUM_APP ou o caminho padrão) e o Edge do Windows.
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL, fileURLToPath} from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const APP = process.env.VALORUM_APP || 'C:/Users/User/Documents/VALORUM/worktrees/candidata';
const {chromium} = createRequire(path.join(APP, 'package.json'))('@playwright/test');

const TAM = {post: [1080, 1350], carrossel: [1080, 1350], story: [1080, 1920], destaque: [1080, 1920], perfil: [1080, 1080]};
const LOGO = pathToFileURL(path.join(AQUI, 'marca', 'lockup.svg')).href;
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **trecho** vira destaque dourado; quebra de linha vira <br>
const rico = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<em>$1</em>').replace(/\n/g, '<br>');

const ICONES = {
  inicio: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cartao: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  patrimonio: '<path d="M3 20h18M5 20V10M10 20V6M15 20v-8M20 20V4"/>',
  dicas: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  privacidade: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  meses: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
  perguntas: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Libre+Baskerville:wght@400;700&family=Space+Grotesk:wght@500;600;700&display=block');
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:Inter,'Segoe UI',sans-serif;background:var(--bg);color:var(--tx);position:relative;-webkit-font-smoothing:antialiased}
.escuro{--bg:#08172b;--card:#12233d;--tx:#f8fafc;--mu:#a9b6c8;--ac:#c7aa70;--ac2:#dcc28c;--ln:rgba(199,170,112,.28)}
.claro{--bg:#ffffff;--card:#f6f4ef;--tx:#08172b;--mu:#4f5f74;--ac:#8a6a2b;--ac2:#a88b52;--ln:rgba(199,170,112,.45)}
.claro .moldura{position:absolute;inset:30px;border:3px solid rgba(199,170,112,.7);border-radius:30px}
.claro .fundo .brilho{background:radial-gradient(circle,rgba(199,170,112,.22),transparent 65%)}
.claro .fundo .barras{opacity:.22}
.claro ul.lista li{border-color:rgba(199,170,112,.5)}
.claro .tela{box-shadow:0 24px 60px rgba(8,23,43,.18)}
.claro .botao{background:#08172b;color:#dcc28c}
.escuro .botao{background:#c7aa70;color:#08172b}
.claro .logo{filter:none}
.fundo{position:absolute;inset:0;pointer-events:none}
.fundo .brilho{position:absolute;width:900px;height:900px;border-radius:50%;right:-380px;top:-380px;background:radial-gradient(circle,rgba(199,170,112,.16),transparent 65%)}
.fundo .barras{position:absolute;right:70px;bottom:150px;display:flex;align-items:flex-end;gap:16px;opacity:.16}
.fundo .barras i{display:block;width:34px;background:var(--ac);border-radius:6px 6px 0 0}
.topo{position:absolute;left:80px;right:80px;top:var(--topo);display:flex;justify-content:space-between;align-items:center}
.logo{height:74px}
.cont{font:600 26px 'Space Grotesk',sans-serif;color:var(--mu);letter-spacing:.08em}
.miolo{position:absolute;left:80px;right:80px;top:var(--mt);bottom:var(--mb);display:flex;flex-direction:column;justify-content:center}
.rodape{position:absolute;left:80px;right:80px;bottom:var(--rod);display:flex;justify-content:space-between;align-items:center;font:500 26px 'Space Grotesk',sans-serif;color:var(--mu);letter-spacing:.04em}
.rodape .seta{color:var(--ac);font-weight:700}
.chamada{font:700 28px 'Space Grotesk',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--ac);margin-bottom:34px}
.regua{width:120px;height:4px;background:var(--ac);border-radius:2px;margin:40px 0}
h1{font:700 88px/1.12 'Libre Baskerville',Georgia,serif;letter-spacing:-.01em}
h2{font:700 62px/1.18 'Libre Baskerville',Georgia,serif}
em{font-style:normal;color:var(--ac2)}
.claro em{color:var(--ac)}
.sub{font:400 38px/1.45 Inter,sans-serif;color:var(--mu)}
.txt{font:400 40px/1.5 Inter,sans-serif;color:var(--tx);margin-top:36px}
.txt b{font-weight:600}
.num{font:700 30px 'Space Grotesk',sans-serif;color:var(--ac);letter-spacing:.1em;margin-bottom:26px}
ul.lista{list-style:none;margin-top:40px;display:flex;flex-direction:column;gap:26px}
ul.lista li{font:400 38px/1.4 Inter,sans-serif;padding:28px 34px 28px 92px;background:var(--card);border:1px solid var(--ln);border-radius:22px;position:relative}
ul.lista li::before{content:attr(data-n);position:absolute;left:30px;top:28px;font:700 34px 'Space Grotesk',sans-serif;color:var(--ac)}
.grande{font:700 190px/1 'Space Grotesk',sans-serif;color:var(--ac2);letter-spacing:-.03em}
.claro .grande{color:var(--ac)}
.fonte{position:absolute;left:80px;right:80px;bottom:calc(var(--rod) + 70px);font:400 24px/1.4 Inter,sans-serif;color:var(--mu)}
.botao{display:inline-block;margin-top:56px;padding:30px 52px;border-radius:999px;background:var(--ac);color:#08172b;font:700 34px 'Space Grotesk',sans-serif;letter-spacing:.04em;align-self:flex-start}
.aviso{margin-top:40px;font:400 26px/1.45 Inter,sans-serif;color:var(--mu)}
.tela{max-height:640px;margin-top:44px;border-radius:24px;border:1px solid var(--ln);overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35)}
.tela img{display:block;width:100%}
.rotulo{margin-top:14px;font:400 22px Inter,sans-serif;color:var(--mu)}
.perfil{display:flex;align-items:center;justify-content:center;height:100%}
.perfil img{width:78%}
.destaque{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:70px}
.destaque .circ{width:640px;height:640px;border-radius:50%;border:6px solid var(--ac);display:flex;align-items:center;justify-content:center}
.destaque svg{width:320px;height:320px;stroke:var(--ac);fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.destaque .nome{font:700 64px 'Space Grotesk',sans-serif;color:var(--tx);letter-spacing:.06em;text-transform:uppercase}
.story h1{font-size:100px}.story h2{font-size:74px}.story .txt,.story .sub{font-size:46px}.story ul.lista li{font-size:44px;padding-left:100px}.story .grande{font-size:220px}.story .chamada{font-size:32px}.story .botao{font-size:38px}
`;

function barras() {
  const h = [90, 150, 120, 210, 170, 260, 230];
  return `<div class="barras">${h.map(x => `<i style="height:${x}px"></i>`).join('')}</div>`;
}

function slideHTML(peca, s, i, total) {
  const [w, h] = TAM[peca.formato];
  const story = peca.formato === 'story';
  // Story: margens livres para a interface do Instagram (topo ~250px, base ~340px)
  const v = story ? {topo: '120px', mt: '300px', mb: '420px', rod: '170px'} : {topo: '70px', mt: '190px', mb: '170px', rod: '70px'};
  const base = peca.tema || 'escuro';
  const outro = base === 'escuro' ? 'claro' : 'escuro';
  const tema = s.tema || (peca.alternar === false ? base : (i % 2 === 0 ? base : outro));
  const contador = total > 1 ? `<span class="cont">${i + 1}/${total}</span>` : '<span></span>';
  const rodDir = s.tipo === 'capa' && peca.formato === 'carrossel' ? '<span class="seta">arraste →</span>' : '';
  let corpo = '';
  const fundoExtra = s.tipo === 'capa' ? barras() : '';
  switch (s.tipo) {
    case 'capa':
      corpo = `${s.chamada ? `<div class="chamada">${esc(s.chamada)}</div>` : ''}<h1>${rico(s.titulo)}</h1>${s.sub ? `<div class="regua"></div><p class="sub">${rico(s.sub)}</p>` : ''}`;
      break;
    case 'texto':
      corpo = `${s.num ? `<div class="num">${esc(s.num)}</div>` : ''}<h2>${rico(s.titulo)}</h2>${s.texto ? `<p class="txt">${rico(s.texto)}</p>` : ''}`;
      break;
    case 'lista':
      corpo = `${s.chamada ? `<div class="chamada">${esc(s.chamada)}</div>` : ''}<h2>${rico(s.titulo)}</h2><ul class="lista">${(s.itens || []).map((t, k) => `<li data-n="${String(k + 1).padStart(2, '0')}">${rico(t)}</li>`).join('')}</ul>`;
      break;
    case 'dado':
      corpo = `${s.chamada ? `<div class="chamada">${esc(s.chamada)}</div>` : ''}<div class="grande">${esc(s.numero)}</div><p class="txt">${rico(s.texto)}</p>`;
      break;
    case 'tela':
      corpo = `${s.chamada ? `<div class="chamada">${esc(s.chamada)}</div>` : ''}<h2>${rico(s.titulo)}</h2><div class="tela"${s.altura ? ` style="max-height:${s.altura}px"` : ''}><img src="${pathToFileURL(path.resolve(AQUI, s.imagem)).href}"></div><p class="rotulo">${esc(s.rotulo || 'Tela do app com valores de exemplo')}</p>`;
      break;
    case 'cta':
      corpo = `${s.chamada ? `<div class="chamada">${esc(s.chamada)}</div>` : ''}<h2>${rico(s.titulo)}</h2>${s.texto ? `<p class="txt">${rico(s.texto)}</p>` : ''}${s.acao ? `<span class="botao">${esc(s.acao)}</span>` : ''}${s.aviso ? `<p class="aviso">${rico(s.aviso)}</p>` : ''}`;
      break;
    default:
      throw new Error(`${peca.id}: tipo de slide desconhecido "${s.tipo}"`);
  }
  const fonte = s.fonte ? `<p class="fonte">Fonte: ${esc(s.fonte)}</p>` : '';
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head>
<body class="${tema}${story ? ' story' : ''}" style="--w:${w}px;--h:${h}px;--topo:${v.topo};--mt:${v.mt};--mb:${v.mb};--rod:${v.rod}">
<div class="fundo"><div class="brilho"></div>${fundoExtra}</div>${tema === 'claro' ? '<div class="moldura"></div>' : ''}
<div class="topo"><img class="logo" src="${LOGO}">${contador}</div>
<div class="miolo" id="miolo">${corpo}</div>${fonte}
<div class="rodape"><span>valorumdash.com.br</span>${rodDir}</div>
</body></html>`;
}

function especialHTML(peca, s) {
  const [w, h] = TAM[peca.formato];
  const tema = s.tema || peca.tema || 'escuro';
  const corpo = peca.formato === 'perfil'
    ? `<div class="perfil"><img src="${pathToFileURL(path.join(AQUI, 'marca', s.logo === 'simbolo' ? 'simbolo.svg' : 'lockup.svg')).href}"></div>`
    : `<div class="destaque"><div class="circ"><svg viewBox="0 0 24 24">${ICONES[s.icone] || ''}</svg></div></div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body class="${tema}" style="--w:${w}px;--h:${h}px"><div class="fundo"><div class="brilho"></div></div>${corpo}</body></html>`;
}

// Reduz o texto do miolo até caber, sem cortar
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
let total = 0, avisos = [];
try {
  for (const arq of arquivos) {
    const peca = JSON.parse(fs.readFileSync(arq, 'utf8'));
    if (!TAM[peca.formato]) throw new Error(`${arq}: formato inválido "${peca.formato}"`);
    const [w, h] = TAM[peca.formato];
    const dir = path.join(AQUI, 'saida', peca.id);
    fs.rmSync(dir, {recursive: true, force: true});
    fs.mkdirSync(dir, {recursive: true});
    const p = await browser.newPage({viewport: {width: w, height: h}});
    const slides = peca.slides || [];
    if (TAM[peca.formato] && !['perfil', 'destaque'].includes(peca.formato)) {
      const ult = slides[slides.length - 1] || {};
      if (ult.tipo !== 'cta' || !/link na bio/i.test(ult.acao || '')) throw new Error(`${peca.id}: o último card precisa ser um CTA (tipo "cta") com "acao" levando ao link na bio`);
    }
    for (let i = 0; i < slides.length; i++) {
      const html = ['perfil', 'destaque'].includes(peca.formato) ? especialHTML(peca, slides[i]) : slideHTML(peca, slides[i], i, slides.length);
      const f = path.join(tmp, `${peca.id}-${i}.html`);
      fs.writeFileSync(f, html);
      await p.goto(pathToFileURL(f).href, {waitUntil: 'networkidle'});
      await p.evaluate(() => document.fonts.ready);
      const esc = await ajustar(p);
      if (esc < 0.8) avisos.push(`${peca.id} slide ${i + 1}: texto reduzido para ${Math.round(esc * 100)}% — considere encurtar`);
      const nome = slides[i].arquivo || `${String(i + 1).padStart(2, '0')}.png`;
      await p.screenshot({path: path.join(dir, nome)});
      total++;
    }
    await p.close();
    // legenda pronta para colar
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
console.log(`${total} imagem(ns) gerada(s) em ${path.join(AQUI, 'saida')}`);
