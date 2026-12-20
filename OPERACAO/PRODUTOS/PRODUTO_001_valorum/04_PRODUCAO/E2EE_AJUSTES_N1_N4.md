# E2EE: ajustes menores N1 a N4 (T-0013)

- **Tarefa:** T-0013 · **Responsável:** Desenvolvedor Frontend · **Revisor previsto:** Engenheiro de Segurança · **Data:** 2026-12-19
- **Origem:** achados MENOR N1 a N4 do parecer da rodada 2 de T-0011 (Engenheiro de Segurança), sobre o desenho em `E2EE_SINCRONIZACAO.md`.
- **Código:** `C:\Users\User\Documents\VALORUM\valorum-app`, branch `e2ee-sync`. Partiu de `6a1d695` e terminou em `833f73a` (4 commits, um por item).
- **Escopo:** só a cópia local. Nada foi publicado, enviado, implantado ou instalado. Nenhuma chamada ao Supabase real: os testes usam o servidor falso de `tests/e2ee.test.ts`. A flag `E2EE_SYNC` continua como estava na branch. **Esta tarefa não autoriza ativar a E2EE**: R1 a R4 de T-0011 seguem bloqueando o lançamento.

## Resumo

| Item | Problema (parecer) | Mudança | Teste | Commit |
|---|---|---|---|---|
| N1 | Sem keyring + documento cifrado (ou listagem com falha) bloqueava o login online inteiro | Etapa `blocked` no login, com "Continuar sem sincronizar" e "Tentar de novo" | 3 testes [N1] + ajuste em [C2] | `b15efdb` |
| N2 | Restaurar a chave podia reabrir a janela de migração na conta | Grava `legacy=false` quando a nuvem só tem documentos cifrados | 1 teste [N2] (falha no código anterior, rodado) | `73da7ce` |
| N3 | Mês apagado e recriado com `rev 1` travava a sincronização para sempre, sem saída | Erro tipado com orientação ao suporte + reconciliação de um mês | 1 teste [N3] | `737ae27` |
| N4 | O texto não dizia que a senha do login é a mesma que protege a chave | Texto no app (tela do código) e §6.1 do desenho | 1 teste [N4] + documental | `833f73a` |

## N1. Login sem "Continuar sem sincronizar" no caso de C2

**Problema.** Quando a conta não tinha keyring e havia documento cifrado na nuvem, ou a listagem falhava, `establishKeyring` lançava um erro genérico. `resolveKeyringAtLogin` repassava esse erro, e o `AccessGate` nunca chamava `setProfile`. Num aparelho novo, sem cofre, o modo offline também não existe, então a pessoa ficava sem app. Qualquer um que conseguisse escrever nas linhas da vítima (sessão roubada ou RLS aberto) podia causar isso com uma linha falsa contendo `valorum_e2ee`.

**Mudança.**
- `src/auth/keyringFlow.ts`
  - Linhas 37 a 48: textos `BLOCKED_ENCRYPTED` e `BLOCKED_UNVERIFIED` e a classe `KeyringBlocked(reason: 'encrypted' | 'unverified')`. A mensagem do erro continua `ENCRYPTED_WITHOUT_KEY` no caso `encrypted`, então o teste [C2] de `establishKeyring` não mudou.
  - Linhas 114 a 117: falha na listagem vira `KeyringBlocked('unverified')`. Documento cifrado vira `KeyringBlocked('encrypted')`. Em nenhum dos dois casos alguma chave é criada ou gravada (C2 preservado).
  - Linhas 265 e 266: `resolveKeyringAtLogin` devolve `{kind: 'blocked', reason, message}`. O tipo `LoginKeyOutcome` ganhou essa variante.
- `src/auth/KeyringPanel.tsx`, linha 41: componente `KeyringBlockedPrompt` com a mensagem e os botões "Tentar de novo" (refaz a etapa de chave e mostra o erro em `role="alert"`) e "Continuar sem sincronizar".
- `src/auth/AccessGate.tsx`, linhas 21, 31 e 53: etapa `blocked`. "Continuar sem sincronizar" chama `finishKeyStep`, que libera o app **sem DEK em memória**. `synchronize()` recusa com "não está aberta" e nada vai para a nuvem. "Tentar de novo" chama a etapa de chave de novo e libera o app se ela der `ready`.
- `E2EE_SINCRONIZACAO.md`, §5.2, ameaça 10: registrado o efeito na disponibilidade e o novo comportamento.

**Teste** (`tests/e2ee.test.ts`):
- Linha 508: com documento cifrado, `kind: 'blocked'`, `reason: 'encrypted'` e a mensagem certa. Zero `updateUser`, nenhuma DEK em memória, nenhuma cópia local. A edição local funciona, `synchronize()` recusa e há zero POST/PATCH.
- Linha 522: com a listagem falhando, `reason: 'unverified'`. Quando a nuvem volta, a nova tentativa cria a chave (`kind: 'show'`).
- Linha 532: `KeyringBlockedPrompt` mostra "Continuar sem sincronizar", "Tentar de novo" e a menção ao código de recuperação.
- Linha 274: o teste [C2] passou a esperar `blocked` em vez de rejeição do login.

**Commit:** `b15efdb`.

## N2. Restaurar a chave reabria a janela de migração

**Problema.** Em `restoreLocalKeyring`, se o estado da conta não abrisse com a chave restaurada, o app gravava `legacy = !local.migrationDone`. Num aparelho que nunca concluiu uma sincronização, isso reabria a janela de texto claro para aparelhos novos, mesmo com a nuvem toda cifrada.

**Mudança.** `src/auth/keyringFlow.ts`:
- A lista de documentos já usada na conferência é guardada em `docs` (em torno da linha 221).
- Linhas 229 a 235: `migratedInCloud` é verdadeiro se há documento cifrado e nenhum em texto claro. Nesse caso grava `legacy = false`. Se a nuvem estiver vazia, ou ainda tiver linha legada, mantém `!local.migrationDone`. Por isso o teste [I3] (nuvem vazia, estado recriado aberto) continua válido.

**Teste.** Linha 539, [N2]: a criação falha na gravação, então o aparelho fica com a cópia local e sem `migrationDone`. A nuvem fica só com um documento cifrado e a conta sem keyring e sem estado. Depois de restaurar, o estado gravado abre como `false` e `legacyAllowed()` também é `false`. Segundo cenário: com uma linha ainda em texto claro, o estado continua `true`.
[DADO OBSERVADO] Com o `keyringFlow.ts` anterior (stash), este teste **falha por asserção** ("estado gravado com a janela FECHADA", `true !== false`): 70 testes, 69 passam, 1 falha. Com a correção, 70 de 70.

**Commit:** `73da7ce`.

## N3. Revisão que "volta" depois de apagar e recriar um mês

**Problema.** Se um admin ou uma versão antiga apagar um mês e outro aparelho o recriar com `rev 1`, os aparelhos que já viram uma revisão maior param a sincronização para sempre ("versão mais antiga"), sem saída na interface.

**Mudança.** `src/offline/sync.ts`:
- Linha 41: a recusa passou a lançar `RevisionRollback`.
- Linhas 50 a 55: `RevisionRollback(table, monthKey, rev, known)`. A mensagem mantém o texto anterior (o teste [M1] continua válido) e acrescenta: "Se esse mês foi apagado e criado de novo na nuvem, contate o suporte para conferir e reconciliar só esse mês."
- Linhas 61 a 64: `reconcileMonthRevision(table, monthKey)` apaga a revisão vista **só daquele mês** no cofre local e não grava nada na nuvem. A sincronização seguinte aceita a versão atual da nuvem, que ainda precisa decifrar e autenticar com a chave da conta, e volta a proteger o mês a partir dela.
- `E2EE_SINCRONIZACAO.md`, §5.2, ameaça 3: registrados o caso e o procedimento do suporte.

**Procedimento de reconciliação (suporte):**
1. A pessoa informa o erro, que traz tabela, mês, revisão recebida e revisão conhecida.
2. O suporte confere com a pessoa, e no banco se possível, que o mês foi de fato apagado e recriado (por exemplo, por um admin ou pela web antiga). Sem essa confirmação, tratar como possível rollback e não reconciliar.
3. Com a confirmação, executar `reconcileMonthRevision(tabela, mês)` no aparelho afetado e sincronizar de novo.
4. A pessoa confere os valores do mês reconciliado. A versão aceita é a da nuvem.

**Teste.** Linha 563, [N3]: depois de duas sincronizações (`rev 2` em 2026-08 e 2026-09), 2026-08 é recriado com `rev 1`. `synchronize()` lança `RevisionRollback` com mês, revisões e "contate o suporte", sem nenhuma gravação e sem alterar o cofre. `reconcileMonthRevision('months','2026-08')` não grava na nuvem e esquece só esse mês (2026-09 continua com 2). A sincronização seguinte passa, a revisão vista vira 1 e o dado local passa a ser o recriado. Um rollback em 2026-09 continua sendo recusado.

**Commit:** `737ae27`.

## N4. A mesma senha protege a chave e entra na conta

**Problema.** A última frase do §6.1 só sugeria que a senha de login é a mesma que protege a chave. Além disso, "use uma senha forte" só faz sentido depois de SEC-02.

**Mudança.**
- `E2EE_SINCRONIZACAO.md` §6.1: a frase passou a ser "A mesma senha que protege a chave é usada para entrar na conta e passa pelo nosso serviço de login. Use uma senha forte e exclusiva." Foi incluída uma nota ao Marketing: "Use uma senha forte" só pode ir ao ar depois de SEC-02 (hoje a senha tem de 6 a 8 caracteres). Até lá, usar "Use uma senha que você não usa em outros serviços".
- `src/auth/KeyringPanel.tsx`, linhas 6 e 17: `KEY_PASSWORD_NOTE` aparece na tela do código de recuperação (`RecoveryCodeNotice`): "A chave que abre esses dados é protegida pela mesma senha que você usa para entrar na conta, e essa senha passa pelo nosso serviço de login. Por isso, use uma senha que você não usa em outros serviços." O texto não promete que a Valorum "não consegue" ler e não diz "senha forte".

**Teste.** Linha 585, [N4]: o texto contém "mesma senha que você usa para entrar na conta" e "passa pelo nosso serviço de login", não contém "não consegue" e é renderizado dentro de `RecoveryCodeNotice`.

**Commit:** `833f73a`.

## Resultados [DADO OBSERVADO]

Node 24.18.0, branch `e2ee-sync`, HEAD `833f73a`, 2026-12-19:

| Comando | Resultado |
|---|---|
| `npm run typecheck` | saída 0 (rodado depois de cada item) |
| `npm test` | saída 0. **72 testes, 72 passaram, 0 falhas** (≈ 48 s). Antes: 66. Novos: 3 [N1], 1 [N2], 1 [N3], 1 [N4] |
| `npm run build` | saída 0 ("built in 14.90s"). Aviso do Vite de chunk acima de 500 kB, que não é erro e já existia |
| `git status` depois dos commits | limpo |

Contagem por item: depois de N1, 69/69. Depois de N2, 70/70 (69/70 com o código anterior). Depois de N3, 71/71. Depois de N4, 72/72.

## Limitações

- **N3 sem botão na interface.** `reconcileMonthRevision` existe e está testada, mas nenhuma tela a chama. Para a pessoa usá-la sozinha seria preciso um botão. Esse botão reduz a proteção contra rollback daquele mês a uma decisão da pessoa, que pode ser induzida (engenharia social). Fica para decisão da Diretoria e do Engenheiro de Segurança. Enquanto não houver decisão, o procedimento depende do suporte com acesso ao aparelho (build de suporte ou console).
- **N1 continua indisponível para sincronizar.** A falha segura de C2 foi mantida: com documento cifrado e sem keyring, a conta não sincroniza até o suporte agir ou até um aparelho com cópia local restaurar a chave. Só o login e o uso local foram liberados. `isEncryptedDocument` continua aceitando qualquer objeto com `valorum_e2ee`, que é a causa do bloqueio por linha falsa (o parecer não pediu mudança).
- **"Tentar de novo" sem novidade.** Se a nova tentativa der o mesmo bloqueio, a tela continua igual, sem mensagem extra.
- **Testes de interface por renderização estática** (`renderToStaticMarkup`): conferem o texto e os botões, mas não os cliques. `ui.test.tsx`, ESLint e teste manual seguem N/D. O ESLint pode avisar sobre `KEY_PASSWORD_NOTE` exportado de um arquivo de componentes (react-refresh); não foi rodado.
- Os testes [N1], [N3] e [N4] usam APIs que não existem em `6a1d695` (`KeyringBlockedPrompt`, `RevisionRollback`, `reconcileMonthRevision`, `KEY_PASSWORD_NOTE`) e por isso falham no código anterior. Só o [N2] foi rodado contra o código anterior.
- Nada foi testado contra o Supabase real (R3 continua pendente).
