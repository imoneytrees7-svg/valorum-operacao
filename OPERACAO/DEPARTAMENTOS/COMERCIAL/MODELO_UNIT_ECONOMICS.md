# Modelo de unit economics por venda
- Produto: OPERACAO · Fase: — · Tarefa: T-0003
- Autor: Analista Financeiro · Data: 2026-12-19 · Versão: v1

## Objetivo
Modelo reutilizável que, dado o preço e a plataforma de checkout, calcula receita líquida por venda, margem de contribuição, CAC máximo e ponto de equilíbrio. As taxas de plataforma vêm do entregável de T-0001 (`OPERACAO/DEPARTAMENTOS/COMERCIAL/PLATAFORMAS_DE_CHECKOUT.md`, v3). Formato de números conforme P-001.

## Variáveis
Toda variável é um **input**: o modelo não fixa valores, cada `UNIT_ECONOMICS.md` de produto preenche os seus e cita a fonte.

| Símbolo | Variável | Unidade | Natureza / fonte padrão | Valor padrão se não houver dado |
|---|---|---|---|---|
| P | Preço de venda ao comprador (à vista, sem juros de parcelamento) | R$ | Decisão comercial (OFERTA.md) | — (obrigatório) |
| t% | Parte percentual da taxa da plataforma por venda aprovada | % | [DADO OBSERVADO] em PLATAFORMAS_DE_CHECKOUT.md, linha "Taxa por venda (entrada)" | — (obrigatório) |
| tF | Parte fixa da taxa da plataforma por venda aprovada | R$ | [DADO OBSERVADO], mesma linha | — (obrigatório) |
| a% | Custo de antecipação de recebimento sobre P | % | [DADO OBSERVADO] quando a plataforma publica (só Hotmart em T-0001: 2,19% a 4,79%); demais N/D | 0% (sem antecipação) |
| I | Alíquota efetiva de impostos sobre a receita bruta | % | **[HIPÓTESE]** — depende do regime (MEI, Simples Nacional, Lucro Presumido) e não foi levantada em T-0001 | Usar faixa nos exemplos; nunca um valor único |
| r | Taxa de reembolso (fração das vendas devolvidas, CDC art. 49) | % | **[HIPÓTESE]** até haver histórico em LANCAMENTOS.csv | Informar faixa |
| Tnr | Parte da taxa da plataforma **não devolvida** ao vendedor quando há reembolso | R$ | N/D (política de reembolso das plataformas não verificada em T-0001, ver Limitações de T-0001) | Conservador: Tnr = T (taxa inteira perdida); otimista: Tnr = 0 |
| cV | Custo variável de entrega por venda (hospedagem, ferramenta cobrada por uso, brinde) | R$ | Custos reais em GESTAO/FINANCEIRO/LANCAMENTOS.csv | 0 se não houver custo por venda registrado |
| cAf | Comissão de afiliado/coprodutor sobre P | % | Decisão comercial; taxas da plataforma sobre venda de afiliado são N/D em T-0001 | 0% (venda direta) |
| CF | Custos fixos do período (mês) atribuídos ao produto | R$/mês | LANCAMENTOS.csv (custo operacional + custo de produção amortizado) | — (obrigatório para ponto de equilíbrio) |
| CAC | Custo de aquisição por cliente efetivamente pago | R$ | LANCAMENTOS.csv (custo de aquisição ÷ vendas) | 0 em operação só orgânica |
| L | Lucro mínimo desejado por venda, após CAC | R$ | Decisão da Diretoria | 0 (CAC de equilíbrio) |
| kB, MCB | Taxa de aceite e margem de contribuição de cada order bump/upsell | %, R$ | [HIPÓTESE] até haver dados de conversão | Ignorar (kB = 0) no caso base |

Convenções:
- Percentuais entram nas fórmulas como fração (6,99% = 0,0699).
- Cálculos intermediários sem arredondamento; arredondar só o resultado final, a 2 casas (centavos). Quantidades de vendas arredondam **para cima** (teto).
- [HIPÓTESE] de cálculo: o imposto incide sobre P (receita bruta), não sobre P menos a taxa da plataforma. É o caso mais conservador; confirmar com contador.
- [HIPÓTESE] de cálculo: venda reembolsada não gera imposto (sai da receita bruta) e não gera custo de entrega, mas pode gerar perda de Tnr.

## Fórmulas

### 1. Taxa da plataforma por venda
```
T = P × t% + tF
```

### 2. Receita líquida por venda aprovada (sem reembolso)
```
Imp = P × I
A   = P × a%
RL  = P − T − Imp − A
```

### 3. Receita líquida esperada por venda (com reembolso)
```
RLe = (1 − r) × RL − r × Tnr
```
Lê-se: em (1 − r) das vendas o vendedor fica com RL; em r das vendas devolve o preço e perde a parte da taxa que a plataforma não estorna.

### 4. Margem de contribuição por venda
```
MC  = RLe − (1 − r) × cV − (1 − r) × P × cAf
MC% = MC ÷ P
```
Com order bumps/upsells (opcional, só quando houver taxa de aceite observada):
```
MC_cliente = MC + Σ (kB × MCB)
```
Cada MCB é calculado com as fórmulas 1 a 4 aplicadas ao preço do bump (a parte fixa tF incide de novo se o bump for cobrado como transação separada — confirmar na plataforma; N/D em T-0001).

### 5. CAC máximo
```
CAC_equilíbrio = MC                (lucro zero por venda antes dos custos fixos)
CAC_máximo     = MC − L            (preservando o lucro mínimo L por venda)
CAC_máximo_PE  = MC − CF ÷ Q_meta  (cobrindo também os custos fixos, para uma meta de Q_meta vendas/mês)
```
Se CAC_máximo ≤ 0, o preço não comporta aquisição paga: só vender por canal orgânico ou rever preço/plataforma.

### 6. Ponto de equilíbrio
```
Q_PE = teto( CF ÷ (MC − CAC) )     válido só se MC > CAC
Receita bruta no PE = Q_PE × P
```
Em operação só orgânica (CAC = 0): `Q_PE = teto(CF ÷ MC)`. Se MC ≤ CAC, não há ponto de equilíbrio: cada venda aumenta o prejuízo.

### 7. Preço mínimo (MC = 0)
Ignorando reembolso, antecipação e afiliado:
```
P_mín = (tF + cV) ÷ (1 − t% − I)
```
Abaixo de P_mín, a venda não paga sequer taxa, imposto e custo de entrega. Mostra o peso da parte fixa tF em produtos baratos.

<!-- CONTINUAR: exemplos numéricos R$ 19,90 / R$ 27,00 / R$ 47,00, impostos [HIPÓTESE], limitações, próximos passos -->
