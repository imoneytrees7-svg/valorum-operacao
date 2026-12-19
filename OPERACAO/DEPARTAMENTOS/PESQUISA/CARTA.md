# Departamento: Pesquisa e Inteligência de Mercado

**Fases do ciclo:** F01 Descoberta, F02 Validação
**Missão:** Encontrar oportunidades reais de mercado e provar (ou refutar) a demanda com evidências.

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Pesquisador de Tendências | líder — tendências, nichos, concorrentes, tamanho de mercado |
| Sintetizador de Feedback | dores, objeções e linguagem do público em avaliações, comentários e comunidades |
| Pesquisador de UX | comportamento e necessidades do consumidor, quando precisar de entrevistas ou personas |

## Entradas necessárias
- Pergunta ou tema definido pela Diretoria na tarefa
- MEMORIA/APRENDIZADOS.md e PADROES_APROVADOS.md
- Pesquisas anteriores em PRODUTOS/*/01_PESQUISA

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md` (modelo TEMPLATES/PESQUISA_DE_MERCADO.md)
- `02_VALIDACAO/VALIDACAO.md` (modelo TEMPLATES/VALIDACAO_DE_PRODUTO.md)
- `RELATORIOS/PESQUISA_DIARIA/AAAA-MM-DD.md` (modelo `TEMPLATES/PESQUISA_DIARIA.md`) — rotina diária às 07:00 (`America/Sao_Paulo`), ranking Top 3 diferenciando venda comprovada, indicador indireto e estimativa/hipótese, sem interromper o produto ativo.

## Critérios de qualidade e aprovação
- Toda afirmação de mercado tem fonte (URL + data de acesso) ou está marcada **[HIPÓTESE]**
- Tendência ≠ demanda: exigir pelo menos 3 sinais independentes de intenção de compra (vendas visíveis, buscas com intenção comercial, produtos concorrentes com avaliações, pedidos explícitos em comunidades)
- Concorrentes listados com preço, formato e principal fraqueza
- Disposição a pagar estimada com base em preços praticados, não em suposição
- Riscos e motivos para NÃO seguir registrados

## Revisão e entrega
- **Quem revisa:** Verificador de Realidade (evidências) + Gerente de Produto (utilidade para o brief)
- **Quem recebe a entrega:** PRODUTO
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
