# Decisões estratégicas

> Registro permanente. Nunca apagar: decisões substituídas recebem status SUBSTITUÍDA e apontam para a nova.
> Status: PROPOSTA · APROVADA · SUBSTITUÍDA · REVOGADA

## D-001 — Construir a infraestrutura antes de qualquer produto
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano (prompt mestre)
- **Motivo:** garantir processos, memória e limites de autonomia antes de produzir.

## D-002 — Agentes ativados na operação
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano (chat)
- Ativados no projeto (`.claude/agents/`): todo `testing/`, todo `support/` (inclui Verificador de Conformidade Legal) e `paid-media/` em **STAND-BY** (só sob pedido explícito).
- Já disponíveis globalmente: design, engineering, finance, marketing, product, sales, specialized.
- Fora da operação: project-management, academic, game-development, spatial-computing.

## D-003 — Orquestrador = sessão principal do Claude Code
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano (aprovou arquitetura)
- **Motivo:** no Claude Code, subagentes não conseguem convocar outros subagentes. A sessão principal segue o roteiro `/operacao`, delega aos especialistas e verifica.
- **Alternativa descartada:** Agency Orchestrator (pacote npm externo) — exigiria instalar e manter outro sistema sem necessidade demonstrada.

## D-004 — Três agentes próprios
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano
- Produtor de Produtos Digitais, Engenheiro de Ofertas, Revisor de Conformidade BR — lacunas reais da biblioteca.

## D-005 — Aprovação humana registrada somente pelo humano
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano
- Aprovações são gravadas por `node OPERACAO/ops.mjs aprovar <id>` executado pelo humano no próprio terminal (exige digitar APROVO). Um hook impede o Claude de rodar esse comando ou escrever no registro.

## D-006 — Versionamento com Git local
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano
- Git 2.56 instalado via winget; repositório local sem remoto. Identidade local do git: "Operacao IA" <operacao@localhost>.

## D-007 — Módulo complementar: rotina diária, WIP = 1 e ciclo pós-1ª-venda
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano (módulo complementar)
- Incorpora, sem alterar agentes/arquitetura existente: pesquisa diária (07:00, `America/Sao_Paulo`, ranking Top 3), revisão diária de melhoria contínua por departamento, trava técnica de **1 produto comercial ativo por vez** (`EM_ANDAMENTO`, exceção só com aprovação humana) e ciclo obrigatório de 7 passos após a 1ª venda real (pagamento aprovado). Documentado em `PROCESSOS/ROTINA_DIARIA.md`.

## D-008 — Agendamento automático da pesquisa diária às 07:00
- **Data:** 2026-12-19 · **Status:** PROPOSTA · **Decidido por:** aguardando humano
- **Diagnóstico:** `claude` CLI não está instalado/no PATH; Windows Task Scheduler e fuso `E. South America Standard Time` (`-03:00`) estão disponíveis.
- **Opções:** (A) Task Scheduler rodando `ops.mjs rotina preparar pesquisa` (gratuito, prepara o ciclo sem IA); (B) automação agendada no Antigravity (`/automation`); (C) instalar `claude` CLI para execução não interativa (envolve consumo diário de tokens e aprovação humana).

## D-009 — Valorum: criptografia de ponta a ponta na sincronização (SEC-01)
- **Data:** 2026-12-19 · **Status:** APROVADA · **Decidido por:** humano (no chat: "Implementar criptografia")
- **Escolha:** cifrar no aparelho os dados enviados a `valorum_documents`, em vez de remover a promessa de privacidade.
- **Escopo autorizado agora:** implementação e testes na cópia de trabalho local `C:\Users\User\Documents\VALORUM\valorum-app`, em branch própria. **Não** autoriza deploy, alteração no Supabase de produção nem o portão F02→F03 (`A-0002` continua aguardando o humano no terminal).
- **Desenho (Diretoria):** chave de dados aleatória por usuário (AES-256-GCM); chave guardada no `user_metadata` do Supabase Auth somente cifrada (pela senha via PBKDF2 600 mil iterações e por um código de recuperação); cada documento cifrado com AAD ligada a usuário/tipo/mês; leitura de registros antigos em texto claro e regravação cifrada.
- **Consequência aceita:** quem perder a senha **e** o código de recuperação perde os dados da nuvem; nem a Valorum consegue recuperar. Precisa ser dito claramente ao cliente.
- **Bloqueio de lançamento:** a versão web em produção (25/10) e o app mobile 1.3.0 não leem dados cifrados; a ativação exige substituir as duas versões ao mesmo tempo.
## D-010 — Novo produto como foco; Valorum em trilha separada
- **Data:** 2026-12-19 · **Status:** APROVADA (direção) · **Decidido por:** humano (no chat: "Quero que faça com um novo produto, a Valorum vamos fazer a parte. Quero que visite a biblioteca de anúncios e veja quais são os produtos de low ticket que estão performando e me traga")
- **Escolha:** a operação passa a buscar um novo produto digital low ticket, com base no que está rodando na biblioteca de anúncios. O Valorum (`PRODUTO_001_valorum`) segue à parte: `T-0011` (criptografia) termina a rodada em curso; `A-0002` continua parado aguardando o humano.
- **Autorizado agora:** pesquisa e análise (sem gasto, sem anúncio, sem conta nova).
- **Ainda exige aprovação humana:** abrir o novo produto (`novo-produto`). Como o Valorum ainda está ativo, a regra WIP = 1 exige `--permitir-paralelo <A-xxxx>` ou pausar o Valorum formalmente — decisão a apresentar junto com o ranking.
- **Consulta à biblioteca de anúncios:** é pesquisa de mercado (Departamento de Pesquisa), não trabalho de tráfego pago; os agentes de paid-media seguem em stand-by.

## D-011 — Foco no Valorum; produto novo adiado
- **Data:** 2026-12-19 · **Decidido por:** humano ("Seguir com as configurações da Valorum, não do produto novo").
- **Decisão:** a operação concentra o trabalho no PRODUTO_001_valorum (T-0013 a T-0016). A T-0012 foi concluída e o Top 3 (CPA ANBIMA, ar-condicionado, pack contador) fica arquivado em `DEPARTAMENTOS/PESQUISA/BIBLIOTECA_DE_ANUNCIOS_2026-12-19.md`, sem abrir produto novo.
- **Altera:** D-010, que punha o produto novo como foco. Ela não é apagada; vale esta.
- **Continua valendo:** WIP = 1, A-0002 pendente (F02 → F03 do Valorum), nenhum deploy.

## D-012 — Valorum: publicar a nova versão com criptografia
- **Data:** 2026-12-21 · **Status:** APROVADA no chat · **Decidido por:** humano, respondendo às três perguntas da Diretoria:
  - Regra da criptografia (quem perder a senha **e** o código de recuperação perde os dados): "Sim".
  - Publicar a nova versão: "Autorizado".
  - Site atual e app 1.3.0 saem do ar junto com a publicação: "Ok".
- **O que se publica:** branch `candidata`, commit `ba97dd5`, pacote `C:\Users\User\Documents\VALORUM\publicar\valorum-ba97dd5`, no projeto Vercel `valorum-dash` (www.valorumdash.com.br). Banco, funções e configurações do Supabase não mudam.
- **Registro exigido pelas regras:** pedido `A-0005`, registrado pelo humano no terminal dele. A publicação é feita pelo humano (`09_LANCAMENTO/publicar.cmd`), porque exige o login dele na Vercel.
- **Condições antes de publicar:** (1) teste de migração com uma 2ª conta de teste com dados do site atual, sem falha; (2) cópia das tabelas valorum_documents e valorum_profiles exportada em CSV pelo humano (o plano do Supabase não tem backup).
- **Site atual:** é substituído na mesma publicação. Quem usa o site recebe a versão nova ao recarregar (testado com o service worker do site no ar). **App 1.3.0:** não há APK/AAB/IPA gerado nem publicado (MOBILE_README); não há loja da qual retirar.
- **Volta atrás:** a Vercel permite voltar à publicação anterior, mas contas já migradas não abrem no site antigo. Voltar só serve se ninguém tiver entrado na versão nova.
- **Continua pendente:** A-0002 (F02 → F03 da assinatura), página de vendas (T-0019) e a função `valorum-b3` do servidor, que respondeu 503 no teste.

## D-013 — Valorum: publicar o site completo sem endereço e sem termos de uso, por enquanto
- **Data:** 2026-12-21 · **Decidido por:** humano ("Publica sem eles por enquanto, como o projeto ainda está em desenvolvimento estou fazendo esses processos legais").
- **Contexto:** a página de vendas tinha três pendências legais marcadas (T-0019, bloqueante 5). O humano informou nome empresarial (68.288.824 VALORUM DASH), CNPJ (68.288.824/0001-42), e-mail (valorumdash@gmail.com) e uma política de privacidade temporária, e decidiu publicar sem o **endereço do fornecedor** e sem os **termos de uso** até concluir os processos legais.
- **Alerta registrado:** o Decreto 7.962/2013 pede endereço físico em páginas de venda pela internet; a página hoje não vende (preço não definido, acesso por convite). A decisão jurídica é do humano; a Diretoria não emite parecer jurídico.
- **O que se publica:** o pacote `C:\Users\User\Documents\VALORUM\publicar\site-a914ea0-v3` (página de vendas em /, app em /login, política em /privacidade), pedido `A-0006`. Substitui o pacote só do app (`A-0005`) como opção padrão de `publicar.cmd`; as condições de D-012 (teste de migração e cópia CSV) continuam valendo.
- **Continua pendente:** endereço, termos de uso, revisão da política com advogado (citar a criptografia de ponta a ponta da nova versão e os serviços Google Fonts e cdnjs), advogado (CVM), INPI e autoria do emblema.
- **Execução de D-012 e D-013 (2026-12-22 01:31 UTC):** o humano registrou A-0006 e publicou o pacote `site-a914ea0-v3` com `publicar.cmd`. Conferido no ar pela Diretoria (leitura, sem login): / = página de vendas, /login = app novo (assets/index-BJFW5K7L.js), /privacidade = política, endereço desconhecido = 404, regras de segurança por página ativas. Registro: `PRODUTOS/PRODUTO_001_valorum/09_LANCAMENTO/PUBLICACAO.md`. A-0005 (só o app) não foi usado.

## D-014 — Abrir o PRODUTO_002 em paralelo ao Valorum
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (`A-0015`, no terminal)
- **Escolha:** abrir o kit editável da primeira reunião de pais 2027 (educação infantil), low ticket, em paralelo ao `PRODUTO_001_valorum`, que segue ativo e sem alteração.
- **Motivo:** o humano quer um produto mais simples que o Valorum e o Fluxo Real para começar a vender.
- **Altera:** D-011 (produto novo adiado). Ela não é apagada.
- **Não autoriza:** publicar, gastar, anunciar nem criar contas. O portão F02 → F03 continua exigindo decisão do humano.

## D-015 — Trocar o kit de professoras por uma planilha de dívidas ligada ao Valorum
- **Data:** 2026-12-23 · **Status:** APROVADA (direção) · **Decidido por:** humano (no chat: "pode trocar de produto, vamos focar em algum produto de finanças que possa ser renda extra ou dívidas, a planilha pode ser uma isca para topo de funil [...] Coloque um preço de R$ 19,90")
- **Escolha:** descartar o `PRODUTO_002`. Novo produto: planilha para organizar e quitar dívidas, a R$ 19,90, com captura de nome e e-mail e uso posterior da lista para divulgar o Valorum.
- **Escolha da Diretoria entre dívidas e renda extra:** dívidas, por combinar com o Valorum e não depender de promessa de ganho.
- **Condição:** divulgar o Valorum para a lista exige consentimento separado e opcional (LGPD), a confirmar pelo Revisor de Conformidade BR.
- **Falta:** aprovação formal `A-0016` para abrir o produto (regra de um produto ativo).

## D-016 — Preço da planilha de dívidas
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "pode ser R$ 19,90 com cupom, sem cupom R$ 29,90")
- **Escolha:** R$ 29,90 sem cupom e R$ 19,90 com cupom de cadastro. Substitui o preço único de R$ 19,90 da D-015 e a sugestão de R$ 14,90, não adotada.
- **Condição:** o preço de R$ 29,90 deve estar realmente à venda para todos.

## D-017 — Planilha de dívidas: venda no CPF e nome mais simples
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "O nome do produto precisa ser algo mais simples e fácil de lembrar, e vai ser no CPF")
- **Escolha:** vender como pessoa física. O nome "Planilha para organizar dívidas e planejar pagamentos" não foi aceito; nome curto a escolher pelo humano.
- **Consequência:** os textos da T-0039 citam o CNPJ da Valorum e precisam ser ajustados (vendedor e responsável pelos dados), sem misturar o vendedor da planilha com a empresa do Valorum.
- **Falta:** o humano confirmar ciência dos dados pessoais exibidos na página e conferir impostos com contador.

## D-018 — Nome "Cabe no Mês" e venda pelo CNPJ da Valorum
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "Cabe no mês, mas não quero que minhas informações de vendedor apareçam, Coloque o CNPJ mas sem colocar nome")
- **Escolha:** produto "Cabe no Mês"; vendedor 68.288.824 VALORUM DASH, CNPJ 68.288.824/0001-42. Substitui a venda por CPF da D-017.
- **Aplicação:** nenhum material mostra nome de pessoa física, CPF ou dado pessoal do humano. A identificação exigida por lei (Decreto 7.962/2013, art. 2º) usa só dados da empresa: nome empresarial, CNPJ, e-mail e endereço.
- **Aberto, bloqueia a publicação:** endereço a informar; contador confirmar se o CNPJ cobre a venda de planilhas; consulta do nome no INPI.

## D-019 — Descartar o PRODUTO_003 (Cabe no Mês)
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "Cancele a produção da planilha, mudei de ideia, pois se já tenho o dashboard a planilha não vai ser necessária")
- **Escolha:** parar a produção da planilha. O foco volta a ser só o Valorum.
- **Preservado:** pesquisa, brief, oferta, arquivos da F04 (planilhas, guia, prévias) e a referência da palestra de funil simples, que podem servir à página e aos criativos do Valorum.
- **Efeitos:** D-015 a D-018 deixam de valer na prática (eram só da planilha). T-0041 fica em EM_REVISAO, sem revisor convocado. O motor não tem estado "cancelado"; o descarte fica no STATUS, no HISTORICO e aqui. As aprovações A-0016 e as anteriores não são reaproveitadas para outro produto.

## D-020 — Preço e teste da assinatura do Valorum
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "Plano B com anual de R$ 99,90 e teste de 7 dias e mensal R$ 19,90")
- **Escolha:** mensal R$ 19,90 ou anual R$ 99,90 à vista; teste grátis de 7 dias sem cartão. Substitui a recomendação de anual a R$ 119,90 da T-0034.
- **Em aberto:** regra do anual cancelado e condição para usuários por convite. Publicar preço e criar conta na plataforma exigem aprovação própria.

## D-021 — Regras finais da oferta do Valorum
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "1. A  2. B (3 meses grátis, deve ser enviado um email falando da carencia e da cobrança posteriormente, somente para cadastros ativos) 3. Vercel e Supabase uso o plano free e o Dominio ja está pago")
- **Anual cancelado:** acesso até o fim do período, sem devolução proporcional; arrependimento de 7 dias mantido. Redação para o advogado.
- **Usuários por convite:** 3 meses sem cobrança, só para cadastros ativos, com e-mail de aviso. O envio exige aprovação própria.
- **Custos:** Vercel e Supabase gratuitos, domínio pago. Falta confirmar se o uso comercial cabe nos planos gratuitos.

## D-022 — Plataforma Asaas e regra dos convidados
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "Asaas, todos os cadastros atuais, a partir de quando ligar a cobrança")
- **Escolha:** plataforma de cobrança Asaas. Substitui o "somente cadastros ativos" da D-021. Os 3 meses sem cobrança valem para todos os cadastros que existirem quando a cobrança for ligada e contam a partir desse dia.
- **Não autoriza:** criar a conta na Asaas, ligar a cobrança nem enviar e-mails. Cada um tem pedido próprio.

## D-023 — Sem plano, primeira cobrança, lista e renovação
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "1: Consegue acessar somente funções basicas de entrada e saída, o restante fica bloqueado 2: Cai na hora 3: Todos os cadastros 4: Sim")
- **Sem plano depois do teste ou dos 3 meses:** a pessoa só lança entradas e saídas; o restante fica bloqueado. A Diretoria manteve ver e exportar os próprios dados (regra L7 da revisão dos Termos), para ninguém perder acesso ao que já registrou.
- **Primeira cobrança:** no momento da assinatura, mesmo durante os 3 meses. Quem assina antes deixa de usar o restante do período grátis, e os e-mails e o checkout precisam dizer isso.
- **Lista dos 3 meses:** todos os cadastros, inclusive os que aguardam aprovação de acesso.
- **Renovação:** automática no mensal e no anual, com aviso antes de cada cobrança.

## D-024 — Pendentes de acesso, guarda dos dados, desistência e teste
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "Aprovados no dia, enquanto existir, fica sem plano, sim, aceito", respondendo aos itens 1 a 5)
- **Pedidos de acesso pendentes:** aprovados todos no dia em que a cobrança for ligada.
- **Dados de quem fica sem plano:** a pessoa continua vendo e exportando os dados, guardados enquanto a conta existir (confirma o acréscimo da Diretoria na D-023). A compatibilidade com a LGPD (arts. 15 e 16) fica para o advogado.
- **Assinou durante os 3 meses e desistiu em 7 dias:** recebe a devolução e fica sem plano, no modo básico. Não volta aos 3 meses.
- **Teste de 7 dias:** quem assina durante o teste paga na hora e perde os dias restantes.
- **Aprovação condicionada:** o humano aceita que os textos (e-mails e Termos) sejam aprovados com a condição de o advogado validar os pontos jurídicos antes de qualquer envio ou publicação. Não autoriza enviar nem publicar.
- **Ainda em aberto (T-0043):** tolerância após falha de pagamento, antecedência do aviso do mensal, consolidado e importação no modo básico, isenção da conta de administrador.

## D-025 — Cópia de segurança no GitHub privado
- **Data:** 2026-12-23 · **Status:** APROVADA · **Decidido por:** humano (no chat: "GitHub privado, deixe em estado atualizado lá")
- **Motivo:** a auditoria de 23/12 encontrou nenhum repositório com cópia fora do computador.
- **O que vai:**
  - o repositório da operação vai para `valorum-operacao`;
  - o código do app (`C:\Users\User\Documents\VALORUM\valorum-app`, todas as branches) vai para `valorum-app`;
  - os dois repositórios são privados.
- **O que não vai:**
  - o docx dos Termos do humano, fora do git de propósito;
  - os vídeos;
  - os pacotes de `publicar\`;
  - a pasta do Instagram.
- **Como:** o humano cria os dois repositórios no github.com e roda `OPERACAO\backup-github.ps1 -Usuario <usuário>` no PowerShell dele sempre que quiser atualizar. A Diretoria não faz o envio, porque ele é bloqueado para ela. Ao fim de cada sessão com mudanças, ela lembra o humano de rodar o script.
- **Conferido antes:**
  - nenhuma senha ou chave nos arquivos versionados, só menções em documentos;
  - nenhum arquivo acima de 20 MB.
  - Os repositórios têm dados da empresa (CNPJ, e-mail), por isso precisam ser privados.
- **Numeração:** as 4 respostas pendentes da cobrança passam a ser a D-026.

## D-027 — Modo da aba Empresarial (28/12/2026)
- **Decisão do humano:** "Ao cadastrar abrir no modo simples, se a pessoa escolher o modo avançado fica salvo, mas podendo alternar nos modos a qualquer momento".
- **Efeito:** a aba Empresarial abre no modo simples. A escolha do modo avançado fica gravada no aparelho, e o botão de alternar continua disponível. É o comportamento atual do branch `empresarial-simples` (T-0051/T-0052), então o código não muda.
- (O número D-026 está reservado para as 4 respostas pendentes da cobrança.)

## D-028 — Planos Pessoal e Empresarial, preços e regra de acesso (28/12/2026)
- **Data:** 2026-12-28 · **Status:** APROVADA para construir (não para publicar) · **Decidido por:** humano (no chat, prompt "Planos, Entitlements & Polimento de Produto" e respostas às perguntas da Diretoria)
- **Planos e preços por mês (mensal | semestral | anual):**
  - Pessoal: Essencial R$ 29 | 26 | 23; Patrimônio Pro R$ 49 | 43 | 39; Private R$ 89 | 79 | 69.
  - Empresarial (inclui o Pessoal): Business R$ 97 | 87 | 77; Corporate R$ 167 | 147 | 129; Enterprise R$ 297 | 267 | 237.
- **Substitui** os preços da D-020 (R$ 19,90 mensal e R$ 99,90 anual) e acrescenta o ciclo semestral. As outras regras da oferta (D-020 a D-024: teste, 3 meses dos convidados, anual cancelado, sem plano) continuam valendo até nova decisão.
- **Recursos que o app ainda não tem** aparecem na página com a etiqueta "Em breve", separados do que já funciona (resposta do humano). Nesta rodada a Diretoria constrói a importação CSV/OFX e a exportação.
- **Regra de acesso:** plano Pessoal libera só o Pessoal; plano Empresarial libera os dois. O código fica pronto e desligado até a cobrança ser ligada (resposta do humano: "Só quando a cobrança ligar").
- **Ajustes da Diretoria:** "Mais escolhido" virou "Recomendado", porque ainda não há clientes que provem a frase. As contagens da imagem de referência (11K+, 78K+) não entram.
- **Não autoriza:** publicar a página, os preços ou o app novo, nem ligar a cobrança. Cada um tem pedido próprio. "Cancele quando quiser" e os preços passam pelo Revisor de Conformidade antes do pedido.

## D-029 — Ajustes da página de Planos depois do parecer de conformidade (28/12/2026)
- **Data:** 2026-12-28 · **Status:** APROVADA para construir (não para publicar) · **Decidido por:** humano (no chat, respondendo às 4 perguntas da Diretoria sobre o parecer da T-0057)
- **Semestral:** mesma regra do anual. Renova sozinho com aviso antes da cobrança; quem cancela fica com acesso até o fim dos 6 meses, sem devolução proporcional; desistência em 7 dias com devolução total. Completa a D-021 e a D-023.
- **Enterprise e Private:** aparecem como "Em breve", sem preço, com o botão "Avise-me" (abre o e-mail), até os diferenciais existirem. Os preços da D-028 ficam guardados para quando isso acontecer.
- **Planejador de renda e aportes:** sai como diferencial pago até o parecer do advogado (risco CVM, linha 3 do mapa de afirmações).
- **Ambiente Pessoal nos planos Empresariais:** nível Patrimônio Pro.
- **Ajustes da Diretoria pelo parecer:** selo "Sem fidelidade" no lugar de "Cancele quando quiser"; preço do mensal em texto comum, sem riscado; valor cobrado de uma vez visível; "valores podem mudar até a abertura"; "Histórico de alterações" no lugar de "Histórico auditável".
- **Continua pendente para publicar:** endereço físico e link dos Termos no rodapé (Decreto 7.962) e parecer do advogado sobre a redação do cancelamento. A página só pode ir ao ar junto com o app novo (importação e exportação).
