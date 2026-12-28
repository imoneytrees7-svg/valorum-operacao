# Mapa de afirmações da landing page da Valorum
- Produto: PRODUTO_001_valorum · Fase: — · Tarefa: T-0019
- Autor: Designer de UI · Data: 2026-12-21 · Versão: v2 (rodada 2, correções C1 a C4)
- Página: `06_MARKETING/landing/index.html` (versão pública proposta, ainda **não publicada**)

> Toda afirmação da página entra aqui. Sem linha neste mapa, a afirmação não pode ser publicada.
> Este é o arquivo oficial, no caminho exigido pelas Regras §1 e pela F06 do `ops.mjs`. Em `08_QUALIDADE/` há só uma nota que aponta para cá.

## Como ler
- **Site no ar:** [DADO OBSERVADO] em 2026-12-21, `https://www.valorumdash.com.br` serve o arquivo `index-CKHwEiBq.js`, o mesmo nome da cópia em `referencia-producao/`. As colunas abaixo citam esse arquivo como **bundle**. A leitura foi por busca de texto e código, sem entrar no app.
- **Versão nova:** branch `integracao` (9793d8a), testada com 135/135, **não lançada** (`INTEGRACAO.md`).
- **OK:** vale no site no ar. **OK, revisar no lançamento:** vale hoje, mas muda com a versão nova. **PENDENTE:** depende do humano ou de advogado.

## Afirmações sobre o que a Valorum é
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| 1 | App de controle financeiro e patrimonial pessoal, visual e sem planilha | Hero, Sobre, meta description | ANALISE_VALORUM §1; BASE_TECNICA §4.1 | Sim | Sim | OK |
| 2 | Não é banco nem instituição financeira, não guarda nem movimenta dinheiro, não emite cartão, não faz transações | Sobre, pergunta 1, rodapé | ANALISE §1; bundle (cartão: "Dados de controle informados por você"; planejador: "Não registra compras ou movimentações reais") | Sim | Sim | OK |
| 3 | Não administra recursos nem faz recomendação de investimento | Sobre, pergunta 2, rodapé | A favor, no bundle: "O simulador não escolhe investimentos nem promete rentabilidade." **Pontos que pesam contra, no bundle:** para cada ação ou FII cadastrado, o planejador mostra "Quantidade a comprar", "Custo" e "Preço de referência por DY". Ele divide o caixa igualmente entre os ativos e já vem com campos preenchidos (DY mínimo de 8%, por exemplo). A auditoria por regras compara a sobra do mês com uma meta de aporte de 35% da renda | Sim | Sim (`Planner.tsx`) | **PENDENTE de advogado para publicação** (enquadramento na CVM). O texto é proposta |
| 4 | O planejador é uma simulação com os números que você informa; não prevê nem garante resultado | Pergunta 2, item 02 | Bundle: "Simulação independente. Não registra compras ou movimentações reais." Os mesmos pontos da linha 3 se aplicam: quantidade a comprar, custo, preço de referência por DY e valores iniciais já preenchidos | Sim | Sim (PARIDADE_B item 12) | **PENDENTE de advogado para publicação** |
| 5 | Não pede a senha do banco; nada é puxado da conta bancária; você registra seus lançamentos, sem conectar conta bancária | Sobre, Privacidade, item 02, pergunta 3 | BASE_TECNICA §3 (entradas por formulário e backup, sem integração bancária). **Exceção que não é bancária:** ao cadastrar ação ou FII com internet, o app envia o código e a classe do ativo à função `valorum-b3` e recebe a última data-com. Por isso saiu "tudo à mão" | Sim | Sim (`b3.ts`). Sem a função no servidor, a consulta falha e o resto funciona | OK. A consulta à B3 precisa constar na Política de privacidade |

## Acesso e preço
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| 6 | Acesso individual, por convite; cada pedido é analisado antes da liberação | Hero, Privacidade, pergunta 5 | ANALISE §1; bundle (`valorum_access_requests`, "Pedido enviado. Aguarde a confirmação.") | Sim | Sim | OK. Rever se a liberação automática for adotada (parecer T-0017, item 13) |
| 7 | Para pedir: "Solicitar convite", cadastro, confirmação do e-mail, entrar, "Solicitar acesso" | Etapas 1 e 2, pergunta 5, rodapé | Bundle: "Cadastrar e confirmar e-mail"; "Depois entre e clique em Solicitar acesso." | Sim | Sim (`AccessGate.tsx`) | OK |
| 8 | Depois de aprovado, você escolhe o nome de usuário | Etapa 2 | Bundle: "Escolha seu nome de usuário". A senha é criada no cadastro, e a v2 dizia o contrário | Sim | Sim | OK |
| 9 | Conta liberada com e-mail confirmado | Privacidade | BASE_TECNICA §3.3 item 5 | Sim | Sim | OK |
| 10 | O preço ainda não foi definido; pedir convite não gera cobrança | Pergunta 6 | ANALISE §1 (não há cobrança); A-0002 sem decisão | Sim | Sim | OK. Rever quando houver preço |

## Funcionalidades
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| 11 | Receitas, custos fixos, custos variáveis e compras parceladas, com previsto e real | Item 01 | BASE_TECNICA §4.1; bundle ("Custo variável", "Custo fixo", colunas "Previsto", "Real" e "Pago") | Sim | Sim | OK |
| 12 | 12 meses na mesma visão: o consolidado reúne renda, gastos, patrimônio e saldo de cada mês em uma tabela | Sobre, Benefícios 1, etapa 3 | Bundle, função `Fw` ("Consolidado dos meses", tabela "Evolução Mensal") | Sim | Sim (`DashboardAnual.tsx`) | OK |
| 13 | Ações, FIIs e renda fixa, evolução patrimonial, proventos, simulador de renda e aportes | Item 02, hero, rodapé | Bundle ("Evolução patrimonial registrada", "Proventos e alertas", "Planejador de renda e aportes") | Sim | Sim (PARIDADE_B, 18 itens feitos) | OK. **Condição:** não trocar o site no ar por uma versão sem este módulo enquanto a página estiver publicada |
| 14 | Cadastro de cartões, compras parceladas e parcelas nos meses seguintes. Em Benefícios 2: "Informe o número de parcelas e o valor de cada uma" e "Veja quanto já está comprometido antes de o mês chegar" | Item 03, Benefícios 2, hero, rodapé | Bundle ("Registrar compra no cartão", "Parcelas restantes, incluindo este mês", "Valor da parcela mensal (R$)"); PARIDADE_C itens 10, 12 e 14 | Sim | Sim (PARIDADE_C, 16 itens feitos) | OK, com a mesma condição do 13. **Conferir o defeito F3 no site no ar antes de divulgar:** parcela sem cartão que nasce paga contradiz "quanto já está comprometido" |
| 15 | O app pede só os quatro últimos dígitos do cartão | Benefícios 2 | Bundle: "Somente os quatro últimos dígitos são armazenados."; PARIDADE_C itens 2 e 7 | Sim | Sim | OK |
| 16 | Projeção mês a mês com o cenário que você define | Item 04 | Bundle: "Projeção mensal • seu cenário" | Sim | Sim (`FinancialForecast.tsx`) | OK |
| 17 | Checklist do mês com três perguntas de hábito | Item 04 e mockup | Bundle, bloco "Regras de Ouro Comportamentais". O mockup usa as três perguntas reais | Sim | Sim (`Checklist.tsx`) | OK |
| 18 | Lançamento com valor, descrição, data e categoria; o app faz as contas | Benefícios 1 | Bundle, formulário "Registrar despesa" | Sim | Sim | OK |
| 19 | Gráficos prontos: distribuição da renda e sobra do mês | Benefícios 1 | Bundle ("Distribuição da renda mensal", "Sobra do mês") | Sim | Sim | OK |
| 34 | Quatro módulos sobre a mesma base de meses | Funcionalidades | Bundle: "Uma carteira, a mesma base do seu consolidado mensal."; investimentos e cartões ficam no documento do mês (PARIDADE_B e PARIDADE_C, "Compatibilidade de dados") | Sim | Sim | OK |
| 20 | Esconder os totais com um toque; campos de edição continuam visíveis | Benefícios 3 | Bundle ("Ocultar valores"); PARIDADE_A item 4 (limitação M1) | Sim | Sim | OK |

## Funcionamento offline, nuvem e segurança
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| 21 | Funciona sem internet depois do primeiro acesso no aparelho | Sobre, Privacidade, pergunta 4 | Bundle: "Disponível após o primeiro login neste dispositivo."; `sw.js` do site no ar | Sim | Sim | OK |
| 22 | Se a conexão cair com o app aberto, as alterações são enviadas quando ela volta, com a sincronização automática ligada. Quem abriu pelo Acesso offline precisa entrar de novo com internet para sincronizar. A automática só envia depois que você entra com internet | Sobre, pergunta 4, Privacidade | BASE_TECNICA §3.3 item 10. Bundle: `persistSession:!1` e "Entre novamente com internet para sincronizar. Os dados locais estão preservados."; tela de acesso: "Entre com internet para sincronizar." | Sim | Sim (`supabaseClient.ts`, `AccessGate.tsx`) | OK, revisar no lançamento |
| 23 | A sincronização automática vem ligada e pode ser desligada | Privacidade, pergunta 7 | Bundle: `localStorage.getItem("valorum-auto-"+…)!=="false"` e a opção "Sincronização automática" | Sim | Sim (`useOffline.ts:14`) | OK |
| 24 | O que ainda não foi sincronizado existe só no aparelho; limpar o navegador apaga a cópia; exporte um backup antes | Privacidade, pergunta 4 | Bundle: "Exporte backups antes de limpar os dados do navegador ou trocar de dispositivo."; ANALISE §3 item 6; linha 22 | Sim | Sim | OK |
| 25 | "Cifrado no aparelho": cópia local cifrada, chave derivada da senha, AES-GCM de 256 bits, PBKDF2 com 600 mil iterações, chave só na memória | Sobre, Benefícios 3, Privacidade, pergunta 7 | Bundle (`AES-GCM`, `6e5`); BASE_TECNICA §3.3 item 7 | Sim | Sim | OK, revisar no lançamento. O número só aparece no corpo do texto, junto do limite da linha 26 |
| 26 | Hoje o cadastro aceita senhas de 6 a 8 caracteres, e uma senha curta reduz essa proteção. Use uma que você não usa em outros serviços | Privacidade, pergunta 7 | Bundle: "Crie uma senha (6 a 8 caracteres)" e "Use uma senha de 6 a 8 caracteres."; SEC-02; E2EE_SINCRONIZACAO §5.2 (ameaça 8) e §6.1 (nota N4). A redefinição por código aceita de 8 a 128, segundo o parecer | Sim | Sim (`passwordPolicy.ts`: 6 a 8) | OK. Mudar quando a SEC-02 for corrigida |
| 27 | A cópia sincronizada fica na nuvem vinculada à sua conta, e quem opera o serviço tem acesso técnico a ela. (Até 22/12/2026: "não tem criptografia de ponta a ponta", retirado porque deixou de ser verdade com a versão publicada em 22/12.) | Privacidade (lede e nota), pergunta 7 | BASE_TECNICA §3.4 (`valorum_documents.user_id`); E2EE_SINCRONIZACAO §5.2 ameaças 7 e 9 (lacuna I4: a senha que protege a chave passa pelo login; o código é entregue pelo servidor) | Não (versão de 25/10 saiu do ar em 22/12) | Sim: conteúdo cifrado, mas com caminho técnico até a chave (I4) | OK (correção mínima de 22/12, parecer do Revisor de Conformidade BR). A comunicação da criptografia na nuvem (§6.1) espera a SEC-02 |
| 27b | Guarde o código de recuperação que o app mostra no primeiro acesso à versão atual: se você perder a senha e também esse código, os dados da nuvem não poderão ser recuperados | Privacidade (nota), pergunta 7 | `KeyringPanel.tsx` (aviso do app); E2EE_SINCRONIZACAO §6.1 (frase permitida) | — | Sim | OK (aviso de limitação, 22/12; redação ajustada na rodada 2 do Revisor de Conformidade BR para não sugerir que a Valorum não consegue ler os dados, §6.2) |
| 28 | Backup exportado e importado com senha de 12 a 128 caracteres | Benefícios 3, Privacidade | Bundle: "Use uma senha de backup de 12 a 128 caracteres." Existe também a "Exportação legível (avançado)", com aviso próprio no app | Sim | Sim (`backupCrypto.ts`) | OK |

## Sobre a própria página
| # | Afirmação | Fonte | Status |
|---|---|---|---|
| 29 | Esta página não pede seu e-mail, não tem formulário nem ferramenta de análise | `index.html`: 0 `form`, 0 `input`, 0 `fetch`, 0 script de medição (busca em 2026-12-21) | OK. Rever se a hospedagem ligar alguma medição |
| 30 | Carrega Google Fonts e cdnjs, que recebem o IP de quem visita | Teste no Edge: `fonts.googleapis.com`, `fonts.gstatic.com` e `cdnjs.cloudflare.com` são os únicos hosts chamados | OK |
| 31 | Identificação do fornecedor, Termos de uso e Política de privacidade | Atualizado em 22/12/2026: identificação (nome empresarial, CNPJ, e-mail) e Política de privacidade (`/privacidade`) publicadas com A-0006. Endereço do fornecedor e Termos de uso ainda não existem; a página foi publicada sem eles por decisão do humano (D-013, 22/12/2026) | **PARCIAL.** Endereço e Termos de uso pendentes, a cargo do humano (D-013) |
| 32 | Valores fictícios dos mockups. Visão do mês: R$ 1.350, R$ 6.200, R$ 4.850, R$ 3.100. Patrimônio: R$ 84.200 e 48%/32%/20%. Cartões: R$ 1.180, parcelas 3/10 e 6/12. Lançamento: R$ 86,40. Distribuição da renda: 50%/28%/22%. Também contas, proventos, parcelas (3 de 10, 6 de 12, 4 de 4), datas e barras dos cards | Inventados para ilustrar e rotulados "Representação ilustrativa" ou "Exemplo ilustrativo". Os painéis são desenhos, não capturas | OK |
| 33 | "Assuma o controle do seu futuro patrimonial" | Frase aspiracional do pedido do humano. Aceita no parecer T-0017, item 16 | OK |

## Instagram (incluídas em 22/12/2026, parecer do Revisor de Conformidade BR na T-0028)
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| I1 | "Seu patrimônio à vista, mês a mês" | Bio, opção C | Título da página publicada; linhas 12 e 13 | Sim | Sim | OK. Frase aspiracional ligada a recurso existente |
| I2 | "O conteúdo deste perfil é educativo e não é recomendação de investimento" / "Aqui no perfil não fazemos recomendação de investimentos" | Fixado 1, carrossel do custo do mês, regras de interação | Estratégia §3 e §8: o perfil não trata de ativos | — | — | OK **só sobre o perfil**. Sobre o produto ("a Valorum não recomenda investimentos") continua proibido enquanto a linha 3 estiver pendente. O aviso não protege conteúdo que recomende (CVM, pesquisa F41/F42) |
| I3 | Telas reais do app com valores de exemplo: visão geral e consolidado, com o rótulo "Tela do app com valores de exemplo" | Fixado 1, carrossel Metas de 2027 | `instagram/telas/` (capturas com dados fictícios); imagens conferidas em 22/12/2026: sem meta de 35%, sem "Quantidade a comprar", sem planejador | — | Sim | OK. Qualquer outra tela (ex.: cartões) precisa de revisão própria antes do uso |
| I4 | "As dúvidas mais comuns viram post nas próximas semanas" | Story de 27/12/2026 (era 03/01, mudança de T-0031) | Compromisso editorial; calendário prevê 09/01 e 23/01 | — | — | OK. Cumprir no calendário |

## Página de Planos (incluídas em 28/12/2026, T-0057, parecer do Revisor de Conformidade BR)
Página `06_MARKETING/landing-v4/planos.html` + `planos.js`, **não publicada**. "App novo" = branch `empresarial-simples` (b844e1d), também não publicado.
| # | Afirmação | Onde | Fonte | Site no ar | App novo | Status |
|---|---|---|---|---|---|---|
| P1 | Preços por mês e totais do período (Essencial, Patrimônio Pro, Business, Corporate) e "Economize até N%" | Cartões, barra | D-028; desconto arredondado para baixo em `planos.js`; conferidos à mão pelo revisor | — | — | OK. Valores "previstos", podem mudar até a abertura |
| P2 | "Sem fidelidade"; renovação automática com aviso; cancelar a renovação sem multa; no semestral e no anual, acesso até o fim do período pago, sem devolução proporcional; desistência em 7 dias com todo o valor de volta | Selo e notas | D-021, D-023, D-029 (semestral igual ao anual); CDC art. 49 | — | — | PENDENTE de advogado (redação), antes de publicar |
| P3 | Private e Enterprise "Em breve", sem preço | Cartões | D-029 | — | — | OK. Itens "Em breve" não fazem parte do preço |
| P4 | Planos Empresariais incluem o ambiente Pessoal no nível Patrimônio Pro | Nota e cartões | D-029 | Sim (hoje todos veem tudo) | Sim | OK. Os níveis ainda não são separados no app (regra desligada) |
| P5 | Importação de extratos (CSV e OFX) | Essencial | `src/lib/extrato.ts`, `MesFerramentas.tsx` | **Não** | Sim | Só publicar a página junto com o app novo ou depois dele |
| P6 | Exportação do mês: planilha (CSV) e impressão ou PDF pelo navegador | Patrimônio Pro, Corporate | `src/lib/exportar.ts`; no app instalado a impressão não aparece | **Não** | Sim | Mesma condição da P5 |
| P7 | Modo simples e avançado, contas a pagar e receber, projeção 7/15/30, runway, CAC/LTV/ROAS, margem, simulador | Business, Corporate | `BizMonthView.tsx`, `bizModo.ts` | Sim | Sim | OK |
| P8 | Patrimônio, termômetro, auditoria e projeções com simulador | Patrimônio Pro | Seções do app | Sim | Sim | OK |
| P9 | "Recomendado" no plano do meio | Cartões | Opinião declarada da Valorum, sem dado de clientes | — | — | OK (parecer: aceitável) |
| P10 | "Não é banco nem instituição financeira, não administra recursos e não faz recomendação de investimento" | Notas | Mesma afirmação da linha 3 | Sim | Sim | Segue o status da linha 3 (PENDENTE de advogado) |
| P11 | O Planejador de renda e aportes **não** aparece como diferencial pago | — | D-029 (risco CVM, linha 3) | — | — | Só volta com parecer do advogado |

**Pendente antes de publicar a página (decisão do titular ou advogado):** endereço físico e link para os Termos de Uso no rodapé (Decreto 7.962/2013, art. 2º). A D-013 dispensou isso porque a página não vendia; agora há preços.

## Afirmações retiradas ou ajustadas
| Original (v2) | Motivo | Agora |
|---|---|---|
| "Na nova versão: sincronização com a nuvem criptografada de ponta a ponta" (e na pergunta 6) | Recurso não lançado e com lacuna I4 | Retirada. No lugar, a situação do site no ar (linha 27) |
| "Seus dados, sua chave"; "Privado por padrão" | Sugeriam que só o usuário lê os dados | "No seu aparelho, cifrado por senha"; "Cópia local cifrada com a sua senha" |
| "Saldo anterior transportado para o mês seguinte", no item Meses | O recurso é do módulo de investimentos | Retirada |
| "12 meses lado a lado" | O consolidado é uma tabela, com um mês por linha | "12 meses na mesma visão" |
| "Escolha seu nome de usuário e sua senha", na etapa 2 | A senha é criada no cadastro | Etapas reescritas conforme o app |
| "Com a sincronização automática ligada, as alterações são enviadas quando a conexão volta" (rodada 1) | Falso para quem abriu pelo Acesso offline (C1) | Linha 22 |
| Destaque "256 bits" (rodada 1) | O número descreve a cifra, não a proteção real com senha de 6 a 8 caracteres (C2) | "Cifrado no aparelho", com o limite da senha no texto |
| "Você registra tudo à mão" (rodada 1) | O app consulta a data-com na B3 (C4) | "Você registra seus lançamentos, sem conectar conta bancária" |
| "Você informa os dados", no item 02 (rodada 1) | Mesmo motivo | "Você informa quantidades e valores" |
| "Esconda os números da tela" | Os campos de edição continuam visíveis | Limitação dita no texto |
| Mockups: checklist, "Aporte em renda fixa · Previsto", "Tipo: Custo variável" e gráfico por moradia e mercado | Mostravam telas que o app não tem | Rótulos reais do app |

## Limitações
- O bundle é código compilado. A leitura confirma que textos e funções existem, não que cada fluxo funciona. Não entrei no app.
- **Ressalva da senha:** o cadastro, o convite e a troca de senha aceitam só de 6 a 8 caracteres (SEC-02), e a branch `integracao` mantém esse limite. Com uma senha assim, a proteção real fica muito abaixo de 256 bits. O número não pode voltar a ser destaque antes de a SEC-02 ser corrigida.
- **Defeitos conhecidos em cartões e parcelas (linha 14):** `TESTE_FUNCIONAL.md` achou na versão nova os defeitos F2 (compra em outro mês troca a lista de cartões), F3 (parcela sem cartão nasce paga) e F4 (cartões novos não aparecem em meses seguintes). `INTEGRACAO.md` diz que esses comportamentos vêm da produção, então [HIPÓTESE] também ocorrem no site no ar. Os recursos existem e a página não promete exatidão, mas o ideal é corrigir antes de divulgar.
- Este mapa não é parecer jurídico.

## Próximos passos
1. Nova revisão pelo Revisor de Conformidade BR (rodada 2).
2. Preencher a linha 31 com dados do humano e textos validados por advogado.
3. Levar as linhas 3 e 4 a um advogado antes de publicar.
4. No dia do lançamento da versão nova, rever as linhas 13, 14, 22, 25 e 27.
