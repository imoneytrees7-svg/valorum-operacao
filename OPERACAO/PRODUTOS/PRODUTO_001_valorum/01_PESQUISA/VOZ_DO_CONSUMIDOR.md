# Voz do consumidor: dores e reclamações sobre controle financeiro
- Produto: PRODUTO_001_valorum · Fase: F01 · Tarefa: T-0007
- Autor: Sintetizador de Feedback · Data: 2026-12-19 · Versão: v2

> Todas as fontes foram consultadas em 19/12/2026. Paráfrases curtas; citações literais de no máximo uma linha, sem nome de usuário (proteção de dados pessoais).
> Legenda: **[DADO OBSERVADO]** = está na fonte citada · **[HIPÓTESE]** = inferência da operação, a validar · **N/D** = não há dado.

---

## 0. Amostra e método

### 0.1 O que entrou na amostra
| Bloco | Fonte | Unidades lidas | Observação |
|---|---|---|---|
| A | App Store Brasil: avaliações em destaque de 10 apps (Mobills, Organizze, Minhas Economias, Wallet, Money Lover, Despezzas, Orçamento Fácil, Minhas Finanças/My Finances, Money Flow, iDinheiro) | **40 avaliações** (4 por app, as que a página pública mostra) | Datas de 2016 a 2025. Estrelas individuais não aparecem no texto da página. |
| B | Fórum Comunidade Tecnoblog: 3 tópicos sobre apps de finanças | **40 respostas** (19 + 19 + 2) | Público com perfil técnico; datas 2020–2021. |
| C | TabNews: tópico de feedback sobre app de finanças | **6 comentários de usuários** (+5 respostas do autor, excluídas da contagem) | Datas relativas ("2 anos atrás"); data exata N/D. |
| D | Reclame Aqui: títulos e trechos de reclamações contra apps de finanças (Mobills, Oinc) e dados de reputação (Organizze, Oinc) | **9 reclamações** (3 Mobills, 6 Oinc) + 2 perfis | **Acesso direto bloqueado (HTTP 403).** Conteúdo obtido apenas pelos títulos/trechos exibidos no buscador. |
| E | Pesquisas CNDL/SPC Brasil sobre controle do orçamento (2 edições, via imprensa) | 2 pesquisas | Dado secundário, quantitativo. |
| F | Páginas oficiais de preço (Mobills, Organizze), listas de compras no app da App Store e blog de referência | 8 apps (9 fontes separando Mobills site e App Store) + 1 blog | Para objeções de preço/âncoras. |

**Total qualitativo codificado: 86 unidades de feedback** (40 A + 40 B + 6 C), mais 9 títulos de reclamação (D).

### 0.2 Método
1. Coleta manual por busca na web e leitura das páginas públicas (WebSearch/WebFetch).
2. Codificação temática aberta: cada avaliação/resposta recebeu de 0 a 3 códigos (ex.: "cartão/parcelas", "conexão bancária falhou", "preço/paywall").
3. Frequência = nº de unidades com o código ÷ unidades do bloco. Uma unidade pode ter mais de um código, então as porcentagens não somam 100%.
4. Frequências são **da amostra**, não do mercado. A amostra da App Store é a que a loja escolhe exibir (viés de seleção) e o Tecnoblog tem viés técnico.

### 0.3 Bloqueios e acessos registrados
| Site | Resultado em 19/12/2026 |
|---|---|
| reclameaqui.com.br (listas e reclamações) | **HTTP 403** em todas as tentativas; usados só títulos/trechos do buscador |
| reddit.com (r/financaspessoais, r/investimentos, r/brasil) | **Bloqueado para a ferramenta de coleta**; buscas com `site:reddit.com` não retornaram tópicos. **Nenhum dado do Reddit nesta versão.** |
| play.google.com (Mobills, Organizze) | Página carregou só 38 caracteres (conteúdo dinâmico); **nenhuma avaliação do Google Play foi lida** |
| apps.apple.com (página "ver todas as avaliações") | 404; usada a página principal de cada app (4 avaliações em destaque) |
| spcbrasil.com.br (release em PDF) | 404; dados obtidos por reportagens que citam a pesquisa |

---

## 1. Por que as pessoas abandonam (ou nem começam) o controle em planilha

| Tema | Frequência observada | Evidência | Natureza |
|---|---|---|---|
| **Falta de disciplina ou tempo** | Principais justificativas na pesquisa CNDL/SPC (2020) entre quem controla e relata dificuldade (61%) | Pesquisa CNDL/SPC citada pela Catraca Livre (publ. 26/01/2016, atual. 07/05/2020): 45,8% sem controle sistemático; 29,3% controlam "de cabeça". Edição de 2020 (Correio Braziliense, 28/01/2020, 813 entrevistados, 27 capitais): 48% não controlam; 25% confiam na memória; **16% citam falta de disciplina apenas entre quem não vê importância no controle**. Entre quem controla e relata dificuldade (61%): renda variável **21%**, falta de disciplina **20%** e falta de tempo **7%** | [DADO OBSERVADO] |
| **Esforço manual de categorizar e padronizar** | 1 de 6 comentários (TabNews), dito pelo criador de um app concorrente (parte interessada) | "o esforço manual de ficar categorizando e normalizando os dados" (TabNews, data exata N/D) | [DADO OBSERVADO], peso baixo |
| **Perder a disciplina com qualquer ferramenta** | 2 de 19 respostas (Tecnoblog, tópico 938) | Um usuário largou o Organizze e diz que faltava "vergonha na cara"; outro cita preguiça de anotar cada gasto | [DADO OBSERVADO] |
| **Planilha é trabalhosa no dia a dia** | Opinião editorial, não é usuário | Blog Guardar Dinheiro: a planilha funciona no início, mas dá trabalho na rotina | [DADO OBSERVADO], fonte editorial |
| **Contraponto: quem gosta de planilha continua nela** | 8 de 40 respostas no Tecnoblog (20%) recomendam ou usam planilha | Ex.: "Pra pessoa física, sendo minimamente organizada, uma planilha no Google Sheets já resolve." | [DADO OBSERVADO] |

**Ferramentas usadas por quem controla (CNDL/SPC 2020):** caderno 36%, planilha de computador 9%, app de celular 7%. Na edição anterior: caderno 29,8%, planilha 21,0%, apps 3,1%. → **O "concorrente" mais comum é o caderno, não o app.** [DADO OBSERVADO]

**Lacuna:** não foi encontrado nenhum relato direto de quem "não sabe usar planilha" (o público-alvo do Valorum). A ideia de que a planilha afasta essas pessoas por ser técnica ou feia continua **[HIPÓTESE]**. Os relatos encontrados vêm de quem sabe usar planilha.

---

## 2. Por que abandonam apps de finanças ou cancelam a assinatura

Base: 40 avaliações da App Store (bloco A) + 40 respostas do Tecnoblog (B) + 6 comentários do TabNews (C) + 9 reclamações do Reclame Aqui (D).

| # | Tema | Frequência na amostra | Exemplos (paráfrase / citação de até 1 linha) | Fonte |
|---|---|---|---|---|
| 2.1 | **Cartão de crédito, parcelas e fatura mal resolvidos** (falta a função, saldo errado, parcela some) | **9/40 avaliações da App Store (23%)**, o tema mais frequente entre as queixas | "Precisa urgentemente de ter opção de cadastrar cartão de crédito e criar compras parceladas." (Money Flow, 04/09/2023) · "As contas ficam com valores divergentes" (Orçamento Fácil, 07/02/2023) · fatura com pagamento parcial mostrada errada (iDinheiro, data N/D) · sem compra parcelada (Money Lover, 01/04/2021) · saldo soma lançamento não confirmado (Minhas Economias, 09/09/2021) | A |
| 2.2 | **Conexão bancária / Open Finance / sincronização falha** | **6/40 App Store (15%)**; 1/19 Tecnoblog 46180; **2/3 reclamações da Mobills** no Reclame Aqui | "Nao conectou duas contas do Itau" (iDinheiro, data N/D) · comprou o app pelo Open Finance e não conseguiu usar (Despezzas, 31/05/2024) · só um banco brasileiro funciona e cada atualização pede QR code (Wallet, 08/01/2025) · assinante Premium sem solução de sincronização há mais de 60 dias (Reclame Aqui Mobills, 2026) · importação automática do cartão "não funciona direito" (Tecnoblog 46180, 10/09/2021) | A, B, D |
| 2.3 | **Bugs, perda ou divergência de dados** | 5/40 App Store (13%); 2/3 reclamações da Mobills (divergência de saldo) | Sincronização apagou lançamentos e duplicou outros, e o usuário largou o app: "não utilizarei mais o app" (Minhas Economias, 14/09/2020) · app fecha ao criar meta (Organizze, 23/03/2020) | A, D |
| 2.4 | **Paywall: recursos tirados do grátis, pressão para pagar, premium que não vale** | 4/40 App Store (10%); 1/19 Tecnoblog (fim do grátis) | "foram tirando funções básicas da versão gratuita" (Mobills, 12/07/2019) · "Estou deixando de usar e recomendar o app." (Mobills, 03/08/2021) · "comprei premium e basicamente joguei essa grana fora" (Wallet, 20/09/2023) · "pena que acabou o uso Grátis, somente pago" (ZeroPaper, Tecnoblog 46180, 10/09/2021) | A, B |
| 2.5 | **Suporte que não responde** | 3/40 App Store (8%); 3/3 reclamações da Mobills estavam sem resposta | "O suporte não responde." (Orçamento Fácil, 11/11/2023) | A, D |
| 2.6 | **Cobrança após teste grátis, renovação automática sem aviso, cancelamento que não funciona** | **5 dos 6 títulos de reclamação da Oinc** (app de finanças) | Títulos: "Cobrança indevida após cancelamento de teste grátis…", "Cobrança automática de assinatura anual após período de teste sem aviso prévio…", "Cobrança indevida de assinatura anual parcelada…". A Oinc responde que a renovação é automática sem cancelamento pelo app | D |
| 2.7 | **Desconfiança de dar acesso ao banco (privacidade/segurança)** | 4/19 respostas no Tecnoblog (tópico 938, 21%); 3/19 relatam usar conexão bancária sem problema | "Até que tenhamos o open banking, não confio em absolutamente nehum tipo de integração desses apps…" (Tecnoblog 938, 10/01/2020 — **crítica anterior à implantação do Open Finance**) · "Não gosto desses aplicativos que atualizam sozinho" (Tecnoblog 938, 10/01/2020) · prefere app que só lê notificações porque "nos da uma segurança a mais" (Tecnoblog 938, 10/01/2020) | B |
| 2.8 | **Dificuldade de adaptação / app "pobre e travado"** | 2/6 TabNews | Volta sempre para a planilha: "sempre tive dificuldade de me habituar com app de controle de finança" (TabNews, data exata N/D) · **Minhas Economias** (principalmente a versão web): "um pouco pobre e travado principalmente a versão web" (TabNews, data exata N/D) | C |
| 2.9 | **Anúncios** | **0/86 queixas diretas na amostra**; 1/40 elogia não ter anúncios | "sem anúncios e gratuito" (Minhas Economias). Um comparativo (TechLoad) atribui a nota 3,4 da Mobills no Google Play a anúncios e bloqueios, mas **não foi verificado** (o Google Play não abriu) | A; secundário |

**Abandono declarado na amostra:** 4/40 avaliações da App Store dizem ter deixado o app ou que perderam tempo. Motivos: paywall (2), perda de dados por sincronização (1), premium sem valor + suporte (1). [DADO OBSERVADO]

**Reputação de referência (Reclame Aqui, via trecho do buscador):** Organizze com reputação "Ótima", 55 reclamações em 01/06–30/11/2026, 98,2% respondidas e 93,1% resolvidas. Oinc com nota 8,3/10 em 6 meses. [DADO OBSERVADO, não conferido na página por causa do 403]

---

## 3. O que mais valorizam

| Tema | Frequência na amostra | Exemplos | Fonte |
|---|---|---|---|
| **Simplicidade, interface bonita, fácil de usar** | **10/40 App Store (25%)**, o elogio mais frequente | "Muito fácil e prático de usar." (Wallet, data N/D) · "App excelente, simples e direto!" (Money Lover, data N/D) · "Layout incrível super clean, fácil de usar, bem organizado" (iDinheiro, data N/D) · "Estou gostando bastante é bem feito e intuitivo." (Despezzas, data N/D) · "Ótima interface!" (Organizze, data N/D) | A |
| **Mais visões e relatórios** (total por categoria, calendário, semanal, gráficos, dívidas) | **9/40 App Store (23%)** em forma de pedido de função | Pedem calendário mensal (Money Lover), lançamentos semanais (Despezzas), "uma somatória do total gasto" por filtro (Minhas Economias), relatórios por categoria (Orçamento Fácil), gráfico de quitação de dívida (Money Flow). No TabNews pedem visualizações personalizáveis | A, C |
| **Controle manual / saber exatamente o que gastou** | 2/40 App Store; 3/19 Tecnoblog 938 | Organizze "muito melhor que os automáticos" (paráfrase, data N/D) · "gosto de anotar manualmente meus gastos" (Tecnoblog 938, 10/01/2020) · "gosto de saber exatamente com o que gastei" (Tecnoblog 938, 10/01/2020) | A, B |
| **Automação (importar do banco ou ler notificações)** | 3/19 Tecnoblog 938; 1/40 App Store; 1/6 TabNews | Querem importar automaticamente; "Love the new automation features!" (Money Lover, captura por notificação) | A, B, C |
| **Planejamento, limites e alertas** | 1/40 App Store (falta); Organizze vende como recurso | App "não permite fazer planejamento, nem avisa quando se gastou a mais" (Wallet, 29/08/2018) | A, F |
| **Acesso em vários aparelhos (web, Mac)** | 2/40 App Store | Pedem versão web (Despezzas) e versão para Mac (Mobills) | A |
| **Backup confiável** | 1/19 Tecnoblog 46180 | Gosta de app que "não tem sincronização mas faz backup 3 vezes só dia no celular" (Tecnoblog 46180, 10/09/2021) | B |
| **Método (envelopes/YNAB)** | 2/19 Tecnoblog 46180 | "É caro mas o único que realmente tem uma metodologia eficaz." (Tecnoblog 46180, 10/09/2021) | B |
| **Privacidade** | Indireta: 4/19 desconfiam da conexão bancária (ver 2.7). Ninguém na amostra elogia "dados criptografados no aparelho" | — | B |

---

## 4. Objeções de preço e disposição a pagar declarada

### 4.1 Objeções observadas
| Objeção | Frequência | Evidência |
|---|---|---|
| "Pagar se há grátis" | 1/40 App Store | Reclama de pagar se outros são grátis: "Perdi meu tempo!" (Organizze, 19/09/2017) |
| "Caro" (referência internacional) | 2/19 Tecnoblog 46180 | YNAB a cerca de R$ 400/ano: "Pena que o preço é bem salgado." (10/09/2021) |
| Grátis que vira pago | 2 (1 Tecnoblog + 1 App Store) | ZeroPaper encerrou o grátis; Mobills foi tirando funções do grátis |
| Pagou e não recebeu o prometido | 2/40 App Store | Wallet (premium "jogado fora"); Despezzas (comprou pelo Open Finance, que não funcionou) |
| Usa sem assinar | 1/6 TabNews | Usou o Organizze sem assinar |
| Elogio ao preço | 1/40 App Store | iDinheiro: plano premium elogiado como acessível |

### 4.2 Disposição a pagar declarada
**N/D.** Nenhuma fonte da amostra declara um valor que a pessoa aceitaria pagar. Os sinais são apenas indiretos (sínteses/paráfrases da operação, não citações literais): cerca de R$ 400/ano para o YNAB foi descrito como salgado (Tecnoblog 46180, 10/09/2021) e o iDinheiro foi elogiado como acessível (preços de R$ 9,90 a R$ 21,90/mês exibidos na App Store, consultada em 19/12/2026). **Qualquer faixa de preço para o Valorum é [HIPÓTESE] até ser testada.**

### 4.3 Âncoras de preço do mercado (o que o consumidor vê hoje) [DADO OBSERVADO, 19/12/2026]
| App | Preço observado | Fonte (URL completa na seção 6) |
|---|---|---|
| Mobills | Premium **R$ 99,90/ano** (ou 12x R$ 9,90 = R$ 118,80/ano; e Mobills Free R$ 0 no site); na App Store, de R$ 14,90 a R$ 199,90 | https://www.mobills.com.br/planos/ · https://apps.apple.com/br/app/id921838244 |
| Organizze | Manual R$ 39/mês ou 12x R$ 29,90; Conectado R$ 49/mês ou 12x R$ 39,90; Conectado Plus R$ 79/mês ou 12x R$ 69,90. **Teste de 7 dias sem cartão**; reembolso integral em até 7 dias | https://www.organizze.com.br/planos |
| Minhas Economias | "Meu Clube Mensal" R$ 24,90; anuais de R$ 119,00 a R$ 199,90 | https://apps.apple.com/br/app/minhas-economias/id520869873 |
| Despezzas | R$ 44,90/mês; R$ 169,90/ano; Plus R$ 99,90/mês ou R$ 289,90/ano | https://apps.apple.com/BR/app/id6447892484 |
| iDinheiro | R$ 9,90 a R$ 21,90/mês; anuais de R$ 23,90 a R$ 158,90 | https://apps.apple.com/BR/app/id6448671466 |
| Wallet | R$ 31,90 a R$ 159,90; vitalício R$ 159,90 | https://apps.apple.com/BR/app/id1032467659 |
| Money Lover | Vitalício R$ 129,90; assinaturas de R$ 12,90 a R$ 15,90/mês | https://apps.apple.com/br/app/money-lover-controle-de-gastos/id486312413 |
| Orçamento Fácil | De R$ 24,90/ano a R$ 129,90/ano | https://apps.apple.com/BR/app/id1178825025 |
| Faixa citada por blog | Apps cobram de R$ 10 a R$ 30/mês | https://www.guardardinheiro.com.br/blog/app-planilha-ou-caderno-controle-financeiro |

> A App Store lista preços sem dizer o período de cada um. Para Mobills, Minhas Economias, Wallet e iDinheiro, a correspondência preço × período é incerta.

---

## 5. Implicações concretas para o Valorum

| # | Implicação | Base | Natureza |
|---|---|---|---|
| 1 | **Cartões, parcelas e fatura impecáveis** (compra parcelada, fatura com pagamento parcial, saldo que bate) como prioridade de produto e de teste. É a dor mais citada na amostra em destaque da App Store (n=40): **23%**, e o Valorum já tem a tela Cartões | 2.1 | [DADO OBSERVADO] → recomendação |
| 2 | **Não prometer conexão bancária.** Transformar a ausência em argumento: "não pedimos senha do banco". Um segmento prefere lançar à mão e parte das críticas de integração em 2.7 veio antes do Open Finance (Tecnoblog 938, 10/01/2020), mas quem pagou por Open Finance que falhou ficou irritado (2.2). O Organizze vende plano "Manual" a R$ 29,90–39/mês, ou seja, existe mercado manual pago | 2.2, 2.7, 3, 4.3 | [DADO OBSERVADO]; aceitação da mensagem = [HIPÓTESE] |
| 3 | **Lançamento manual muito rápido** (2 toques, categorias prontas, lembrete diário), porque os motivos para não controlar incluem falta de disciplina, renda variável e falta de tempo (CNDL/SPC 2020), e o concorrente real é o caderno | 1 | [HIPÓTESE] de solução, com base observada |
| 4 | **Medo de perder dados.** Avaliações mostram abandono após a sincronização apagar dados. Dados só no navegador são um risco de churn. Backup automático criptografado no aparelho e um aviso claro de "seu backup está em dia" | 2.3, 3 (backup) | [DADO OBSERVADO] + [HIPÓTESE] |
| 5 | **O visual é o diferencial certo.** Simplicidade e interface são o elogio nº 1 na amostra em destaque da App Store (n=40): **25%**, e pedidos de visões (calendário, total por categoria, semanal) somam **23%** (n=40). Na mensagem, mostrar telas reais (regra 1: sem mockups de funções inexistentes) | 3 | [DADO OBSERVADO] |
| 6 | **Assinatura honesta:** teste grátis sem cartão (padrão Organizze) ou aviso antes da cobrança, cancelamento em 1 clique dentro do app e reembolso em 7 dias (CDC art. 49). As reclamações da Oinc mostram o custo reputacional de cobrar após o teste | 2.6, 4.3 | [DADO OBSERVADO]; requisito jurídico a validar com profissional |
| 7 | **Não tirar funções de quem já usa** e não usar anúncios. "Tiraram do grátis" gerou abandono e perda de recomendação na Mobills. Se houver plano grátis, definir o limite desde o início | 2.4 | [DADO OBSERVADO] |
| 8 | **Preço de entrada abaixo do Organizze Manual e perto do Mobills anual.** Faixa a testar: R$ 9,90–14,90/mês ou R$ 79–99/ano | 4.3 | **[HIPÓTESE]**, a validar com teste de preço (disposição a pagar = N/D) |
| 9 | **Suporte que responde** (prazo publicado, canal simples). Suporte ausente aparece em 3/40 avaliações e em 3/3 reclamações da Mobills | 2.5 | [DADO OBSERVADO] |
| 10 | **Web + celular** como vantagem (PWA). Há pedidos de versão web/Mac | 3 | [DADO OBSERVADO], baixa frequência |
| 11 | **Privacidade como argumento secundário, não principal.** Ninguém na amostra pede "criptografia no aparelho"; a dor expressa é "não quero dar acesso ao banco". Testar as duas mensagens | 2.7, 3 | [HIPÓTESE] |
| 12 | **Onboarding:** começar pelo cartão e pelas contas do mês (onde mora a dor), com categorias prontas e sem exigir PIN/backup técnico no primeiro uso | 2.1, 1; ANALISE_VALORUM §3 item 6 | [HIPÓTESE] |

---

## 6. Fontes (todas consultadas em 19/12/2026)
**App Store Brasil (avaliações em destaque)**
- Mobills: https://apps.apple.com/br/app/id921838244
- Organizze: https://apps.apple.com/br/app/id677699286
- Minhas Economias: https://apps.apple.com/br/app/minhas-economias/id520869873
- Wallet: https://apps.apple.com/BR/app/id1032467659
- Money Lover: https://apps.apple.com/br/app/money-lover-controle-de-gastos/id486312413
- Despezzas: https://apps.apple.com/BR/app/id6447892484
- Orçamento Fácil: https://apps.apple.com/BR/app/id1178825025
- Minhas Finanças / My Finances: https://apps.apple.com/app/id1662639047
- Money Flow: https://apps.apple.com/BR/app/id900890647
- iDinheiro: https://apps.apple.com/BR/app/id6448671466

**Fóruns**
- Tecnoblog, "Melhor app de gestão financeira" (19 respostas, 09/2021): https://tecnoblog.net/comunidade/t/melhor-app-de-gestao-financeira/46180
- Tecnoblog, "Qual aplicativo de gestão de finanças vocês utilizam? É seguro conectar com os bancos?" (19 respostas da 1ª página, 01/2020): https://tecnoblog.net/comunidade/t/qual-aplicativo-de-gestao-de-financas-voces-utilizam-e-seguro-conectar-com-os-bancos/938
- Tecnoblog, "App Gerenciamento Financeiro" (2 respostas, 04/2020): https://tecnoblog.net/comunidade/t/app-gerenciamento-financeiro/6032
- TabNews, "Feedback sobre App de finanças pessoais": https://www.tabnews.com.br/cesarnobre/feedback-sobre-app-de-financas-pessoais

**Reclame Aqui (só títulos e trechos do buscador; acesso direto 403)**
- Mobills, sincronização/Open Finance: https://www.reclameaqui.com.br/mobills-educacao-financeira/problemas-de-sincronizacao-e-funcionalidades-apos-ativacao-do-open-finance-na-conta-premium-mobills_ZUZD-DDnkifO6ofj/
- Mobills, divergências de saldo/suporte: https://www.reclameaqui.com.br/mobills-educacao-financeira/problemas-recorrentes-no-aplicativo-mobillsmobius-divergencias-de-saldo-erro-de-cadastro-e-falta-de-suporte-efetivo_rAeHM43kA4roY07a/
- Mobills, divergência de saldo: https://www.reclameaqui.com.br/mobills-educacao-financeira/divergencia-de-saldo-no-aplicativo-mobills-e-falhas-no-suporte_8ec0Z9Jb38txg9Me/
- Oinc, cobrança após teste grátis: https://www.reclameaqui.com.br/oinc/cobranca-indevida-apos-cancelamento-de-teste-gratis-e-falta-de-retorno-do-atendimento_DSBARZjj8UvhlCmu/
- Oinc, cobrança anual após teste sem aviso: https://www.reclameaqui.com.br/oinc/cobranca-automatica-de-assinatura-anual-apos-periodo-de-teste-sem-aviso-previo-e-recusa-de-cancelamentoreembolso_zThHS6lRB0nWP-xF/
- Oinc, anual parcelada: https://www.reclameaqui.com.br/oinc/cobranca-indevida-de-assinatura-anual-parcelada-oinc-ignora-e-mail-e-whatsapp_ASLcxX7C6X5Uhf2J/
- Oinc, falta de transparência: https://www.reclameaqui.com.br/oinc/cobranca-indevida-e-falta-de-transparencia-no-aplicativo_H1movOaYVGO2l8Ks/
- Oinc, cancelamento e cobrança: https://www.reclameaqui.com.br/oinc/cancelamento-e-cobranca_s-9FR9MfqpCxXSf7/
- Oinc, falha no app e cancelamento: https://www.reclameaqui.com.br/oinc/falha-no-aplicativo-suporte-sem-solucao-e-solicito-cancelamento-da-assinatura_OD0VMK_ebj77AC-2/
- Perfil Organizze: https://www.reclameaqui.com.br/empresa/organizze/ · Perfil Oinc: https://www.reclameaqui.com.br/empresa/oinc/

**Pesquisas e páginas de preço**
- CNDL/SPC 2020 (813 entrevistados), via Correio Braziliense, 28/01/2020: https://blogs.correiobraziliense.com.br/servidor/48-dos-brasileiros-nao-controlam-o-proprio-orcamento/
- CNDL/SPC (edição anterior), via Catraca Livre: https://catracalivre.com.br/economize/46-dos-brasileiros-nao-controlam-seu-orcamento-veja-como-se-organizar/
- Mobills planos: https://www.mobills.com.br/planos/
- Organizze planos: https://www.organizze.com.br/planos
- Guardar Dinheiro (blog, faixa R$ 10–30/mês): https://www.guardardinheiro.com.br/blog/app-planilha-ou-caderno-controle-financeiro
- TechLoad (comparativo, nota 3,4 da Mobills no Google Play, não verificada): https://techload.com.br/app-controle-financeiro/

---

## Limitações
1. **Sem Google Play e sem Reddit**: a página do Google Play não carregou e o Reddit bloqueou a coleta. O Google Play concentra os usuários Android, que são a maioria no Brasil [HIPÓTESE sobre a participação]. A ausência dessas duas fontes é a maior lacuna.
2. **Reclame Aqui com 403**: só títulos e trechos do buscador. Datas exatas de várias reclamações e o conteúdo completo ficaram N/D.
3. **Amostra pequena e enviesada**: 4 avaliações por app são as que a App Store escolhe exibir. Os fóruns (Tecnoblog/TabNews) têm público técnico, diferente do público-alvo ("tem dificuldade com planilha").
4. **Datas antigas**: boa parte das avaliações e dos fóruns é de 2017–2021. As pesquisas CNDL/SPC são de 2016–2020.
5. **Codificação auditável:** o arquivo `01_PESQUISA/codificacao_voz_consumidor.csv` ainda **não** foi gerado para as 86 unidades (pendência registrada na revisão de T-0007 para auditoria independente posterior; frequências mantidas como aproximadas nesta v2).
6. **Disposição a pagar = N/D**: nenhuma declaração direta de valor.
7. Nenhum relato direto do perfil "não sei usar planilha / prefiro visual" foi encontrado.

## Próximos passos
1. Coletar avaliações do Google Play (Mobills, Organizze, Minhas Finanças) por outro meio (navegador do humano ou ferramenta autorizada). Meta: 100+ avaliações de 1–3 estrelas de 2025–2026.
2. Ler o Reclame Aqui manualmente (humano no navegador) para Mobills, Organizze e Oinc e confirmar datas e conteúdos.
3. Validar disposição a pagar com o público-alvo real: entrevistas curtas ou pesquisa (Van Westendorp), **mediante aprovação humana** se envolver contato com terceiros.
4. Testar duas mensagens ("sem senha do banco" × "nem nós vemos seus números") na futura página de vendas.
5. Repassar as implicações 1, 4 e 6 a Produto/Tecnologia/Qualidade (cartões e parcelas, backup automático, fluxo de assinatura e cancelamento).
