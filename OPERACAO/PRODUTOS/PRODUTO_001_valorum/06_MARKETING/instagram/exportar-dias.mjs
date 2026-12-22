// Monta a pasta de postagem manual: uma subpasta por dia, com as imagens de cada peça
// e um bloco de notas (LEGENDAS.txt) com as legendas do dia, mais o CALENDARIO.txt na raiz.
// Uso: node exportar-dias.mjs [pasta-destino]
// Padrão: C:\Users\User\Documents\VALORUM\Instagram Valorum
// Antes, gere as imagens: node gerar-pecas.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const DEST = path.resolve(process.argv[2] || 'C:/Users/User/Documents/VALORUM/Instagram Valorum');
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const NOME_FORMATO = {post: 'Post', carrossel: 'Carrossel', story: 'Story'};
const BOM = '\ufeff';
const txt = linhas => BOM + linhas.join('\r\n') + '\r\n'; // UTF-8 com BOM e CRLF: abre certo no Bloco de Notas
const limpo = s => String(s).replace(/[<>:"/\\|?*]/g, '').replace(/\s+/g, ' ').trim();

// estado de revisão/aprovação vem de PECAS.md (tabela "Peças prontas")
const estado = {};
const pecasMd = path.join(AQUI, 'PECAS.md');
if (fs.existsSync(pecasMd)) {
  for (const l of fs.readFileSync(pecasMd, 'utf8').split('\n')) {
    const c = l.split('|').map(x => x.trim());
    if (c.length > 6 && /^\d{4}-\d{2}-\d{2}|^fixado/.test(c[1])) estado[c[1]] = {revisao: c[4], aprovacao: c[5], postado: c[6]};
  }
}

const pecas = fs.readdirSync(path.join(AQUI, 'pecas')).filter(f => f.endsWith('.json'))
  .map(f => JSON.parse(fs.readFileSync(path.join(AQUI, 'pecas', f), 'utf8')))
  .filter(p => NOME_FORMATO[p.formato]);

const grupos = new Map(); // chave da pasta do dia -> peças
for (const p of pecas) {
  const m = /^(\d{4}-\d{2}-\d{2})/.exec(p.horario_sugerido || p.id);
  const fixado = p.fixado || /fixad/.test(p.id);
  const chave = fixado ? '00 - Posts fixados (postar primeiro)' : (() => {
    const d = new Date(m[1] + 'T12:00:00');
    return `${m[1]} (${DIAS[d.getDay()]})`;
  })();
  if (!grupos.has(chave)) grupos.set(chave, []);
  grupos.get(chave).push(p);
}

fs.mkdirSync(DEST, {recursive: true});
const calendario = [
  'CALENDÁRIO DE PUBLICAÇÕES — INSTAGRAM DA VALORUM (orgânico)',
  `Gerado em ${new Date().toLocaleString('pt-BR', {timeZone: 'America/Sao_Paulo'})}`,
  '',
  'Como usar:',
  '1. Abra a pasta do dia. Cada peça tem uma pasta com as imagens na ordem (01, 02, 03...).',
  '2. O arquivo LEGENDAS.txt do dia tem a legenda pronta de cada peça: copie e cole no Instagram.',
  '3. Carrossel: selecione as imagens na ordem. Story: uma imagem por vez; adesivos indicados no LEGENDAS.txt.',
  '4. Só poste peças com revisão e aprovação registradas (coluna "situação" abaixo).',
  '5. Depois de postar, avise na sessão do Claude ("postei <dia>") para registrar no diário.',
  '',
];
let total = 0;
for (const chave of [...grupos.keys()].sort()) {
  const lista = grupos.get(chave).sort((a, b) => String(a.horario_sugerido).localeCompare(String(b.horario_sugerido)));
  const dirDia = path.join(DEST, chave);
  // pasta aberta no Explorador não pode ser apagada: nesse caso, limpa o que der e sobrescreve
  try { fs.rmSync(dirDia, {recursive: true, force: true}); } catch (e) {
    console.warn(`aviso: não deu para apagar ${chave} (pasta aberta?); os arquivos serão sobrescritos`);
    for (const x of fs.readdirSync(dirDia)) { try { fs.rmSync(path.join(dirDia, x), {recursive: true, force: true}); } catch {} }
  }
  fs.mkdirSync(dirDia, {recursive: true});
  const legendas = [`LEGENDAS — ${chave}`, ''];
  calendario.push(chave.toUpperCase());
  lista.forEach((p, i) => {
    const hora = (/\d{2}:\d{2}/.exec(p.horario_sugerido || '') || ['--:--'])[0].replace(':', 'h');
    const tema = p.tema_titulo || p.id.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/^(carrossel|post|story|fixado)-?/, '').replace(/-/g, ' ');
    const nomePeca = limpo(`${String(i + 1).padStart(2, '0')} - ${hora} - ${NOME_FORMATO[p.formato]} - ${tema}`);
    const origem = path.join(AQUI, 'saida', p.id);
    if (!fs.existsSync(origem)) throw new Error(`Sem imagens para ${p.id}: rode node gerar-pecas.mjs antes`);
    const dirPeca = path.join(dirDia, nomePeca);
    fs.mkdirSync(dirPeca, {recursive: true});
    const imgs = fs.readdirSync(origem).filter(f => f.endsWith('.png')).sort();
    for (const f of imgs) fs.copyFileSync(path.join(origem, f), path.join(dirPeca, f));
    total += imgs.length;
    const st = estado[p.id] || {};
    const situacao = /^A-\d+/.test(st.aprovacao || '') ? `aprovado (${st.aprovacao})` : 'AGUARDANDO APROVAÇÃO — não postar ainda';
    const tags = (p.hashtags || []).map(t => t.startsWith('#') ? t : '#' + t).join(' ');
    legendas.push('='.repeat(60));
    legendas.push(`${nomePeca}`);
    legendas.push(`Pasta: ${nomePeca}  ·  ${imgs.length} imagem(ns)  ·  pilar: ${p.pilar || '—'}`);
    legendas.push(`Situação: ${situacao}`);
    if (p.story_adesivo) legendas.push(`Adesivo no Instagram: ${p.story_adesivo}`);
    legendas.push('-'.repeat(60));
    if (p.formato === 'story') {
      legendas.push(p.legenda ? p.legenda.trim() : '(story não tem legenda)');
    } else {
      legendas.push((p.legenda || '').trim());
      if (tags) legendas.push('', tags);
    }
    if (p.fontes?.length) legendas.push('', 'Fontes (não precisa colar): ' + p.fontes.join(' ; '));
    legendas.push('');
    calendario.push(`  ${hora}  ${NOME_FORMATO[p.formato].padEnd(9)} ${tema}  [${p.pilar || '—'}]  — ${situacao}`);
  });
  fs.writeFileSync(path.join(dirDia, 'LEGENDAS.txt'), txt(legendas.flatMap(l => String(l).split('\n'))));
  calendario.push('');
}
// semanas seguintes: pauta da ESTRATEGIA_INSTAGRAM.md §6 (textos e imagens saem na rotina diária)
const est = fs.existsSync(path.join(AQUI, 'ESTRATEGIA_INSTAGRAM.md')) ? fs.readFileSync(path.join(AQUI, 'ESTRATEGIA_INSTAGRAM.md'), 'utf8') : '';
const sec6 = (/## 6\.[\s\S]*?(?=\n## 7\.)/.exec(est) || [''])[0];
const semanas = sec6.split(/\n### /).slice(1).filter(b => !/JSON prontos/.test(b.split('\n')[0]));
if (semanas.length) {
  calendario.push('='.repeat(60), 'PRÓXIMAS SEMANAS — PAUTA (textos e imagens serão feitos pelo /instagram-dia e passam por revisão e aprovação)', '');
  const fmt = {C: 'Carrossel', S: 'Stories'};
  for (const b of semanas) {
    const [titulo, ...resto] = b.split('\n');
    calendario.push(titulo.trim().toUpperCase());
    for (const l of resto) {
      const c = l.split('|').map(x => x.trim());
      if (c.length < 6 || !/^[A-Z][a-zá]{2} \d{2}\/\d{2}/.test(c[1])) continue;
      const tema = c[5].replace(/\*\*\[Revisor\]\*\*.*$/, '').replace(/\*\*/g, '').replace(/`/g, '').trim();
      calendario.push(`  ${c[1]}  ${c[2].padEnd(13)} ${(fmt[c[3]] || c[3]).padEnd(9)} ${tema}`);
    }
    calendario.push('');
  }
}
fs.writeFileSync(path.join(DEST, 'CALENDARIO.txt'), txt(calendario));
if (fs.existsSync(path.join(AQUI, 'BIO.txt'))) { fs.mkdirSync(path.join(DEST, '00 - Perfil'), {recursive: true}); fs.writeFileSync(path.join(DEST, '00 - Perfil', 'BIO E PERFIL.txt'), txt(fs.readFileSync(path.join(AQUI, 'BIO.txt'), 'utf8').split('\n'))); }
// foto de perfil e capas de destaque
for (const [id, nome] of [['00-perfil', 'Foto de perfil'], ['00-destaques', 'Capas dos destaques']]) {
  const o = path.join(AQUI, 'saida', id);
  if (!fs.existsSync(o)) continue;
  const d = path.join(DEST, '00 - Perfil', nome);
  fs.rmSync(d, {recursive: true, force: true});
  fs.mkdirSync(d, {recursive: true});
  for (const f of fs.readdirSync(o).filter(f => f.endsWith('.png'))) fs.copyFileSync(path.join(o, f), path.join(d, f));
}
console.log(`${grupos.size} pasta(s) de dia, ${total} imagem(ns) em ${DEST}`);
