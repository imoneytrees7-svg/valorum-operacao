# Oferta da assinatura do Valorum (preço, teste, cancelamento, contas por assinante)
- Produto: PRODUTO_001_valorum · Fase: — · Tarefa: T-0034
- Autor: Engenheiro de Ofertas · Revisor previsto: Analista Financeiro · Data: 2026-12-22 · Versão: v2 (correções da 1ª revisão do Analista Financeiro)

> **O preço final é decisão do humano.** Tudo o que aparece como recomendação é **[HIPÓTESE]**, não decisão. Nada aqui autoriza criar conta, configurar checkout, publicar preço ou avisar usuários. Isso exige aprovação humana registrada (`ops.mjs aprovacao pedir`).
> Marcas: **[DADO OBSERVADO]** (com fonte e data) · **[HIPÓTESE]** · **[PARA ADVOGADO]** · **[PARA CONTADOR]** · **N/D** quando não há dado. Formato P-001 (R$ 1.234,56 · 9,9% · DD/MM/AAAA).

## Decisão do humano (23/12/2026, D-020)
- **Escolhido:** cenário B com o anual **dentro da faixa da validação**: **R$ 19,90/mês** ou **R$ 99,90/ano** à vista (equivale a R$ 8,33/mês; 58,2% menos que 12 mensalidades de R$ 238,80). O anual de R$ 119,90 **não** foi adotado.
- **Teste grátis:** 7 dias, sem pedir cartão (§5.1).
- **Ponto de equilíbrio do anual escolhido:** 13 assinantes anuais a cada R$ 100,00 de custo fixo (§4, linha "Anual R$ 99,90"). Custos fixos: N/D.
- **Anual cancelado no meio (D-021):** opção (a), acesso até o fim do período pago, sem devolução dos meses restantes. O arrependimento em 7 dias (CDC art. 49) continua com devolução integral. **[PARA ADVOGADO]:** a revisão (§5.4) apontou a opção (b) como de menor risco (CDC art. 51 IV); a redação nos Termos precisa ser validada.
- **Quem já usa por convite (D-021, D-022 e D-023):** 3 meses sem cobrança para todos os cadastros existentes no dia em que a cobrança for ligada, contados desse dia. Quem assinar antes paga na hora e deixa de usar o restante do período grátis. Sem plano, a pessoa só lança entradas e saídas e continua vendo e exportando os dados; o restante fica bloqueado. Renovação automática com aviso. Eles recebem um e-mail explicando o período sem cobrança e como a cobrança começa depois, com o preço, a data e como cancelar. O texto do e-mail e o envio precisam de aprovação própria. A definição de "cadastro ativo" e a data de início dos 3 meses ainda estão N/D.
- **Custos fixos (D-021):** Vercel e Supabase no plano gratuito, R$ 0,00 por mês; domínio já pago (valor da renovação N/D). Ponto de equilíbrio com custo fixo de R$ 0,00: a primeira assinatura já cobre a taxa da plataforma. **Risco:** confirmar na fonte se os planos gratuitos permitem uso comercial e aguentam o número de usuários. A Vercel descreve o plano Hobby como uso pessoal e não comercial. Se for preciso mudar de plano, o custo deixa de ser zero.
- Nada disso autoriza publicar preço, criar conta na plataforma ou avisar usuários.

## 1. Resumo em 5 linhas
1. Proponho 3 jeitos de cobrar: **A** só mensal R$ 19,90; **B** mensal R$ 19,90 + anual R$ 119,90; **C** anual R$ 89,90 em destaque + mensal R$ 14,90. Todos dão acesso ao mesmo app, sem cortar função de ninguém.
2. Recomendação **[HIPÓTESE]**: **cenário B**. O mensal fica abaixo dos apps manuais observados (R$ 24,90 a R$ 39,00/mês). **Atenção:** o anual de R$ 119,90 está **acima da faixa testada na validação** (R$ 79,90 a R$ 99,90): fica 20,0% acima do Mobills Premium à vista (R$ 99,90) e só empata com o Mobills em 12x (R$ 118,80). A alternativa **dentro da faixa** é o anual a **R$ 99,90**. Motivo para sair da faixa [HIPÓTESE]: o Valorum reúne orçamento, cartões e parcelas e investimentos no mesmo app, e um anual mais alto dá mais margem; nada disso foi testado com público.
3. Por assinante, a plataforma fica com 3,5% a 6,6% no cartão do mensal de R$ 19,90 (Asaas, Stripe ou Efí); no Pix, de 1,2% (Efí, Pix comum) a 10,8% (Asaas), e 17,6% no Pix Automático da Efí. Cada R$ 100,00 de custo fixo por mês pede **6 assinantes mensais** ou **11 anuais**. Os custos fixos reais (Supabase, Vercel, domínio, contador) são **N/D**: o `LANCAMENTOS.csv` está vazio.
4. Garantia = direito de arrependimento de 7 dias (CDC art. 49), com devolução integral; termo inicial **[PARA ADVOGADO]**. Sugestão: teste de 7 dias **sem cartão**, renovação automática com aviso antes do anual, botão de cancelar dentro do app e reajuste no máximo 1 vez a cada 12 meses, com aviso de 30 dias.
5. **Ainda não dá para cobrar**: faltam ligar o pagamento ao acesso no Supabase, a área "Minha assinatura", os Termos revisados e publicados, o endereço físico na página, a decisão do portão A-0002 e a confirmação do tipo de empresa com contador.

**Decisão que o humano precisa tomar agora:** (1) qual cenário (A, B ou C) e os preços; (2) teste grátis sim ou não; (3) o que oferecer a quem já usa por convite; (4) regra de cancelamento do anual (acesso até o fim ou devolução proporcional). A plataforma (Asaas, Stripe ou Efí) já está em decisão pela T-0033.

---

## 2. Base usada
| Código | Arquivo | O que tirei dele |
|---|---|---|
| V | `02_VALIDACAO/VALIDACAO.md` (v1, 19/12/2026) | Faixa de teste (anual R$ 79,90 a R$ 99,90; mensal R$ 14,90 a R$ 19,90), recomendação AJUSTAR, riscos R1 a R7 |
| PC | `07_COMERCIAL/PLATAFORMAS_DE_COBRANCA.md` (v2 aprovada, páginas oficiais abertas em 22/12/2026) | Taxas e líquido por assinante; top 3 Asaas, Stripe, Efí |
| RT | `08_QUALIDADE/REVISAO_TERMOS_ASSINATURA.md` (v2, 22/12/2026) | Lacunas L1 a L15, itens [DEPENDE DE IMPLEMENTAÇÃO], o que é do advogado |
| MA | `06_MARKETING/MAPA_DE_AFIRMACOES.md` (v2) | Funções que podem ser prometidas (só linhas OK) |
| VC | `01_PESQUISA/VOZ_DO_CONSUMIDOR.md` (v2) §2.4, §2.6, §4, §5 | Queixas de cobrança após teste, paywall, âncoras de preço |
| RO | `01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md` (v2, fontes de 19/12/2026) | Preços dos concorrentes |
| LC | `GESTAO/FINANCEIRO/LANCAMENTOS.csv` | Só o cabeçalho: **nenhum custo real registrado** |

Não fiz nova pesquisa na web. As taxas são as da PC (22/12/2026) e os preços dos concorrentes são os da RO e da VC (19/12/2026). Preços mudam: conferir antes de publicar.

### Concorrentes observados [DADO OBSERVADO, 19/12/2026, RO §tabela e VC §4.3]
| App | Preço | Banco conectado? | Teste | Fonte |
|---|---|---|---|---|
| Mobills | Free R$ 0 (sinc. 1x/dia); Premium R$ 99,90/ano à vista ou 12x R$ 9,90 (= R$ 118,80) | Sim, já no Premium | "Testar grátis", duração N/D | https://www.mobills.com.br/planos/ |
| Organizze | Manual R$ 39,00/mês ou 12x R$ 29,90 (= R$ 358,80); Conectado R$ 49,00; Plus R$ 79,00 | Só do Conectado para cima | 7 dias sem cartão; reembolso integral em 7 dias | https://www.organizze.com.br/planos |
| Minhas Economias | "Meu Clube Mensal" R$ 24,90; itens de R$ 119,00 a R$ 199,90 (período não rotulado) | Sim (Open Finance) | "Teste gratuitamente" | https://apps.apple.com/br/app/minhas-economias/id520869873 |
| Despezzas | R$ 44,90/mês; R$ 169,90/ano | N/D | N/D | https://apps.apple.com/BR/app/id6447892484 |
| iDinheiro | R$ 9,90 a R$ 21,90/mês (período incerto na loja) | N/D | N/D | https://apps.apple.com/BR/app/id6448671466 |
| Money Lover | R$ 12,90 a R$ 15,90/mês; vitalício R$ 129,90 | N/D | N/D | https://apps.apple.com/br/app/money-lover-controle-de-gastos/id486312413 |
| Planilhas na Hotmart | R$ 9,90 a R$ 297,00, pagamento único | Não | N/D | RO, S17 a S21 |

Leitura: o mensal mais barato de app manual é R$ 24,90; o piso anual é o Mobills a R$ 99,90 **com** banco conectado. O Valorum não conecta banco (isso é argumento para quem não quer dar senha do banco, MA linha 5), mas também tira um motivo para cobrar mais que o Mobills. Disposição a pagar declarada: **N/D** (VC §4.2).

### O que o assinante recebe (igual nos 3 cenários; só linhas OK do mapa)
- Controle do mês: receitas, custos fixos, custos variáveis e compras parceladas, com previsto e real (MA 11); lançamento com valor, descrição, data e categoria (MA 18); gráficos de distribuição da renda e sobra do mês (MA 19).
- 12 meses na mesma visão: consolidado com renda, gastos, patrimônio e saldo de cada mês (MA 12); projeção mês a mês com o cenário que a pessoa define (MA 16); checklist do mês com três perguntas de hábito (MA 17).
- Cartões e parcelas: cadastro de cartões, compras parceladas e parcelas nos meses seguintes; só os 4 últimos dígitos do cartão (MA 14, 15). **Condição:** conferir o defeito F3 antes de divulgar (MA 14).
- Investimentos: ações, FIIs e renda fixa, evolução patrimonial e proventos (MA 13). **Não** citar o simulador de renda e aportes nem o planejador: linhas 3 e 4 pendentes de advogado (CVM).
- Funciona sem internet depois do primeiro acesso no aparelho (MA 21); sincronização automática, que pode ser desligada (MA 22, 23); cópia local cifrada no aparelho (MA 25, sempre com o limite da senha de 6 a 8 caracteres da MA 26); backup com senha (MA 28); esconder totais com um toque (MA 20).
- Sem pedir senha do banco; a pessoa registra os lançamentos (MA 5).
- **Limitação que precisa aparecer na oferta** (MA 24, 27, 27b): quem opera o serviço tem acesso técnico à cópia na nuvem; perder a senha **e** o código de recuperação torna os dados da nuvem irrecuperáveis; o que não foi sincronizado existe só no aparelho.

Não há plano grátis com função cortada nem plano "premium" com função a mais. Motivo: a VC §2.4 e §5 item 7 mostram abandono quando "tiraram do grátis", e separar funções exigiria trabalho de engenharia novo.

---

## 3. Cenários de plano
Líquido = preço menos a taxa da plataforma (PC, 22/12/2026). Sem imposto, sem nota fiscal, sem antecipação, sem reembolso e sem chargeback (estes dois N/D). Anual calculado à vista. Taxas usadas: **Asaas** cartão 2,99% + R$ 0,49, Pix R$ 2,15 (padrão; tarifa própria do Pix Automático N/D); **Stripe** cartão 4,69% + R$ 0,39 (já com 0,7% do Billing), Pix 1,89% (tarifa do Pix Automático = [HIPÓTESE] igual; confirmar Ebanx/IOF no painel, PC alerta 3); **Efí** cartão 3,49%, Pix comum 1,19% (a pessoa paga manualmente a cada cobrança), Pix Automático R$ 3,50. Formato da célula: taxa · % · líquido.

### Cenário A: só mensal, R$ 19,90
- **Preço:** R$ 19,90/mês. Sem anual.
- **Frente aos concorrentes:** R$ 5,00 abaixo do mensal mais barato de app manual observado (Minhas Economias, R$ 24,90) e metade do Organizze Manual (R$ 39,00). Em 12 meses soma R$ 238,80, mais que o dobro do Mobills Premium à vista (R$ 99,90/ano, com banco conectado).
- **Líquido por assinante:**

| Plataforma | Cartão | Pix |
|---|---|---|
| Asaas | R$ 1,09 · 5,5% · R$ 18,81 | R$ 2,15 · 10,8% · R$ 17,75 |
| Stripe | R$ 1,32 · 6,6% · R$ 18,58 | R$ 0,38 · 1,9% · R$ 19,52 |
| Efí | R$ 0,69 · 3,5% · R$ 19,21 | Pix comum: R$ 0,24 · 1,2% · R$ 19,66 · Pix Automático: R$ 3,50 · 17,6% · R$ 16,40 |

- **Prós:** mais simples de construir (um só plano, um só aviso), menor barreira de entrada, piso de R$ 19,90 que o Gerente de Produto pediu na T-0010.
- **Contras:** cliente que compara pelo ano vê o Mobills mais barato; cancelamento mês a mês tende a ser maior [HIPÓTESE, VC: 38% citam disciplina/tempo]; o Pix com tarifa fixa pesa no mensal.

### Cenário B: mensal R$ 19,90 + anual R$ 119,90 (recomendado [HIPÓTESE])
- **Preço:** R$ 19,90/mês **ou** R$ 119,90/ano à vista (equivale a R$ 9,99/mês). O anual custa 49,8% menos que 12 mensalidades (R$ 238,80). Essa comparação é honesta porque o mensal é vendido de verdade pelo mesmo preço; não usar "de R$ 238,80 por R$ 119,90" como se o "de" fosse um preço riscado.
- **Frente aos concorrentes:** mensal abaixo dos apps manuais (R$ 24,90 a R$ 39,00); anual R$ 20,00 acima do Mobills à vista (R$ 99,90) e R$ 1,10 acima do Mobills em 12x (R$ 118,80). Abaixo do Minhas Economias anual (a partir de R$ 119,00, período incerto) e muito abaixo do Organizze Manual anual (R$ 358,80) e do Despezzas (R$ 169,90/ano).
- **Líquido por assinante:**

| Plataforma | Mensal R$ 19,90: cartão | Mensal R$ 19,90: Pix | Anual R$ 119,90: cartão | Anual R$ 119,90: Pix |
|---|---|---|---|---|
| Asaas | R$ 1,09 · 5,5% · R$ 18,81 | R$ 2,15 · 10,8% · R$ 17,75 | R$ 4,08 · 3,4% · R$ 115,82 | R$ 2,15 · 1,8% · R$ 117,75 |
| Stripe | R$ 1,32 · 6,6% · R$ 18,58 | R$ 0,38 · 1,9% · R$ 19,52 | R$ 6,01 · 5,0% · R$ 113,89 | R$ 2,27 · 1,9% · R$ 117,63 |
| Efí | R$ 0,69 · 3,5% · R$ 19,21 | Pix comum: R$ 0,24 · 1,2% · R$ 19,66 · Automático: R$ 3,50 · 17,6% · R$ 16,40 | R$ 4,18 · 3,5% · R$ 115,72 | Pix comum: R$ 1,43 · 1,2% · R$ 118,47 · Automático: R$ 3,50 · 2,9% · R$ 116,40 |

- **Aviso:** o anual de R$ 119,90 está **fora da faixa testada na validação** (R$ 79,90 a R$ 99,90), 20,0% acima do Mobills à vista (R$ 99,90) e só empatado com o Mobills em 12x (R$ 118,80). Alternativa dentro da faixa: **R$ 99,90**. Motivo para sair da faixa [HIPÓTESE]: mais margem por assinante e um app que junta orçamento, cartões e parcelas e investimentos; não há teste de disposição a pagar que sustente esse preço.
- **Por que recomendo:** o mensal deixa a pessoa experimentar pagando pouco, e o anual fica acima do piso do mercado, mas não muito longe dele. O anual reduz o peso da tarifa fixa do Pix (Asaas: 1,8% contra 10,8%), recebe 12 meses de uma vez e combina com a recomendação da V (plano anual como principal, risco R3).
- **Contras:** dois planos = dois fluxos (aviso de renovação do anual, regra de cancelamento do anual, que é **[PARA ADVOGADO]**). Cobrar R$ 20,00 a mais que o Mobills sem banco conectado é aposta: se o teste mostrar resistência, a alternativa já calculada é anual a R$ 99,90 (líquido: Asaas cartão R$ 96,42; Stripe cartão R$ 94,82; Efí cartão R$ 96,41; Asaas Pix R$ 97,75; Stripe Pix R$ 98,01, confirmar Ebanx/IOF no painel; Efí Pix comum R$ 98,71).
- **Parcelar o anual:** não recomendo no começo. Parcelado custa mais na plataforma, e a RT L15 lembra que parcelar com juros traz a pauta de crédito ao consumidor. Se o humano quiser parcelar, cobrar sem juros e recalcular as taxas.

### Cenário C: anual R$ 89,90 em destaque + mensal R$ 14,90
- **Preço:** R$ 89,90/ano (equivale a R$ 7,49/mês) ou R$ 14,90/mês. O anual custa 49,7% menos que 12 mensalidades (R$ 178,80).
- **Frente aos concorrentes:** anual R$ 10,00 abaixo do Mobills à vista; mensal na faixa do Money Lover (R$ 12,90 a R$ 15,90) e do iDinheiro (R$ 9,90 a R$ 21,90), R$ 10,00 abaixo do Minhas Economias.
- **Líquido por assinante:**

| Plataforma | Mensal R$ 14,90: cartão | Mensal R$ 14,90: Pix | Anual R$ 89,90: cartão | Anual R$ 89,90: Pix |
|---|---|---|---|---|
| Asaas | R$ 0,94 · 6,3% · R$ 13,96 | R$ 2,15 · 14,4% · R$ 12,75 | R$ 3,18 · 3,5% · R$ 86,72 | R$ 2,15 · 2,4% · R$ 87,75 |
| Stripe | R$ 1,09 · 7,3% · R$ 13,81 | R$ 0,28 · 1,9% · R$ 14,62 | R$ 4,61 · 5,1% · R$ 85,29 | R$ 1,70 · 1,9% · R$ 88,20 |
| Efí | R$ 0,52 · 3,5% · R$ 14,38 | Pix comum: R$ 0,18 · 1,2% · R$ 14,72 · Automático: R$ 3,50 · 23,5% · R$ 11,40 | R$ 3,14 · 3,5% · R$ 86,76 | Pix comum: R$ 1,07 · 1,2% · R$ 88,83 · Automático: R$ 3,50 · 3,9% · R$ 86,40 |

- **Prós:** preço mais fácil de aceitar; mais barato que o Mobills no anual.
- **Contras:** menor receita por assinante; o ponto de equilíbrio sobe (seção 4); fica abaixo do piso mensal de R$ 19,90 pedido na T-0010; subir o preço depois é mais difícil que começar mais alto (exige aviso e direito de cancelar, seção 5).

### Sensibilidade a impostos [HIPÓTESE, PARA CONTADOR]
O tipo de empresa ainda não foi confirmado (PC, próximos passos 2). [HIPÓTESE] o nome empresarial começa com o número do CNPJ, padrão comum de MEI e de empresário individual. Se for MEI, o imposto é um valor fixo por mês (entra como custo fixo; valor N/D aqui) e é preciso confirmar se a atividade de disponibilizar software por assinatura é permitida no MEI **[PARA CONTADOR]**. Se for Simples Nacional, a alíquota sobre a receita varia por anexo e faixa; uso 6% e 15,5% só como faixa de teste, **não** como dado (conferir na LC 123/2006 com o contador). Imposto calculado sobre o preço cheio (conservador).

| Líquido no Asaas, cartão | Sem imposto % (MEI) | 6% | 15,5% |
|---|---|---|---|
| Mensal R$ 19,90 | R$ 18,81 | R$ 17,62 | R$ 15,73 |
| Anual R$ 119,90 (por mês) | R$ 115,82 (R$ 9,65) | R$ 108,63 (R$ 9,05) | R$ 97,24 (R$ 8,10) |
| Mensal R$ 14,90 | R$ 13,96 | R$ 13,07 | R$ 11,65 |
| Anual R$ 89,90 (por mês) | R$ 86,72 (R$ 7,23) | R$ 81,33 (R$ 6,78) | R$ 72,79 (R$ 6,07) |

Custo extra por cobrança, se emitir nota pelo Asaas: R$ 0,49 por NFS-e (PC, A1). No mensal de R$ 19,90 isso é mais 2,5%; no anual, 0,4%. Precisa ou não emitir: **[PARA CONTADOR]**.

---

## 4. Ponto de equilíbrio
**Custos fixos conhecidos: N/D.** O `LANCAMENTOS.csv` tem só o cabeçalho, e nenhum arquivo da operação traz o valor pago hoje por:

| Custo fixo | Valor | Situação |
|---|---|---|
| Supabase (plano do projeto de produção) | N/D | Lacuna: o humano informa o plano e o valor |
| Vercel (plano do projeto valorum-dash) | N/D | Lacuna |
| Domínio valorumdash.com.br (renovação anual ÷ 12) | N/D | Lacuna |
| E-mail transacional (avisos de renovação, confirmação de cancelamento) | N/D | Ainda não existe; pode ter custo |
| Imposto fixo do MEI (se for MEI) | N/D | [PARA CONTADOR] |
| Contador e advogado (revisão dos Termos) | N/D | Exigem aprovação para contratar |
| Plataforma de cobrança | R$ 0,00 de mensalidade | [DADO OBSERVADO] Asaas, Stripe e Efí sem mensalidade (PC) |

Fórmula: assinantes necessários = teto(custo fixo do mês ÷ líquido mensal por assinante). No anual, líquido mensal = líquido do ano ÷ 12. Como os custos são N/D, mostro **quantos assinantes cada R$ 100,00 de custo fixo mensal exige** (conta pura, não custo inventado). Sem imposto; com imposto, o número sobe.

| Plano | Líquido por mês (Asaas cartão / Stripe cartão / Efí cartão) | Assinantes por R$ 100,00/mês de custo fixo |
|---|---|---|
| Mensal R$ 19,90 | R$ 18,81 / R$ 18,58 / R$ 19,21 | 6 nas três |
| Anual R$ 119,90 | R$ 9,65 / R$ 9,49 / R$ 9,64 | 11 nas três |
| Anual R$ 99,90 (alternativa do B) | R$ 8,04 / R$ 7,90 / R$ 8,03 | 13 nas três |
| Mensal R$ 14,90 | R$ 13,96 / R$ 13,81 / R$ 14,38 | 8 / 8 / 7 |
| Anual R$ 89,90 | R$ 7,23 / R$ 7,11 / R$ 7,23 | 14 / 15 / 14 |

Como usar: com o valor real, aplique a fórmula em vez de multiplicar a linha, porque o arredondamento para cima muda o resultado. Exemplo só de conta (não é custo real): R$ 300,00/mês no mensal de R$ 19,90 dá 300 ÷ 18,81 = 15,95 → 16 assinantes no Asaas, 300 ÷ 18,58 = 16,15 → 17 na Stripe e 300 ÷ 19,21 = 15,62 → 16 na Efí. Num cenário com os dois planos (B ou C), o número real fica entre a linha do mensal e a do anual, conforme a mistura de assinantes (N/D até haver vendas).

**CAC (custo para conseguir um assinante):** a operação é só orgânica (tráfego pago em stand-by), então CAC em dinheiro = R$ 0,00 (custo do tempo N/D). Teto de referência para o futuro, antes dos custos fixos: o líquido do 1º pagamento (R$ 18,81 no mensal, R$ 115,82 no anual, Asaas cartão). Retenção média é N/D, então não calculo valor do cliente ao longo do tempo.

---

## 5. Regras da assinatura (coerentes com a RT)

### 5.1 Teste grátis
| | Com teste de 7 dias sem cartão | Sem teste (só o arrependimento de 7 dias) |
|---|---|---|
| Prós | Padrão do Organizze (7 dias sem cartão); a pessoa vê o app antes de pagar; sem cobrança surpresa (a VC §2.6 mostra 5 de 6 queixas da Oinc sobre cobrança após teste); a RT L4 diz que sem cartão some a maior parte do risco | Mais simples de construir; a pessoa já pode desistir em 7 dias com dinheiro de volta (CDC art. 49); evita discussão sobre quando começa o prazo de arrependimento depois do teste (RT L6 item c) |
| Contras | Precisa de regra no app (acesso por 7 dias, depois escolher plano) e de um aviso antes do fim; quem testa e não volta não gera receita | Pagar antes de ver o app afasta parte das pessoas [HIPÓTESE]; reembolsos (e taxas não devolvidas: N/D) concentram-se na 1ª semana |
| Dias | 7 dias corridos a partir da ativação (RT L4) | — |

Recomendação [HIPÓTESE]: **teste de 7 dias sem cartão**, sem cobrança automática no fim (a pessoa escolhe o plano). Se a engenharia não conseguir entregar o teste a tempo, começar sem teste, apoiado só no arrependimento. **Nunca** teste com cartão e cobrança automática sem aviso.

### 5.2 Garantia = direito de arrependimento (CDC art. 49)
- Texto sugerido, sem promessa de resultado: "Se desistir em até 7 dias da contratação, devolvemos 100% do valor pago, pelo mesmo meio de pagamento, sem precisar justificar."
- **Termo inicial [PARA ADVOGADO]** (RT L6, H-003): contratação, primeira cobrança após o teste ou liberação do acesso; se cada renovação reabre o prazo. Posição conservadora para discussão: contar da **primeira cobrança paga** e devolver 100%.
- Como pedir: pelo mesmo meio da contratação (botão na área "Minha assinatura" **[DEPENDE DE IMPLEMENTAÇÃO]**) ou pelo canal de atendimento. Confirmação imediata por e-mail (D7962 art. 5º). Até o botão existir, só pelo canal, com confirmação manual.
- Cartão: pedir estorno à plataforma; Pix: devolver em prazo a definir pelo humano.
- Não oferecer "garantia de resultado", nem garantia condicionada a uso.

### 5.3 Renovação automática com aviso (RT L2)
- Mensal e anual renovam sozinhos pelo mesmo preço, salvo cancelamento antes da data.
- Anual: e-mail **pelo menos 7 dias antes** da renovação com data, valor e como cancelar **[DEPENDE DE IMPLEMENTAÇÃO]**. Recomendo também um recibo por e-mail a cada cobrança do mensal.
- No checkout, logo acima do botão de pagar: preço, periodicidade, "renova automaticamente", como cancelar e os 7 dias (RT L14).

### 5.4 Cancelamento fácil (RT L5)
- Botão "Cancelar assinatura" na área "Minha assinatura", sem perguntas obrigatórias e sem fazer pagar fatura pendente antes (Stripe: fluxo `subscription_cancel`, PC). Confirmação imediata por e-mail **[DEPENDE DE IMPLEMENTAÇÃO]**.
- Efeito: para as cobranças futuras na hora; o acesso continua até o fim do período pago.
- **Anual cancelado no meio** (decisão do humano, **[PARA ADVOGADO]**, RT L5): (a) acesso até o fim do ano, sem devolução; ou (b) devolução proporcional aos meses inteiros não usados. Recomendação [HIPÓTESE]: **(b)**, por ser a opção de menor risco de desvantagem exagerada (CDC art. 51 IV) e porque combina com a promessa de "assinatura honesta" (VC §5 item 6). Custo para a margem: só nos cancelamentos do anual.
- Falta de pagamento (RT L7): a pessoa continua entrando, consultando e **exportando** os dados; prazos de tolerância e de guarda ficam com o humano.
- Pix Automático: a pessoa pode cancelar a autorização no app do banco (RT L1, X.4); o app precisa tratar isso como cancelamento.

### 5.5 Reajuste (RT L3)
- No máximo 1 vez a cada 12 meses, com aviso por e-mail e no app **pelo menos 30 dias antes**, valendo só na renovação seguinte; quem não concordar cancela sem multa e usa até o fim do período pago.
- Por índice (ex.: IPCA) ou por "novo preço com aviso": **[PARA ADVOGADO]** (art. 51 X).

---

## 6. Quem já usa por convite hoje (decisão do humano)
Quantas pessoas usam: **N/D** (o painel de convites existe, mas a operação não tem esse número). Sugestões honestas, para o humano escolher e combinar:

1. **Aviso antes de cobrar:** e-mail e aviso no app com pelo menos **30 dias** de antecedência [HIPÓTESE], dizendo preço, data de início, o que acontece se não assinar e como exportar os dados. Enviar exige aprovação humana (Regras §4).
2. **Ninguém perde os dados:** quem não assinar continua podendo entrar, ver e exportar (mesma regra da falta de pagamento, RT L7), por um prazo definido e avisado. Isso respeita a lição de "não tirar de quem já usa" (VC §2.4).
3. **Condição de fundador (sem escassez falsa):** quem já tinha conta liberada até uma data **já passada e verificável** (ex.: a data do aviso) pode assinar com um desconto no plano escolhido **enquanto mantiver a assinatura ativa** (ex.: anual do cenário B por um valor menor, definido pelo humano). O grupo é fechado por um fato real (já ser usuário), não por "vagas limitadas" nem contador. Não inventar prazo que depois será prorrogado. O desconto precisa entrar nos Termos (sem mudar sozinho depois, RT L3).
4. **Alternativa mais simples:** em vez de desconto, um período sem cobrança para os atuais (ex.: até uma data fixa) e depois o preço normal.

Recomendação [HIPÓTESE]: 1 + 2 sempre; entre 3 e 4, a 3 cria vínculo maior, mas exige controle no Supabase (marcar quem é fundador); a 4 é mais fácil de implementar.

---

## 7. Order bump e upsell
**Nenhum.** Não existe complemento real hoje. Ideias só para o futuro, se um dia existirem de verdade e com revisão própria: plano para casal ou família (dois acessos), exportação para contador. **Não** criar nada disso para encher o checkout.

---

## 8. Riscos e o que precisa existir antes de cobrar

### Pré-requisitos (todos obrigatórios antes da primeira cobrança)
| # | Item | Situação | Base |
|---|---|---|---|
| 1 | Portão A-0002 (F02 → F03) decidido pelo humano | Pendente | V §4; DECISOES |
| 2 | Conta na plataforma escolhida (Asaas, Stripe ou Efí), após aprovação | Não existe | PC; Regras §4 |
| 3 | Pagamento ligado ao acesso: tabela de assinatura no Supabase (status, acesso até), endpoint de webhook com verificação e idempotência, testes no sandbox (aprovado, recusado, renovação, cancelamento, reembolso, evento repetido) | Não existe | PC "O que a integração exige" |
| 4 | Área "Minha assinatura": plano, próxima cobrança, cancelar, desistir em 7 dias, trocar cartão | Não existe | RT L1, L5, L6 |
| 5 | Caixa de aceite **não marcada** + resumo antes de pagar + registro da versão aceita + e-mail com cópia | Não existe | RT L14 |
| 6 | E-mails automáticos: confirmação, recibo, aviso de renovação do anual, falha de pagamento, confirmação de cancelamento e desistência | Não existe | RT L2, L5, L6, L7 |
| 7 | Regra de teste grátis no app (se escolhido) | Não existe | RT L4 |
| 8 | Termos de Uso com cláusulas de assinatura, revisados por advogado e publicados; Política com pagamento, plataforma, B3, Google Fonts/cdnjs | Termos não publicados; RT REPROVADO para cobrança | RT §1, §6 |
| 9 | Endereço físico do fornecedor na página de venda | Ausente (D-013) | D7962 art. 2º II |
| 10 | Tipo de empresa, atividade permitida e nota fiscal confirmados com contador | Pendente | RT L15; PC |
| 11 | SEC-02 (senha de 6 a 8) e checklist do Supabase | Pendentes | MA 26; V §4 |
| 12 | Defeitos F2, F3 e F4 de cartões e parcelas corrigidos ou avisados | Pendentes | MA 14 |
| 13 | Mapa de afirmações e landing atualizados: linha 10 ("o preço ainda não foi definido") sai; entra o preço | Pendente | MA 10 |
| 14 | Planejador fora da promessa e decisão sobre cobrar por ele com a pauta CVM aberta | Pendente de advogado | MA 3, 4; RT L15 |

### Riscos
| Risco | Efeito | Mitigação |
|---|---|---|
| Preço sem teste real de disposição a pagar (N/D) | Poucos assinantes | Começar com um dos cenários e medir; regra de reajuste já prevista |
| Mobills Free R$ 0 e anual R$ 99,90 com banco conectado | Comparação desfavorável | Posicionar no que é real: sem senha do banco, cartões e parcelas, 12 meses numa visão, investimentos |
| Cobrar antes do botão de cancelar e dos avisos | Reclamação e risco jurídico (VC §2.6) | Não cobrar sem os itens 4 a 6 |
| Pix com tarifa fixa no mensal (Asaas R$ 2,15; Efí Automático R$ 3,50) | Margem menor | No mensal, preferir cartão no Asaas/Efí ou Pix na Stripe (confirmar Ebanx/IOF no painel); no anual, Pix pesa pouco |
| Dinheiro do cartão cai em cerca de 30 dias (PC alerta 9) | Caixa apertado no início | Só caixa; não muda margem |
| Perda de senha e código = dados irrecuperáveis | Pedido de reembolso e reclamação | Aviso no checkout e nos Termos (RT L11) |
| Custos fixos desconhecidos | Ponto de equilíbrio incerto | Humano informa os valores; lançar no `LANCAMENTOS.csv` |

---

## 9. Pergunta ao humano
1. **Qual cenário?**
   - **A** só mensal R$ 19,90;
   - **B** mensal R$ 19,90 + anual R$ 119,90 (recomendado [HIPÓTESE]; **atenção:** R$ 119,90 está acima da faixa da validação, R$ 79,90 a R$ 99,90; motivo para sair dela [HIPÓTESE]: mais margem e um app mais completo, sem teste com público; alternativa dentro da faixa: R$ 99,90);
   - **C** anual R$ 89,90 + mensal R$ 14,90;
   - outros preços (diga quais).
2. **Teste grátis?** 7 dias sem cartão (recomendado) / sem teste, só o arrependimento de 7 dias.
3. **Anual cancelado no meio:** devolução proporcional dos meses inteiros não usados (recomendado) / acesso até o fim do ano, sem devolução. As duas passam pelo advogado.
4. **Quem já usa por convite:** aviso de 30 dias + dados preservados, e mais: condição de fundador com desconto (qual?) / período sem cobrança até uma data (qual?) / nenhum dos dois.
5. **Custos fixos:** quanto você paga hoje por Supabase, Vercel e domínio? Com isso o ponto de equilíbrio sai em número de assinantes.

Depois da resposta: a Diretoria registra a decisão, abre as tarefas de engenharia (itens 3 a 7) e de Termos (item 8) e só então faz o pedido de aprovação para criar a conta na plataforma. Preço publicado também exige aprovação própria.

## Limitações
- Preços dos concorrentes de 19/12/2026 e taxas de 22/12/2026, sem nova consulta; a App Store não rotula o período de vários preços (RO).
- Disposição a pagar, retenção, taxa de reembolso, custo de chargeback e parte da taxa não devolvida no reembolso: N/D.
- Impostos são faixa de teste, não dado. Custos fixos: N/D.
- Isto não é parecer jurídico nem contábil.

## Alterações da v2
Correções de 22/12/2026, a partir do parecer da 1ª revisão (Analista Financeiro). Sem pesquisa nova.
1. **O1:** resumo, "Por que recomendo" (novo aviso) e item 1 da seção 9 agora dizem que o anual de R$ 119,90 está acima da faixa testada na validação (R$ 79,90 a R$ 99,90), 20,0% acima do Mobills à vista e só empatado com o Mobills em 12x; R$ 99,90 citado como alternativa dentro da faixa; motivo para sair dela marcado [HIPÓTESE].
2. **O2:** ponto de equilíbrio do anual de R$ 99,90 no Asaas cartão: R$ 96,42 ÷ 12 = R$ 8,035 → R$ 8,04 (era R$ 8,03). Resultado de 13 assinantes mantido.
3. **O3:** resumo: "no Pix, de 1,2% (Efí, Pix comum) a 10,8% (Asaas)".
4. **R1:** "confirmar Ebanx/IOF no painel" nas indicações de Pix na Stripe (taxas usadas, alternativa de R$ 99,90 e tabela de riscos).
5. **R2:** "CAC em dinheiro = R$ 0,00 (custo do tempo N/D)".
Os pontos de equilíbrio do mensal e do anual continuam lado a lado.
