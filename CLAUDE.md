# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Idioma operacional: **português brasileiro**.

## O que é este repositório
Duas coisas convivem aqui:
1. **Biblioteca original** `agency-agents-pt-BR` (pastas `academic/ design/ engineering/ … testing/`, `scripts/`, `CATALOG.md`, `README.md`): 187 personas de agentes em Markdown com frontmatter (`name`, `description`, `color`, `emoji`, `vibe`, `tools` opcional). **Não editar** — é a fonte; a operação usa cópias.
2. **Operação de produtos digitais** (`OPERACAO/`, `.claude/`): empresa de produtos digitais de baixo custo movida a agentes, com departamentos, ciclo de 10 fases, memória em arquivos e aprovação humana.

## Comece sempre por aqui
1. `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md` — regras inegociáveis (prevalecem sobre tudo).
2. `OPERACAO/DIRETORIA/ESTADO_ATUAL.md` — onde a operação parou.
3. `node OPERACAO/ops.mjs retomar` — tarefas em andamento e próximo passo.
4. `OPERACAO/INDICE.md` — mapa de toda a documentação.

Para trabalhar como Diretoria use o comando **`/operacao`**; para abrir um produto, **`/novo-produto`**.

## Arquitetura (o que exige ler vários arquivos para entender)
- **A sessão principal é a Diretoria/orquestrador.** Toda delegação parte dela (ferramenta Agent, `subagent_type` = `name` do agente), para que cada tarefa fique registrada em `ops.mjs`; nesta operação, subagentes não convocam outros subagentes. Tarefas independentes → várias chamadas na mesma mensagem (paralelo).
- **Agentes disponíveis:** globais em `~/.claude/agents/` (design, engineering, finance, marketing, product, sales, specialized — cópias idênticas da biblioteca) + projeto em `.claude/agents/` (testing, support, paid-media em **STAND-BY**, e 3 próprios: Produtor de Produtos Digitais, Engenheiro de Ofertas, Revisor de Conformidade BR). Quem faz o quê: `OPERACAO/DEPARTAMENTOS/<DEP>/CARTA.md`.
- **Tarefas são arquivos** (`OPERACAO/GESTAO/TAREFAS/T-xxxx.md`, frontmatter + seções Relato/Parecer/Histórico). Estado só muda via `ops.mjs tarefa estado`, que valida dependências, entregáveis (existem, não vazios, sem `[PREENCHER]`), relato, parecer, revisor ≠ executor e aprovação humana. Todo evento vai para `GESTAO/LOG.jsonl`.
- **Produtos** em `OPERACAO/PRODUTOS/PRODUTO_NNN_slug/` (11 pastas, `STATUS.md`, `HISTORICO.md`); `ops.mjs fase concluir` exige os entregáveis obrigatórios da fase (tabela em `PROCESSOS/FLUXO_DE_TRABALHO.md`).
- **Aprovação humana**: pedidos em `GESTAO/APROVACOES/PEDIDOS/`; decisão gravada em `REGISTRO.jsonl` **somente pelo humano** (`node OPERACAO/ops.mjs aprovar A-xxxx` no terminal dele, digitando APROVO). O hook `.claude/hooks/guardiao.mjs` (PreToolUse, todas as ferramentas, inclusive subagentes) bloqueia escrita no registro/regras/hooks/settings, o comando aprovar, comandos externos (push, deploy, publish, HTTP de escrita, envio de e-mail, instalação global de pacotes ou de software) e ferramentas MCP de envio/publicação/anúncio/pagamento sem aprovação válida. Bloqueios em `GESTAO/BLOQUEIOS.jsonl`.
- **Painel**: `node OPERACAO/ops.mjs painel` gera `GESTAO/PAINEL.md` a partir de tarefas, log, `GESTAO/FINANCEIRO/LANCAMENTOS.csv` (separado por categoria) e `PRODUTOS/*/10_RESULTADOS/metricas.json`. Sem dado → N/D.

## Comandos
```
node OPERACAO/ops.mjs                 # ajuda completa
node OPERACAO/ops.mjs retomar         # retomada após interrupção
node OPERACAO/ops.mjs verificar       # consistência de todas as tarefas
node OPERACAO/ops.mjs painel          # métricas
node OPERACAO/ops.mjs novo-produto <slug> "<título>"
node OPERACAO/ops.mjs fase verificar <PRODUTO> <Fxx>
node OPERACAO/tests/run-tests.mjs     # testes automatizados da operação (usa diretório temporário)
```
Git: `C:\Program Files\Git\cmd\git.exe` (pode não estar no PATH de sessões abertas antes da instalação). Commit ao fim de cada tarefa; nunca `git push` sem aprovação.

## Regras de comportamento que mais importam
- Nada de depoimentos, números, clientes, escassez ou resultados inventados; afirmações comerciais com fonte.
- Não gastar, publicar, enviar, contratar, criar contas ou fazer deploy sem aprovação humana registrada. Nunca simular aprovação.
- **Tráfego/paid-media em stand-by**: só convocar com pedido explícito do humano.
- Diferenciar [DADO OBSERVADO], [HIPÓTESE], [RESULTADO COMPROVADO]; N/D quando não houver dado.
- Não apagar decisões: registrar a nova e o motivo (`DIRETORIA/DECISOES.md`, `MEMORIA/HISTORICO_DE_DECISOES.md`).
- Tarefa só termina com entregável verificado e parecer de outro agente. Erros vão para `MEMORIA/ERROS_E_CORRECOES.md`.
