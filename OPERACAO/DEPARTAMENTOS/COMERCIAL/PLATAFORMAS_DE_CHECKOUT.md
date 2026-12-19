# Mapa de plataformas de checkout para infoprodutos no Brasil
- Produto: OPERACAO · Fase: — · Tarefa: T-0001
- Autor: Engenheiro de Ofertas · Data: 2026-12-19 · Versão: v3

## Objetivo
Comparar plataformas de checkout e entrega de produtos digitais usadas no Brasil, para subsidiar a Fase F08 e o cálculo de unit economics (`07_COMERCIAL/UNIT_ECONOMICS.md`).

## Método
- Foram consultadas apenas **páginas oficiais** das plataformas (domínio da própria empresa), em 19/12/2026.
- Um número só aparece como **[DADO OBSERVADO]** se estava numa página oficial efetivamente aberta. Números vistos só em blogs de terceiros **não** foram registrados: aparecem como **N/D**.
- Formato conforme o padrão P-001 (R$ 1.234,56 · 9,9% · DD/MM/AAAA).
- "Não consta" na fonte = **N/D** (não significa gratuito nem inexistente).

## Fontes consultadas (todas em 19/12/2026)
| Código | Plataforma | URL |
|---|---|---|
| F1 | Hotmart | https://hotmart.com/pt-br/taxa-hotmart |
| F2 | Hotmart (blog oficial, publicado em 07/11/2023) | https://hotmart.com/pt-br/blog/hotmart-precos |
| F3 | Kiwify | https://kiwify.com.br/ (seção "Quanto custa?" e FAQ) |
| F4 | Ticto | https://ticto.com.br/ |
| F5 | Monetizze | https://www.monetizze.com.br/taxas/ |
| F6 | Lastlink | https://lastlink.com/ (seção de preços e FAQ) |
| F7 | Eduzz | https://www.eduzz.com/ |
| F8 | Eduzz (Checkout Sun) | https://www.eduzz.com/produtos/checkout-sun |

## Tabela comparativa
Todas as células com valor são **[DADO OBSERVADO]** na fonte indicada, consultada em 19/12/2026 (fontes reabertas na v2 também em 19/12/2026). Trechos marcados N/D não foram confirmados.

| Critério | Hotmart | Kiwify | Ticto | Lastlink | Monetizze | Eduzz |
|---|---|---|---|---|---|---|
| Taxa por venda (entrada) | 9,9% + R$ 2,49 por venda aprovada, até R$ 99.999,00/ano (F1, F2) — ver alerta 1 | 8,99% + R$ 2,49 (F3) | 6,99% + R$ 2,49 por transação aprovada (F4) | 6,99% + R$ 2,49 por venda aprovada, "tudo incluso" (F6) | 7,9% + R$ 1,50 cobrado sobre venda nacional direta (F5); a página também mostra "Taxa 9,9%" sem dizer a que tipo de venda se aplica — ver alerta 2 | N/D (F7 e F8 não trazem número) |
| Faixas por volume | Até 8,9% + R$ 2,49 a partir de R$ 500 mil/ano; 7 dígitos ou mais: negociação (F1, F2) | N/D | N/D | "Taxas especiais" acima de R$ 30 mil/mês, sem números (F6) | N/D | N/D |
| Mensalidade | Sem adesão; mensalidade não consta (F1); "sem investimento inicial, mensal ou anual" (F2) | Mensalidade não informada; "só paga se vender" (F3) | Sem mensalidade (F4) | Sem setup e sem mensalidade (F6) | N/D | N/D |
| Prazo de liberação | Padrão 30 dias; antecipação: 2 dias = 3,59%, 14 dias = 2,19%, a qualquer momento = 4,79% (F1) | PIX 2 dias; boleto 2 dias; cartão 15 dias (padrão) ou 2 dias (F3); para afiliados, vendas via PIX liberadas 7 dias após a compra (F3, FAQ) | PIX na hora; boleto até 2 dias; cartão até 2 dias (F4) | PIX na hora; boleto cerca de 2 dias; cartão até 14 dias, ou cerca de 2 dias com taxa (F6) | Saque disponível 24h/7 dias; cartão em 7 ou 2 dias, condicionado a contato com o Comercial ("Fale com o Comercial"); prazo padrão do cartão N/D (F5) | N/D |
| Custo da antecipação | Ver linha acima (F1) | N/D (não informa se a opção de 2 dias tem custo) | N/D ("possibilidade de antecipação") | N/D (valor da taxa não informado) | N/D | N/D |
| Taxa de saque | R$ 1,99, mínimo de R$ 20,00 (F2, post de 2023, ver alerta 3); não consta em F1 | N/D | N/D | N/D | N/D | N/D |
| PIX | N/D (F1 cita "mais de 40 meios", sem nomear PIX) | Sim (F3) | Sim (F4) | Sim (F6) | Sim (F5) | Sim (F8) |
| Boleto | Sim (F1) | Sim (F3) | Sim (F4) | Sim (F6) | Sim (F5) | Sim (F8) |
| Cartão | Sim (F1); parcelamento geral N/D (o "até 12x" de F1 aparece só no recurso Order Bump) | Sim (F3) | Sim (F4) | Sim (F6) | Sim (F5) | Sim, mais de um cartão (F8) |
| Área de membros nativa | Sim, incluída (F1) | Sim, hospedagem gratuita (F3) | Sim, gratuita (F4) | N/D: a página lista "Área de membros" como recurso da plataforma e também integrações externas (AstronMembers, Cademí, Memberkit, Curseduca, Waid); confirmar se é nativa (F6) | N/D | Sim (Eduzz Membros) (F7); custo N/D |
| Order bump nativo | Sim (F1) | N/D (a página não menciona) | Sim (F4) | Sim (F6) | Citado na seção de recuperação de vendas, sem detalhe (F5) | Sim (F8) |
| Upsell nativo | N/D | Sim, 1 clique (F3) | Sim, com downsell (F4) | N/D | Citado sem detalhe (F5) | Sim, 1 clique (F8) |

### Alertas sobre os dados
1. **Hotmart, parte fixa:** a página F1 mostrou duas versões do texto, uma com R$ 2,49 e outra com R$ 1 por venda. O blog oficial (F2) informa R$ 2,49. Adotamos **R$ 2,49** por ser o valor mais conservador e o que aparece em duas fontes oficiais, mas confirme no painel antes de precificar. [HIPÓTESE] O R$ 1 seria o valor anterior a uma mudança recente.
2. **Monetizze:** a página F5 atribui explicitamente "7,9% + R$ 1,50" à **venda nacional direta**. O que fica sem explicação é a "Taxa 9,9%" exibida ao lado (não diz se vale para venda de afiliado, internacional ou outro caso). Para venda nacional direta, a taxa observada é 7,9% + R$ 1,50; para os demais casos, **N/D**. O prazo do cartão (7 ou 2 dias) depende de contato com o Comercial, e o prazo padrão não é informado.
3. **Hotmart, taxa de saque:** vem de um post de 07/11/2023 (F2) e pode estar desatualizada. Não aparece na página principal de taxas (F1).
4. **Eduzz:** nenhuma página oficial aberta trazia taxa por venda. Blogs de terceiros citam valores diferentes entre si; por regra, não foram registrados.
5. **Hotmart, custos extras:** a FAQ de F1 avisa que, além das taxas de venda, "podem haver custos" de funcionalidades adicionais, citando Hotmart Send e Pages, sem informar valores. A mesma página descreve um plano gratuito de Pages & Send na faixa de entrada. Para operar sem custo fixo, usar só os recursos gratuitos e confirmar no painel.
6. **Hotmart, parcelamento:** em F1, "até 12x" aparece apenas na descrição do recurso Order Bump. O parcelamento geral do cartão (número de parcelas, juros, quem paga) fica N/D.

## Simulação ilustrativa (venda de R$ 47,00)
Apenas taxa da plataforma; sem impostos, sem antecipação, sem afiliado. Cálculo sobre os [DADOS OBSERVADOS] acima.

| Plataforma | Taxa | Custo por venda | Sobra antes de impostos |
|---|---|---|---|
| Ticto | 6,99% + R$ 2,49 | R$ 5,78 | R$ 41,22 |
| Lastlink | 6,99% + R$ 2,49 | R$ 5,78 | R$ 41,22 |
| Kiwify | 8,99% + R$ 2,49 | R$ 6,72 | R$ 40,28 |
| Hotmart | 9,9% + R$ 2,49 | R$ 7,14 | R$ 39,86 |

Observação: em produtos baratos, a parte fixa (R$ 2,49) pesa muito. Numa venda de R$ 19,90, ela sozinha representa cerca de 12,5% do preço.

## Recomendação para começar sem custo fixo
Todas as plataformas com dados confirmados (Hotmart, Kiwify, Ticto, Lastlink) cobram só por venda, sem mensalidade. Então a escolha depende de taxa, prazo e recursos:

1. **Primeira opção: Ticto.** [HIPÓTESE fundamentada nos dados observados] Empata com a Lastlink na menor taxa confirmada (6,99% + R$ 2,49), sem mensalidade, com PIX na hora. O desempate é pela **quantidade de itens confirmados na fonte**: a Ticto tem confirmados em F4 cartão liberado em até 2 dias (na Lastlink, até 14 dias, ou cerca de 2 dias com taxa de valor N/D), área de membros gratuita, order bump e upsell (com downsell). Na Lastlink, área de membros e upsell ficaram N/D. Esse critério mede o que está documentado, não a qualidade real dos recursos.
2. **Alternativa: Kiwify.** Taxa maior (8,99% + R$ 2,49), mas área de membros gratuita e upsell de 1 clique (F3). Order bump não foi confirmado na página. Para vendas de afiliados via PIX, a liberação é em 7 dias (F3).
3. **Lastlink:** mesma taxa da Ticto, sem setup e sem mensalidade, com order bump (F6). Fica atrás da Ticto apenas porque o cartão no prazo padrão demora mais (até 14 dias) e porque área de membros nativa e upsell não puderam ser confirmados na página. Se a Lastlink confirmar área de membros nativa sem custo, volta a disputar a primeira posição. [HIPÓTESE]
4. **Hotmart:** taxa de entrada mais alta e recebimento padrão em 30 dias, com antecipação paga (F1). A própria página avisa que funcionalidades adicionais (Send, Pages) podem ter custo, sem informar valores. Faz sentido quando o alcance do marketplace e da rede de afiliados compensar a diferença. [HIPÓTESE]
5. **Monetizze e Eduzz:** não recomendadas por enquanto. Eduzz: taxa por venda N/D. Monetizze: a taxa de venda nacional direta está confirmada (7,9% + R$ 1,50), mas a "Taxa 9,9%" exibida ao lado não tem aplicação explicada, mensalidade e área de membros estão N/D e o prazo do cartão depende de negociação com o Comercial. Sem esses dados não dá para comparar o custo total.

**Atenção:** criar conta em qualquer plataforma exige aprovação humana registrada (REGRAS_OPERACIONAIS, seção 4). Esta recomendação não autoriza cadastro nem configuração de checkout.

## Limitações
- Fontes são páginas comerciais das próprias plataformas: podem simplificar condições, e os termos de uso ou o painel podem ter regras diferentes (por exemplo, para afiliados, parcelamento, reembolso ou chargeback).
- Não foram verificadas taxas de parcelamento repassadas ao comprador, taxas sobre venda de afiliado, custo de reembolso ou chargeback, nem a política de produto internacional.
- A Central de Ajuda da Hotmart (help.hotmart.com) foi aberta, mas o conteúdo do artigo não carregou: não foi possível confirmar a data da mudança da parte fixa.
- Eduzz sem taxa confirmada; Monetizze com a "Taxa 9,9%" sem aplicação explicada.
- Os valores mudam com frequência: refazer a consulta antes de fechar a precificação de qualquer produto.
- Impostos (Simples Nacional, MEI etc.) não fazem parte deste mapa e devem entrar como [HIPÓTESE] ou com fonte própria no unit economics.

## Próximos passos
1. Confirmar com Monetizze e Eduzz (central de ajuda ou comercial) as taxas aplicáveis. Enviar mensagem a terceiros exige aprovação humana.
2. Confirmar a parte fixa da Hotmart (R$ 1 ou R$ 2,49) e se a antecipação da Kiwify e da Lastlink tem custo. Confirmar também se a Lastlink tem área de membros nativa e upsell, e qual é o parcelamento geral do cartão na Hotmart.
3. Ler os termos de uso da plataforma escolhida (reembolso em 7 dias, CDC art. 49; chargeback; afiliados).
4. Usar a linha da plataforma escolhida no `UNIT_ECONOMICS.md` de cada produto, citando esta tabela e a data de consulta.
5. Escolher a plataforma e pedir aprovação humana via `ops.mjs aprovacao pedir` antes de criar conta.

## Alterações da v2
Correções feitas em 19/12/2026 a partir do parecer da Rodada 1 (Verificador de Realidade). Fontes F1, F3, F5 e F6 reabertas em 19/12/2026.
1. **BLOQUEANTE 1 (Lastlink, área de membros):** "Não nativa" foi trocado por N/D, com registro de que F6 lista "Área de membros" como recurso e também integrações externas (AstronMembers, Cademí, Memberkit, Curseduca, Waid). O item 3 da recomendação deixou de rebaixar a Lastlink por essa afirmação. O desempate com a Ticto passou a ser a quantidade de itens confirmados na fonte e o prazo padrão do cartão, marcado como [HIPÓTESE].
2. **BLOQUEANTE 2 (Hotmart, 12x):** "Sim, até 12x" foi trocado por "Sim (F1); parcelamento geral N/D". Em F1, o "até 12x" aparece só no recurso Order Bump. Novo alerta 6.
3. **IMPORTANTE 1 (Monetizze):** célula e alerta 2 corrigidos. "7,9% + R$ 1,50" está atribuído pela fonte à venda nacional direta; só a "Taxa 9,9%" segue sem explicação. Registrado que o cartão em 7 ou 2 dias depende de contato com o Comercial. A justificativa do item 5 da recomendação foi ajustada.
4. **IMPORTANTE 2 (formato da data):** sem mudança. Pelo P-001 esclarecido, o campo "Data:" do cabeçalho fica em AAAA-MM-DD; o texto corrido segue em DD/MM/AAAA.
5. **SUGESTÃO 1 (Kiwify):** acrescentado que, para afiliados, as vendas via PIX são liberadas 7 dias após a compra (F3, FAQ, verificado).
6. **SUGESTÃO 2 (Hotmart):** novo alerta 5 sobre a FAQ de F1, que avisa que funcionalidades adicionais (Send, Pages) podem ter custo, sem informar valores. Também mencionado no item 4 da recomendação.

## Alterações da v3
Correção mecânica feita em 19/12/2026, a partir do parecer da Rodada 2. Não houve nova pesquisa.
1. **BLOQUEANTE (separadores da tabela):** foram restaurados os "|" que faltavam nas linhas "Taxa por venda (entrada)" (entre Lastlink e Monetizze), "Prazo de liberação" (entre Hotmart e Kiwify e entre Lastlink e Monetizze) e "Área de membros nativa" (entre Ticto e Lastlink). Todas as linhas da tabela agora têm 8 separadores, como o cabeçalho, e cada célula está sob a plataforma correta. Nenhum conteúdo de célula foi alterado.
