# Índice da operação

| Onde | O quê |
|---|---|
| `../CLAUDE.md` | Contexto carregado automaticamente em toda sessão do Claude Code |
| `../AGENTS.md` | Ponte de contexto e aviso de segurança para Antigravity e outros agentes |
| `DIRETORIA/MISSAO.md` | Missão, prioridades, mercado |
| `DIRETORIA/REGRAS_OPERACIONAIS.md` | **Regras inegociáveis** (protegidas por hook) |
| `DIRETORIA/OBJETIVOS.md` | Metas (numéricas só o humano define; N/D até lá) |
| `DIRETORIA/ESTADO_ATUAL.md` | Onde a operação parou — ler antes de qualquer trabalho |
| `DIRETORIA/DECISOES.md` | Decisões estratégicas (nunca apagadas) |
| `DEPARTAMENTOS/<DEP>/CARTA.md` | Responsabilidades, agentes, entradas, entregáveis, critérios, revisor de cada departamento |
| `DEPARTAMENTOS/PESQUISA/OPORTUNIDADES.md` | Registro de todas as oportunidades |
| `PRODUTOS/PRODUTO_NNN_slug/` | Um projeto por produto: 11 pastas de fase, `STATUS.md`, `HISTORICO.md` |
| `PROCESSOS/FLUXO_DE_TRABALHO.md` | Ciclo de tarefa, ciclo de 10 fases, briefings padrão |
| `PROCESSOS/ROTINA_DIARIA.md` | Pesquisa diária (07:00), melhoria contínua, WIP=1 e ciclo pós-1ª-venda |
| `PROCESSOS/PROTOCOLO_DE_APROVACAO.md` | Como pedir e registrar aprovação humana; garantias e limites técnicos |
| `PROCESSOS/PADRAO_DE_ENTREGAVEIS.md` | Formato obrigatório de qualquer entregável |
| `MEMORIA/` | Aprendizados, histórico de decisões operacionais, erros e correções, padrões aprovados |
| `GESTAO/TAREFAS/` | Uma tarefa por arquivo (T-xxxx.md) |
| `GESTAO/APROVACOES/` | Pedidos (`PEDIDOS/A-xxxx.md`) e registro humano (`REGISTRO.jsonl`) |
| `GESTAO/LOG.jsonl` · `GESTAO/BLOQUEIOS.jsonl` | Trilha de eventos · ações bloqueadas pelo guardião |
| `GESTAO/PAINEL.md` | Métricas (gerado por `ops.mjs painel`) |
| `GESTAO/FINANCEIRO/LANCAMENTOS.csv` | Lançamentos reais por categoria (`data;produto;categoria;valor;descricao;fonte`; categorias: receita_bruta, taxas, reembolso, custo_producao, custo_operacional, custo_aquisicao) |
| `RELATORIOS/SEMANAL` · `RELATORIOS/MENSAL` | Relatórios periódicos |
| `RELATORIOS/PESQUISA_DIARIA` · `RELATORIOS/DIARIO` | Pesquisas diárias de mercado (Top 3) · revisões diárias de melhoria contínua |
| `TEMPLATES/` | Modelos de pesquisa, validação, brief, briefing visual e publicitário, relatório de vendas, pesquisa diária, revisão diária e pós-1ª-venda |
| `ops.mjs` · `tests/run-tests.mjs` | Motor da operação · testes automatizados |
| `RELATORIO_VALIDACAO_FINAL.md` | Relatório da construção da operação (Etapa G) |
| `../.claude/agents/` | Agentes do projeto (testing, support, paid-media em stand-by, 3 próprios) |
| `../.claude/skills/` | Comandos `/operacao` e `/novo-produto` |
| `../.claude/hooks/guardiao.mjs` · `../.claude/settings.json` | Bloqueio técnico de ações sem aprovação (protegidos) |
