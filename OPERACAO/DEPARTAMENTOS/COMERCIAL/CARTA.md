# Departamento: Comercial e Engenharia de Ofertas

**Fases do ciclo:** F06 Oferta e comunicação (oferta e preço)
**Missão:** Transformar o produto em uma oferta justa, competitiva e lucrativa.

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Engenheiro de Ofertas | agente próprio — preço, oferta principal, order bump, upsell, garantia, checkout, recuperação de carrinho |
| Analista Financeiro | margem, unit economics, ponto de equilíbrio |

## Entradas necessárias
- PRODUCT_BRIEF.md
- Preços de concorrentes em RELATORIO_DE_OPORTUNIDADES.md
- GESTAO/FINANCEIRO/LANCAMENTOS.csv (custos reais)

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `07_COMERCIAL/OFERTA.md` — preço e justificativa, bumps/upsells, garantia, argumentos
- `07_COMERCIAL/UNIT_ECONOMICS.md` — custos, taxas da plataforma, margem de contribuição, CAC máximo tolerável

## Critérios de qualidade e aprovação
- Preço justificado por concorrência, valor percebido, custos e capacidade de compra
- Cada bump/upsell é útil por si só (proibido produto só para inflar checkout)
- Garantia de no mínimo 7 dias (CDC art. 49) e redigida sem promessas de resultado
- Taxas de plataforma e impostos estimados com fonte

## Revisão e entrega
- **Quem revisa:** Revisor de Conformidade BR + Analista Financeiro
- **Quem recebe a entrega:** TECNOLOGIA, MARKETING
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
