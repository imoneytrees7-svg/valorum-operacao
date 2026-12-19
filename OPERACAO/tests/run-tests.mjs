#!/usr/bin/env node
// Testes automatizados do ops.mjs. Rodam numa cópia temporária — não tocam a operação real.
// Uso: node OPERACAO/tests/run-tests.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SRC_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(SRC_DIR, 'ops.mjs');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ops-test-'));
const OP = path.join(TMP, 'OPERACAO');
for (const d of ['GESTAO/TAREFAS', 'GESTAO/APROVACOES/PEDIDOS', 'GESTAO/FINANCEIRO', 'PRODUTOS', 'DEPARTAMENTOS/PESQUISA', 'DIRETORIA', 'TEMPLATES', 'RELATORIOS/PESQUISA_DIARIA', 'RELATORIOS/DIARIO']) fs.mkdirSync(path.join(OP, d), { recursive: true });
fs.copyFileSync(SRC, path.join(OP, 'ops.mjs'));
for (const tpl of ['PESQUISA_DIARIA.md', 'REVISAO_DIARIA.md', 'POS_PRIMEIRA_VENDA.md']) fs.copyFileSync(path.join(SRC_DIR, 'TEMPLATES', tpl), path.join(OP, 'TEMPLATES', tpl));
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

console.log('Regressões da auditoria');
t('revisor igual ao responsável (maiúsculas/espaços) é recusado', run('tarefa', 'criar', '--titulo', 'x', '--departamento', 'PESQUISA', '--responsavel', 'Pesquisador', '--revisor', ' pesquisador ', '--entregavel', ent).code !== 0);
t('entregável fora da raiz do repositório é recusado', run('tarefa', 'criar', '--titulo', 'x', '--departamento', 'PESQUISA', '--responsavel', 'A', '--revisor', 'B', '--entregavel', '../../fora.md').code !== 0);
// aprovação sem por='humano' não vale
fs.appendFileSync(path.join(OP, 'GESTAO/APROVACOES/REGISTRO.jsonl'), JSON.stringify({ id: 'A-0001', decisao: 'APROVADO', por: 'agente', escopo: 'nenhum', em: new Date().toISOString(), expira_em: new Date(Date.now() + 3600e3).toISOString() }) + '\n');
t('aprovacao status recusa registro com por != humano', run('aprovacao', 'status', 'A-0001').code === 4);
// revogação posterior invalida tarefa CONCLUIDO no verificar
fs.appendFileSync(path.join(OP, 'GESTAO/APROVACOES/REGISTRO.jsonl'), JSON.stringify({ id: 'A-0001', decisao: 'REPROVADO', por: 'humano', escopo: 'nenhum', em: new Date().toISOString(), expira_em: null }) + '\n');
t('verificar detecta tarefa CONCLUIDO cuja aprovação foi revogada', run('verificar').code === 6);
// F09 recusa aprovação revogada
fs.writeFileSync(path.join(OP, 'PRODUTOS', PROD, '09_LANCAMENTO/REGISTRO_DE_LANCAMENTO.md'), '# Lançamento\nAPROVACAO: A-0001\n');
t('fase F09 recusa aprovação cuja última decisão é REPROVADO', run('fase', 'verificar', PROD, 'F09').code !== 0);
// restaura aprovação humana válida para checagem de outros testes
fs.appendFileSync(path.join(OP, 'GESTAO/APROVACOES/REGISTRO.jsonl'), JSON.stringify({ id: 'A-0001', decisao: 'APROVADO', por: 'humano', escopo: 'nenhum', em: new Date().toISOString(), expira_em: new Date(Date.now() + 3600e3).toISOString() }) + '\n');
// painel com CSV vazio e metricas.json inválido não quebra
fs.writeFileSync(path.join(OP, 'GESTAO/FINANCEIRO/LANCAMENTOS.csv'), '');
fs.writeFileSync(path.join(OP, 'PRODUTOS', PROD, '10_RESULTADOS/metricas.json'), '{invalido');
t('painel tolera CSV vazio e metricas.json inválido sem quebrar', run('painel').code === 0);
// retomar tolera dependência inexistente sem quebrar
fs.writeFileSync(path.join(OP, 'GESTAO/TAREFAS/T-0099.md'), '---\nid: T-0099\ntitulo: Órfã\nproduto: OPERACAO\nfase: —\ndepartamento: PESQUISA\nresponsavel: A\nrevisor: B\nestado: PENDENTE\ndepende_de: [T-9999]\nentregaveis: [OPERACAO/DIRETORIA/ESTADO_ATUAL.md]\naprovacao_humana: nao\npedido_aprovacao: —\n---\n');
r = run('retomar');
t('retomar sinaliza dependência inexistente sem quebrar', r.code === 0 && /dependência inexistente \(T-9999\)/.test(r.out), r.out);
fs.unlinkSync(path.join(OP, 'GESTAO/TAREFAS/T-0099.md'));
// arquivarParecer funciona mesmo quando Parecer da revisão é a última seção
fs.writeFileSync(path.join(OP, 'GESTAO/TAREFAS/T-0098.md'), '---\nid: T-0098\ntitulo: Sem historico\nproduto: OPERACAO\nfase: —\ndepartamento: PESQUISA\nresponsavel: A\nrevisor: B\nestado: REPROVADO\ndepende_de: []\nentregaveis: [OPERACAO/PRODUTOS/' + PROD + '/01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md]\naprovacao_humana: nao\npedido_aprovacao: —\n---\n\n## Relato de execução\nFeito.\n\n## Parecer da revisão\nParecer final no fim do arquivo.\n');
r = run('tarefa', 'estado', 'T-0098', 'EM_EXECUCAO');
t('REPROVADO→EM_EXECUCAO arquiva parecer quando é a última seção', r.code === 0 && /## Pareceres anteriores[\s\S]*Parecer final no fim do arquivo/.test(fs.readFileSync(path.join(OP, 'GESTAO/TAREFAS/T-0098.md'), 'utf8')), r.out);
fs.writeFileSync(path.join(OP, 'GESTAO/TAREFAS/T-0097.md'), '---\nid: T-0097\ntitulo: Cifrao no parecer\nproduto: OPERACAO\nfase: —\ndepartamento: PESQUISA\nresponsavel: A\nrevisor: B\nestado: REPROVADO\ndepende_de: []\nentregaveis: [OPERACAO/PRODUTOS/' + PROD + '/01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md]\naprovacao_humana: nao\npedido_aprovacao: —\n---\n\n## Objetivo\nTexto unico.\n\n## Relato de execução\nFeito.\n\n## Parecer da revisão\nValor em `R$` ok.\n\n## Histórico\n- criado\n');
r = run('tarefa', 'estado', 'T-0097', 'EM_EXECUCAO');
const t97 = fs.readFileSync(path.join(OP, 'GESTAO/TAREFAS/T-0097.md'), 'utf8');
t('arquivarParecer preserva literal R$` sem duplicar seções', r.code === 0 && (t97.match(/## Objetivo/g) || []).length === 1 && /Valor em `R\$` ok\./.test(t97), t97);

console.log('Módulo complementar (WIP=1, rotina diária, pós-1ª-venda)');
t('WIP=1 bloqueia 2º produto enquanto há produto ativo', run('novo-produto', 'segundo-produto', 'Segundo').code !== 0);
t('WIP=1 recusa aprovação inexistente em --permitir-paralelo', run('novo-produto', 'segundo-produto', 'Segundo', '--permitir-paralelo', 'A-9999').code !== 0);
r = run('rotina', 'status', '--data', '2026-12-19');
t('rotina status exibe America/Sao_Paulo, produto ativo e 1ª venda não confirmada', r.code === 0 && /America\/Sao_Paulo/.test(r.out) && /PRODUTO_001_teste-planilha/.test(r.out) && /NÃO CONFIRMADA/.test(r.out), r.out);
r = run('rotina', 'preparar', 'pesquisa', '--data', '2026-12-19', '--dry-run');
t('rotina preparar --dry-run não cria arquivo', r.code === 0 && /DRY_RUN/.test(r.out) && !fs.existsSync(path.join(OP, 'RELATORIOS/PESQUISA_DIARIA/2026-12-19.md')), r.out);
r = run('rotina', 'preparar', 'pesquisa', '--data', '2026-12-19');
const pesqPath = path.join(OP, 'RELATORIOS/PESQUISA_DIARIA/2026-12-19.md');
t('rotina preparar pesquisa cria arquivo do dia', r.code === 0 && /CRIADO:/.test(r.out) && fs.existsSync(pesqPath), r.out);
fs.appendFileSync(pesqPath, '\nMARCA_PRESERVADA\n');
r = run('rotina', 'preparar', 'pesquisa', '--data', '2026-12-19');
t('rotina preparar pesquisa é idempotente (não sobrescreve)', r.code === 0 && /JA_EXISTE:/.test(r.out) && /MARCA_PRESERVADA/.test(fs.readFileSync(pesqPath, 'utf8')), r.out);
r = run('rotina', 'preparar', 'revisao', '--data', '2026-12-19');
t('rotina preparar revisao cria arquivo do dia', r.code === 0 && /CRIADO:/.test(r.out) && fs.existsSync(path.join(OP, 'RELATORIOS/DIARIO/2026-12-19.md')), r.out);
t('ciclo-venda recusa sem venda real e relatório', run('ciclo-venda', 'verificar', PROD).code === 5);
fs.writeFileSync(path.join(OP, 'GESTAO/FINANCEIRO/LANCAMENTOS.csv'), `data;produto;categoria;valor;descricao;fonte\n2026-12-19;${PROD};receita_bruta;49,90;1a venda teste;gateway-teste\n`);
fs.writeFileSync(path.join(OP, 'PRODUTOS', PROD, '10_RESULTADOS/POS_PRIMEIRA_VENDA.md'), '# Pós-venda\n[PREENCHER]\n');
t('ciclo-venda recusa relatório com [PREENCHER]', run('ciclo-venda', 'verificar', PROD).code === 5);
fs.writeFileSync(path.join(OP, 'PRODUTOS', PROD, '10_RESULTADOS/POS_PRIMEIRA_VENDA.md'), '# Pós-venda\nPagamento confirmado e entrega validada.\n');
t('ciclo-venda passa com venda aprovada e relatório completo', run('ciclo-venda', 'verificar', PROD).code === 0);
r = run('novo-produto', 'segundo-produto', 'Segundo', '--permitir-paralelo', 'A-0001');
t('WIP=1 permite exceção com aprovação humana válida', r.code === 0 && r.out.trim() === 'PRODUTO_002_segundo-produto', r.out);

fs.rmSync(TMP, { recursive: true, force: true });
console.log(`\n${passou} passaram, ${falhou} falharam`);
process.exit(falhou ? 1 : 0);
