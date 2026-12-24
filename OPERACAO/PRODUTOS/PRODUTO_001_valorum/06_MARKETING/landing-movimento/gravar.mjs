// Grava o vídeo de simulação do protótipo (T-0048), sem publicar nada.
// A página roda no Edge do Windows (Playwright da worktree candidata) com relógio controlado:
// a cada quadro o relógio avança 1/fps s, então Lenis, GSAP, Framer Motion e as animações CSS
// andam exatamente um quadro, e a rolagem vem de eventos reais de roda do mouse.
// Uso: node gravar.mjs <saida.mp4> [--fps 60] [--amostra <a cada N quadros> <pasta>] [--sem-video]
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const req = createRequire('C:/Users/User/Documents/VALORUM/worktrees/candidata/package.json');
const { chromium } = req('playwright');
const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.join(aqui, 'dist');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args[i + 1]; };
const saida = path.resolve(args[0] || 'simulacao.mp4');
const fps = Number(opt('--fps', 60));
const amostraN = Number(opt('--amostra', 0));
const amostraDir = amostraN ? path.resolve(args[args.indexOf('--amostra') + 2]) : null;
const semVideo = args.includes('--sem-video');
const W = 1920, H = 1080;
if (!fs.existsSync(path.join(raiz, 'index.html'))) { console.error('ERRO: rode "npx vite build" antes.'); process.exit(1); }

const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  let f = path.join(raiz, decodeURIComponent(q.url.split('?')[0]));
  if (f === raiz + path.sep) f = path.join(raiz, 'index.html');
  if (!f.startsWith(raiz) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', tipos[path.extname(f)] || 'application/octet-stream');
  fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1');
await new Promise((r) => srv.once('listening', r));

// Relógio virtual: requestAnimationFrame, performance.now e Date.now passam a obedecer __passo().
// Framer Motion usa o próprio laço (sem WAAPI) e as animações CSS são posicionadas a cada quadro.
const relogio = () => {
  let vt = 0; const base = Date.now(); const fila = new Map(); let id = 0;
  performance.now = () => vt;
  Date.now = () => base + vt;
  window.requestAnimationFrame = (cb) => { fila.set(++id, cb); return id; };
  window.cancelAnimationFrame = (i) => fila.delete(i);
  delete Element.prototype.animate;
  const inicio = new WeakMap();
  // Cursor visível no vídeo (a captura de tela não mostra o ponteiro do sistema).
  addEventListener('DOMContentLoaded', () => {
    const c = document.createElement('div');
    c.innerHTML = '<i></i>';
    c.style.cssText = 'position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border:1.5px solid rgba(241,221,166,.95);border-radius:50%;z-index:99999;pointer-events:none;box-shadow:0 0 18px rgba(212,168,83,.45);transition:none';
    c.firstChild.style.cssText = 'position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#F1DDA6';
    document.body.appendChild(c);
    let esc = 1;
    const pos = (x, y) => { c.style.transform = `translate(${x}px,${y}px) scale(${esc})`; c.dataset.x = x; c.dataset.y = y; };
    addEventListener('mousemove', (e) => pos(e.clientX, e.clientY), true);
    addEventListener('mousedown', () => { esc = 0.7; pos(+c.dataset.x, +c.dataset.y); }, true);
    addEventListener('mouseup', () => { esc = 1; pos(+c.dataset.x, +c.dataset.y); }, true);
  });
  window.__passo = (dt) => {
    vt += dt;
    const lote = [...fila.values()]; fila.clear();
    for (const cb of lote) { try { cb(vt); } catch (e) { console.error(e); } }
    for (const a of document.getAnimations()) {
      let i0 = inicio.get(a);
      if (i0 === undefined) { i0 = vt - (Number(a.currentTime) || 0); inicio.set(a, i0); a.pause(); }
      a.currentTime = vt - i0;
    }
  };
};

const navegador = await chromium.launch({ channel: 'msedge' });
const pagina = await navegador.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const erros = [];
pagina.on('pageerror', (e) => erros.push(String(e)));
pagina.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
await pagina.addInitScript(relogio);
await pagina.goto(`http://127.0.0.1:${srv.address().port}/`);
await pagina.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
await pagina.mouse.move(W * 0.5, H * 0.92);

let ff = null;
if (!semVideo) {
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps), '-movflags', '+faststart', saida], { stdio: ['pipe', 'inherit', 'inherit'] });
}
if (amostraDir) fs.mkdirSync(amostraDir, { recursive: true });

let n = 0; const t0 = Date.now();
let mouse = { x: W * 0.5, y: H * 0.92 };
async function quadro() {
  await pagina.evaluate((dt) => window.__passo(dt), 1000 / fps);
  const jpg = await pagina.screenshot({ type: 'jpeg', quality: 92 });
  if (ff && !ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once('drain', r));
  if (amostraDir && n % amostraN === 0) fs.writeFileSync(path.join(amostraDir, `q-${String(n).padStart(5, '0')}.jpg`), jpg);
  if (n % 300 === 0) console.log(`quadro ${n} (${(n / fps).toFixed(1)} s de vídeo, ${Math.round((Date.now() - t0) / 1000)} s gastos)`);
  n++;
}
const segura = async (s) => { for (let i = 0, k = Math.round(s * fps); i < k; i++) await quadro(); };
const suave = (p) => 0.5 - 0.5 * Math.cos(Math.PI * p);

// Roda do mouse: o total é distribuído em pulsos por quadro, com aceleração e frenagem; o Lenis dá a inércia.
async function rolar(px, s) {
  const k = Math.round(s * fps); let feito = 0;
  for (let i = 1; i <= k; i++) {
    const alvo = Math.round(px * suave(i / k)); const d = alvo - feito; feito = alvo;
    if (d) await pagina.mouse.wheel(0, d);
    await quadro();
  }
}
const topoDe = (sel) => pagina.evaluate((s) => document.querySelector(s).getBoundingClientRect().top, sel);
async function rolarAte(sel, folga, s) { await rolar(Math.round((await topoDe(sel)) - folga), s); }
async function moverPara(x, y, s) {
  const de = { ...mouse }; const k = Math.max(1, Math.round(s * fps));
  for (let i = 1; i <= k; i++) {
    const p = suave(i / k); mouse = { x: de.x + (x - de.x) * p, y: de.y + (y - de.y) * p };
    await pagina.mouse.move(mouse.x, mouse.y); await quadro();
  }
}
const centro = (sel, i = 0) => pagina.evaluate(([s, i]) => { const r = document.querySelectorAll(s)[i].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, [sel, i]);
async function irAo(sel, i, s, dx = 0, dy = 0) { const c = await centro(sel, i); await moverPara(c.x + dx, c.y + dy, s); }
async function clicar() { await pagina.mouse.down(); await quadro(); await quadro(); await pagina.mouse.up(); }

try {
  // 1. Abertura: emblema, título, telas.
  await segura(3.2);
  await irAo('.hero .mag', 0, 1.0, -40, 0);           // botão magnético
  await moverPara(mouse.x + 60, mouse.y + 14, 0.8);
  await segura(0.4);
  await irAo('.tela-cartao', 1, 0.8);                   // hover nas telas
  await segura(0.5);
  await irAo('.tela-cartao', 2, 0.7);
  await segura(0.4);
  await moverPara(W * 0.62, H * 0.5, 0.5);

  // 2. Rolagem com inércia e parallax do hero; cortina da 1ª seção.
  await rolar(H * 0.55, 1.5);
  await segura(0.9);                                     // o Lenis continua deslizando
  await rolarAte('#comecar', 40, 2.0);
  await segura(0.6);
  for (let i = 0; i < 3; i++) { await irAo('.etapa', i, 0.5); await segura(0.3); }

  // 3. Sobre: a linha do gráfico se desenha com a rolagem.
  await rolarAte('#sobre', -20, 2.4);
  await segura(0.4);
  await rolarAte('.tres', 330, 2.6);
  await segura(0.7);
  await irAo('.tres .cartao', 0, 0.5); await segura(0.3);
  await irAo('.tres .cartao', 2, 0.6); await segura(0.3);

  // 4. Funcionalidades 01-04.
  await rolarAte('#funcionalidades', -60, 2.2);
  await segura(0.5);
  await rolarAte('.func', 250, 1.4);
  await segura(0.5);
  for (let i = 0; i < 4; i++) { await irAo('.func-item', i, 0.5, -120, 0); await segura(1.15); }
  await irAo('.func-item', 1, 0.5, -120, 0); await clicar(); await segura(0.9);

  // 5. Benefícios: carrossel.
  await rolarAte('#beneficios', -40, 2.2);
  await segura(0.4);
  await rolarAte('.ben-topo', 150, 1.0);
  await segura(0.3);
  await irAo('.seta-btn', 1, 0.6); await segura(0.2); await clicar(); await segura(1.2);
  await clicar(); await segura(1.2);
  await irAo('.pontos button', 0, 0.6); await clicar(); await segura(1.1);
  await irAo('.ben-item', 1, 0.6); await segura(0.6);

  // 6. Privacidade (seção clara).
  await rolarAte('#privacidade', -40, 2.4);
  await segura(0.9);
  await rolarAte('.quatro', 560, 1.6);
  await segura(0.5);
  await irAo('.quatro .cartao', 1, 0.6); await segura(0.4);
  await irAo('.quatro .cartao', 2, 0.5); await segura(0.4);

  // 7. Perguntas: acordeão.
  await rolarAte('#perguntas', -40, 2.2);
  await segura(0.4);
  await rolarAte('.faq', 260, 0.8);
  await irAo('.faq-p', 0, 0.6, 300, 0); await clicar(); await segura(1.2);
  await irAo('.faq-p', 3, 0.7, 300, 0); await clicar(); await segura(1.4);
  await irAo('.faq-p', 5, 0.7, 300, 0); await clicar(); await segura(1.2);

  // 8. Rodapé com a marca.
  await rolarAte('#rodape', -10, 2.4);
  await segura(0.5);
  await rolarAte('.rodape-acoes', 560, 1.2);
  await irAo('.sec-rodape .mag', 0, 0.8, -50, 0);
  await moverPara(mouse.x + 50, mouse.y - 10, 0.8);
  await segura(0.3);
  await moverPara(W * 0.5, H * 0.95, 0.5);
  await rolar(H * 2.2, 2.4);
  await segura(1.6);
} finally {
  if (ff) {
    ff.stdin.end();
    const codigo = await new Promise((r) => ff.on('close', r));
    if (codigo !== 0) console.error('ffmpeg terminou com código ' + codigo);
  }
  await navegador.close();
  srv.close();
  console.log(`${n} quadros (${(n / fps).toFixed(1)} s) em ${Math.round((Date.now() - t0) / 1000)} s`);
  if (erros.length) console.log('ERROS DA PÁGINA:\n' + [...new Set(erros)].join('\n'));
  if (!semVideo) console.log('vídeo:', saida);
}
