# Integração do Valorum: e2ee-sync + paridade-a/b/c e correções menores (T-0021)

- **Executor:** Desenvolvedor Frontend. **Data:** 2026-12-20.
- **Worktree:** `C:\Users\User\Documents\VALORUM\worktrees\integracao`, branch `integracao`, criada a partir de `e2ee-sync` (df53bb0).
- **HEAD final:** `9793d8adc3be39c1e96bfdc3a61058e61c71a3b0` (9793d8a). `git status` limpo.
- Nenhuma branch de origem foi reescrita. Não houve rebase, push, deploy, instalação nem chamada ao Supabase ou a uma API real. O `node_modules` é uma junção e não foi commitado.

## Resumo
- Os três merges foram feitos na ordem pedida, cada um como commit de merge, sem squash. Todos os conflitos foram resolvidos mantendo os dois lados.
- O merge da paridade-a quebrou um teste da E2EE. A causa não estava no código do app e foi corrigida na forma de rodar o teste (detalhe abaixo).
- Correções: o IMPORTANTE da T-0015 (prazo de 10 s na consulta B3), os MENORES 1, 3, 7 e 8 da T-0015 e os três MENORES da T-0016. São 8 commits separados, 5 deles com teste novo.
- Os MENORES 4, 5 e 6 da T-0015 foram registrados em `PARIDADE_B.md` como comportamento herdado da produção, sem mudar o código.
- Os 4 defeitos de produto herdados da T-0016 não foram corrigidos. Estão listados abaixo como "propostos para decisão".
- Resultado final [RESULTADO COMPROVADO]: typecheck sem erro, `npm test` com 135/135 (118 + 17) e `npm run build` concluído. O bundle JS principal tem 655,15 kB.

## Merges e conflitos

| # | Merge | Commit | Conflito: arquivo | Como foi resolvido | typecheck | Testes |
|---|---|---|---|---|---|---|
| 1 | `paridade-a` (38c939d) | 0707323 | `scripts/test.mjs` | Ficam as suítes dos dois lados: `accessgate`, da E2EE, e `paridade`/`shell`, da paridade A. | ok | 93/93 + 12/12 |
| 2 | `paridade-b` (90e0588) | 235822d | `scripts/test.mjs` | Conflito trivial: a suíte `patrimonio` entra na lista. | ok | 105/105 + 15/15 |
| 3 | `paridade-c` (d1e7925) | c887280 | `scripts/test.mjs` | Entram as suítes `patrimonio` e `cards`. | ok | 115/115 + 17/17 |
| | | | `src/App.tsx` | `AVAILABLE_SECTIONS` passa a ter `investments` e `cards`, e `available` aceita todas as seções. Os ramos `view === "investments"` (Patrimônio) e `view === "cards"` (Cartões) ficam juntos. O `saveMonth` já tinha se mesclado sozinho com as duas validações (`validateCards` e `validatePortfolioData`). | | |
| | | | `src/offline/OfflinePanel.tsx` | A importação chama `validateBackupInvestments` e `validateBackupCards`. Depois, no passo 2, as duas foram para dentro de `importBackup`. | | |
| | | | `tests/shell.test.tsx` | A barra esperada fica Visão geral, Meses, Patrimônio, Cartões, Auditoria. A ordem foi conferida em `navigation.ts`. | | |

**Problema inesperado no merge 1 e como foi tratado.** A simulação anterior previa um merge limpo, mas houve 1 conflito em `scripts/test.mjs` e os 4 testes de `tests/accessgate.test.tsx` (T-0018) passaram a falhar. Na cópia intacta de `e2ee-sync`, os mesmos 4 testes passam; conferi isso numa cópia temporária, fora das worktrees.
- **Causa 1: ordem de carregamento no teste, não defeito do app.** O `Dialog` da paridade A importa `createPortal` de `react-dom` de forma estática. No bundle de teste do esbuild, com `packages: 'external'`, esse import externo sobe para o topo do arquivo, antes do código do teste que cria o JSDOM. Sem DOM no carregamento, o React não recebia os eventos de input, e o login era enviado com e-mail e senha vazios.
- **Correção da causa 1:** o `accessgate` passou a rodar no grupo com DOM pré-carregado (`--import ./tests/setup/dom.mjs`), o mesmo padrão do teste de casca. O teste continua criando o próprio JSDOM por cima, e nenhuma verificação foi removida.
- **Causa 2: casca nova.** A paridade A levou a barra de conta (`.account-bar`) para o cabeçalho do App (`.v-header`) e passou o painel "Dados e sincronização" para uma janela. A tela de reconciliação da E2EE agora aparece pelo botão "Revisar" do aviso no topo (`.v-warning`).
- **Correção da causa 2:** o teste foi ajustado a essa navegação e continua conferindo a saudação com o usuário, o botão "Sair e bloquear", a reconciliação, rev = known+1 e nada gravado antes da escolha.
- **Interferência entre os testes de casca de B e C** (mesmo cofre, em sequência): não apareceu. Os 17 testes do grupo DOM passam juntos, então não foi preciso isolar o estado.

## Correções

| Item | Arquivo:linha (depois da correção) | O que mudou | Teste | Commit |
|---|---|---|---|---|
| T-0015 IMPORTANTE: B3 sem prazo | `src/lib/b3.ts:34-38` (`timeoutMs`, `B3_TIMEOUT_MS = 10_000`), `:51-86` (`queryB3`) | Um `AbortController` próprio junta o sinal externo (desmontar o formulário) com um prazo de 10 s, que vale para a requisição e para a leitura do corpo. Quando o prazo estoura, a mensagem é "B3 indisponível no momento.". O `useB3` (`useB3.ts:22-31`) libera o `running` no `finally` e volta a aceitar renovações. Não usei `AbortSignal.any`, por compatibilidade com WebViews Android antigas. | `patrimonio.test.ts`, "cliente B3 (T-0021): conexão pendurada…": servidor falso que nunca responde, corpo pendurado e cancelamento externo (continua `AbortError`) | 6517f57 |
| T-0015 MENOR 1: resposta não-JSON mostra erro cru | `src/lib/b3.ts:69-77` | Um corpo que não é JSON (página de erro de proxy) ou o JSON `null` mostram "Resposta B3 inválida.". | `patrimonio.test.ts`, "cliente B3: contrato…": casos HTML e `null` | cc16fcf |
| T-0015 MENOR 3: venda total fracionária recusada | `src/lib/portfolio.ts:196` (`QUANTITY_EPSILON = 1e-9`), `:219-223` | Resíduos de até 1e-9 contam como zero e a posição é zerada. Vender além do saldo continua recusado. | `patrimonio.test.ts`, "venda total fracionária…": 0,3 vendido em 0,1 + 0,2 | 6a9587f |
| T-0015 MENOR 7: comentário errado | `src/lib/portfolio.ts:317` | O comentário agora diz que o caixa é dividido igualmente entre as posições de renda variável, e não entre as classes. | — (só comentário) | 717468d |
| T-0015 MENOR 8: sobra `--mobile-bottom` | `src/components/shell/shell.css:3` (linha removida) | A variável não tem mais uso. | — (build ok) | 16c7a7c |
| T-0016: `cardsForMonth` com valor que não é lista | `src/lib/cards.ts:74-84` | Quando `creditCards` não é lista, ou quando a lista de meses falta, a função devolve `[]`. | `cards.test.ts`, "cartões vigentes…": texto, objeto e `null` | 6ad957e |
| T-0016: validação do backup dentro de `importBackup` | `src/offline/store.ts:67-68` (`validateImport`, `importBackup`); `src/offline/OfflinePanel.tsx:41` | `validateImport` = `validateBackup` + `validateBackupInvestments` + `validateBackupCards`, chamada por `importBackup`. Isso cobre também a importação legada do admin (`AccountPanel.tsx:15`). O painel fica com uma só chamada antes da confirmação, e saíram 2 imports. | `core.test.ts`, "importBackup valida cartões e investimentos…": recusa sem gravar nada | ad06ba8 |
| T-0016: comentário desatualizado | `src/lib/installments.ts:20-27` | "never copy paid/actual amounts forward" foi trocado pelas três regras (sem cartão, com cartão, compra no cartão), incluindo o caso sem cartões cadastrados. | — (só comentário) | 9793d8a |
| T-0015 MENORES 4, 5 e 6 (herdados) | `OPERACAO/.../04_PRODUCAO/PARIDADE_B.md`, seção "Comportamentos herdados da produção" | Registrados como comportamento herdado, com evidência e correção possível. O código não mudou. | — | (documento da operação) |

## Defeitos herdados propostos para decisão (T-0016, não corrigidos)
Os quatro reproduzem a produção web 25/10. Corrigir qualquer um muda o comportamento da produção, por isso ficaram fora desta tarefa.

1. **Um `[]` gravado interrompe a herança dos cartões.**
   - **Onde:** `src/components/MonthView.tsx:93` (edição de Compras parceladas grava `creditCards: cards`) e `src/App.tsx:196`.
   - **Impacto:** quem não tem cartões e edita Compras parceladas grava `creditCards: []` naquele mês. Se depois cadastrar cartões num mês anterior, eles deixam de valer do mês editado em diante, porque `cardsForMonth` para no `[]`. Os cartões "somem" sem aviso.
   - **Correção sugerida:** gravar `creditCards` só quando a lista mudar de fato, ou quando o mês já tiver lista própria. Não gravar a lista herdada.
2. **O lançamento rápido sobrescreve os cartões de outro mês.**
   - **Onde:** `src/App.tsx:196` (`submitQuick` grava, no mês da data escolhida, os `cards` do mês de referência).
   - **Impacto:** uma compra no cartão com data em outro mês substitui a lista de cartões desse mês pela lista do mês de referência. Se a lista daquele mês for diferente (cartão pausado, limite, cartão novo), a alteração se perde.
   - **Correção sugerida:** usar `cardsForMonth(allMonths, target.month_key)` e gravar `creditCards` só se o mês de destino ainda não tiver lista e o cartão escolhido existir nela.
3. **Associar um cartão a uma cópia gerada não fica gravado e não avisa.**
   - **Onde:** `src/components/cards/CardsView.tsx:127` e `src/lib/cards.ts:109-111` (`associateInstallment`).
   - **Impacto:** a cópia mantém `installmentGenerated: true`. Na projeção seguinte, a cópia é regenerada a partir da âncora sem o cartão, e a compra volta para "sem cartão". A pessoa acha que associou e não recebe nenhum aviso.
   - **Correção sugerida:** ao associar uma cópia, associar a âncora da série. Outra opção é marcar a cópia como `installmentGenerated: false` (vira âncora). Nos dois casos, mostrar uma confirmação.
4. **Com `cards = []`, o seletor de cartão fica ativo.**
   - **Onde:** `src/components/MonthView.tsx:39` (`cards = []`, que é um valor verdadeiro) e `src/components/BudgetBlock.tsx:45,131`.
   - **Impacto:** `patchCardInstallment` vale também para quem não usa cartões. Um Real maior que zero numa compra parcelada marca `cardPurchase: true`, e esse Real passa a se repetir nos meses seguintes, o que muda o comportamento anterior da base para quem não tem cartão.
   - **Correção sugerida:** mostrar o seletor e aplicar `patchCardInstallment` só quando houver cartões (`cards.length > 0`), ou só quando a linha já tiver `cardId`. Incluir um teste com `cards=[]`.

## Resultados [RESULTADO COMPROVADO]
- `npm run typecheck`: sem erros.
- `npm test`: são dois grupos e nenhuma falha.
  - **Sem DOM:** 118/118 (core, accounts, installments, forecast, health, mobile, e2ee, paridade, patrimonio, cards).
  - **Com DOM pré-carregado:** 17/17 (shell, accessgate).
  - **Total:** 135/135.
- `npm run build`: concluído, incluindo `build-sw.mjs`.
  - `dist/index.html` 0,92 kB.
  - CSS 69,00 kB (gzip 14,21 kB).
  - JS principal `index-*.js` 655,15 kB (gzip 188,55 kB).
  - Mais 5 chunks `web-*.js`, de 0,36 a 8,67 kB.
  - O aviso do Vite de chunk acima de 500 kB continua; code splitting está fora do escopo.
- `git status`: limpo. HEAD `9793d8adc3be39c1e96bfdc3a61058e61c71a3b0`.

## Pendências
- **Função `valorum-b3` no servidor:** é preciso recuperar ou reescrever a Edge Function. Ela só existe no Supabase de produção, e o código é N/D. O contrato está em `PARIDADE_B.md`. Sem ela, o cadastro mostra "B3 indisponível no momento." (agora também depois de 10 s, se a conexão ficar pendurada) e o resto funciona. Fazer isso depende de acesso ao projeto e de aprovação humana para o deploy.
- **R1-R4 da E2EE:** continuam abertos, como registrado nos documentos da E2EE (`E2EE_SINCRONIZACAO.md`, `E2EE_RECONCILIACAO.md`). Esta tarefa não tratou desses riscos.
- **Verificação visual em navegador e celular:** a branch integrada não foi aberta em navegador real nem em Android/iOS, porque o login chamaria o Supabase de produção. Itens a conferir:
  - casca nova com Patrimônio e Cartões juntos;
  - aviso "Revisar" levando à reconciliação;
  - mensagens da B3.
- **UX da reconciliação na casca nova [HIPÓTESE]:** a tela de reconciliação só aparece depois do clique em "Revisar" no aviso do topo. Vale avaliar se ela deveria abrir sozinha quando houver `rollback`.
- **Decisão humana sobre os 4 defeitos herdados** listados acima.
- **Merge de `integracao` em `master`** e qualquer push: dependem de aprovação.
