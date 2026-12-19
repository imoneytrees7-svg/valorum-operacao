# AGENTS.md — Guia para agentes fora do Claude Code (ex.: Antigravity)

Idioma operacional: **português brasileiro**.

Este repositório contém:
1. **Biblioteca original `agency-agents-pt-BR`** (`academic/`, `design/`, `engineering/`, `marketing/`, `product/`, `sales/`, `specialized/`, `scripts/`, `CATALOG.md`, `README.md`): **não editar**.
2. **Operação de produtos digitais (`OPERACAO/`)**: empresa movida a agentes com 10 departamentos, ciclo de 10 fases (`F01`–`F10`), memória em arquivos e aprovação humana.

O arquivo principal para Claude Code é [CLAUDE.md](CLAUDE.md). Este arquivo resume o uso da operação em ambientes como o **Antigravity**.

## Comece sempre por aqui
1. `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md` — regras inegociáveis (prevalecem sobre tudo).
2. `OPERACAO/DIRETORIA/ESTADO_ATUAL.md` — estado real da operação.
3. `node OPERACAO/ops.mjs retomar` e `node OPERACAO/ops.mjs verificar`.
4. `OPERACAO/INDICE.md` — mapa completo da documentação.

## Aviso crítico de segurança (Antigravity)
O hook `.claude/hooks/guardiao.mjs` (configurado em `.claude/settings.json`) **é específico do Claude Code e NÃO executa automaticamente no Antigravity**.

Portanto, ao operar neste repositório pelo Antigravity, o agente deve cumprir manualmente todas as barreiras:
- **Nunca** editar `OPERACAO/GESTAO/APROVACOES/REGISTRO.jsonl`, `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, `.claude/hooks/*` ou `.claude/settings.json`.
- **Nunca** executar `node OPERACAO/ops.mjs aprovar` ou `reprovar` (exclusivo do humano em terminal interativo).
- **Nunca** executar `git push`, deploy, publicação, envio de e-mails/mensagens, chamadas HTTP de escrita, compras ou instalações globais sem pedido de aprovação humana válido (`node OPERACAO/ops.mjs aprovacao pedir ...` → humano aprova → `aprovacao status A-xxxx` retorna 0).
- **Tráfego pago (`paid-media`) em stand-by:** só convocar com pedido explícito do humano.

## Delegação no Antigravity
- A sessão principal atua como **Diretoria / Orquestrador** (equivalente a `/operacao`).
- Para delegar uma tarefa a um especialista, invoque um subagente informando o arquivo de persona correspondente em `.claude/agents/<arquivo>.md` (24 agentes do projeto) ou `~/.claude/agents/<arquivo>.md` (129 agentes globais) e siga o briefing padrão em `OPERACAO/PROCESSOS/FLUXO_DE_TRABALHO.md`.
- Toda tarefa só muda de estado via `node OPERACAO/ops.mjs tarefa estado ...`, com entregável verificado e parecer de um revisor diferente do executor.

## Comandos principais
```powershell
node OPERACAO/ops.mjs rotina status
node OPERACAO/ops.mjs rotina preparar pesquisa   # idempotente (--dry-run para simular)
node OPERACAO/ops.mjs rotina preparar revisao    # idempotente (--dry-run para simular)
node OPERACAO/ops.mjs ciclo-venda verificar <PRODUTO>
node OPERACAO/ops.mjs retomar
node OPERACAO/ops.mjs verificar
node OPERACAO/ops.mjs painel
node OPERACAO/ops.mjs novo-produto <slug> "<título>"   # WIP=1: exige aprovação humana se já houver produto ativo
node OPERACAO/ops.mjs fase verificar <PRODUTO> <Fxx>
node OPERACAO/tests/run-tests.mjs
```
Rotina diária, WIP = 1 e ciclo pós-1ª-venda: `OPERACAO/PROCESSOS/ROTINA_DIARIA.md`.
Git local: `C:\Program Files\Git\cmd\git.exe` (pode não estar no PATH de sessões abertas). Nunca faça `git push` sem aprovação humana.
