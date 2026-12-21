# Planejador de renda e aportes (T-0023)

- **Data:** 2026-12-21. **Executor:** Diretoria. **Branch:** `planejador` (96b81d7), criada sobre `correcoes` (71947d1). Sem merge, push nem deploy.
- **Pedido do humano:** tirar "Caixa para alocação simulada", analisar os últimos 3 meses e dizer em % quanto ajustar as finanças para chegar à meta.

## O que mudou
- Saiu o campo de caixa e, com ele, a tabela por ativo ("Quantidade a comprar", "Preço de referência por DY"), que só existia para distribuir esse caixa.
- "DY mínimo" virou **"Yield anual esperado"**, usado em toda a projeção. Antes ela dependia de ações com dividendos cadastrados e mostrava "Dados insuficientes".
- Períodos: 12, 24, 36, 60, 120, 180 e 240 meses. O cálculo roda no botão **Simular**; mudar um campo apaga o resultado.

## Regras de cálculo (`src/lib/planner.ts`)
1. Patrimônio necessário = meta mensal × 12 ÷ yield.
2. Projeção mensal com yield ÷ 12 e aporte no fim do mês. Sem reinvestimento, só os aportes aumentam o patrimônio.
3. Ponto de partida: ações e FIIs do último saldo registrado até o mês de referência. Renda fixa e caixa ficam fora.
4. Histórico: valores **reais** dos 3 meses anteriores ao mês de referência, que não entra por poder estar incompleto. Mês sem receita ou sem gasto sai da média, e a tela informa.
5. Falta por mês = aporte necessário − sobra média. O ajuste é essa falta dividida pelos gastos médios (ou pela renda média). Se passar de 100% dos gastos, a tela avisa que só cortar não basta.

## Exemplo do pedido
Meta de R$ 2.000, aporte de R$ 1.500, yield de 10%, 60 meses, com reinvestimento, começando do zero. Renda de R$ 5.000 e gastos de R$ 4.000 são valores de teste.

| Resultado | Valor |
|---|---|
| Patrimônio necessário | R$ 240.000,00 |
| Patrimônio em 60 meses | R$ 116.155,61 |
| Prazo com R$ 1.500 | 8 anos e 7 meses |
| Aporte necessário para 60 meses | R$ 3.099,29 |
| Ajuste | reduzir gastos em 52,5% ou aumentar a renda em 42% |

## Verificação [RESULTADO COMPROVADO]
- Typecheck sem erro; testes automáticos 157/157; navegador 110 OK e 0 falhas (em dois grupos de suítes), com a suíte nova "Planejador". Conferido visualmente em 1360 e 360 px.

## Pendências
- Yield constante, sem inflação, impostos nem variação de preço (informado na tela).
- A landing e as linhas 3 e 4 do `MAPA_DE_AFIRMACOES.md` descrevem o planejador antigo: atualizar quando esta versão for lançada. A avaliação jurídica (CVM) continua necessária.
- O visual do site no ar está diferente do código local (visto na imagem enviada em 21/12). É preciso conciliar antes de publicar.
