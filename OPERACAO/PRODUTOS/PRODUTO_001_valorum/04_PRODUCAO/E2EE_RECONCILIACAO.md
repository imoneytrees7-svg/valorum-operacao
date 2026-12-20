# E2EE: menores M-A, M-B, M-C e reconciliação de mês dentro do app (T-0018)

- **Tarefa:** T-0018 · **Responsável:** Desenvolvedor Frontend · **Revisor previsto:** Engenheiro de Segurança · **Data:** 2026-12-19/20
- **Origem:** achados MENOR M-A, M-B e M-C do parecer de T-0013 e o desenho de reconciliação self-service recomendado pelo revisor no mesmo parecer.
- **Código:** `C:\Users\User\Documents\VALORUM\valorum-app`, branch `e2ee-sync`. Partiu de `833f73a`. Rodada 1: `0c0a26f` (3 commits, um por item). Rodada 2: `df53bb0` (I-1 e M-1). Não mexi na worktree `paridade-a` nem na pasta `Valorum-Mobile-Independente`.
- **Escopo:** só a cópia local. Não houve push, deploy, instalação nem chamada ao Supabase real. Os testes usam servidores falsos. **Esta tarefa não autoriza ativar a E2EE**: R1 a R4 de T-0011 continuam bloqueando o lançamento.

## Resumo

| Item | Problema | Mudança | Teste | Commit |
|---|---|---|---|---|
| M-A | "Tentar de novo" reaproveitava o `user` do login e podia gravar uma chave por cima da criada em outro aparelho | O `onRetry` relê o usuário com `supabase.auth.getUser()` e confere o id | [M-A] em `e2ee.test.ts` (com controle) e [M-C][M-A] em `accessgate.test.tsx` | `8de4450` |
| M-B + reconciliação | A reconciliação do N3 aceitava a nuvem sem marcar conflito e só existia pelo console | Tela no app. O padrão é manter a versão do aparelho (`rev = known+1`). Aceitar a nuvem exige digitar o mês, marca o conflito e só aceita a versão autenticada **do mês do aviso** (conferência do mês feita na rodada 2) | 6 testes [M-B] em `e2ee.test.ts`, 2 em `accessgate.test.tsx` e o [N3] adaptado | `8686717` |
| M-C | A ligação dos botões da tela de bloqueio não tinha teste de clique | Teste com jsdom (já instalado) que renderiza o `AccessGate` e o `App` reais e clica nos botões | 4 testes em `tests/accessgate.test.tsx` | `0c0a26f` |

## M-A. "Tentar de novo" relê o usuário

**Problema.** `AccessGate.tsx:53` (no HEAD `833f73a`) chamava `keyringStep(keyStep.user, …)` com o objeto lido no login. Imagine que outro aparelho criou o keyring enquanto a tela estava aberta e ainda não subiu nenhum documento. Nesse caso, `establishKeyring` decidia pelo `user_metadata` antigo, criava outra chave e a gravava por cima.

**Mudança.**
- `src/auth/keyringGate.ts` (arquivo novo):
  - `RETRY_USER_ERROR` (:7);
  - `readFreshUser` (:14): chama `getUser()` e recusa erro, usuário ausente ou id diferente;
  - `retryBlockedKeyStep` (:27): relê o usuário, refaz a etapa e libera o app se a chave ficar pronta;
  - `skipBlockedKeyStep` (:33).

  A lógica saiu do componente para poder ser testada.
- `src/auth/AccessGate.tsx:16` (import) e `:55`: `onRetry` usa `retryBlockedKeyStep(supabase, keyStep.profile.user_id, …)` e `onSkip` usa `skipBlockedKeyStep`.

**Teste.**
- `tests/e2ee.test.ts:595`, [M-A], com o servidor falso. A nuvem falha na listagem e a tela fica bloqueada. Outro aparelho cria a chave da conta.
  - *Controle:* com o usuário antigo, a etapa grava um keyring novo e substitui o do outro aparelho. Isso mostra que o teste distingue os dois casos.
  - *Correção:* `retryBlockedKeyStep` relê o usuário uma vez e libera o app. Nenhum keyring é gravado, a chave da conta continua a do outro aparelho e a DEK em memória confere com ela.
  - Usuário com outro id, `getUser` que lança erro e sessão com erro dão `RETRY_USER_ERROR`, e a etapa de chave não roda.
- `tests/accessgate.test.tsx:76` (pela interface, ver M-C).

**Commit:** `8de4450`.

## M-B. Reconciliação de mês dentro do app (padrão: manter a versão do aparelho)

**Problema.** `reconcileMonthRevision` (`sync.ts:61-64` em `833f73a`) esquecia a revisão vista e deixava a sincronização seguinte trocar o valor local pela versão da nuvem, sem conflito e sem confirmação. Ela só era usada pelo console, que não existe no mobile.

**Mudança.**
- `src/offline/sync.ts`
  - :59 `RevisionRollback` ganhou `remoteUpdatedAt`. É a data informada pelo servidor, que a criptografia não autentica. A mensagem agora remete à tela, não mais ao suporte, e mantém "versão mais antiga… revisão X… já viu a Y… nada foi sobrescrito".
  - :48 a recusa passa `r.updated_at` ao erro.
  - :29 e :44 `acceptOlder`, uso interno de `request` (:115) e `openPayload`. Aceita **uma** revisão menor de **um** mês, e só se for exatamente a exibida na tela. Se não for, dá `RECONCILE_CHANGED`. Essa revisão não entra em `seenNow`.
  - :64 a :66 textos `RECONCILE_CONFIRM_ERROR`, `RECONCILE_CHANGED` e `KEEP_WITHOUT_LOCAL`.
  - :67 `withSyncLock` usa o mesmo lock da sincronização (`valorum-sync-<id>`). :71 `assertStillKnown` exige que a revisão vista ainda seja a do aviso.
  - **:79 `keepDeviceMonth` (opção padrão).** Roda `verifyAccountKey` (I1) e confere o estado. Depois faz PATCH da linha local com guarda de `updated_at` igual à da linha que gerou o aviso. `sealPayload` cifra com `rev = known+1`. Se a nuvem mudou, nada é gravado (`RECONCILE_CHANGED`). Em seguida chama `markSynced`. O rollback nunca é aceito.
  - **:99 `acceptCloudMonth`.** Exige `typedMonth.trim() === monthKey` antes de qualquer leitura (`RECONCILE_CONFIRM_ERROR`). Depois roda `verifyAccountKey`, confere o estado e faz o GET do mês com `acceptOlder`. A versão precisa decifrar e autenticar com a DEK da conta (`decryptDocument`), senão dá o erro "decifrar". Por fim chama `acceptCloudVersion`. Nada é gravado na nuvem.
  - :137 `bodyFor`: a montagem do corpo saiu de `syncOne` para ser reaproveitada, sem mudar o comportamento.
  - `reconcileMonthRevision` foi **removida**. O caminho silencioso deixou de existir.
- `src/offline/store.ts:32` `acceptCloudVersion`: faz tudo numa única gravação do cofre. Põe a versão local no histórico com o motivo "Conflito de revisão: versão da nuvem aceita (revisão X; este aparelho já tinha visto a Y)", mesmo sem diferença. Troca o mês (`dirty:false`) e grava `seen[mês] = rev` aceita.
- `src/offline/RevisionReconcile.tsx` (arquivo novo), `RevisionReconcilePrompt` (:14). A tela mostra:
  - tipo e mês, a revisão na nuvem, a revisão já vista neste aparelho, a data da versão da nuvem (com o aviso de que a criptografia não confere essa data) e a última alteração neste aparelho (:22);
  - primeiro botão: "Manter a versão deste aparelho (recomendado)" (:30);
  - "Aceitar a versão da nuvem" dentro de `<details>`, com o aviso de substituição e de desconfiar se alguém pedir. Há um campo "digite o mês". O botão (:36) só habilita com o mês certo, e a função confere de novo. Os erros aparecem em `role="alert"`.
- `src/offline/useOffline.ts`:
  - :11 estado `rollback`;
  - :23 um `RevisionRollback` vindo de `synchronize()` preenche `rollback` (outros erros o limpam) e :22 uma sincronização bem-sucedida também o limpa;
  - :53 `reconcile('keep' | 'cloud', mês)` chama a função, limpa o aviso e sincroniza de novo.
- `src/offline/OfflinePanel.tsx:44`: mostra a tela na área de sincronização e dá um aviso de sucesso. Por isso o erro da sincronização leva à tela sem depender de console.
- `E2EE_SINCRONIZACAO.md` §5.2, ameaça 3: trocado o procedimento do suporte pela tela, com referência a este documento.

**Testes** (`tests/e2ee.test.ts`, cenário: 2026-08 em `rev 2` com renda 2 neste aparelho, e a nuvem devolve `rev 1` com renda 9 cifrada com a chave da conta):
- :645 **Manter.** Um único PATCH com a guarda de `updated_at` da linha do aviso. O que foi gravado é cifrado (não aparece "renda" no envelope) e decifra como `rev 3` com renda 2. `seen` passa a 3, a entrada local fica com renda 2 e sem pendência, e o histórico não muda. A sincronização seguinte passa. Um novo rollback para `rev 1` continua sendo recusado (`known 3`).
- :665 **Manter com a nuvem alterada depois do aviso:** dá `RECONCILE_CHANGED`, e a nuvem e o aparelho ficam intactos (entradas, histórico e `seen`).
- :674 **Confirmação errada** (`''`, `2026-8`, `2026-09`, `08/2026`, `2026-08x`): dá `RECONCILE_CONFIRM_ERROR`, sem gravações e sem nenhuma mudança local. A sincronização continua recusando o rollback.
- :683 **Aceitar com o mês digitado** (`' 2026-08 '`): nenhuma gravação na nuvem. O mês passa a renda 9. O último item do histórico é a marca do conflito e guarda renda 2. `seen` fica em 1 para 2026-08 e em 2 para 2026-09. A sincronização seguinte passa.
- :696 **Aceitar só uma versão autêntica:** versão cifrada com outra chave e envelope adulterado dão erro "decifrar". Uma revisão diferente da exibida dá `RECONCILE_CHANGED`. Nos três casos nada muda.
- :714 **Tela (renderização estática):** mostra o mês, as duas revisões e as duas datas. "Manter" vem antes de "Aceitar", e "Aceitar" começa desabilitado.
- :563 **[N3] adaptado:** a mensagem agora indica "manter a versão deste aparelho", o erro traz `remoteUpdatedAt`, e o destravamento usa `acceptCloudMonth`.
- Pela interface (`tests/accessgate.test.tsx`):
  - :98 a sincronização real do `App`, com o fetch falso, lança `RevisionRollback`, a tela de reconciliação aparece, o clique em "Manter" grava `rev 3` e a tela fecha;
  - :118 confirmação errada deixa "Aceitar" desabilitado, o clique desabilitado não chama nada, o erro de "Manter" aparece em `role="alert"` e o mês certo habilita "Aceitar".

**Commit:** `8686717`.

## M-C. Teste de clique da tela de bloqueio no AccessGate

**Problema.** Os testes de interface só renderizavam estático (`renderToStaticMarkup`). A ligação de "Tentar de novo" e "Continuar sem sincronizar" no `AccessGate` não era testada.

**Mudança.**
- `tests/accessgate.test.tsx` (arquivo novo). Usa o `jsdom` 30.1.1, que já estava nas devDependencies e já era usado em `tests/ui.test.tsx`. **Nada foi instalado.** Renderiza o `AccessGate` e o `App` reais com `react-dom/client` e `act`. O cliente Supabase (Auth, perfil) e o `fetch` (`valorum_documents`, GET e PATCH com guarda) são falsos. O login é feito digitando e-mail e senha e clicando em "Entrar".
- `scripts/test.mjs`: inclui `accessgate` (`.tsx`) na lista do `npm test`. O `node --test` roda cada arquivo em processo próprio, então os globais do jsdom não afetam os outros testes.

**Teste.**
- :65 com documento cifrado na nuvem e conta sem chave, a tela de bloqueio aparece. O clique em **"Continuar sem sincronizar"** libera o app (barra "VALORUM · gate"), sem DEK em memória, sem gravar chave e sem enviar nada.
- :76 o primeiro clique em **"Tentar de novo"** relê o usuário (`getUser` +1) e continua bloqueado. Depois outro aparelho cria a chave e a nuvem fica vazia. O segundo clique relê de novo (+2), abre a chave existente e libera o app. Nenhuma chave é gravada, a tela do código não aparece e a cópia local é a chave do outro aparelho.

**Prova de que os testes de interface pegam regressões** [DADO OBSERVADO]. Fiz duas mudanças temporárias e restaurei com `git checkout`:
- `onRetry` antigo (`keyringStep(keyStep.user, …)`): o teste :76 falha (fica esperando o app; com o usuário antigo cria uma chave nova). O :98 também falha, porque usa a chave aberta no :76.
- `useOffline` sem `setRollback(e)`: só o :98 falha, porque a tela de reconciliação não aparece.

**Commit:** `0c0a26f`.

## Rodada 2: correções do parecer (I-1, M-1, M-2)

### I-1. A linha devolvida pelo servidor não era amarrada ao mês pedido

**Problema.** O filtro `month_key=eq.X` é só um pedido ao servidor, e o AAD autentica o mês **da linha**, não o mês **pedido**. Um servidor malicioso podia responder com a linha autêntica de outro mês:
- *PoC 1, "Aceitar":* o servidor devolve 2026-09 no lugar de 2026-08. A revisão vista de 2026-09 caía de 2 para 1, e uma edição pendente de 2026-09 ia para o histórico com um motivo enganoso.
- *PoC 2, "Manter":* a resposta do PATCH traz a linha de 2026-09. A entrada `months/2026-08` passava a guardar a linha de 2026-09, sem histórico, e a versão local de 2026-08 se perdia.

O mesmo padrão existia em `syncOne` e em `reencryptLegacy`.

**Mudança** (`src/offline/sync.ts`, commit `df53bb0`):
- :67 `wrongMonth`: texto do erro.
- :131 a :133, em `request()`: o mês esperado é o do filtro `month_key=eq.` ou, sem filtro, o mês gravado no POST. Um filtro de mês em outro formato é recusado. `acceptOlder` só vale se for o mês da própria consulta.
- :141 e :142, ainda em `request()`: toda linha de outro tipo (`kind`, quando vier) ou de outro mês é recusada **antes** de abrir, de lembrar revisões (`rememberSeen`) e de qualquer gravação local. Isso cobre `syncOne`, `reencryptLegacy`, "Manter" e "Aceitar".
- :92 `keepDeviceMonth` confere `saved[0].month_key === rb.monthKey` antes de `markSynced`.
- :111 `acceptCloudMonth` confere `rows[0].month_key === rb.monthKey` e passa a chave esperada.
- `src/offline/store.ts:37` `acceptCloudVersion(…, expectedKey)` recusa uma linha de outro mês sem gravar nada.

**Testes** (`tests/e2ee.test.ts`):
- :725 [I-1] PoC 1: "Aceitar" 2026-08 com resposta de 2026-09 dá erro "outro mês". `seen` de 2026-09 continua 2, o aparelho fica intacto (entradas, histórico e `seen`) e a edição pendente de 2026-09 (555) é preservada.
- :741 [I-1] PoC 2: "Manter" com resposta do PATCH de 2026-09 dá erro "outro mês". A entrada de 2026-08 continua com `month_key` 2026-08 e renda 2, e o aparelho fica intacto.
- :755 [I-1] `syncOne` com a consulta de 2026-04 respondida com 2026-05 dá erro "outro mês", sem gravação na nuvem e sem mudança local.

[DADO OBSERVADO] Escrevi os testes antes da correção e rodei com o `src` do HEAD `0c0a26f`: os três testes [I-1] e o [M-1] **falharam** (87 testes, 83 passaram). Com a correção, 87 de 87.

### M-1. Conflito pendente descartado sem registro

**Mudança.** `store.ts:37`: se a entrada tinha `conflict` pendente, essa versão vai para o histórico com o motivo "Conflito pendente descartado ao aceitar a versão da nuvem", antes da marca de conflito de revisão.

**Teste.** `e2ee.test.ts:772` [M-1]: o histórico de 2026-08 termina com o conflito pendente (renda 77) e depois com a versão local (renda 2). O mesmo teste confere que `acceptCloudVersion` recusa uma chave diferente da esperada.

### M-2. Edição local durante o "Aceitar"

Documentada nas limitações, sem mudança de código, como o parecer aceitou.

**Commit da rodada 2:** `df53bb0`. Também atualizei `E2EE_SINCRONIZACAO.md` §5.2, ameaça 3, com a conferência do mês.

## Resultados [DADO OBSERVADO]

**Rodada 2**, Node 24.18.0, branch `e2ee-sync`, HEAD `df53bb0`, 2026-12-20: `npm run typecheck` saída 0; `npm test` saída 0, **87 testes, 87 passaram, 0 falhas** (com o `src` de `0c0a26f`: 83/87); `npm run build` saída 0 ("built in 16.40s"); `git status` limpo.

**Rodada 1**, HEAD `0c0a26f`, rodado de novo em 2026-12-20 depois da retomada:

| Comando | Resultado |
|---|---|
| `npm run typecheck` | saída 0 (também rodado depois de cada item) |
| `npm test` | saída 0. **83 testes, 83 passaram, 0 falhas.** Antes eram 72. Depois de M-A, 73/73. Depois de M-B, 79/79. Depois de M-C, 83/83 |
| `npm run build` | saída 0 ("built in 19.88s"). O aviso do Vite de chunk acima de 500 kB já existia e não é erro |
| `git status` | limpo |

Novos: 1 [M-A] e 6 [M-B] em `e2ee.test.ts`, mais 4 em `accessgate.test.tsx`. O [N3] foi adaptado.

## Limitações

- **A data da nuvem não é autenticada.** `updated_at` vem do servidor. A tela avisa isso, e a decisão se apoia nas revisões, que são autenticadas.
- **Um mês por vez.** Se vários meses voltarem, cada sincronização mostra o primeiro que encontrar. Os outros aparecem depois de resolver esse.
- **M-2. Edição local durante o "Aceitar".** `edit` (`store.ts:28`) não usa o lock da sincronização. Uma edição feita entre a leitura da nuvem e a troca do mês é substituída sem aviso. Ela não se perde, porque vai para o histórico pela marca do conflito, e a pessoa pode restaurá-la de lá. O revisor considerou isso aceitável.
- **A conferência do mês depende do formato da consulta.** Consultas sem filtro de mês (a leitura de tudo em `synchronize`) não têm mês esperado. Nelas, cada linha continua amarrada ao próprio mês pelo AAD.
- **"Manter" exige versão local.** Sem a entrada no aparelho dá `KEEP_WITHOUT_LOCAL` e nada é feito. Esse caso é improvável, porque a revisão vista implica que houve entrada.
- **"Aceitar" ainda pode ser induzido** por engenharia social. O risco é menor: o padrão é manter, é preciso digitar o mês, a versão precisa ser autêntica da conta e a anterior fica no histórico local. O que sobra é repor um ciphertext antigo e legítimo de um mês, como o revisor descreveu.
- **Testes de interface com jsdom, sem navegador real.** O mobile (Capacitor), o leitor de tela, o ESLint e o teste manual seguem N/D. O teste :98 depende da chave aberta no :76, do mesmo arquivo.
- **`useOffline`** só é coberto pelo teste de interface com o `App` (:98). Não há teste unitário do hook.
- Nada foi testado contra o Supabase real (R3 continua pendente). `isEncryptedDocument` continua aceitando qualquer objeto com `valorum_e2ee`, como já declarado em T-0013.
- O worktree antigo do scratchpad apontado em T-0013 (INFORMATIVO) não foi mexido. A remoção é da Diretoria.
