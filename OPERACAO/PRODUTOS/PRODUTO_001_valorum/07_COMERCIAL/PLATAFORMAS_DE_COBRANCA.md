# Plataformas de cobrança recorrente para o Valorum (assinatura de app)
- Produto: PRODUTO_001_valorum · Fase: — · Tarefa: T-0033
- Autor: Engenheiro de Ofertas · Data: 2026-12-22 · Versão: v2

## Objetivo
Escolher onde cobrar a **mensalidade (e talvez a anuidade)** do Valorum, um app web com login, servidor no Supabase e site na Vercel. A plataforma precisa cobrar sozinha todo mês e **avisar o app** quando a pessoa paga, quando o pagamento falha e quando ela cancela, para o app liberar ou bloquear o acesso.

Preços usados nas contas (faixa em teste, [HIPÓTESE], ver `02_VALIDACAO/VALIDACAO.md`): **R$ 14,90/mês**, **R$ 19,90/mês** e **R$ 89,90/ano**.

## Método
- Reaproveita o método de `DEPARTAMENTOS/COMERCIAL/PLATAFORMAS_DE_CHECKOUT.md` (v3): só páginas oficiais (domínio da empresa, página de preços, documentação de desenvolvedor, central de ajuda oficial), abertas em **22/12/2026**.
- Um número só aparece como **[DADO OBSERVADO]** se estava numa página oficial que foi de fato aberta. Resumo de buscador não conta. Sem página aberta = **N/D**.
- "Não consta" na fonte = **N/D** (não quer dizer grátis nem inexistente).
- Nenhuma conta foi criada, nenhum formulário preenchido, nenhum contato com vendas. As buscas usaram só termos genéricos, sem dados do humano ou da empresa.
- Formato P-001 (R$ 1.234,56 · 9,9% · DD/MM/AAAA).

## Fontes consultadas (todas abertas em 22/12/2026)
| Código | Plataforma | URL |
|---|---|---|
| A1 | Asaas: preços e taxas | https://www.asaas.com/precos-e-taxas (lida pelo HTML da página, que traz a tabela completa) |
| A2 | Asaas: cobrança no cartão | https://www.asaas.com/cobranca-cartao |
| A3 | Asaas: link de pagamento | https://www.asaas.com/link-pagamento |
| A4 | Asaas: doc. Pix Automático | https://docs.asaas.com/docs/pix-automatico |
| A5 | Asaas: doc. webhooks de cobranças | https://docs.asaas.com/docs/webhook-para-cobrancas |
| A6 | Asaas: doc. eventos de assinaturas | https://docs.asaas.com/docs/eventos-para-assinaturas |
| A7 | Asaas: doc. assinaturas | https://docs.asaas.com/docs/assinaturas |
| A8 | Asaas: FAQ assinaturas | https://docs.asaas.com/docs/faq-assinaturas |
| A9 | Asaas: NFS-e automática em assinaturas | https://docs.asaas.com/docs/emitir-notas-fiscais-automaticamente-para-assinaturas |
| A10 | Asaas: sandbox | https://docs.asaas.com/docs/sandbox |
| S1 | Stripe: preços Brasil | https://stripe.com/br/pricing |
| S2 | Stripe: Pix | https://docs.stripe.com/payments/pix |
| S3 | Stripe: Pix Automático | https://docs.stripe.com/payments/pix/pix-automatico |
| S4 | Stripe: boleto | https://docs.stripe.com/payments/boleto |
| S5 | Stripe: retentativas (Smart Retries) | https://docs.stripe.com/billing/revenue-recovery/smart-retries |
| S6 | Stripe: portal do cliente | https://docs.stripe.com/customer-management |
| S7 | Stripe: webhooks de assinaturas | https://docs.stripe.com/billing/subscriptions/webhooks |
| S8 | Stripe: repasses (prazos) | https://docs.stripe.com/payouts |
| S9 | Stripe: abrir conta no Brasil | https://support.stripe.com/questions/brazil-specific-information-to-open-a-stripe-account |
| M1 | Mercado Pago: página de assinaturas | https://www.mercadopago.com.br/ferramentas-para-vender/assinaturas (lida pelo HTML) |
| M2 | Mercado Pago: doc. assinaturas | https://www.mercadopago.com.br/developers/pt/docs/subscriptions/overview |
| M3 | Mercado Pago: doc. notificações | https://www.mercadopago.com.br/developers/pt/docs/subscriptions/additional-content/your-integrations/notifications |
| M4 | Mercado Pago: blog oficial, 24/07/2026 | https://www.mercadopago.com.br/blog/recorrencia-pix-vs-cartao-custo |
| E1 | Efí: tarifas | https://sejaefi.com.br/tarifas |
| E2 | Efí: Pix Automático | https://sejaefi.com.br/efi-pay/pix-automatico |
| E3 | Efí: doc. assinaturas (API Cobranças) | https://dev.efipay.com.br/docs/api-cobrancas/assinatura |
| P1 | Pagar.me: preços | https://pagar.me/precos/ |
| P2 | Pagar.me: ofertas | https://pagar.me/ofertas/ |
| P3 | Pagar.me: eventos de webhook | https://docs.pagar.me/reference/eventos-de-webhook-1 |
| I1 | iugu: recorrência | https://www.iugu.com/iugu-recorrencia (lida pelo HTML) |
| I2 | iugu: Pix | https://www.iugu.com/metodo-pagamento-pix (lida pelo HTML) |
| I3 | iugu: artigo de tarifas (central de ajuda) | https://support.iugu.com/hc/pt-br/articles/28649443467931 (lida pelo HTML) |
| G1 | PagBank: doc. pagamentos recorrentes | https://developer.pagbank.com.br/docs/pagamentos-recorrentes |
| T1 | Ticto: página inicial | https://ticto.com.br/ |
| T2 | Ticto: oferta recorrente | https://help.ticto.com.br/pt-br/article/como-cadastrar-uma-oferta-recorrente-servico-de-assinatura-1xsna02/ |
| T3 | Ticto: assinaturas (comprador) | https://help.ticto.com.br/comprei-pela-ticto/assinaturas-e-pagamentos |
| K1 | Kiwify: página inicial | https://kiwify.com.br/ |
| K2 | Kiwify: criar produto de assinatura | https://ajuda.kiwify.com.br/pt-br/article/como-criar-um-produto-de-assinatura-9crmrj/ |
| K3 | Kiwify: Pix Automático | https://ajuda.kiwify.com.br/pt-br/article/como-funciona-a-assinatura-no-pix-automatico-pjvmtz/ |
| H1 | Hotmart: taxas | https://hotmart.com/pt-br/taxa-hotmart |
| L1 | Lastlink: página inicial | https://lastlink.com/ |

Páginas tentadas que **não abriram** (contam como N/D): central de ajuda do Mercado Pago sobre custo de assinaturas (`/ajuda/custo-receber-pagamentos-assinaturas_33808` e `/ajuda/33399`: conteúdo carregado só por script), central de ajuda do Asaas sobre prazo do cartão (erro 403), página de planos da iugu (`/lp-plano-ideal-iugu`: sem preços), central de ajuda e documentação de assinaturas da Hotmart (conteúdo vazio), documentação de assinaturas da Pagar.me (`/docs/assinaturas`: 404).

## Cortes
- **PagBank:** cortado. A recorrência via API é **só para pessoa jurídica** e o checkout/link recorrente aceita **só cartão** (G1). Nenhuma taxa de recorrência estava em página oficial aberta.
- **iugu:** cortada para o começo. Tem recorrência e Pix Automático (I1, I2), mas **todos os planos têm mensalidade** (I3), e o valor dela não estava em nenhuma página aberta. Custo fixo desconhecido não combina com um app que ainda não tem assinantes.
- **Hotmart:** mantida só na tabela de custo. A taxa está confirmada (H1), mas os detalhes de assinatura (retentativa, Pix Automático, cancelamento, API) estão em páginas que não carregaram: tudo N/D.

## Tabela comparativa
Células com valor são [DADO OBSERVADO] na fonte indicada (22/12/2026). N/D = não confirmado em página oficial aberta.

### Gateways (o app integra direto pela API)
| Critério | Asaas | Stripe | Mercado Pago | Efí (Efí Empresas) | Pagar.me (plano Essencial) |
|---|---|---|---|---|---|
| Cartão (cobrança de assinatura) | R$ 0,49 + 2,99% por cobrança recebida (padrão); R$ 0,49 + 1,99% nos 3 primeiros meses (promoção para conta nova). A tabela diz que o percentual vale "por cobranças recebidas para assinaturas" (A1) | 3,99% + R$ 0,39 (cartão nacional) **+ 0,7%** do volume de assinaturas (Billing) = 4,69% + R$ 0,39 (S1) | Crédito: 4,49% recebendo na hora ou 3,99% em 30 dias; "válido para todos os meios de pagamento"; sem fixo na página (M1) | Crédito à vista 3,49%, sem fixo; pagamento recorrente: grátis (E1) | 4,19% à vista; parte fixa N/D (P2) |
| Pix (cobrança comum) | R$ 2,15 por transação recebida (padrão); R$ 1,08 na promoção (A1) | 1,19% por Pix pago (S1) + 0,7% do Billing se for assinatura | Indício no blog oficial (M4) de que o cliente escolhe Pix ou cartão; taxa N/D (a doc. M2 cita só cartão e saldo) | 1,19% (E1) | 0,99% (P2); Pix em assinatura N/D |
| Pix Automático | **Sim**, via API, Jornada 3; a assinatura pode gerar as cobranças sozinha (A4). Tarifa própria: N/D | **Sim**, inclusive no modo assinatura do Checkout (S2, S3). Tarifa própria: N/D (a página de preços só mostra Pix 1,19%) | N/D | **Sim**, por API e app (E2). **R$ 3,50 por Pix liquidado** (E1) | N/D |
| Boleto | R$ 2,15 (padrão) / R$ 1,08 (promoção) por transação recebida (A1); a página de link de pagamento mostra outro valor (alerta 1) | R$ 3,45 por boleto (S1); aceita assinatura (S4) | N/D | R$ 3,45 por pagamento (E1) | N/D |
| Mensalidade / setup | Conta grátis; só paga quando recebe, emite nota ou antecipa (A1) | Sem mensalidade em Payments e Billing (S1) | N/D (a página não cita) | Abertura e manutenção grátis (E1) | Grátis (P2) |
| Prazo do cartão | D+32 dias corridos (A2); antecipação a partir de 1,25% ao mês (A1) | 30 dias corridos no início; Pix e boleto 2 dias úteis; repasse diário automático (S8) | Na hora (4,49%) ou 30 dias (3,99%) (M1) | Até 31 dias (E1) | 2 dias; conta nova pode ter retenção de até 30 dias para análise (P2) |
| Prazo do Pix | N/D | Até 2 dias úteis (S2) | N/D | N/D | N/D |
| Retentativa no cartão | N/D (A8 só diz que tenta no vencimento) | **Sim**, Smart Retries ligado por padrão: até 8 tentativas em 2 semanas (S5) | **Sim**, "realizamos novas tentativas" (M1); número N/D | Manual, por API (`POST /v1/charge/:id/retry`) (E3); automática N/D | N/D |
| Troca de cartão | **Sim**, por API: `PUT /v3/subscriptions/{id}/creditCard`, sem cobrar na hora (A8) | **Sim**, no portal do cliente (S6) | N/D | N/D | N/D |
| Cancelamento pelo próprio cliente | N/D (só pela API do vendedor: `DELETE` ou `INACTIVE`, A8) | **Sim**, portal do cliente pronto, sem código (S6) | N/D | **Sim**, link no e-mail de confirmação (E3) | N/D |
| Webhooks para o app | **Sim**: `PAYMENT_CONFIRMED`, `PAYMENT_RECEIVED`, `PAYMENT_OVERDUE`, `PAYMENT_CREDIT_CARD_CAPTURE_REFUSED`, `PAYMENT_REFUNDED`, `PAYMENT_CHARGEBACK_REQUESTED` etc. (A5); `SUBSCRIPTION_CREATED/UPDATED/INACTIVATED/DELETED` (A6) | **Sim**: `invoice.paid`, `invoice.payment_failed`, `customer.subscription.updated/deleted`, `charge.refunded`, `charge.dispute.created` etc. (S7) | **Sim**: `subscription_preapproval`, `subscription_authorized_payment`, `payment` (M3); configurar é obrigatório (M2) | Pix Automático: WebhookRec e WebhookCobR (E2); assinaturas: URL de notificação no `metadata` (E3) | **Sim**: `invoice.paid`, `invoice.payment_failed`, `subscription.canceled`, `charge.refunded` etc. (P3) |
| Ambiente de testes | **Sim**, sandbox separado (A10) | **Sim**, área restrita (sandbox) e Stripe CLI (S7) | **Sim**, usuários de teste (M2) | N/D (não consta nas páginas abertas) | N/D |
| CNPJ / MEI | Não exige CNPJ de forma explícita; a página cita serviço "válido somente para cadastros de pessoa física", o que indica que aceita PF (A1, A3). MEI: N/D | CNPJ **opcional** na conta pessoa física (CPF) (S9). MEI: N/D | Exige verificação de dados pessoais no Brasil (M2). MEI: N/D | Efí Empresas é para quem tem CNPJ; há o "Efí Para Você" para PF, sem tarifas na página (E1) | Exige **CNPJ ou MEI ativo** (P1) |
| Nota fiscal de serviço (NFS-e) | **Sim**, R$ 0,49 por nota (A1); emissão automática por assinatura (A9) | N/D (não consta) | N/D | N/D | N/D |
| Checkout hospedado (cartão fora do nosso servidor) | **Sim**, link de pagamento com cobrança recorrente (A3) | **Sim**, Checkout e Payment Links (S2) | **Sim**, checkout do Mercado Pago (M2) | **Sim**, link de pagamento de assinatura (`payment_url`) (E3) | N/D nas páginas abertas |
| Reembolso pelo painel | N/D (há webhook `PAYMENT_REFUNDED`, A5) | **Sim**, Pix em até 90 dias (S2); boleto **não** aceita reembolso pela Stripe (S4) | N/D | N/D | N/D |

### Plataformas de infoproduto com modo assinatura
| Critério | Ticto | Kiwify | Lastlink | Hotmart |
|---|---|---|---|---|
| Taxa (cartão e Pix) | 6,99% + R$ 2,49 por transação aprovada (T1) | 8,99% + R$ 2,49 (K1) | 6,99% + R$ 2,49 por venda aprovada (L1) | 9,9% + R$ 2,49 por venda aprovada; a mesma página também mostra R$ 1 de fixo na tabela de entrada, sem explicar (H1) |
| Assinatura mensal e anual | Sim: mensal, bimestral, trimestral, semestral e anual (T2) | Sim: semanal a anual (K2) | Mensal: sim (exemplo na página); anual: N/D (L1) | N/D |
| Meios na assinatura | Cartão, boleto, Pix manual, **Pix Automático** (T2) | Cartão, boleto, Pix; **Pix Automático** ligado por padrão (K2, K3) | N/D | N/D |
| Retentativa | Cartão: até 5 tentativas em dias diferentes; Pix Automático: até 7 dias corridos; depois cancela (T2) | Pix Automático: mais 2 tentativas, a cada 3 dias; depois cancela (K3); cartão: N/D | N/D | N/D |
| Cancelamento e troca de cartão pelo cliente | **Sim**: portal de gerenciamento ("Cancelar Renovação", "Alterar Cartão") (T3) | **Sim**: tela de gerenciamento ou app do banco (Pix Automático) (K3) | Sim: "Cancelou, saiu" (L1) | N/D |
| Prazo | Pix na hora; cartão até 2 dias (T1) | Pix 2 dias; cartão 15 dias (ou 2 dias) (K1) | Pix na hora; cartão até 14 dias (L1) | 30 dias; antecipação paga (H1) |
| Webhooks | "Webhooks e API" listados, sem detalhe (T1) | N/D | Webhook nativo; API "em breve" (L1) | N/D |
| Reembolso | Só a 1ª cobrança, em até 7 dias ou no prazo do produtor (T3) | N/D | N/D | N/D |
| Mensalidade | Sem mensalidade (T1) | "Só paga se vender" (K1) | Sem setup, sem adicional (L1) | N/D nesta consulta |

## Custo efetivo por assinante
Só a taxa da plataforma. Sem impostos, sem antecipação, sem nota fiscal. Arredondamento para o centavo mais próximo. O anual foi calculado **à vista** (parcelado custa mais).

### Cartão de crédito
| Plataforma | Taxa usada | R$ 14,90/mês: taxa · % · líquido | R$ 19,90/mês: taxa · % · líquido | R$ 89,90/ano: taxa · % · líquido |
|---|---|---|---|---|
| Efí | 3,49% (E1) | R$ 0,52 · 3,5% · R$ 14,38 | R$ 0,69 · 3,5% · R$ 19,21 | R$ 3,14 · 3,5% · R$ 86,76 |
| Mercado Pago (30 dias) | 3,99% (M1) | R$ 0,59 · 4,0% · R$ 14,31 | R$ 0,79 · 4,0% · R$ 19,11 | R$ 3,59 · 4,0% · R$ 86,31 |
| Mercado Pago (na hora) | 4,49% (M1) | R$ 0,67 · 4,5% · R$ 14,23 | R$ 0,89 · 4,5% · R$ 19,01 | R$ 4,04 · 4,5% · R$ 85,86 |
| Pagar.me (sem a parte fixa, que é N/D) | 4,19% (P2) | R$ 0,62 · 4,2% · R$ 14,28 | R$ 0,83 · 4,2% · R$ 19,07 | R$ 3,77 · 4,2% · R$ 86,13 |
| Asaas (promoção, 3 meses) | 1,99% + R$ 0,49 (A1) | R$ 0,79 · 5,3% · R$ 14,11 | R$ 0,89 · 4,5% · R$ 19,01 | R$ 2,28 · 2,5% · R$ 87,62 |
| **Asaas (padrão)** | 2,99% + R$ 0,49 (A1) | R$ 0,94 · 6,3% · R$ 13,96 | R$ 1,09 · 5,5% · R$ 18,81 | R$ 3,18 · 3,5% · R$ 86,72 |
| Stripe (cartão + Billing) | 4,69% + R$ 0,39 (S1) | R$ 1,09 · 7,3% · R$ 13,81 | R$ 1,32 · 6,6% · R$ 18,58 | R$ 4,61 · 5,1% · R$ 85,29 |
| Ticto / Lastlink | 6,99% + R$ 2,49 (T1, L1) | R$ 3,53 · 23,7% · R$ 11,37 | R$ 3,88 · 19,5% · R$ 16,02 | R$ 8,77 · 9,8% · R$ 81,13 |
| Kiwify | 8,99% + R$ 2,49 (K1) | R$ 3,83 · 25,7% · R$ 11,07 | R$ 4,28 · 21,5% · R$ 15,62 | R$ 10,57 · 11,8% · R$ 79,33 |
| Hotmart | 9,9% + R$ 2,49 (H1) | R$ 3,97 · 26,6% · R$ 10,93 | R$ 4,46 · 22,4% · R$ 15,44 | R$ 11,39 · 12,7% · R$ 78,51 |

### Pix
| Plataforma | Taxa usada | R$ 14,90/mês | R$ 19,90/mês | R$ 89,90/ano |
|---|---|---|---|---|
| Efí (Pix comum, o cliente paga a cada mês) | 1,19% (E1) | R$ 0,18 · 1,2% · R$ 14,72 | R$ 0,24 · 1,2% · R$ 19,66 | R$ 1,07 · 1,2% · R$ 88,83 |
| Stripe (Pix + Billing) | 1,19% + 0,7% = 1,89% (S1) | R$ 0,28 · 1,9% · R$ 14,62 | R$ 0,38 · 1,9% · R$ 19,52 | R$ 1,70 · 1,9% · R$ 88,20 |
| Asaas (promoção, 3 meses) | R$ 1,08 (A1) | R$ 1,08 · 7,2% · R$ 13,82 | R$ 1,08 · 5,4% · R$ 18,82 | R$ 1,08 · 1,2% · R$ 88,82 |
| Asaas (padrão) | R$ 2,15 (A1) | R$ 2,15 · 14,4% · R$ 12,75 | R$ 2,15 · 10,8% · R$ 17,75 | R$ 2,15 · 2,4% · R$ 87,75 |
| Efí (Pix Automático) | R$ 3,50 (E1) | R$ 3,50 · 23,5% · R$ 11,40 | R$ 3,50 · 17,6% · R$ 16,40 | R$ 3,50 · 3,9% · R$ 86,40 |
| Ticto / Lastlink | 6,99% + R$ 2,49 | R$ 3,53 · 23,7% · R$ 11,37 | R$ 3,88 · 19,5% · R$ 16,02 | R$ 8,77 · 9,8% · R$ 81,13 |
| Kiwify | 8,99% + R$ 2,49 | R$ 3,83 · 25,7% · R$ 11,07 | R$ 4,28 · 21,5% · R$ 15,62 | R$ 10,57 · 11,8% · R$ 79,33 |
| Mercado Pago | Indício no blog oficial (M4) de que o cliente escolhe Pix ou cartão; taxa N/D | N/D | N/D | N/D |
| Pagar.me | N/D (Pix em assinatura não confirmado) | N/D | N/D | N/D |

**Leitura rápida:** no plano mensal, a taxa dos gateways fica entre 3,5% e 7,3% no cartão. Nas plataformas de infoproduto, por causa dos R$ 2,49 fixos, fica entre 19,5% e 26,6% no mensal. Isso confirma o risco R3 de `VALIDACAO.md`: para mensalidade barata, gateway é muito mais barato. No Pix, a taxa fixa do Asaas (R$ 2,15) pesa no mensal: 10,8% em R$ 19,90, contra 2,4% no anual. Já a taxa em % da Stripe e da Efí (Pix comum) fica abaixo de 2%.

## Alertas sobre os dados
1. **Asaas, preço promocional e valores de Pix e boleto:** os valores menores (cartão 1,99%, Pix e boleto R$ 1,08) valem só por **3 meses** desde o cadastro (A1). As contas de longo prazo devem usar o padrão (Pix e boleto R$ 2,15: 10,8% no mensal de R$ 19,90 e 2,4% no anual). Na 1ª revisão, o Verificador de Realidade viu em A1 "Pix R$ 2,15 R$ 1,08 por transação recebida" (o boleto é igual). A cópia do HTML que eu baixei na mesma data mostrava R$ 1,99 e R$ 0,99. Adotamos os valores vistos na revisão, que são os mais altos, mas o valor oscilou e deve ser conferido no painel. A página de link de pagamento (A3) mostra **outro valor de boleto**: R$ 0,79 nos 3 primeiros meses, depois R$ 1,59. A página A3 diz "depois, 2,99%" sem repetir os R$ 0,49. A tabela A1 mostra "R$ 0,49 + 2,99%". Adotamos a A1, que é o valor mais alto. A FAQ de A1 traz um exemplo (R$ 200,00 em 5x → R$ 0,60 de percentual) que **não bate** com a tabela. Não usamos esse exemplo.
2. **Asaas, Pix Automático:** a tarifa de R$ 2,15 (padrão) é do "Pix por transação recebida"; no mensal de R$ 19,90 ela representa 10,8%, e no anual, 2,4%. A página de preços não diz se o Pix Automático tem tarifa própria: **N/D**.
3. **Stripe, Pix:** a documentação (S2) diz que o **Ebanx** aparece como recebedor no extrato do cliente e fala de **IOF de 3,5%**. Pelo texto, o IOF vale quando o cliente brasileiro paga empresa **fora** do Brasil. Para conta Stripe brasileira, o efeito no extrato e no custo precisa ser confirmado no painel antes de decidir. A tarifa do Pix Automático na Stripe não aparece separada (usamos 1,19%): [HIPÓTESE] de que é a mesma.
4. **Stripe, Billing:** os 0,7% entram sobre o volume de assinaturas (S1). Somamos ao cartão e ao Pix. Se a cobrança for feita sem o Billing, o custo cai, mas aí retentativa e portal passam a ser trabalho nosso.
5. **Mercado Pago:** a página M1 traz um texto em espanhol solto ("9.99% + IVA"), que parece erro de página e foi ignorado. A central de ajuda com a tabela de custos de assinaturas não carregou. Os 3,99% e 4,49% vêm da página comercial (M1), que diz valerem "para todos os meios". O blog oficial (M4, 24/07/2026) cita "4,49% para crédito na hora" e "3,99% em 30 dias", o que bate. A parte fixa: N/D (a página não mostra).
6. **Pagar.me:** a parte fixa do cartão e a tarifa do boleto não estão na página (P2). O custo calculado está **subestimado** se houver fixo.
7. **Efí:** as tarifas são de **Efí Empresas** e "podem variar conforme a data de contratação" (E1). As tarifas da conta pessoa física não estão na página.
8. **Hotmart:** mesma dúvida da v3 de T-0001: R$ 2,49 ou R$ 1 de fixo (H1). Usamos R$ 2,49, o valor mais alto.
9. **Prazo do cartão:** Asaas (D+32), Stripe (30 dias), Efí (31 dias) e Mercado Pago a 3,99% (30 dias) seguram o dinheiro do cartão por cerca de 1 mês. No começo, isso afeta o caixa, não a margem.

## Recomendação top 3 [HIPÓTESE fundamentada nos dados acima]
Critério: (a) custo por assinante no mensal, (b) o que já vem pronto para assinatura de app (webhook, sandbox, retentativa, troca de cartão, cancelamento pelo cliente, checkout hospedado), (c) poucos N/D.

1. **Asaas: primeira opção.** Custo baixo e previsível no cartão (R$ 1,09, ou 5,5%, em R$ 19,90). Conta grátis. Assinatura nativa com cartão, boleto e Pix. Pix Automático por API. Lista de webhooks completa (A5, A6). Sandbox separado (A10). Troca de cartão por API (A8). **NFS-e integrada a R$ 0,49 por nota** (A1, A9), o que ajuda a emitir nota sem outra ferramenta. Pontos fracos: o cliente não tem portal de cancelamento confirmado (o app precisaria oferecer um botão "cancelar" que chama a API), a retentativa no cartão não está documentada (N/D), o cartão cai em D+32 e o Pix a R$ 2,15 pesa no mensal (10,8% em R$ 19,90). Por isso, no Asaas, o cartão é o meio indicado para o mensal, e o Pix serve melhor para o anual (2,4%).
2. **Stripe: segunda opção, a mais completa para desenvolver.** Tem pronto o que o Asaas não confirmou: **portal do cliente** para cancelar e trocar cartão (S6), **retentativa automática** (até 8 tentativas em 2 semanas, S5), Checkout hospedado e Pix Automático no modo assinatura (S2, S3), testes com Stripe CLI e uma lista detalhada de eventos (S7). Aceita conta com CPF, sem CNPJ obrigatório (S9). Tem o Pix mais barato entre os gateways com assinatura (1,9%). Pontos fracos: o cartão é o mais caro dos gateways (R$ 1,32, ou 6,6%, em R$ 19,90), não emite NFS-e (N/D) e há a dúvida do Ebanx/IOF no Pix (alerta 3).
3. **Efí: terceira opção, menor taxa no cartão.** 3,49% sem fixo (R$ 0,69 em R$ 19,90). Recorrência grátis. Link de pagamento de assinatura e cancelamento pelo pagador via link no e-mail (E3). Mensal e anual (`interval` 1 ou 12). Pontos fracos: o Pix Automático custa R$ 3,50 (17,6% em R$ 19,90) e a página dele (E2) diz que é "voltado para empresas (PJ)", a retentativa automática no cartão não está confirmada (só um endpoint manual), a troca de cartão e o sandbox estão N/D e a conta Empresas exige CNPJ. `DIRETORIA/DECISOES.md` registra que o Valorum tem CNPJ, então esse requisito seria atendido, mas o tipo de empresa precisa ser confirmado pelo humano.

**Fora do top 3, e por quê:**
- **Mercado Pago:** cartão barato (3,99% em 30 dias) e retentativa, mas Pix na assinatura, cancelamento pelo cliente e troca de cartão ficaram N/D, e a tabela oficial de assinaturas não abriu. Se a Efí não servir, é a alternativa para quem só quer cartão.
- **Pagar.me:** parte fixa do cartão e boleto N/D; exige CNPJ ou MEI.
- **Ticto** (a melhor das plataformas de infoproduto para assinatura: anual, Pix Automático, retentativa, portal de cancelamento e troca de cartão): só vale se o humano quiser **zero desenvolvimento de cobrança**. Custa de 3 a 4 vezes mais que um gateway no mensal (19,5% contra cerca de 5%). E o aviso ao app depende de webhooks cujo formato não foi confirmado (T1).
- **Kiwify, Hotmart, Lastlink:** mais caras ou com mais N/D que a Ticto.

## O que a integração com o app exige
O app hoje libera acesso por convite. Com cobrança, o acesso passa a depender de um campo no Supabase (por exemplo, `assinatura_status` e `acesso_ate`) que **só o servidor** atualiza, ao receber o webhook. [HIPÓTESE de desenho, a validar pela Tecnologia]

1. **Endpoint de webhook** no servidor (função serverless na Vercel ou Edge Function do Supabase), com:
   - **verificação de autenticidade** (assinatura do webhook ou token, conforme a plataforma; na Stripe isso é exigido, S7);
   - **idempotência** (guardar o ID do evento e ignorar repetidos, porque as plataformas reenviam);
   - resposta rápida (200) e processamento depois.
2. **Eventos a tratar** (nomes do Asaas / da Stripe):
   | Situação | Asaas (A5, A6) | Stripe (S7) | Ação no app |
   |---|---|---|---|
   | Pagou (1ª vez ou renovação) | `PAYMENT_CONFIRMED` (cartão) / `PAYMENT_RECEIVED` (Pix, boleto) | `invoice.paid` (conferir assinatura `active`) | Liberar e prorrogar `acesso_ate` |
   | Pagamento falhou | `PAYMENT_CREDIT_CARD_CAPTURE_REFUSED`, `PAYMENT_OVERDUE` | `invoice.payment_failed`, assinatura `past_due` | Avisar o usuário e pedir troca de cartão; manter acesso por um período de tolerância [HIPÓTESE: até a última retentativa] |
   | Cancelou / encerrou | `SUBSCRIPTION_INACTIVATED`, `SUBSCRIPTION_DELETED` | `customer.subscription.deleted`, status `canceled` ou `unpaid` | Bloquear ao fim do período pago |
   | Reembolso (arrependimento, 7 dias) | `PAYMENT_REFUNDED` | `charge.refunded` | Bloquear o acesso e registrar |
   | Contestação (chargeback, MED do Pix) | `PAYMENT_CHARGEBACK_REQUESTED` | `charge.dispute.created` | Suspender o acesso e analisar |
   | Mudança de plano ou dados | `SUBSCRIPTION_UPDATED` | `customer.subscription.updated` | Atualizar o plano no Supabase |
   | Pix Automático revogado no banco | fluxos próprios do Pix Automático (A4, nomes N/D) | `mandate.updated` (S2) | Pedir nova autorização |
3. **Ligação usuário ↔ cliente na plataforma:** guardar no Supabase o ID do cliente e o ID da assinatura da plataforma. Mandar o ID do usuário do app como referência externa na criação (campo de referência externa no Asaas; `metadata`/`client_reference_id` na Stripe).
4. **Checkout hospedado:** o cartão é digitado na página da plataforma, nunca no Valorum. Isso reduz o escopo PCI. Não guardar dados de cartão no Supabase.
5. **Cancelamento fácil (CDC):** no Asaas, um botão no app chama a API de cancelamento. Na Stripe, o botão "cancelar" do app deve abrir uma sessão do portal com o fluxo `subscription_cancel`, porque no portal novo o cliente com pagamento atrasado (`past_due`/`unpaid`) vê primeiro a opção de pagar a fatura pendente; com esse fluxo, ele cancela sem precisar pagar antes (S6). Em qualquer caso, o cancelamento deve ser tão fácil quanto a assinatura (Decreto 7.962, art. 5º; ver `GUIA_DE_AFIRMACOES.md`).
6. **Chaves de API** como variáveis de ambiente (Vercel/Supabase), nunca no código do navegador nem no git.
7. **Testar tudo no sandbox antes:** pagamento aprovado, recusado, renovação, cancelamento, reembolso e webhook repetido.

## Limitações
- Fontes são páginas comerciais e documentação. O contrato e o painel podem ter condições diferentes (as próprias páginas avisam, por exemplo A1 e E1).
- Não foram verificados: custo de chargeback, custo de reembolso, tarifa de saque ou transferência, antifraude pago, nem o custo do Pix Automático na maioria das plataformas.
- A central de ajuda do Mercado Pago e as páginas de assinatura da Hotmart não carregaram. As páginas de preço da iugu e da Pagar.me não mostram todos os valores.
- As taxas da conta pessoa física (Efí Para Você, Asaas PF) e a aceitação de MEI não foram confirmadas.
- Impostos (MEI, Simples) não entram aqui. Vão para o `UNIT_ECONOMICS.md` como [HIPÓTESE] ou com fonte própria.
- Nada foi testado na prática: nenhuma conta foi aberta e nenhum sandbox foi usado. Documentação ≠ funcionamento.
- Os preços mudam com frequência. Refazer a consulta antes de fechar a precificação.

## Aviso: criar conta exige aprovação humana
Abrir conta em qualquer plataforma (inclusive sandbox ligado a dados da empresa), cadastrar o produto, configurar checkout ou publicar preço exige **aprovação humana registrada** (`REGRAS_OPERACIONAIS.md`, seção 4), pedida com `node OPERACAO/ops.mjs aprovacao pedir`. Esta comparação **não autoriza** cadastro, configuração nem envio de dados.

## Próximos passos
1. Humano escolhe entre Asaas, Stripe e Efí (ou pede mais dados). A Diretoria abre o pedido de aprovação para criar a conta escolhida.
2. Humano confirma o tipo da empresa (MEI ou outro). Isso define Efí e Pagar.me e o cálculo de impostos.
3. Antes de assinar, ler os termos da plataforma escolhida (reembolso em 7 dias, CDC art. 49; chargeback; bloqueio de saldo).
4. Depois da aprovação, conferir no painel as taxas reais da conta (Asaas: Menu do usuário > Taxas, A1), a tarifa do Pix Automático e, na Stripe, a questão Ebanx/IOF.
5. Tecnologia: desenhar a tabela de assinatura no Supabase e o endpoint de webhook (seção "O que a integração com o app exige"), testando no sandbox.
6. Comercial: levar a linha da plataforma escolhida para o `07_COMERCIAL/UNIT_ECONOMICS.md` do Valorum, citando esta tabela e a data.

## Alterações da v2
Correções de 22/12/2026, a partir do parecer da 1ª revisão (Verificador de Realidade). Não houve nova pesquisa.
1. **Obrigatório (Asaas, Pix e boleto):** R$ 1,99 / R$ 0,99 trocados por **R$ 2,15 (padrão) / R$ 1,08 (promoção)**, como o revisor viu em A1. Células do Pix refeitas (padrão: 14,4% · 10,8% · 2,4%; promoção: 7,2% · 5,4% · 1,2%). Leitura rápida, alertas 1 e 2 e recomendação 1 atualizados (10,8% no mensal de R$ 19,90; 2,4% no anual). O alerta 1 agora registra o boleto diferente da página de link de pagamento (R$ 0,79 por 3 meses, depois R$ 1,59) e que a cópia do HTML baixada na v1 mostrava R$ 1,99 / R$ 0,99. A ordem do top 3 não mudou.
2. **Mercado Pago, Pix na assinatura:** N/D trocado por "indício no blog oficial (M4) de que o cliente escolhe Pix ou cartão; taxa N/D".
3. **Efí:** pontos fracos agora citam que a página do Pix Automático (E2) diz que ele é "voltado para empresas (PJ)".
4. **Stripe, integração:** registrado que, no portal novo, o cliente com pagamento atrasado (`past_due`/`unpaid`) vê primeiro a opção de pagar a fatura pendente. O botão "cancelar" do app deve usar uma sessão do portal com o fluxo `subscription_cancel`.
