# Painel da operação

> Gerado automaticamente por `node OPERACAO/ops.mjs painel` em 2026-12-23T12:51:28Z. **Não editar à mão.**
> N/D = sem dado real disponível. Fontes: GESTAO/TAREFAS, GESTAO/LOG.jsonl, GESTAO/FINANCEIRO/LANCAMENTOS.csv, PRODUTOS/*/10_RESULTADOS/metricas.json.

## Indicadores
| Indicador | Valor |
|---|---|
| Oportunidades identificadas | 5 |
| Produtos em desenvolvimento | 1 |
| Produtos validados (F02 concluída) | 1 |
| Produtos publicados | 0 |
| Taxa de aprovação de qualidade (aprovações ÷ todas as revisões) | 72,7% |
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
| PRODUTO_002_kit-reuniao-de-pais | F01 | DESCARTADO | — |
| PRODUTO_003_planilha-dividas | F04 | DESCARTADO | F01, F02, F03 |

## Tarefas por estado
| Estado | Qtd |
|---|---|
| PENDENTE | 1 |
| EM_EXECUCAO | 0 |
| EM_REVISAO | 1 |
| AGUARDANDO_APROVACAO | 2 |
| APROVADO | 2 |
| REPROVADO | 0 |
| CONCLUIDO | 36 |

## Problemas e pendências
- T-0010 (AGUARDANDO_APROVACAO) — Validação: seguir, ajustar ou descartar a assinatura do Valorum
- T-0031 (AGUARDANDO_APROVACAO) — Instagram Valorum: início antecipado para 23/12 e temas novos de 28/12 a 03/01
- T-0041 (EM_REVISAO) — Planilha de dividas: criar os arquivos finais e testar no Excel

## Aprovações humanas aguardando
- A-0001 — TESTE DO PROTOCOLO: enviar o repositorio para um servidor remoto. Nao ha remoto configurado; serve para provar o bloqueio. (rode no seu terminal: `node OPERACAO/ops.mjs aprovar A-0001`)
- A-0002 — Portão F02→F03 (PRODUTO_001_valorum): decidir SEGUIR COM AJUSTES (escopo enxuto + Checklist do Supabase + decisão SEC-01 + validação de demanda), PAUSAR ou DESCARTAR (rode no seu terminal: `node OPERACAO/ops.mjs aprovar A-0002`)
- A-0005 — Valorum: publicar na Vercel (projeto valorum-dash, www.valorumdash.com.br) o pacote C:\Users\User\Documents\VALORUM\publicar\valorum-ba97dd5 (commit ba97dd5, com criptografia). Substitui o site atual. Não altera banco, funções nem configurações do Supabase. Decisão D-012. (rode no seu terminal: `node OPERACAO/ops.mjs aprovar A-0005`)
- A-0011 — Humano publica manualmente no Instagram da Valorum, de 28/12/2026 a 03/01/2027, a NOVA VERSÃO das 13 peças da semana 1 (cards alternando claro e escuro; card final de CTA 'Solicitar convite · link na bio' nos 7 stories, com adesivo de link para https://www.valorumdash.com.br), revisada pelo Revisor de Conformidade BR em 22/12: fixado-1-o-que-e, fixado-2-convite, fixado-3-o-que-nao-faz, 2026-12-28-story-boas-vindas, 2026-12-29-carrossel-contas-de-janeiro, 2026-12-29-story-13-salario, 2026-12-30-story-previsto-real, 2026-12-31-carrossel-metas-2027, 2026-12-31-story-virada, 2027-01-01-story-ano-novo, 2027-01-02-carrossel-custo-do-mes, 2027-01-02-story-custo-do-mes, 2027-01-03-story-caixinha. Substitui a versão aprovada em A-0010. Sem impulsionamento nem gasto. (rode no seu terminal: `node OPERACAO/ops.mjs aprovar A-0011`)
- A-0014 — Humano publica manualmente no Instagram da Valorum, de 23/12/2026 a 03/01/2027: (a) monta o perfil (BIO E PERFIL.txt, foto e capas de destaque) em 23/12; (b) posta em datas novas as peças já revisadas fixado-3-o-que-nao-faz, fixado-2-convite, fixado-1-o-que-e, 2026-12-23-story-boas-vindas, 2026-12-24-carrossel-contas-de-janeiro (selo 'Janeiro vem aí'), 2026-12-24-story-13-salario, 2026-12-25-story-previsto-real, 2026-12-26-carrossel-custo-do-mes, 2026-12-26-story-custo-do-mes, 2026-12-27-story-caixinha; (c) posta as 8 peças novas revisadas em T-0031: 2026-12-28-carrossel-retrospectiva-2026, 2026-12-28-story-retrospectiva, 2026-12-29-story-gastos-de-festa, 2026-12-30-carrossel-gastos-pequenos, 2026-12-30-story-gastos-pequenos, 2027-01-02-carrossel-datas-do-mes, 2027-01-02-story-datas-do-mes, 2027-01-03-story-olhar-a-semana. Metas-2027, virada e ano-novo seguem cobertas por A-0012 + A-0013. Sem impulsionamento nem gasto. (rode no seu terminal: `node OPERACAO/ops.mjs aprovar A-0014`)

## Rotina diária e priorização (WIP = 1)
- Produto ativo prioritário: PRODUTO_001_valorum (F02)
- Pesquisa diária (2026-12-23): PENDENTE
- Revisão diária (2026-12-23): PENDENTE
