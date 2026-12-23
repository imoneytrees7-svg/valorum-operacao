// Renderiza cena.html em MP4 (T-0047), sem instalar nada: Playwright da worktree candidata + Edge do Windows + ffmpeg.
// Uso: node render.mjs <saida.mp4> [--fps 60] [--quadros t1,t2,...  (só capturas PNG para conferência)]
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const req = createRequire('C:/Users/User/Documents/VALORUM/worktrees/candidata/package.json');
const { chromium } = req('playwright');
const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(aqui, '../..'); // PRODUTO_001_valorum: a cena usa ../../05_IDENTIDADE_VISUAL
const args = process.argv.slice(2);
const saida = path.resolve(args[0] || 'valorum-campanha.mp4');
const opt = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args[i + 1]; };
const fps = Number(opt('--fps', 60));
const quadros = opt('--quadros', null);

const tipos = { '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => {
  const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(raiz) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', tipos[path.extname(f)] || 'application/octet-stream');
  fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));

const navegador = await chromium.launch({ channel: 'msedge' });
const pagina = await navegador.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await pagina.goto(`http://127.0.0.1:${srv.address().port}/06_MARKETING/video-campanha/cena.html`);
await pagina.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  // Fundos das telas do mosaico: espera carregar.
  await Promise.all([...document.querySelectorAll('#s5 figure')].map(f => new Promise(ok => { const im = new Image(); im.onload = im.onerror = ok; im.src = f.style.backgroundImage.slice(5, -2); })));
});
const duracao = await pagina.evaluate(() => window.DURACAO);

try {
  if (quadros) {
    fs.mkdirSync(saida, { recursive: true });
    for (const t of quadros.split(',').map(Number)) {
      await pagina.evaluate(t => window.seek(t), t);
      await pagina.screenshot({ path: path.join(saida, `q-${String(t).padStart(5, '0')}.png`) });
    }
    console.log('quadros em', saida);
  } else {
    fs.mkdirSync(path.dirname(saida), { recursive: true });
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(fps), '-movflags', '+faststart', saida], { stdio: ['pipe', 'inherit', 'inherit'] });
    const total = Math.round(duracao * fps);
    const inicio = Date.now();
    for (let i = 0; i < total; i++) {
      await pagina.evaluate(t => window.seek(t), i / fps);
      const jpg = await pagina.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(jpg)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 150 === 0) console.log(`quadro ${i}/${total} (${Math.round((Date.now() - inicio) / 1000)} s)`);
    }
    ff.stdin.end();
    const codigo = await new Promise(r => ff.on('close', r));
    if (codigo !== 0) throw Error('ffmpeg terminou com código ' + codigo);
    console.log('vídeo salvo em', saida, `(${total} quadros, ${Math.round((Date.now() - inicio) / 1000)} s)`);
  }
} finally {
  await navegador.close();
  srv.close();
}
