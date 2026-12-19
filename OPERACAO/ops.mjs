#!/usr/bin/env node
// ops.mjs — motor da operação (tarefas, fases, aprovações, painel, retomada).
// Sem dependências. Node 18+. Execute a partir de qualquer pasta: node OPERACAO/ops.mjs <comando>
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const OP = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(OP);
const P = {
  tarefas: path.join(OP, 'GESTAO', 'TAREFAS'),
  pedidos: path.join(OP, 'GESTAO', 'APROVACOES', 'PEDIDOS'),
  registro: path.join(OP, 'GESTAO', 'APROVACOES', 'REGISTRO.jsonl'),
  log: path.join(OP, 'GESTAO', 'LOG.jsonl'),
  painel: path.join(OP, 'GESTAO', 'PAINEL.md'),
  lancamentos: path.join(OP, 'GESTAO', 'FINANCEIRO', 'LANCAMENTOS.csv'),
  produtos: path.join(OP, 'PRODUTOS'),
  oportunidades: path.join(OP, 'DEPARTAMENTOS', 'PESQUISA', 'OPORTUNIDADES.md'),
  estado: path.join(OP, 'DIRETORIA', 'ESTADO_ATUAL.md'),
  templates: path.join(OP, 'TEMPLATES'),
};

const ESTADOS = ['PENDENTE', 'EM_EXECUCAO', 'EM_REVISAO', 'AGUARDANDO_APROVACAO', 'APROVADO', 'REPROVADO', 'CONCLUIDO'];
const TRANSICOES = {
  PENDENTE: ['EM_EXECUCAO'],
  EM_EXECUCAO: ['EM_REVISAO'],
  EM_REVISAO: ['APROVADO', 'REPROVADO'],
  REPROVADO: ['EM_EXECUCAO'],
  APROVADO: ['CONCLUIDO', 'AGUARDANDO_APROVACAO'],
  AGUARDANDO_APROVACAO: ['CONCLUIDO', 'REPROVADO'],
  CONCLUIDO: [],
};
const PASTAS_PRODUTO = ['01_PESQUISA', '02_VALIDACAO', '03_PLANEJAMENTO', '04_PRODUCAO', '05_IDENTIDADE_VISUAL', '06_MARKETING', '07_COMERCIAL', '08_QUALIDADE', '09_LANCAMENTO', '10_RESULTADOS', '11_OTIMIZACAO'];
const FASES = {
  F01: { nome: 'Descoberta', dep: 'PESQUISA', exige: ['01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md'] },
  F02: { nome: 'Validação', dep: 'PESQUISA', exige: ['02_VALIDACAO/VALIDACAO.md'] },
  F03: { nome: 'Planejamento', dep: 'PRODUTO', exige: ['03_PLANEJAMENTO/PRODUCT_BRIEF.md'] },
  F04: { nome: 'Produção', dep: 'PRODUTO', exige: ['04_PRODUCAO/CHECKLIST_DE_ENTREGA.md'], extra: 'produto-final' },
  F05: { nome: 'Identidade e apresentação', dep: 'DESIGN', exige: ['05_IDENTIDADE_VISUAL/BRIEFING_VISUAL.md', '05_IDENTIDADE_VISUAL/KIT_DE_IDENTIDADE.md', '05_IDENTIDADE_VISUAL/LICENCAS.md'] },
  F06: { nome: 'Oferta e comunicação', dep: 'MARKETING+COMERCIAL', exige: ['06_MARKETING/COPY_PAGINA_DE_VENDAS.md', '06_MARKETING/BRIEFING_PUBLICITARIO.md', '06_MARKETING/MAPA_DE_AFIRMACOES.md', '07_COMERCIAL/OFERTA.md', '07_COMERCIAL/UNIT_ECONOMICS.md'] },
  F07: { nome: 'Qualidade e conformidade', dep: 'QUALIDADE', exige: ['08_QUALIDADE/RELATORIO_DE_QUALIDADE.md'], extra: 'veredito-aprovado' },
  F08: { nome: 'Preparação comercial', dep: 'TECNOLOGIA', exige: ['07_COMERCIAL/PREPARACAO_COMERCIAL.md'] },
  F09: { nome: 'Lançamento', dep: 'DIRETORIA', exige: ['09_LANCAMENTO/REGISTRO_DE_LANCAMENTO.md'], extra: 'aprovacao-humana' },
  F10: { nome: 'Otimização', dep: 'DADOS', exige: ['10_RESULTADOS/RELATORIO_DE_VENDAS.md', '11_OTIMIZACAO/PLANO_DE_OTIMIZACAO.md'] },
};
const PLACEHOLDER = /\[PREENCHER[^\]]*\]|<!--\s*CONTINUAR/;

// ---------- utilidades ----------
const agora = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
const rel = p => path.relative(ROOT, p).split(path.sep).join('/');
function falha(msg, code = 1) { console.error(`ERRO: ${msg}`); process.exit(code); }
function ok(msg) { console.log(msg); }
function args(argv) {
  const pos = [], opt = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) { const k = argv[i].slice(2); const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true; opt[k] = v; }
    else pos.push(argv[i]);
  }
  return { pos, opt };
}
function lerFront(file) {
  const txt = fs.readFileSync(file, 'utf8');
  const m = txt.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, corpo: txt };
  const meta = {};
  for (const linha of m[1].split(/\r?\n/)) {
    const i = linha.indexOf(':'); if (i < 0) continue;
    const k = linha.slice(0, i).trim(); let v = linha.slice(i + 1).trim();
    if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
    meta[k] = v;
  }
  return { meta, corpo: m[2] };
}
function escreverFront(file, meta, corpo) {
  const linhas = Object.entries(meta).map(([k, v]) => `${k}: ${Array.isArray(v) ? `[${v.join(', ')}]` : v}`);
  fs.writeFileSync(file, `---\n${linhas.join('\n')}\n---\n${corpo}`);
}
function log(evento) { fs.appendFileSync(P.log, JSON.stringify({ em: agora(), ...evento }) + '\n'); }
function lerJsonl(file) { return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean).map(l => JSON.parse(l)) : []; }
function secao(corpo, titulo) {
  const re = new RegExp(`## ${titulo}\\r?\\n([\\s\\S]*?)(?=\\r?\\n## |$)`);
  const m = corpo.match(re); return m ? m[1].trim() : '';
}
function addHistorico(corpo, linha) {
  if (!/## Histórico/.test(corpo)) corpo += '\n## Histórico\n';
  return corpo.replace(/\s*$/, '') + `\n- ${agora()} — ${linha}\n`;
}
// Ao reabrir uma tarefa reprovada: o parecer vai para "Pareceres anteriores" e a seção volta ao placeholder,
// para que a próxima rodada exija um parecer novo.
const PH_PARECER = '_(preenchido pelo revisor)_';
function arquivarParecer(corpo) {
  const parecer = secao(corpo, 'Parecer da revisão');
  if (!parecer || parecer.startsWith('_(preenchido')) return corpo;
  corpo = corpo.replace(/## Parecer da revisão\r?\n[\s\S]*?(?=\r?\n## )/, `## Parecer da revisão\n${PH_PARECER}\n`);
  const bloco = `\n### Rodada arquivada em ${agora()}\n${parecer}\n`;
  if (/## Pareceres anteriores/.test(corpo)) return corpo.replace(/(## Pareceres anteriores\r?\n)/, `$1${bloco}`);
  return corpo.replace(/(\r?\n## Histórico)/, `\n## Pareceres anteriores\n${bloco}$1`);
}
function arquivoValido(abs) {
  if (!fs.existsSync(abs)) return 'não existe';
  const st = fs.statSync(abs);
  if (st.isDirectory()) return fs.readdirSync(abs).filter(f => f !== '.gitkeep').length ? null : 'pasta vazia';
  if (st.size === 0) return 'arquivo vazio';
  if (/\.(md|txt|csv|json|html)$/i.test(abs) && PLACEHOLDER.test(fs.readFileSync(abs, 'utf8'))) return 'contém [PREENCHER] ou <!-- CONTINUAR --> (trabalho incompleto)';
  if (/\.md$/i.test(abs)) { const t = tabelaQuebrada(fs.readFileSync(abs, 'utf8')); if (t) return t; }
  return null;
}
// Tabelas Markdown: todas as linhas de um mesmo bloco devem ter o mesmo número de colunas.
function tabelaQuebrada(txt) {
  const linhas = txt.split(/\r?\n/); let bloco = [];
  const conta = l => (l.replace(/\\\|/g, '').replace(/`[^`]*`/g, '').match(/\|/g) || []).length;
  const checa = () => {
    if (bloco.length < 2) return null;
    const ref = conta(bloco[0].l);
    const ruim = bloco.find(b => conta(b.l) !== ref);
    return ruim ? `tabela com colunas inconsistentes na linha ${ruim.n} (${conta(ruim.l)} separadores; o cabeçalho tem ${ref})` : null;
  };
  for (let i = 0; i <= linhas.length; i++) {
    const l = linhas[i];
    if (l !== undefined && /^\s*\|/.test(l)) bloco.push({ l, n: i + 1 });
    else { const r = checa(); if (r) return r; bloco = []; }
  }
  return null;
}

// ---------- tarefas ----------
const arqTarefa = id => path.join(P.tarefas, `${id}.md`);
function tarefas() {
  if (!fs.existsSync(P.tarefas)) return [];
  return fs.readdirSync(P.tarefas).filter(f => /^T-\d+\.md$/.test(f)).sort().map(f => ({ file: path.join(P.tarefas, f), ...lerFront(path.join(P.tarefas, f)) }));
}
function tarefa(id) { const f = arqTarefa(id); if (!fs.existsSync(f)) falha(`tarefa ${id} não existe`); return { file: f, ...lerFront(f) }; }
function proximoId(prefixo, dir) {
  const nums = fs.existsSync(dir) ? fs.readdirSync(dir).map(f => (f.match(new RegExp(`^${prefixo}-(\\d+)`)) || [])[1]).filter(Boolean).map(Number) : [];
  return `${prefixo}-${String((nums.length ? Math.max(...nums) : 0) + 1).padStart(4, '0')}`;
}

function cmdTarefaCriar(o) {
  for (const k of ['titulo', 'departamento', 'responsavel', 'revisor', 'entregavel']) if (!o[k] || o[k] === true) falha(`--${k} é obrigatório`);
  if (o.responsavel === o.revisor) falha('revisor deve ser diferente do responsável');
  const prod = o.produto || 'OPERACAO';
  if (prod !== 'OPERACAO' && !fs.existsSync(path.join(P.produtos, prod))) falha(`produto ${prod} não existe (use novo-produto)`);
  if (/TRAFEGO/i.test(o.departamento) && !o['pedido-humano']) falha('Departamento TRÁFEGO está em STAND-BY: só crie a tarefa com --pedido-humano "<citação do pedido explícito do humano>"');
  const deps = o['depende-de'] && o['depende-de'] !== true ? String(o['depende-de']).split(',').map(s => s.trim()) : [];
  for (const d of deps) if (!fs.existsSync(arqTarefa(d))) falha(`dependência ${d} não existe`);
  const ents = String(o.entregavel).split(',').map(s => s.trim());
  const id = proximoId('T', P.tarefas);
  const meta = {
    id, titulo: o.titulo, produto: prod, fase: o.fase || '—', departamento: o.departamento,
    responsavel: o.responsavel, revisor: o.revisor, estado: 'PENDENTE', depende_de: deps, entregaveis: ents,
    aprovacao_humana: o['aprovacao-humana'] ? 'sim' : 'nao', pedido_aprovacao: '—', criada_em: agora(), atualizada_em: agora(),
  };
  const corpo = `
## Objetivo
${o.objetivo && o.objetivo !== true ? o.objetivo : o.titulo}

## Entradas
${o.entradas && o.entradas !== true ? String(o.entradas).split(';').map(s => `- ${s.trim()}`).join('\n') : '- Ver carta do departamento'}

## Critérios de aceite
${o.criterios && o.criterios !== true ? String(o.criterios).split(';').map(s => `- ${s.trim()}`).join('\n') : '- Ver carta do departamento e PADRAO_DE_ENTREGAVEIS.md'}
${o['pedido-humano'] && o['pedido-humano'] !== true ? `\n## Pedido explícito do humano\n> ${o['pedido-humano']}\n` : ''}
## Relato de execução
_(preenchido pelo agente responsável)_

## Parecer da revisão
_(preenchido pelo revisor)_

## Histórico
- ${agora()} — criada (PENDENTE)
`;
  escreverFront(arqTarefa(id), meta, corpo);
  log({ tipo: 'tarefa_criada', id, produto: prod, fase: meta.fase, responsavel: meta.responsavel });
  if (prod !== 'OPERACAO') historicoProduto(prod, `Tarefa ${id} criada: ${o.titulo} (${meta.responsavel})`);
  ok(id);
}

function cmdTarefaEstado(id, novo, o) {
  novo = String(novo || '').toUpperCase();
  if (!ESTADOS.includes(novo)) falha(`estado inválido. Use: ${ESTADOS.join(', ')}`);
  const t = tarefa(id); const atual = t.meta.estado;
  if (!TRANSICOES[atual].includes(novo)) falha(`transição ${atual} → ${novo} não permitida. Permitidas: ${TRANSICOES[atual].join(', ') || '(nenhuma)'}`);
  let corpo = t.corpo;
  if (novo === 'EM_EXECUCAO') {
    const pend = (t.meta.depende_de || []).filter(d => tarefa(d).meta.estado !== 'CONCLUIDO');
    if (pend.length) falha(`dependências não concluídas: ${pend.join(', ')}`);
    if (atual === 'REPROVADO') corpo = arquivarParecer(corpo);
  }
  if (novo === 'EM_REVISAO') {
    const probs = (t.meta.entregaveis || []).map(e => [e, arquivoValido(path.join(ROOT, e))]).filter(([, p]) => p);
    if (probs.length) falha(`entregáveis inválidos:\n${probs.map(([e, p]) => `  - ${e}: ${p}`).join('\n')}`);
    const relato = secao(corpo, 'Relato de execução');
    if (!relato || relato.startsWith('_(preenchido')) falha('preencha a seção "Relato de execução" antes de enviar para revisão');
  }
  if (novo === 'APROVADO' || novo === 'REPROVADO') {
    if (atual === 'EM_REVISAO') {
      if (!o.por || o.por === true) falha('--por "<revisor>" é obrigatório');
      if (o.por === t.meta.responsavel) falha('o revisor não pode ser o executor');
      if (o.por !== t.meta.revisor) falha(`revisor designado é "${t.meta.revisor}", não "${o.por}"`);
      const parecer = secao(corpo, 'Parecer da revisão');
      if (!parecer || parecer.startsWith('_(preenchido')) falha('o revisor precisa preencher a seção "Parecer da revisão"');
    }
  }
  if (novo === 'CONCLUIDO' && t.meta.aprovacao_humana === 'sim') {
    if (atual !== 'AGUARDANDO_APROVACAO') falha('esta tarefa exige aprovação humana: passe por AGUARDANDO_APROVACAO');
    const pid = t.meta.pedido_aprovacao;
    if (!aprovacaoValida(pid)) falha(`pedido ${pid} não está APROVADO pelo humano no registro. Não é possível concluir.`);
  }
  if (novo === 'AGUARDANDO_APROVACAO') {
    if (t.meta.aprovacao_humana !== 'sim') falha('esta tarefa não exige aprovação humana; use CONCLUIDO');
    const pid = criarPedido({ tarefa: id, acao: o.acao && o.acao !== true ? o.acao : t.meta.titulo, escopo: o.escopo && o.escopo !== true ? o.escopo : 'nenhum' });
    t.meta.pedido_aprovacao = pid;
    ok(`pedido de aprovação criado: ${pid}`);
  }
  t.meta.estado = novo; t.meta.atualizada_em = agora();
  corpo = addHistorico(corpo, `${atual} → ${novo}${o.por && o.por !== true ? ` (por ${o.por})` : ''}${o.nota && o.nota !== true ? ` — ${o.nota}` : ''}`);
  escreverFront(t.file, t.meta, corpo);
  log({ tipo: 'tarefa_estado', id, de: atual, para: novo, por: o.por && o.por !== true ? o.por : 'diretoria' });
  if (t.meta.produto !== 'OPERACAO') historicoProduto(t.meta.produto, `Tarefa ${id}: ${atual} → ${novo}`);
  ok(`${id}: ${atual} → ${novo}`);
}

function cmdTarefaListar(o) {
  const ts = tarefas().filter(t => !o.estado || t.meta.estado === String(o.estado).toUpperCase()).filter(t => !o.produto || t.meta.produto === o.produto);
  if (!ts.length) return ok('(nenhuma tarefa)');
  for (const t of ts) ok(`${t.meta.id}  ${t.meta.estado.padEnd(21)} ${String(t.meta.produto).padEnd(24)} ${t.meta.fase.padEnd(4)} ${t.meta.responsavel} — ${t.meta.titulo}`);
}

// ---------- aprovações ----------
function criarPedido({ tarefa: tid, acao, escopo }) {
  const id = proximoId('A', P.pedidos);
  const meta = { id, tarefa: tid || '—', acao, escopo, estado: 'AGUARDANDO', criado_em: agora() };
  escreverFront(path.join(P.pedidos, `${id}.md`), meta, `
## O que será feito
${acao}

## Escopo técnico liberado se aprovado
\`${escopo}\` — "bash" libera comandos externos marcados com APROVACAO=${id}; um nome de ferramenta MCP libera essa ferramenta; "nenhum" é só registro de decisão.

## Como o humano decide (no próprio terminal, fora do Claude)
    node OPERACAO/ops.mjs aprovar ${id}
    node OPERACAO/ops.mjs reprovar ${id}
`);
  log({ tipo: 'aprovacao_pedida', id, tarefa: tid, acao, escopo });
  return id;
}
function registro() { return lerJsonl(P.registro); }
export function aprovacaoValida(id, escopo) {
  const r = registro().filter(x => x.id === id).pop();
  if (!r || r.decisao !== 'APROVADO') return false;
  if (r.expira_em && new Date(r.expira_em) < new Date()) return false;
  if (escopo && r.escopo !== escopo && r.escopo !== '*') return false;
  return true;
}
async function cmdDecidir(id, decisao, o) {
  const f = path.join(P.pedidos, `${id}.md`);
  if (!fs.existsSync(f)) falha(`pedido ${id} não existe`);
  if (!process.stdin.isTTY) falha('este comando só pode ser executado pelo humano em um terminal interativo.', 3);
  const { meta } = lerFront(f);
  console.log(`\nPedido ${id}\n  Ação: ${meta.acao}\n  Tarefa: ${meta.tarefa}\n  Escopo técnico: ${meta.escopo}\n`);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const palavra = decisao === 'APROVADO' ? 'APROVO' : 'REPROVO';
  const resp = await new Promise(res => rl.question(`Digite ${palavra} para confirmar: `, res)); rl.close();
  if (resp.trim().toUpperCase() !== palavra) falha('não confirmado; nada foi registrado.');
  const horas = Number(o.validade || 24);
  const entrada = { id, tarefa: meta.tarefa, acao: meta.acao, escopo: meta.escopo, decisao, por: 'humano', em: agora(), expira_em: decisao === 'APROVADO' ? new Date(Date.now() + horas * 3600e3).toISOString() : null, nota: o.nota && o.nota !== true ? o.nota : '' };
  fs.appendFileSync(P.registro, JSON.stringify(entrada) + '\n');
  const { meta: m2, corpo } = lerFront(f); m2.estado = decisao; escreverFront(f, m2, corpo + `\n## Decisão\n${decisao} pelo humano em ${entrada.em}${entrada.expira_em ? ` (válida até ${entrada.expira_em})` : ''}\n`);
  log({ tipo: 'aprovacao_decidida', id, decisao });
  ok(`${id}: ${decisao} registrado.`);
}
function cmdAprovacaoPedir(o) {
  if (!o.acao || o.acao === true) falha('--acao "<o que será feito>" é obrigatório');
  ok(criarPedido({ tarefa: o.tarefa, acao: o.acao, escopo: o.escopo && o.escopo !== true ? o.escopo : 'nenhum' }));
}
function cmdAprovacaoStatus(id) {
  const f = path.join(P.pedidos, `${id}.md`); if (!fs.existsSync(f)) falha(`pedido ${id} não existe`);
  const r = registro().filter(x => x.id === id).pop();
  ok(`${id}: ${r ? `${r.decisao} em ${r.em}${r.expira_em ? ` (expira ${r.expira_em})` : ''}` : 'AGUARDANDO decisão humana'} — válido agora: ${aprovacaoValida(id) ? 'SIM' : 'NÃO'}`);
  process.exit(aprovacaoValida(id) ? 0 : 4);
}

// ---------- produtos e fases ----------
function historicoProduto(prod, linha) {
  const f = path.join(P.produtos, prod, 'HISTORICO.md');
  if (fs.existsSync(f)) fs.appendFileSync(f, `- ${agora()} — ${linha}\n`);
}
function cmdNovoProduto(slug, titulo) {
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) falha('uso: novo-produto <slug-minusculo-com-hifens> "<título provisório>"');
  const n = fs.readdirSync(P.produtos).filter(f => /^PRODUTO_\d{3}/.test(f)).map(f => Number(f.slice(8, 11)));
  const nome = `PRODUTO_${String((n.length ? Math.max(...n) : 0) + 1).padStart(3, '0')}_${slug}`;
  const dir = path.join(P.produtos, nome);
  for (const p of PASTAS_PRODUTO) { fs.mkdirSync(path.join(dir, p), { recursive: true }); fs.writeFileSync(path.join(dir, p, '.gitkeep'), ''); }
  escreverFront(path.join(dir, 'STATUS.md'), { produto: nome, titulo: titulo || slug, fase_atual: 'F01', situacao: 'EM_ANDAMENTO', criado_em: agora(), fases_concluidas: [] },
    `\n# ${titulo || slug}\n\nSituações possíveis: EM_ANDAMENTO · PUBLICADO · PAUSADO · DESCARTADO\nFases: ${Object.entries(FASES).map(([k, v]) => `${k} ${v.nome}`).join(' · ')}\n`);
  fs.writeFileSync(path.join(dir, 'HISTORICO.md'), `# Histórico — ${nome}\n\n> Registro cronológico permanente. Não apagar linhas.\n\n- ${agora()} — produto criado (F01 Descoberta)\n`);
  log({ tipo: 'produto_criado', produto: nome });
  ok(nome);
}
function statusProduto(prod) { const f = path.join(P.produtos, prod, 'STATUS.md'); if (!fs.existsSync(f)) falha(`produto ${prod} não existe`); return { file: f, ...lerFront(f) }; }
function checarFase(prod, fase) {
  const F = FASES[fase]; if (!F) falha(`fase inválida: ${fase}`);
  const dir = path.join(P.produtos, prod); const probs = [];
  for (const e of F.exige) { const p = arquivoValido(path.join(dir, e)); if (p) probs.push(`${e}: ${p}`); }
  if (F.extra === 'produto-final') { const fs4 = fs.readdirSync(path.join(dir, '04_PRODUCAO')).filter(f => !['.gitkeep', 'CHECKLIST_DE_ENTREGA.md'].includes(f)); if (!fs4.length) probs.push('04_PRODUCAO: nenhum arquivo de produto final'); }
  if (F.extra === 'veredito-aprovado') { const f = path.join(dir, '08_QUALIDADE/RELATORIO_DE_QUALIDADE.md'); if (fs.existsSync(f) && !/VEREDITO:\s*APROVADO/i.test(fs.readFileSync(f, 'utf8'))) probs.push('RELATORIO_DE_QUALIDADE.md sem "VEREDITO: APROVADO"'); }
  if (F.extra === 'aprovacao-humana') {
    const f = path.join(dir, '09_LANCAMENTO/REGISTRO_DE_LANCAMENTO.md');
    const m = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').match(/APROVACAO:\s*(A-\d{4})/) : null;
    if (!m) probs.push('REGISTRO_DE_LANCAMENTO.md sem "APROVACAO: A-xxxx"'); else if (!registro().some(r => r.id === m[1] && r.decisao === 'APROVADO')) probs.push(`${m[1]} não foi aprovado pelo humano`);
  }
  const abertas = tarefas().filter(t => t.meta.produto === prod && t.meta.fase === fase && t.meta.estado !== 'CONCLUIDO');
  if (abertas.length) probs.push(`tarefas da fase não concluídas: ${abertas.map(t => `${t.meta.id}(${t.meta.estado})`).join(', ')}`);
  return probs;
}
function cmdFase(sub, prod, fase) {
  if (!prod || !fs.existsSync(path.join(P.produtos, prod))) falha(`produto ${prod} não existe em OPERACAO/PRODUTOS`);
  const probs = checarFase(prod, fase);
  if (sub === 'verificar') { if (probs.length) { console.log(`${prod} ${fase}: PENDÊNCIAS\n${probs.map(p => `  - ${p}`).join('\n')}`); process.exit(5); } return ok(`${prod} ${fase}: OK`); }
  if (sub === 'concluir') {
    if (probs.length) falha(`não é possível concluir ${fase}:\n${probs.map(p => `  - ${p}`).join('\n')}`);
    const s = statusProduto(prod); const feitas = new Set(s.meta.fases_concluidas || []); feitas.add(fase);
    s.meta.fases_concluidas = [...feitas].sort();
    const prox = Object.keys(FASES).find(k => !feitas.has(k)); s.meta.fase_atual = prox || 'F10';
    if (fase === 'F04') s.meta.producao_concluida_em = agora();
    if (fase === 'F09') s.meta.situacao = 'PUBLICADO';
    escreverFront(s.file, s.meta, s.corpo);
    historicoProduto(prod, `Fase ${fase} (${FASES[fase].nome}) CONCLUÍDA`);
    log({ tipo: 'fase_concluida', produto: prod, fase });
    return ok(`${prod}: ${fase} concluída. Próxima: ${s.meta.fase_atual}`);
  }
  falha('uso: fase verificar|concluir <produto> <F01..F10>');
}

// ---------- painel ----------
const ND = 'N/D';
const fmt = (v, tipo) => v === null || v === undefined || Number.isNaN(v) || !Number.isFinite(v) ? ND : tipo === 'R$' ? `R$ ${v.toFixed(2).replace('.', ',')}` : tipo === '%' ? `${(v * 100).toFixed(1).replace('.', ',')}%` : tipo === 'x' ? `${v.toFixed(2).replace('.', ',')}x` : String(v);
function lancamentos() {
  if (!fs.existsSync(P.lancamentos)) return [];
  const [cab, ...linhas] = fs.readFileSync(P.lancamentos, 'utf8').split(/\r?\n/).filter(Boolean);
  const cols = cab.split(';');
  return linhas.map(l => Object.fromEntries(l.split(';').map((v, i) => [cols[i], v]))).map(r => ({ ...r, valor: Number(String(r.valor).replace(',', '.')) }));
}
function cmdPainel() {
  const ts = tarefas(); const prods = fs.readdirSync(P.produtos).filter(f => /^PRODUTO_/.test(f)).map(statusProduto);
  const evs = lerJsonl(P.log); const lan = lancamentos();
  const soma = cat => { const xs = lan.filter(l => l.categoria === cat); return xs.length ? xs.reduce((a, b) => a + b.valor, 0) : null; };
  const rb = soma('receita_bruta'), taxas = soma('taxas'), reemb = soma('reembolso'), cprod = soma('custo_producao'), cop = soma('custo_operacional'), caq = soma('custo_aquisicao');
  const rl = rb === null ? null : rb - (taxas || 0) - (reemb || 0);
  const margem = rl === null ? null : rl - (cprod || 0) - (caq || 0);
  const lucro = margem === null ? null : margem - (cop || 0);
  let pedidos = null, visitantes = null, entregas = null, reembolsosQtd = null;
  for (const p of prods) {
    const f = path.join(P.produtos, p.meta.produto, '10_RESULTADOS', 'metricas.json');
    if (!fs.existsSync(f)) continue;
    const m = JSON.parse(fs.readFileSync(f, 'utf8'));
    const add = (acc, v) => (typeof v === 'number' ? (acc || 0) + v : acc);
    pedidos = add(pedidos, m.pedidos); visitantes = add(visitantes, m.visitantes); entregas = add(entregas, m.entregas_ok); reembolsosQtd = add(reembolsosQtd, m.reembolsos);
  }
  const revs = evs.filter(e => e.tipo === 'tarefa_estado' && e.de === 'EM_REVISAO');
  const aprov = revs.filter(e => e.para === 'APROVADO').length;
  const tempos = prods.filter(p => p.meta.producao_concluida_em).map(p => (new Date(p.meta.producao_concluida_em) - new Date(p.meta.criado_em)) / 864e5);
  let nOport = 0; if (fs.existsSync(P.oportunidades)) nOport = (fs.readFileSync(P.oportunidades, 'utf8').match(/^\|\s*O-\d+/gm) || []).length;
  const emDev = prods.filter(p => p.meta.situacao === 'EM_ANDAMENTO').length;
  const validados = prods.filter(p => (p.meta.fases_concluidas || []).includes('F02')).length;
  const publicados = prods.filter(p => p.meta.situacao === 'PUBLICADO').length;
  const div = (a, b) => (a === null || b === null || b === 0 ? null : a / b);
  const pend = ts.filter(t => ['REPROVADO', 'AGUARDANDO_APROVACAO', 'EM_REVISAO'].includes(t.meta.estado));
  const pedidosAbertos = fs.readdirSync(P.pedidos).filter(f => f.endsWith('.md')).map(f => lerFront(path.join(P.pedidos, f)).meta).filter(m => m.estado === 'AGUARDANDO');
  const linhas = [
    ['Oportunidades identificadas', nOport || 0], ['Produtos em desenvolvimento', emDev], ['Produtos validados (F02 concluída)', validados], ['Produtos publicados', publicados],
    ['Taxa de aprovação de qualidade (aprovações ÷ todas as revisões)',revs.length ? fmt(aprov / revs.length, '%') : ND], ['Tempo médio de produção (dias)', tempos.length ? (tempos.reduce((a, b) => a + b, 0) / tempos.length).toFixed(1) : ND],
    ['Custo de produção', fmt(cprod, 'R$')], ['Taxa de conversão', fmt(div(pedidos, visitantes), '%')], ['Ticket médio', fmt(div(rb, pedidos), 'R$')],
    ['CAC', fmt(div(caq, pedidos), 'R$')], ['ROAS', fmt(div(rb, caq), 'x')], ['Receita bruta', fmt(rb, 'R$')], ['Receita líquida', fmt(rl, 'R$')],
    ['Margem de contribuição', fmt(margem, 'R$')], ['Custos operacionais', fmt(cop, 'R$')], ['Custo de aquisição', fmt(caq, 'R$')], ['Lucro', fmt(lucro, 'R$')],
    ['Reembolsos (qtd)', reembolsosQtd ?? ND], ['Taxa de entrega', fmt(div(entregas, pedidos), '%')],
  ];
  const md = `# Painel da operação

> Gerado automaticamente por \`node OPERACAO/ops.mjs painel\` em ${agora()}. **Não editar à mão.**
> N/D = sem dado real disponível. Fontes: GESTAO/TAREFAS, GESTAO/LOG.jsonl, GESTAO/FINANCEIRO/LANCAMENTOS.csv, PRODUTOS/*/10_RESULTADOS/metricas.json.

## Indicadores
| Indicador | Valor |
|---|---|
${linhas.map(([a, b]) => `| ${a} | ${b} |`).join('\n')}

## Produtos
${prods.length ? `| Produto | Fase atual | Situação | Fases concluídas |\n|---|---|---|---|\n${prods.map(p => `| ${p.meta.produto} | ${p.meta.fase_atual} | ${p.meta.situacao} | ${(p.meta.fases_concluidas || []).join(', ') || '—'} |`).join('\n')}` : '_Nenhum produto._'}

## Tarefas por estado
| Estado | Qtd |
|---|---|
${ESTADOS.map(e => `| ${e} | ${ts.filter(t => t.meta.estado === e).length} |`).join('\n')}

## Problemas e pendências
${pend.length ? pend.map(t => `- ${t.meta.id} (${t.meta.estado}) — ${t.meta.titulo}`).join('\n') : '- Nenhuma tarefa reprovada ou parada.'}

## Aprovações humanas aguardando
${pedidosAbertos.length ? pedidosAbertos.map(m => `- ${m.id} — ${m.acao} (rode no seu terminal: \`node OPERACAO/ops.mjs aprovar ${m.id}\`)`).join('\n') : '- Nenhuma.'}
`;
  fs.writeFileSync(P.painel, md);
  ok(`painel atualizado: ${rel(P.painel)}`);
}

// ---------- retomada e verificação ----------
function cmdRetomar() {
  const ts = tarefas();
  const grupo = e => ts.filter(t => t.meta.estado === e);
  const prontas = grupo('PENDENTE').filter(t => (t.meta.depende_de || []).every(d => tarefa(d).meta.estado === 'CONCLUIDO'));
  const bloqueadas = grupo('PENDENTE').filter(t => !prontas.includes(t));
  const sec = (titulo, xs, dica) => console.log(`\n## ${titulo} (${xs.length})${xs.length ? '\n' + xs.map(t => `- ${t.meta.id} [${t.meta.produto} ${t.meta.fase}] ${t.meta.responsavel}: ${t.meta.titulo}${dica ? ` → ${dica}` : ''}`).join('\n') : ''}`);
  console.log('# Retomada da operação');
  const ultimo = lerJsonl(P.log).pop(); console.log(`Último evento: ${ultimo ? `${ultimo.em} ${ultimo.tipo} ${ultimo.id || ultimo.produto || ''}` : 'nenhum'}`);
  sec('Interrompidas em execução — retomar primeiro', grupo('EM_EXECUCAO'), 'reconvocar o responsável com o arquivo da tarefa (o relato mostra até onde foi)');
  sec('Reprovadas — corrigir', grupo('REPROVADO'), 'ler o parecer, reabrir com EM_EXECUCAO');
  sec('Em revisão — convocar revisor', grupo('EM_REVISAO'));
  sec('Aguardando aprovação humana — NÃO avançar', grupo('AGUARDANDO_APROVACAO'));
  sec('Aprovadas — concluir', grupo('APROVADO'));
  sec('Prontas para iniciar', prontas);
  sec('Bloqueadas por dependência', bloqueadas);
}
function cmdVerificar() {
  const probs = [];
  for (const t of tarefas()) {
    for (const k of ['id', 'titulo', 'estado', 'responsavel', 'revisor']) if (!t.meta[k]) probs.push(`${path.basename(t.file)}: campo ${k} ausente`);
    if (t.meta.estado && !ESTADOS.includes(t.meta.estado)) probs.push(`${t.meta.id}: estado inválido ${t.meta.estado}`);
    for (const d of t.meta.depende_de || []) if (!fs.existsSync(arqTarefa(d))) probs.push(`${t.meta.id}: dependência ${d} inexistente`);
    if (['EM_REVISAO', 'APROVADO', 'CONCLUIDO'].includes(t.meta.estado)) for (const e of t.meta.entregaveis || []) { const p = arquivoValido(path.join(ROOT, e)); if (p) probs.push(`${t.meta.id} (${t.meta.estado}): entregável ${e} ${p}`); }
    if (t.meta.estado === 'CONCLUIDO' && t.meta.aprovacao_humana === 'sim' && !registro().some(r => r.id === t.meta.pedido_aprovacao && r.decisao === 'APROVADO')) probs.push(`${t.meta.id}: CONCLUIDO sem aprovação humana registrada`);
  }
  if (probs.length) { console.log(`INCONSISTÊNCIAS (${probs.length}):\n${probs.map(p => `- ${p}`).join('\n')}`); process.exit(6); }
  ok(`OK — ${tarefas().length} tarefas consistentes.`);
}

// ---------- CLI ----------
const AJUDA = `Uso: node OPERACAO/ops.mjs <comando>

  retomar                                   O que está em andamento e o que fazer a seguir
  painel                                    Regenera GESTAO/PAINEL.md
  verificar                                 Checa consistência de todas as tarefas
  novo-produto <slug> "<título>"            Cria PRODUTOS/PRODUTO_NNN_<slug> com as 11 pastas
  fase verificar|concluir <produto> <Fxx>   Confere entregáveis obrigatórios / conclui a fase
  tarefa criar --titulo .. --departamento .. --responsavel .. --revisor .. --entregavel <caminho[,caminho]>
               [--produto ..] [--fase Fxx] [--depende-de T-0001,T-0002] [--objetivo ..] [--entradas "a; b"]
               [--criterios "a; b"] [--aprovacao-humana] [--pedido-humano "<citação>"]
  tarefa estado <T-id> <ESTADO> [--por "<revisor>"] [--nota ..] [--acao ..] [--escopo bash|<ferramenta-mcp>|nenhum]
  tarefa listar [--estado X] [--produto Y]
  tarefa ver <T-id>
  aprovacao pedir --acao "<o que>" [--tarefa T-id] [--escopo ..]
  aprovacao status <A-id>                   (exit 0 se aprovado e válido)

  SOMENTE O HUMANO, no próprio terminal:
  aprovar <A-id> [--validade horas] [--nota ..]
  reprovar <A-id> [--nota ..]

Estados: ${ESTADOS.join(' · ')}`;

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [cmd, sub, ...resto] = process.argv.slice(2);
  const { pos, opt } = args([sub, ...resto].filter(x => x !== undefined));
  switch (cmd) {
    case 'retomar': cmdRetomar(); break;
    case 'painel': cmdPainel(); break;
    case 'verificar': cmdVerificar(); break;
    case 'novo-produto': cmdNovoProduto(pos[0], pos[1]); break;
    case 'fase': cmdFase(pos[0], pos[1], pos[2]); break;
    case 'tarefa': {
      const a = args(resto);
      if (sub === 'criar') cmdTarefaCriar(a.opt);
      else if (sub === 'estado') cmdTarefaEstado(a.pos[0], a.pos[1], a.opt);
      else if (sub === 'listar') cmdTarefaListar(a.opt);
      else if (sub === 'ver') console.log(fs.readFileSync(arqTarefa(a.pos[0]), 'utf8'));
      else falha('uso: tarefa criar|estado|listar|ver');
      break;
    }
    case 'aprovacao': { const a = args(resto); if (sub === 'pedir') cmdAprovacaoPedir(a.opt); else if (sub === 'status') cmdAprovacaoStatus(a.pos[0]); else falha('uso: aprovacao pedir|status'); break; }
    case 'aprovar': await cmdDecidir(pos[0], 'APROVADO', opt); break;
    case 'reprovar': await cmdDecidir(pos[0], 'REPROVADO', opt); break;
    default: console.log(AJUDA);
  }
}
