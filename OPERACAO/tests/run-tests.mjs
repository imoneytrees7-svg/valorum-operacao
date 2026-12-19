#!/usr/bin/env node
// Testes automatizados do ops.mjs. Rodam numa cópia temporária — não tocam a operação real.
// Uso: node OPERACAO/tests/run-tests.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'ops.mjs');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ops-test-'));
const OP = path.join(TMP, 'OPERACAO');
for (const d of ['GESTAO/TAREFAS', 'GESTAO/APROVACOES/PEDIDOS', 'GESTAO/FINANCEIRO', 'PRODUTOS', 'DEPARTAMENTOS/PESQUISA', 'DIRETORIA', 'TEMPLATES']) fs.mkdirSync(path.join(OP, d), { recursive: true });
fs.copyFileSync(SRC, path.join(OP, 'ops.mjs'));
fs.writeFileSync(path.join(OP, 'GESTAO/FINANCEIRO/LANCAMENTOS.csv'), 'data;produto;categoria;valor;descricao;fonte\n');

const run = (...a) => { const r = spawnSync(process.execPath, [path.join(OP, 'ops.mjs'), ...a], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }); return { code: r.status, out: (r.stdout || '') + (r.stderr || '') }; };
let passou = 0, falhou = 0;
function t(nome, cond, extra = '') { if (cond) { passou++; console.log(`  ✔ ${nome}`); } else { falhou++; console.log(`  ✘ ${nome}${extra ? `\n      ${extra}` : ''}`); } }
const setSecao = (id, titulo, texto) => { const f = path.join(OP, 'GESTAO/TAREFAS', `${id}.md`); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(new RegExp(`(## ${titulo}\\r?\\n)_\\(preenchido[^\\n]*\\)`), `$1${texto}`)); };

console.log(`Ambiente temporário: ${TMP}\n`);
console.log('Produtos');
let r = run('novo-produto', 'teste-planilha', 'Planilha de teste');
const PROD = r.out.trim();
t('novo-produto cria PRODUTO_001 com 11 pastas', PROD === 'PRODUTO_001_teste-planilha' && fs.readdirSync(path.join(OP, 'PRODUTOS', PROD)).filter(f => /^\d\d_/.test(f)).length === 11, r.out);
t('slug inválido é recusado', run('novo-produto', 'Com Espaço').code !== 0);

console.log('Criação de tarefas');
const ent = `OPERACAO/PRODUTOS/${PROD}/01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md`;
t('campos obrigatórios exigidos', run('tarefa', 'criar', '--titulo', 'x').code !== 0);
t('revisor igual ao responsável é recusado', run('tarefa', 'criar', '--titulo', 'x', '--departamento', 'PESQUISA', '--responsavel', 'A', '--revisor', 'A', '--entregavel', ent).code !== 0);
t('TRÁFEGO sem pedido explícito do humano é recusado (stand-by)', run('tarefa', 'criar', '--titulo', 'ads', '--departamento', 'TRAFEGO', '--responsavel', 'Estrategista de Social Pago', '--revisor', 'Analista Financeiro', '--entregavel', ent).code !== 0);
r = run('tarefa', 'criar', '--titulo', 'Pesquisa', '--departamento', 'PESQUISA', '--responsavel', 'Pesquisador de Tendências', '--revisor', 'Verificador de Realidade', '--produto', PROD, '--fase', 'F01', '--entregavel', ent);
const T1 = r.out.trim(); t('tarefa T-0001 criada', T1 === 'T-0001', r.out);
r = run('tarefa', 'criar', '--titulo', 'Validação', '--departamento', 'PESQUISA', '--responsavel', 'Pesquisador de Tendências', '--revisor', 'Gerente de Produto', '--produto', PROD, '--fase', 'F02', '--entregavel', `OPERACAO/PRODUTOS/${PROD}/02_VALIDACAO/VALIDACAO.md`, '--depende-de', T1, '--aprovacao-humana');
const T2 = r.out.trim(); t('tarefa T-0002 com dependência e aprovação humana', T2 === 'T-0002', r.out);

console.log('Transições e verificação de entregas');
t('dependência não concluída bloqueia início', run('tarefa', 'estado', T2, 'EM_EXECUCAO').code !== 0);
t('transição inválida PENDENTE→CONCLUIDO recusada', run('tarefa', 'estado', T1, 'CONCLUIDO').code !== 0);
t('PENDENTE→EM_EXECUCAO', run('tarefa', 'estado', T1, 'EM_EXECUCAO').code === 0);
t('revisão sem entregável é recusada', run('tarefa', 'estado', T1, 'EM_REVISAO').code !== 0);
fs.writeFileSync(path.join(TMP, ent), '# Relatório\n[PREENCHER: algo]\n');
t('entregável com [PREENCHER] é recusado', run('tarefa', 'estado', T1, 'EM_REVISAO').code !== 0);
fs.writeFileSync(path.join(TMP, ent), '# Relatório\n| a | b | c |\n|---|---|---|\n| 1 | 2 |\n');
t('tabela Markdown com colunas faltando é recusada', /colunas inconsistentes/.test(run('tarefa', 'estado', T1, 'EM_REVISAO').out));
fs.writeFileSync(path.join(TMP, ent), '# Relatório\nConteúdo real.\n| a | b |\n|---|---|\n| 1 | 2 |\n');
t('relato de execução vazio é recusado', run('tarefa', 'estado', T1, 'EM_REVISAO').code !== 0);
setSecao(T1, 'Relato de execução', 'Pesquisei X com fontes Y.');
t('EM_EXECUCAO→EM_REVISAO com entregável e relato', run('tarefa', 'estado', T1, 'EM_REVISAO').code === 0);
t('aprovação sem parecer é recusada', run('tarefa', 'estado', T1, 'APROVADO', '--por', 'Verificador de Realidade').code !== 0);
setSecao(T1, 'Parecer da revisão', 'Veredito: APROVADO. Conferi as fontes.');
t('executor não pode aprovar o próprio trabalho', run('tarefa', 'estado', T1, 'APROVADO', '--por', 'Pesquisador de Tendências').code !== 0);
t('só o revisor designado aprova', run('tarefa', 'estado', T1, 'APROVADO', '--por', 'Outro Agente').code !== 0);
t('EM_REVISAO→REPROVADO pelo revisor designado', run('tarefa', 'estado', T1, 'REPROVADO', '--por', 'Verificador de Realidade').code === 0);
t('REPROVADO→EM_EXECUCAO arquiva o parecer antigo', run('tarefa', 'estado', T1, 'EM_EXECUCAO').code === 0 && /## Pareceres anteriores[\s\S]*Conferi as fontes/.test(fs.readFileSync(path.join(OP, 'GESTAO/TAREFAS', `${T1}.md`), 'utf8')));
run('tarefa', 'estado', T1, 'EM_REVISAO');
t('2ª rodada sem parecer novo é recusada', run('tarefa', 'estado', T1, 'APROVADO', '--por', 'Verificador de Realidade').code !== 0);
setSecao(T1, 'Parecer da revisão', 'Veredito: APROVADO (rodada 2).');
t('EM_REVISAO→APROVADO pelo revisor designado', run('tarefa', 'estado', T1, 'APROVADO', '--por', 'Verificador de Realidade').code === 0);
t('APROVADO→CONCLUIDO', run('tarefa', 'estado', T1, 'CONCLUIDO').code === 0);

console.log('Aprovação humana');
const ent2 = path.join(TMP, `OPERACAO/PRODUTOS/${PROD}/02_VALIDACAO/VALIDACAO.md`);
run('tarefa', 'estado', T2, 'EM_EXECUCAO'); fs.writeFileSync(ent2, '# Validação\nSEGUIR.\n'); setSecao(T2, 'Relato de execução', 'Validei.');
run('tarefa', 'estado', T2, 'EM_REVISAO'); setSecao(T2, 'Parecer da revisão', 'Veredito: APROVADO.'); run('tarefa', 'estado', T2, 'APROVADO', '--por', 'Gerente de Produto');
t('tarefa com aprovação humana não pula para CONCLUIDO', run('tarefa', 'estado', T2, 'CONCLUIDO').code !== 0);
r = run('tarefa', 'estado', T2, 'AGUARDANDO_APROVACAO', '--acao', 'Seguir para F03');
t('AGUARDANDO_APROVACAO cria pedido A-0001', /A-0001/.test(r.out) && fs.existsSync(path.join(OP, 'GESTAO/APROVACOES/PEDIDOS/A-0001.md')), r.out);
t('sem decisão humana não conclui', run('tarefa', 'estado', T2, 'CONCLUIDO').code !== 0);
r = run('aprovar', 'A-0001');
t('"aprovar" fora de terminal interativo falha (agente não consegue aprovar)', r.code === 3, r.out);
t('status do pedido = não aprovado (exit 4)', run('aprovacao', 'status', 'A-0001').code === 4);
fs.appendFileSync(path.join(OP, 'GESTAO/APROVACOES/REGISTRO.jsonl'), JSON.stringify({ id: 'A-0001', decisao: 'APROVADO', por: 'humano', escopo: 'nenhum', em: new Date().toISOString(), expira_em: new Date(Date.now() - 1000).toISOString() }) + '\n');
t('aprovação expirada não vale', run('tarefa', 'estado', T2, 'CONCLUIDO').code !== 0);
fs.appendFileSync(path.join(OP, 'GESTAO/APROVACOES/REGISTRO.jsonl'), JSON.stringify({ id: 'A-0001', decisao: 'APROVADO', por: 'humano', escopo: 'nenhum', em: new Date().toISOString(), expira_em: new Date(Date.now() + 3600e3).toISOString() }) + '\n');
t('com aprovação humana válida (simulada só neste ambiente de teste) conclui', run('tarefa', 'estado', T2, 'CONCLUIDO').code === 0);

console.log('Fases, painel, retomada, consistência');
t('fase F01 conclui com entregável e tarefas concluídas', run('fase', 'concluir', PROD, 'F01').code === 0);
t('fase F03 sem Product Brief é recusada', run('fase', 'concluir', PROD, 'F03').code !== 0);
run('painel'); let painel = fs.readFileSync(path.join(OP, 'GESTAO/PAINEL.md'), 'utf8');
t('painel sem dados financeiros mostra N/D (sem inventar)', /\| Receita bruta \| N\/D \|/.test(painel) && /\| CAC \| N\/D \|/.test(painel));
fs.appendFileSync(path.join(OP, 'GESTAO/FINANCEIRO/LANCAMENTOS.csv'), `2026-12-19;${PROD};receita_bruta;100;teste;teste\n2026-12-19;${PROD};custo_aquisicao;40;teste;teste\n`);
fs.writeFileSync(path.join(OP, 'PRODUTOS', PROD, '10_RESULTADOS/metricas.json'), JSON.stringify({ pedidos: 4, visitantes: 200 }));
run('painel'); painel = fs.readFileSync(path.join(OP, 'GESTAO/PAINEL.md'), 'utf8');
t('painel calcula com dados (ROAS 2,50x, CAC R$ 10,00, conversão 2,0%)', /ROAS \| 2,50x/.test(painel) && /CAC \| R\$ 10,00/.test(painel) && /conversão \| 2,0%/.test(painel), painel.split('\n').filter(l => /ROAS|CAC|conversão/.test(l)).join(' / '));
run('tarefa', 'criar', '--titulo', 'Brief', '--departamento', 'PRODUTO', '--responsavel', 'Gerente de Produto', '--revisor', 'Verificador de Realidade', '--produto', PROD, '--fase', 'F03', '--entregavel', `OPERACAO/PRODUTOS/${PROD}/03_PLANEJAMENTO/PRODUCT_BRIEF.md`);
run('tarefa', 'estado', 'T-0003', 'EM_EXECUCAO');
r = run('retomar');
t('retomar lista a tarefa interrompida em execução', /Interrompidas em execução[^\n]*\(1\)\n- T-0003/.test(r.out), r.out);
t('verificar: tudo consistente', run('verificar').code === 0);
t('histórico do produto registrou os eventos', fs.readFileSync(path.join(OP, 'PRODUTOS', PROD, 'HISTORICO.md'), 'utf8').split('\n').filter(l => l.startsWith('- ')).length >= 10);

fs.rmSync(TMP, { recursive: true, force: true });
console.log(`\n${passou} passaram, ${falhou} falharam`);
process.exit(falhou ? 1 : 0);
