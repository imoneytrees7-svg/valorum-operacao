# Painel da operação

> Gerado automaticamente por `node OPERACAO/ops.mjs painel` em 2026-12-20T16:42:46Z. **Não editar à mão.**
> N/D = sem dado real disponível. Fontes: GESTAO/TAREFAS, GESTAO/LOG.jsonl, GESTAO/FINANCEIRO/LANCAMENTOS.csv, PRODUTOS/*/10_RESULTADOS/metricas.json.

## Indicadores
| Indicador | Valor |
|---|---|
| Oportunidades identificadas | 3 |
| Produtos em desenvolvimento | 1 |
| Produtos validados (F02 concluída) | 0 |
| Produtos publicados | 0 |
| Taxa de aprovação de qualidade (aprovações ÷ todas as revisões) | 73,1% |
| Tempo médio de produção (dias) | N/D |
| Custo de produção | N/D |
| Taxa de conversão | N/D |
| Ticket médio | N/D |
| CAC | N/D |
| ROAS | N/D |
| Receita bruta | N/D |
| Receita líquida | N/D |
| Margem de contribuição | N/D |
| Custos operacionais | N/D |
| Custo de aquisição | N/D |
| Lucro | N/D |
| Reembolsos (qtd) | N/D |
| Taxa de entrega | N/D |

## Produtos
| Produto | Fase atual | Situação | Fases concluídas |
|---|---|---|---|
| PRODUTO_001_valorum | F02 | EM_ANDAMENTO | F01 |

## Tarefas por estado
| Estado | Qtd |
|---|---|
| PENDENTE | 1 |
| EM_EXECUCAO | 0 |
| EM_REVISAO | 1 |
| AGUARDANDO_APROVACAO | 1 |
| APROVADO | 0 |
| REPROVADO | 0 |
| CONCLUIDO | 18 |

## Problemas e pendências
- T-0010 (AGUARDANDO_APROVACAO) — Validação: seguir, ajustar ou descartar a assinatura do Valorum
- T-0021 (EM_REVISAO) — Valorum: juntar branches (e2ee-sync + paridade-a/b/c) e corrigir menores de Cartões (herança [] , lançamento rápido sobrescreve cartões, associação em cópia, cards=[] no seletor, cardsForMonth malformado, validação no importBackup)

## Aprovações humanas aguardando
- A-0001 — TESTE DO PROTOCOLO: enviar o repositorio para um servidor remoto. Nao ha remoto configurado; serve para provar o bloqueio. (rode no seu terminal: `node OPERACAO/ops.mjs aprovar A-0001`)
- A-0002 — Portão F02→F03 (PRODUTO_001_valorum): decidir SEGUIR COM AJUSTES (escopo enxuto + Checklist do Supabase + decisão SEC-01 + validação de demanda), PAUSAR ou DESCARTAR (rode no seu terminal: `node OPERACAO/ops.mjs aprovar A-0002`)

## Rotina diária e priorização (WIP = 1)
- Produto ativo prioritário: PRODUTO_001_valorum (F02)
- Pesquisa diária (2026-12-20): PENDENTE
- Revisão diária (2026-12-20): PENDENTE
