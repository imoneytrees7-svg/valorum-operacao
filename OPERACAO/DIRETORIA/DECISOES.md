# Decisões estratégicas

> Registro permanente. Nunca apagar: decisões substituídas recebem status SUBSTITUÍDA e apontam para a nova.
> Status: PROPOSTA · APROVADA · SUBSTITUÍDA · REVOGADA

## D-001 — Construir a infraestrutura antes de qualquer produto
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano (prompt mestre)
- **Motivo:** garantir processos, memória e limites de autonomia antes de produzir.

## D-002 — Agentes ativados na operação
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano (chat)
- Ativados no projeto (`.claude/agents/`): todo `testing/`, todo `support/` (inclui Verificador de Conformidade Legal) e `paid-media/` em **STAND-BY** (só sob pedido explícito).
- Já disponíveis globalmente: design, engineering, finance, marketing, product, sales, specialized.
- Fora da operação: project-management, academic, game-development, spatial-computing.

## D-003 — Orquestrador = sessão principal do Claude Code
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano (aprovou arquitetura)
- **Motivo:** no Claude Code, subagentes não conseguem convocar outros subagentes. A sessão principal segue o roteiro `/operacao`, delega aos especialistas e verifica.
- **Alternativa descartada:** Agency Orchestrator (pacote npm externo) — exigiria instalar e manter outro sistema sem necessidade demonstrada.

## D-004 — Três agentes próprios
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano
- Produtor de Produtos Digitais, Engenheiro de Ofertas, Revisor de Conformidade BR — lacunas reais da biblioteca.

## D-005 — Aprovação humana registrada somente pelo humano
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano
- Aprovações são gravadas por `node OPERACAO/ops.mjs aprovar <id>` executado pelo humano no próprio terminal (exige digitar APROVO). Um hook impede o Claude de rodar esse comando ou escrever no registro.

## D-006 — Versionamento com Git local
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano
- Git 2.56 instalado via winget; repositório local sem remoto. Identidade local do git: "Operacao IA" <operacao@localhost>.
