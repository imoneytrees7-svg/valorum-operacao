# Modelo de unit economics por venda
- Produto: OPERACAO · Fase: — · Tarefa: T-0005 (v2; v1 em T-0003)
- Autor: Analista Financeiro · Data: 2026-12-19 · Versão: v2

## Objetivo
Modelo reutilizável que, dado o preço e a plataforma de checkout, calcula receita líquida por venda, margem de contribuição, CAC máximo e ponto de equilíbrio. As taxas de plataforma vêm do entregável de T-0001 (`OPERACAO/DEPARTAMENTOS/COMERCIAL/PLATAFORMAS_DE_CHECKOUT.md`, v3). Formato de números conforme P-001.

## Alterações da v2
Origem: pendências do parecer da revisão de T-0003 (Engenheiro de Ofertas, 19/12/2026), tratadas em T-0005.

| Item | Pendência | O que mudou na v2 |
|---|---|---|
| IMPORTANTE 1 | RL de R$ 19,90 em Ticto/Lastlink com I = 6% estava R$ 14,83 (arredondamento intermediário) | Corrigida para **R$ 14,82** (19,90 − 3,88101 − 1,194 = 14,82499). As células que dependem de RL (MC, MC%, Q_PE, CAC) já eram calculadas sobre o valor exato e não mudaram; todas foram recalculadas por script e conferem. |
| IMPORTANTE 2 | CAC definido por "cliente efetivamente pago", enquanto a MC é por venda aprovada e já desconta r: o reembolso era contado duas vezes | CAC passa a ser **custo de aquisição ÷ vendas aprovadas (antes do reembolso)**. Ajustados: tabela de Variáveis, fórmula 5 (nova regra de base e conversão a partir de um CAC por cliente pago), fórmula 6 (Q_PE e Q_meta contados em vendas aprovadas) e novo exemplo numérico da dupla contagem. |
| SUGESTÃO 1 | Cenário com parte fixa da Hotmart em R$ 1 (alerta 1 de T-0001) | **Aplicada**: Tabela A2 (cenário alternativo [HIPÓTESE]) e linha extra na Tabela D. Faz sentido porque, com R$ 1, a Hotmart passa de mais cara a mais barata nos três preços; a escolha de plataforma depende de confirmar esse valor. |
| SUGESTÃO 2 | Exemplo com L > 0 | **Aplicada**: Tabela B2 com L = R$ 5,00 [HIPÓTESE] e exemplo de Q_PE com CAC no limite. Faz sentido porque é o uso direto na F06 (orçamento de aquisição). |
| Correção extra | Leitura dos exemplos citava "R$ 1,36" de diferença Hotmart × Ticto/Lastlink em R$ 47,00, calculada com valores já arredondados (R$ 7,14 − R$ 5,78) | Corrigida para **R$ 1,37** (7,1430 − 5,7753 = 1,3677), conforme a convenção de não arredondar no meio do cálculo. |

## Variáveis
Toda variável é um **input**: o modelo não fixa valores, cada `UNIT_ECONOMICS.md` de produto preenche os seus e cita a fonte.

| Símbolo | Variável | Unidade | Natureza / fonte padrão | Valor padrão se não houver dado |
|---|---|---|---|---|
| P | Preço de venda ao comprador (à vista, sem juros de parcelamento) | R$ | Decisão comercial (OFERTA.md) | — (obrigatório) |
| t% | Parte percentual da taxa da plataforma por venda aprovada | % | [DADO OBSERVADO] em PLATAFORMAS_DE_CHECKOUT.md, linha "Taxa por venda (entrada)" | — (obrigatório) |
| tF | Parte fixa da taxa da plataforma por venda aprovada | R$ | [DADO OBSERVADO], mesma linha | — (obrigatório) |
| a% | Custo de antecipação de recebimento sobre P | % | [DADO OBSERVADO] quando a plataforma publica (só Hotmart em T-0001: 2,19% a 4,79%); demais N/D | 0% (sem antecipação) |
| I | Alíquota efetiva de impostos sobre a receita bruta | % | **[HIPÓTESE]** — depende do regime (MEI, Simples Nacional, Lucro Presumido) e não foi levantada em T-0001 | Usar faixa nos exemplos; nunca um valor único |
| r | Taxa de reembolso (fração das vendas aprovadas que é devolvida, CDC art. 49) | % | **[HIPÓTESE]** até haver histórico em LANCAMENTOS.csv | Informar faixa |
| Tnr | Parte da taxa da plataforma **não devolvida** ao vendedor quando há reembolso | R$ | N/D (política de reembolso das plataformas não verificada em T-0001, ver Limitações de T-0001) | Conservador: Tnr = T (taxa inteira perdida); otimista: Tnr = 0 |
| cV | Custo variável de entrega por venda (hospedagem, ferramenta cobrada por uso, brinde) | R$ | Custos reais em GESTAO/FINANCEIRO/LANCAMENTOS.csv | 0 se não houver custo por venda registrado |
| cAf | Comissão de afiliado/coprodutor sobre P | % | Decisão comercial; taxas da plataforma sobre venda de afiliado são N/D em T-0001 | 0% (venda direta) |
| CF | Custos fixos do período (mês) atribuídos ao produto | R$/mês | LANCAMENTOS.csv (custo operacional + custo de produção amortizado) | — (obrigatório para ponto de equilíbrio) |
| CAC | Custo de aquisição por **venda aprovada** (inclui as vendas que depois são reembolsadas) | R$ | LANCAMENTOS.csv: custo de aquisição do período ÷ número de vendas aprovadas no mesmo período, **antes** de descontar reembolsos | 0 em operação só orgânica |
| L | Lucro mínimo desejado por venda aprovada, após CAC | R$ | Decisão da Diretoria | 0 (CAC de equilíbrio) |
| kB, MCB | Taxa de aceite e margem de contribuição de cada order bump/upsell | %, R$ | [HIPÓTESE] até haver dados de conversão | Ignorar (kB = 0) no caso base |

Convenções:
- Percentuais entram nas fórmulas como fração (6,99% = 0,0699).
- Cálculos intermediários sem arredondamento; arredondar só o resultado final, a 2 casas (centavos). Quantidades de vendas arredondam **para cima** (teto).
- **Unidade de contagem:** MC, CAC, L e Q são todos expressos **por venda aprovada** (antes do reembolso). O efeito do reembolso entra uma única vez, dentro da MC (fórmulas 3 e 4).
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

### 3. Receita líquida esperada por venda aprovada (com reembolso)
```
RLe = (1 − r) × RL − r × Tnr
```
Lê-se: em (1 − r) das vendas aprovadas o vendedor fica com RL; em r delas devolve o preço e perde a parte da taxa que a plataforma não estorna.

### 4. Margem de contribuição por venda aprovada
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
CAC_equilíbrio = MC                (lucro zero por venda aprovada antes dos custos fixos)
CAC_máximo     = MC − L            (preservando o lucro mínimo L por venda aprovada)
CAC_máximo_PE  = MC − CF ÷ Q_meta  (cobrindo também os custos fixos, para uma meta de Q_meta vendas aprovadas/mês)
```
Se CAC_máximo ≤ 0, o preço não comporta aquisição paga: só vender por canal orgânico ou rever preço/plataforma.

**Base do CAC (regra da v2):** comparar MC com CAC só é coerente se os dois tiverem o mesmo denominador. Como a MC é por venda aprovada e já desconta r, o CAC também deve ser por venda aprovada:
```
CAC = Custo de aquisição do período ÷ Vendas aprovadas no período (antes do reembolso)
```
Se a fonte trouxer o CAC por cliente pago (dividido só pelas vendas não reembolsadas), converter antes de comparar:
```
CAC = CAC_pago × (1 − r)
```
Não usar CAC_pago contra a MC: isso desconta o reembolso duas vezes (uma na MC, outra no denominador do CAC) e subestima o CAC máximo tolerável. Exemplo numérico na seção "Exemplo — base do CAC".

### 6. Ponto de equilíbrio
```
Q_PE = teto( CF ÷ (MC − CAC) )     válido só se MC > CAC; Q_PE em vendas aprovadas
Receita bruta no PE = Q_PE × P     (receita aprovada, antes de reembolsos)
```
Em operação só orgânica (CAC = 0): `Q_PE = teto(CF ÷ MC)`. Se MC ≤ CAC, não há ponto de equilíbrio: cada venda aumenta o prejuízo. Das Q_PE vendas aprovadas, espera-se que cerca de (1 − r) × Q_PE fiquem pagas após reembolsos.

### 7. Preço mínimo (MC = 0)
Ignorando reembolso, antecipação e afiliado:
```
P_mín = (tF + cV) ÷ (1 − t% − I)
```
Abaixo de P_mín, a venda não paga sequer taxa, imposto e custo de entrega. Mostra o peso da parte fixa tF em produtos baratos.

## Impostos [HIPÓTESE]
Não há fonte de impostos em T-0001 (ver Limitações de T-0001, linha 81). Nenhuma alíquota abaixo foi conferida em fonte oficial nesta tarefa: **todas são [HIPÓTESE]** e servem apenas para delimitar a faixa dos exemplos.

| Cenário de I | Alíquota efetiva | Justificativa | Natureza |
|---|---|---|---|
| Piso | 0% | Piso teórico, para isolar o efeito da taxa da plataforma (ex.: MEI, cujo imposto é valor fixo mensal e entra em CF, não em I) | [HIPÓTESE] |
| Meio | 6% | Alíquota nominal da faixa inicial do Anexo III do Simples Nacional (LC 123/2006), aplicável se o fator R permitir | [HIPÓTESE] — não conferida em fonte oficial nesta tarefa |
| Teto | 15,5% | Alíquota nominal da faixa inicial do Anexo V do Simples Nacional, se o fator R não se aplicar | [HIPÓTESE] — não conferida em fonte oficial nesta tarefa |

Recomendação: **validar com contador** o regime, o anexo (enquadramento da atividade e fator R), a alíquota efetiva por faixa de faturamento e a base de cálculo (P ou P − T) antes de usar o modelo para decidir preço. Lucro Presumido e outros regimes não foram modelados.

## Exemplos numéricos
### Premissas dos exemplos
- Taxas por venda: [DADO OBSERVADO] em `OPERACAO/DEPARTAMENTOS/COMERCIAL/PLATAFORMAS_DE_CHECKOUT.md` (v3), **linha 31**, "Taxa por venda (entrada)", fontes consultadas em 19/12/2026:
  - Ticto 6,99% + R$ 2,49 (F4 — https://ticto.com.br/) e Lastlink 6,99% + R$ 2,49 (F6 — https://lastlink.com/): mesma taxa, uma linha só.
  - Kiwify 8,99% + R$ 2,49 (F3 — https://kiwify.com.br/).
  - Hotmart 9,9% + R$ 2,49 (F1, F2 — https://hotmart.com/pt-br/taxa-hotmart); alerta 1 (linha 45): a parte fixa pode ser R$ 1, adotado R$ 2,49 (conservador). Cenário alternativo com R$ 1 na Tabela A2.
  - Monetizze 7,9% + R$ 1,50 (F5 — https://www.monetizze.com.br/taxas/), **só venda nacional direta**; alerta 2 (linha 46): a "Taxa 9,9%" exibida na página não tem aplicação explicada. Linha extra, não comparável sem confirmação.
- a% = 0 (sem antecipação; na Hotmart a antecipação custaria 2,19% a 4,79% de P, linha 34), cAf = 0 (venda direta), cV = 0.
- I nos três cenários da seção Impostos [HIPÓTESE]: 0%, 6% e 15,5%.
- r = 5% [HIPÓTESE] no caso base, com faixa 0% a 10% (ver sensibilidade); Tnr = T (conservador: taxa inteira perdida no reembolso).
- CF = R$ 500,00/mês [HIPÓTESE ilustrativa], só para mostrar Q_PE; não é custo real da operação. CAC = 0 e L = 0 no Q_PE da Tabela C.
- L = R$ 5,00 por venda aprovada [HIPÓTESE ilustrativa] na Tabela B2; não é decisão da Diretoria.
- Cálculos sem arredondamento intermediário; valores exibidos arredondados a centavos e percentuais a 1 casa.

### Tabela A — Taxa da plataforma (T) e receita líquida (RL, sem reembolso)
| Preço (P) | Plataforma | T | T em % de P | RL com I = 0% | RL com I = 6% | RL com I = 15,5% |
|---|---|---|---|---|---|---|
| R$ 19,90 | Ticto/Lastlink | R$ 3,88 | 19,5% | R$ 16,02 | R$ 14,82 | R$ 12,93 |
| R$ 19,90 | Kiwify | R$ 4,28 | 21,5% | R$ 15,62 | R$ 14,43 | R$ 12,54 |
| R$ 19,90 | Hotmart | R$ 4,46 | 22,4% | R$ 15,44 | R$ 14,25 | R$ 12,36 |
| R$ 19,90 | Monetizze (alerta 2) | R$ 3,07 | 15,4% | R$ 16,83 | R$ 15,63 | R$ 13,74 |
| R$ 27,00 | Ticto/Lastlink | R$ 4,38 | 16,2% | R$ 22,62 | R$ 21,00 | R$ 18,44 |
| R$ 27,00 | Kiwify | R$ 4,92 | 18,2% | R$ 22,08 | R$ 20,46 | R$ 17,90 |
| R$ 27,00 | Hotmart | R$ 5,16 | 19,1% | R$ 21,84 | R$ 20,22 | R$ 17,65 |
| R$ 27,00 | Monetizze (alerta 2) | R$ 3,63 | 13,5% | R$ 23,37 | R$ 21,75 | R$ 19,18 |
| R$ 47,00 | Ticto/Lastlink | R$ 5,78 | 12,3% | R$ 41,22 | R$ 38,40 | R$ 33,94 |
| R$ 47,00 | Kiwify | R$ 6,72 | 14,3% | R$ 40,28 | R$ 37,46 | R$ 33,00 |
| R$ 47,00 | Hotmart | R$ 7,14 | 15,2% | R$ 39,86 | R$ 37,04 | R$ 32,57 |
| R$ 47,00 | Monetizze (alerta 2) | R$ 5,21 | 11,1% | R$ 41,79 | R$ 38,97 | R$ 34,50 |

Nota (v2): na linha R$ 19,90 Ticto/Lastlink, RL com I = 6% = 19,90 − 3,88101 − 1,194 = 14,82499 → R$ 14,82 (a v1 trazia R$ 14,83 por arredondamento intermediário).

### Tabela A2 — Hotmart com parte fixa de R$ 1,00 (cenário alternativo [HIPÓTESE], alerta 1)
Fonte do cenário: alerta 1 de `PLATAFORMAS_DE_CHECKOUT.md` (v3, linha 45): a página F1 (https://hotmart.com/pt-br/taxa-hotmart, consultada em 19/12/2026) mostrou duas versões do texto, uma com R$ 2,49 e outra com R$ 1 por venda; o blog oficial (F2) informa R$ 2,49. O caso base deste modelo continua com R$ 2,49; esta tabela só mostra quanto a decisão depende de confirmar o valor no painel. Mesmas premissas dos demais exemplos (r = 5%, Tnr = T).

| Preço (P) | T com tF = R$ 1,00 | T em % de P | Redução de T vs. tF = R$ 2,49 | Fica mais barata que Ticto/Lastlink em | Fica mais barata que Kiwify em | RL com I = 6% | MC com I = 0% | MC com I = 6% | MC com I = 15,5% |
|---|---|---|---|---|---|---|---|---|---|
| R$ 19,90 | R$ 2,97 | 14,9% | R$ 1,49 | R$ 0,91 | R$ 1,31 | R$ 15,74 | R$ 15,93 | R$ 14,80 | R$ 13,00 |
| R$ 27,00 | R$ 3,67 | 13,6% | R$ 1,49 | R$ 0,70 | R$ 1,24 | R$ 21,71 | R$ 21,98 | R$ 20,44 | R$ 18,00 |
| R$ 47,00 | R$ 5,65 | 12,0% | R$ 1,49 | R$ 0,12 | R$ 1,06 | R$ 38,53 | R$ 39,00 | R$ 36,32 | R$ 32,08 |

Leitura: com tF = R$ 1,00, a Hotmart passa de a mais cara para a mais barata das três plataformas principais nos três preços. A vantagem sobre Ticto/Lastlink diminui com o preço e se anula em P = 1,49 ÷ (0,099 − 0,0699) ≈ R$ 51,20; sobre a Kiwify, em P ≈ R$ 163,74. Acima desses preços, a parte percentual maior da Hotmart volta a pesar mais. Por isso, confirmar a parte fixa no painel é pré-requisito para escolher plataforma em produtos abaixo de cerca de R$ 50,00.

### Tabela B — Margem de contribuição (MC, com r = 5% e Tnr = T) e CAC de equilíbrio
Com cV = 0 e cAf = 0, MC = RLe. Com L = 0, **CAC_máximo = CAC_equilíbrio = MC**, por venda aprovada (ver base do CAC na fórmula 5).

| Preço (P) | Plataforma | MC (= CAC máx.) com I = 0% | MC com I = 6% | MC com I = 15,5% | MC% com I = 0% | MC% com I = 6% | MC% com I = 15,5% |
|---|---|---|---|---|---|---|---|
| R$ 19,90 | Ticto/Lastlink | R$ 15,02 | R$ 13,89 | R$ 12,09 | 75,5% | 69,8% | 60,8% |
| R$ 19,90 | Kiwify | R$ 14,63 | R$ 13,49 | R$ 11,70 | 73,5% | 67,8% | 58,8% |
| R$ 19,90 | Hotmart | R$ 14,44 | R$ 13,31 | R$ 11,51 | 72,6% | 66,9% | 57,9% |
| R$ 19,90 | Monetizze (alerta 2) | R$ 15,83 | R$ 14,70 | R$ 12,90 | 79,6% | 73,9% | 64,8% |
| R$ 27,00 | Ticto/Lastlink | R$ 21,27 | R$ 19,73 | R$ 17,30 | 78,8% | 73,1% | 64,1% |
| R$ 27,00 | Kiwify | R$ 20,73 | R$ 19,19 | R$ 16,76 | 76,8% | 71,1% | 62,1% |
| R$ 27,00 | Hotmart | R$ 20,49 | R$ 18,95 | R$ 16,51 | 75,9% | 70,2% | 61,2% |
| R$ 27,00 | Monetizze (alerta 2) | R$ 22,02 | R$ 20,48 | R$ 18,04 | 81,5% | 75,8% | 66,8% |
| R$ 47,00 | Ticto/Lastlink | R$ 38,87 | R$ 36,20 | R$ 31,95 | 82,7% | 77,0% | 68,0% |
| R$ 47,00 | Kiwify | R$ 37,93 | R$ 35,26 | R$ 31,01 | 80,7% | 75,0% | 66,0% |
| R$ 47,00 | Hotmart | R$ 37,51 | R$ 34,83 | R$ 30,59 | 79,8% | 74,1% | 65,1% |
| R$ 47,00 | Monetizze (alerta 2) | R$ 39,44 | R$ 36,76 | R$ 32,52 | 83,9% | 78,2% | 69,2% |

Exemplo de CAC_máximo_PE (fórmula 5): P = R$ 47,00, Ticto/Lastlink, I = 6%, CF = R$ 500,00 [HIPÓTESE], Q_meta = 50 vendas aprovadas/mês [HIPÓTESE] → 36,1957 − 500 ÷ 50 = **R$ 26,20** por venda aprovada.

### Tabela B2 — CAC máximo com lucro mínimo L = R$ 5,00 por venda aprovada [HIPÓTESE] (CAC_máximo = MC − L)
| Preço (P) | Plataforma | CAC máximo com I = 0% | CAC máximo com I = 6% | CAC máximo com I = 15,5% |
|---|---|---|---|---|
| R$ 19,90 | Ticto/Lastlink | R$ 10,02 | R$ 8,89 | R$ 7,09 |
| R$ 19,90 | Kiwify | R$ 9,63 | R$ 8,49 | R$ 6,70 |
| R$ 19,90 | Hotmart | R$ 9,44 | R$ 8,31 | R$ 6,51 |
| R$ 19,90 | Monetizze (alerta 2) | R$ 10,83 | R$ 9,70 | R$ 7,90 |
| R$ 27,00 | Ticto/Lastlink | R$ 16,27 | R$ 14,73 | R$ 12,30 |
| R$ 27,00 | Kiwify | R$ 15,73 | R$ 14,19 | R$ 11,76 |
| R$ 27,00 | Hotmart | R$ 15,49 | R$ 13,95 | R$ 11,51 |
| R$ 27,00 | Monetizze (alerta 2) | R$ 17,02 | R$ 15,48 | R$ 13,04 |
| R$ 47,00 | Ticto/Lastlink | R$ 33,87 | R$ 31,20 | R$ 26,95 |
| R$ 47,00 | Kiwify | R$ 32,93 | R$ 30,26 | R$ 26,01 |
| R$ 47,00 | Hotmart | R$ 32,51 | R$ 29,83 | R$ 25,59 |
| R$ 47,00 | Monetizze (alerta 2) | R$ 34,44 | R$ 31,76 | R$ 27,52 |

Uso na F06: o valor da tabela é o teto de CAC (por venda aprovada) que ainda deixa R$ 5,00 por venda para pagar custos fixos e lucro. Consequência para o ponto de equilíbrio: se o CAC real ficar exatamente no teto, cada venda contribui só L, e Q_PE = teto(CF ÷ L) = teto(500 ÷ 5) = **100 vendas aprovadas/mês**, em qualquer plataforma e preço (contra 13 a 44 vendas na Tabela C, sem CAC). Isso mostra por que L e CF precisam ser decididos juntos antes de qualquer orçamento de aquisição.

### Exemplo — base do CAC (por que dividir pelas vendas aprovadas)
[HIPÓTESE ilustrativa]: P = R$ 27,00, Ticto/Lastlink, I = 6%, r = 5%, Tnr = T; custo de aquisição de R$ 300,00 no mês; 20 vendas aprovadas, das quais 1 reembolsada (5%).

| Forma de calcular | CAC | Resultado após CAC no mês (antes de CF) | Leitura |
|---|---|---|---|
| Conta direta (19 pagas × RL − 1 × T perdida − R$ 300,00) | — | R$ 94,67 | Referência |
| v2: CAC = 300 ÷ 20 vendas aprovadas; 20 × (MC − CAC) | R$ 15,00 | R$ 94,67 | Confere com a conta direta |
| v1 (incoerente): CAC = 300 ÷ 19 clientes pagos; 20 × (MC − CAC) | R$ 15,79 | R$ 78,88 | Reembolso descontado duas vezes: subestima o resultado em R$ 15,79 |

Com MC = R$ 19,73 (19,7337 sem arredondar), o CAC por venda aprovada reproduz exatamente o resultado real; o CAC por cliente pago (R$ 15,79 = 15,00 ÷ 0,95) faria a operação parecer menos capaz de pagar aquisição do que é.

### Tabela C — Ponto de equilíbrio (CF = R$ 500,00/mês [HIPÓTESE], CAC = 0)
| Preço (P) | Plataforma | Q_PE com I = 0% | Q_PE com I = 6% | Q_PE com I = 15,5% | Receita bruta no PE com I = 6% |
|---|---|---|---|---|---|
| R$ 19,90 | Ticto/Lastlink | 34 | 36 | 42 | R$ 716,40 |
| R$ 19,90 | Kiwify | 35 | 38 | 43 | R$ 756,20 |
| R$ 19,90 | Hotmart | 35 | 38 | 44 | R$ 756,20 |
| R$ 19,90 | Monetizze (alerta 2) | 32 | 35 | 39 | R$ 696,50 |
| R$ 27,00 | Ticto/Lastlink | 24 | 26 | 29 | R$ 702,00 |
| R$ 27,00 | Kiwify | 25 | 27 | 30 | R$ 729,00 |
| R$ 27,00 | Hotmart | 25 | 27 | 31 | R$ 729,00 |
| R$ 27,00 | Monetizze (alerta 2) | 23 | 25 | 28 | R$ 675,00 |
| R$ 47,00 | Ticto/Lastlink | 13 | 14 | 16 | R$ 658,00 |
| R$ 47,00 | Kiwify | 14 | 15 | 17 | R$ 705,00 |
| R$ 47,00 | Hotmart | 14 | 15 | 17 | R$ 705,00 |
| R$ 47,00 | Monetizze (alerta 2) | 13 | 14 | 16 | R$ 658,00 |

Q_PE em vendas aprovadas; receita bruta aprovada, antes de reembolsos. Com CAC pago (por venda aprovada), trocar MC por (MC − CAC) na fórmula 6; Q_PE cresce rapidamente quando o CAC se aproxima da MC (ver Tabela B2).

### Tabela D — Preço mínimo P_mín (fórmula 7, cV = 0)
| Plataforma | P_mín com I = 0% | P_mín com I = 6% | P_mín com I = 15,5% |
|---|---|---|---|
| Ticto/Lastlink | R$ 2,68 | R$ 2,86 | R$ 3,21 |
| Kiwify | R$ 2,74 | R$ 2,93 | R$ 3,30 |
| Hotmart | R$ 2,76 | R$ 2,96 | R$ 3,34 |
| Monetizze (alerta 2) | R$ 1,63 | R$ 1,74 | R$ 1,96 |
| Hotmart com tF = R$ 1,00 (cenário alternativo, Tabela A2) | R$ 1,11 | R$ 1,19 | R$ 1,34 |

P_mín é o piso absoluto (MC = 0 sem CAC). Na prática o limite que importa é o CAC: em R$ 19,90 a parte fixa R$ 2,49 sozinha consome 12,5% do preço (bate com a observação da linha 62 de T-0001).

### Sensibilidade ao reembolso (P = R$ 27,00, Ticto/Lastlink, I = 6%)
| Cenário | r | Tnr | MC | MC% |
|---|---|---|---|---|
| Sem reembolso | 0% | — | R$ 21,00 | 77,8% |
| Base | 5% | T (conservador) | R$ 19,73 | 73,1% |
| Base otimista | 5% | 0 (taxa estornada) | R$ 19,95 | 73,9% |
| Pessimista | 10% | T (conservador) | R$ 18,46 | 68,4% |

Leitura: cada 5 pontos de reembolso tiram R$ 1,27 de MC neste preço (1,269 exato; cerca de 4,7 pontos de MC%). A política de estorno da taxa (Tnr) pesa pouco perto da própria taxa de reembolso.

### Checagem cruzada com T-0001 (simulação de R$ 47,00, linhas 57–60)
| Plataforma | Linha em T-0001 | Custo por venda em T-0001 | T neste modelo | Sobra em T-0001 | RL neste modelo (I = 0%, r = 0) | Confere? |
|---|---|---|---|---|---|---|
| Ticto | 57 | R$ 5,78 | R$ 5,78 (5,7753) | R$ 41,22 | R$ 41,22 | Sim |
| Lastlink | 58 | R$ 5,78 | R$ 5,78 (5,7753) | R$ 41,22 | R$ 41,22 | Sim |
| Kiwify | 59 | R$ 6,72 | R$ 6,72 (6,7153) | R$ 40,28 | R$ 40,28 | Sim |
| Hotmart | 60 | R$ 7,14 | R$ 7,14 (7,1430) | R$ 39,86 | R$ 39,86 | Sim |

### Leitura dos exemplos
- Diferença de plataforma: em R$ 47,00, Ticto/Lastlink deixa R$ 1,37 a mais por venda que a Hotmart (7,1430 − 5,7753); em R$ 19,90, R$ 0,58. Em volume baixo, essa diferença é menor que a incerteza do imposto (de 0% a 15,5%, a MC cai cerca de R$ 2,93 em R$ 19,90 e R$ 6,92 em R$ 47,00).
- O imposto é a premissa de maior sensibilidade nos três preços; vem antes da escolha de plataforma e do reembolso. Validar o regime com contador é o próximo passo de maior valor.
- A parte fixa da Hotmart é a segunda incerteza que pode inverter uma decisão: com R$ 1,00 em vez de R$ 2,49, a Hotmart passa de mais cara a mais barata abaixo de cerca de R$ 51,20 (Tabela A2).
- Em R$ 19,90, o CAC de equilíbrio no pior cenário fica em cerca de R$ 11,51 a R$ 12,09 por venda aprovada; exigindo L = R$ 5,00, o teto cai para R$ 6,51 a R$ 7,09 (Tabela B2). Aquisição paga nesse preço tem pouca folga. [HIPÓTESE] de leitura, sem dado de CAC real.

## Limitações
- Impostos inteiramente [HIPÓTESE]: nenhuma alíquota foi conferida em fonte oficial nesta tarefa; a base de cálculo (P ou P − T) também é hipótese.
- Taxas de plataforma herdadas de T-0001 (consulta de 19/12/2026): mudam com frequência e devem ser reconferidas antes de precificar (MEMORIA/APRENDIZADOS.md, linha 12). A parte fixa da Hotmart pode ser R$ 1 (alerta 1; modelada só como cenário alternativo na Tabela A2); a Monetizze só vale para venda nacional direta (alerta 2).
- T-0001 não verificou (linhas 76–81): taxas sobre venda de afiliado, custo de reembolso e chargeback (por isso Tnr é N/D e foi modelado nos extremos), juros de parcelamento repassados e produto internacional. O modelo não trata chargeback.
- r = 5%, CF = R$ 500,00, Q_meta = 50 e L = R$ 5,00 são ilustrativos; não há histórico em LANCAMENTOS.csv (arquivo só com cabeçalho em 19/12/2026).
- O CAC por venda aprovada exige registrar o número de vendas aprovadas do período (antes de reembolsos); LANCAMENTOS.csv registra valores, não quantidades, então essa contagem precisa vir do relatório da plataforma.
- Custo de antecipação só é conhecido na Hotmart; Kiwify, Ticto e Lastlink têm custo N/D (linhas 34–35 de T-0001). Os exemplos usam a% = 0.
- Order bump/upsell não entram nos exemplos (kB = 0); a incidência de nova parte fixa sobre o bump é N/D.
- Taxa de saque (Hotmart R$ 1,99, fonte de 2023, alerta 3) e eventuais custos de funcionalidades adicionais (alerta 5) não foram incluídos.

## Próximos passos
1. Validar com contador o regime tributário, o anexo do Simples/fator R, a alíquota efetiva e a base de cálculo; substituir a faixa de I pelo valor confirmado (com fonte).
2. Reconferir, na data da precificação, as taxas da plataforma escolhida (linha 31 de T-0001) e confirmar no painel a parte fixa da Hotmart (R$ 2,49 ou R$ 1,00), se ela estiver entre as candidatas; para produtos abaixo de cerca de R$ 51,20 essa confirmação muda o ranking.
3. Ler os termos de reembolso/chargeback da plataforma escolhida para fixar Tnr; substituir r pela taxa observada assim que houver vendas em LANCAMENTOS.csv.
4. Em cada `UNIT_ECONOMICS.md` de produto, aplicar as fórmulas 1 a 7 com CF real e CAC observado (custo de aquisição ÷ vendas aprovadas, antes de reembolsos), citando este modelo e a fonte de cada input.
5. Se houver aquisição paga, calcular CAC_máximo com o L definido pela Diretoria antes de qualquer pedido de orçamento (gasto exige aprovação humana registrada).
