# E2EE na sincronização do Valorum (SEC-01 / D-009): versão 2

- **Tarefa:** T-0011, rodada 2 · **Responsável:** Desenvolvedor Frontend · **Data:** 2026-12-19
- **Decisão de origem:** D-009 (APROVADA pelo humano: "Implementar criptografia")
- **Escopo:** só a cópia de trabalho local. Nada foi publicado, enviado ou implantado. Nenhum teste usou o Supabase real. O esquema do banco não foi alterado e nenhuma dependência foi instalada.
- **Versão:** v2. Corrige a v1, que o Engenheiro de Segurança reprovou (parecer arquivado em T-0011, "Pareceres anteriores").
- **Atualização T-0013 (2026-12-19):** ajustes menores N1 a N4 do parecer da rodada 2 (commits `b15efdb`, `73da7ce`, `737ae27`, `833f73a`). Mudaram §5.2 (ameaças 3 e 10) e §6.1 (última frase). Detalhes em `E2EE_AJUSTES_N1_N4.md`. O restante deste documento descreve o estado em `6a1d695`.

## O que mudou da v1 para a v2

| Item do parecer | v1 | v2 | Teste |
|---|---|---|---|
| **C1** Texto claro aceito a qualquer momento e regravado cifrado | Qualquer `payload` sem marcador era aceito e regravado com a DEK | Texto claro só é aceito na janela de migração: o estado da conta (cifrado com a DEK) precisa estar aberto **e** a marca local de migração concluída ausente **e** o mês nunca pode ter sido visto cifrado neste aparelho. Fora disso, o app dá erro explícito sem gravar nada, nem no aparelho nem na nuvem. A janela fecha depois de uma sincronização completa sem linhas legadas | 4 testes [C1] |
| **C2** Keyring ausente fazia o app criar uma DEK nova (chave dividida) | Criava | Antes de criar, o app lista todos os documentos da conta. Se houver qualquer documento cifrado, ou se a consulta falhar, **não cria**. O cofre local guarda uma cópia do keyring já aberto, com a impressão da DEK. Se o keyring da conta sumir ou abrir outra DEK, o app recusa e oferece restaurar (ou adotar), só com confirmação e só se todos os documentos cifrados abrirem com a chave escolhida | 4 testes [C2] |
| **I1** Corrida após a releitura e DEK em memória que não confere | Não havia como conferir | Keyring v2 com `check` (valor de verificação cifrado com a DEK). No início de cada `synchronize()`, antes de qualquer POST/PATCH, o app relê a conta e confere se a DEK em memória abre o `check` atual | 1 teste [I1] + leitura prévia em todos os testes de sincronização |
| **I2** DEK extraível em memória | `extractable: true` | DEK sempre não extraível em memória. Só uma cópia transitória, aberta a partir do keyring dentro da função que re-cifra, é extraível. `sameDataKey` foi removido; a comparação usa o `check` | 1 teste [I2] |
| **I3** Falha parcial na criação perdia o código | Sem marca; mensagem "Nada foi sincronizado; tente novamente" | Marca local "código não confirmado" gravada **antes** de enviar o keyring. Enquanto ela existir, o login oferece com destaque "Gerar novo código de recuperação". A marca só sai depois da confirmação dos 4 últimos caracteres. Mensagem de erro corrigida | 3 testes [I3] e de login |
| **I4** Senha de login = senha que protege a DEK | Omitido no entregável | Declarado em §2.3 e §5. O §6.1 foi reformulado e a separação de segredos foi registrada como requisito antes do lançamento (§7). **Não implementada** (motivo em §7.1) | Documental |
| **I5** Modelo de ameaças incompleto | 4 ameaças faltando | §5 reescrito: atacantes, ameaças, mitigação, risco residual e reclassificação | Documental |
| **M1** Rollback não detectado | Aceito | Revisão crescente (`rev`) dentro do envelope. O app recusa uma versão mais antiga do que a já vista neste aparelho | 1 teste [M1] |
| **M2** Lacunas de teste | Troca de senha e etapa de login montadas à mão | Lógica movida para `changeAccountPassword` e `resolveKeyringAtLogin` (em `keyringFlow.ts`), usadas pela interface e testadas diretamente. Há teste de mês novo não enviado com chave errada | [M2] e testes de C2/I1 |
| **M3** Mensagem enganosa na troca de senha | "Saia e entre de novo" | Indica o uso do código de recuperação | 1 teste [M3] |
| **M4** `SyntaxError` cru após decifrar | Cru | Mensagem padronizada "conteúdo inválido… nada foi sobrescrito" | 1 teste [M4] |

---

## 1. Resumo, branch e commits

[DADO OBSERVADO] O `payload` enviado a `valorum_documents` sai do aparelho cifrado com AES-256-GCM, usando uma chave de dados (DEK) aleatória por usuário. A DEK fica na conta (`user_metadata.valorum_keyring`) apenas cifrada: uma cópia pela senha e outra por um código de recuperação de 120 bits, mais um valor de verificação (`check`). O app só aceita texto claro da nuvem durante a migração e recusa versões antigas, keyrings trocados e documentos que não abrem, sempre sem gravar nada.

| Item | Valor |
|---|---|
| Repositório | `C:\Users\User\Documents\VALORUM\valorum-app` (git local) |
| Branch | `e2ee-sync`, criada a partir de `97cf6d3` |
| Rodada 1 | `1e09887` (núcleo), `d0a0332` (telas), `b6993dc` (testes) |
| Rodada 2, commit 1 | `57f9154`: corrige C1, C2, I1 a I3, M1, M3 e M4 |
| Rodada 2, commit 2 | `6a1d695`: testes de C1, C2, I1 a I3 e M1 a M4 |
| Push / deploy / publish | Não feitos (fora do escopo autorizado) |
| Pasta original `Valorum-Mobile-Independente` | Não alterada |
| Esquema do banco | Não alterado (mesmas colunas de `valorum_documents`; só novos campos dentro de `user_metadata`) |
| Dependências | Nenhuma instalada |

### Arquivos (estado após a rodada 2)

| Arquivo | O que faz |
|---|---|
| `src/crypto/keyring.ts` | Keyring v2 (`pw`, `rc`, `check`), DEK não extraível, abrir/re-cifrar/gerar novo código, estado da migração cifrado |
| `src/crypto/docCrypto.ts` | Envelope do documento com validação estrita; JSON inválido vira erro padronizado (M4) |
| `src/crypto/encoding.ts`, `src/crypto/e2eeConfig.ts` | Inalterados na rodada 2 |
| `src/auth/vault.ts` | DEK não extraível e janela de migração em memória; marcas locais da E2EE dentro do cofre cifrado (`e2ee`: cópia do keyring, código não confirmado, migração concluída, revisões vistas) |
| `src/auth/keyringFlow.ts` | Criação com bloqueio (C2), restaurar/adotar, recuperação, troca de senha (`changeAccountPassword`), novo código (`regenerateRecoveryCode`), etapa de login (`resolveKeyringAtLogin`) |
| `src/offline/remoteDocuments.ts` | **Novo.** Lista todos os documentos da conta (todos os tipos) sem decifrar, para a checagem de C2 |
| `src/offline/sync.ts` | Janela de migração (C1), revisão `rev` (M1), conferência da chave no início (I1), leitura prévia de tudo antes de gravar, fechamento da janela |
| `src/auth/AccessGate.tsx` | Usa `resolveKeyringAtLogin`; telas de código não confirmado e de restauração |
| `src/auth/KeyringPanel.tsx` | Novas telas `RecoveryUnconfirmedPrompt` e `KeyringRestorePrompt` |
| `src/auth/PasswordPanel.tsx` | Chama `changeAccountPassword` |
| `tests/e2ee.test.ts` | 31 testes (eram 15) |
| `tests/core.test.ts` | Abre a janela de migração, porque os registros simulados são texto claro (legado) |

---

## 2. Desenho

### 2.1 Formatos

**Keyring v2** em `user.user_metadata.valorum_keyring`:

```json
{"v":2,"kdf":"PBKDF2-SHA256","iterations":600000,
 "pw":{"salt":"<16 B b64>","iv":"<12 B b64>","wrapped":"<48 B b64>"},
 "rc":{"salt":"<16 B b64>","iv":"<12 B b64>","wrapped":"<48 B b64>"},
 "check":{"iv":"<12 B b64>","ct":"<b64 de AES-GCM(DEK, 'valorum-key-check') + tag>"}}
```

O keyring v1 (sem `check`) é recusado como formato inválido. Nenhum keyring v1 chegou a ser usado fora dos testes, porque a v1 nunca foi implantada.

**Estado da migração** em `user.user_metadata.valorum_e2ee_state`. Fica separado do keyring para que fechar a janela não sobrescreva uma troca de senha feita em outro aparelho:

```json
{"v":1,"iv":"<12 B b64>","ct":"<b64 de AES-GCM(DEK, {\"legacy_allowed\":true|false}) + tag>"}
```

Se o estado estiver ausente, a janela conta como fechada. Se estiver presente mas não abrir com a DEK, a sincronização para com erro.

**Documento**: o `payload` de `valorum_documents` é `{"valorum_e2ee":1,"iv","ct"}`. Dentro do `ct`, o texto decifrado é `{"rev":<inteiro ≥ 1>,"row":<registro>}`.

### 2.2 Algoritmos e AAD

| Elemento | Algoritmo | AAD (texto UTF-8) |
|---|---|---|
| DEK | AES-256-GCM, uma por usuário. Em memória sempre `extractable:false` | — |
| KEK pw / KEK rc | PBKDF2-SHA256, 600.000 iterações, sal de 16 B (sobre a senha / sobre o código normalizado) | — |
| Cópia `pw` / `rc` da DEK | AES-GCM `wrapKey('raw')`, IV de 12 B | `valorum-keyring:v1\|<user_id>\|pw` / `…\|rc` |
| `check` | AES-256-GCM com a DEK sobre `valorum-key-check` | `valorum-key-check:v1\|<user_id>` |
| Estado da migração | AES-256-GCM com a DEK | `valorum-keyring-state:v1\|<user_id>` |
| Documento | AES-256-GCM com a DEK, IV aleatório de 12 B a cada gravação | `valorum-doc:v1\|<user_id>\|<kind>\|<month_key>` |

Ao abrir uma cópia (`pw` ou `rc`), o app também confere o `check`. Assim, um keyring montado com peças de chaves diferentes é recusado (teste "keyring: senha errada falha…").

**Revisão (`rev`)**: cada gravação usa `rev = maior revisão já vista neste aparelho para aquele tipo/mês + 1`. A revisão vai dentro do envelope, então o servidor não consegue alterá-la sem quebrar o GCM. Na leitura, se `rev` for menor que a já vista, o app recusa (M1). A revisão não depende de relógio, então não há falso alarme por diferença de horário entre aparelhos.

### 2.3 Onde fica cada segredo

| Segredo | Onde fica | Quem mais vê |
|---|---|---|
| Senha | Digitada pela pessoa | **O servidor de autenticação (Supabase Auth) recebe a senha em claro a cada login e troca, e a Edge Function `valorum-recovery` recebe a senha nova na redefinição.** A mesma senha deriva a KEK `pw`, que abre a DEK (I4) |
| DEK em claro | Memória do app, no contexto do cofre (`vault.ts`), como `CryptoKey` **não extraível**. Some ao sair ou recarregar | Código que roda na página pode **usá-la** para cifrar e decifrar enquanto o app está aberto, mas não exportá-la. Isso inclui XSS ou uma versão do app alterada por quem controla o servidor que entrega o código |
| DEK cifrada (`pw`, `rc`) e `check` | `user_metadata.valorum_keyring` | Administradores do projeto Supabase e qualquer pessoa com a sessão (via `getUser`). [HIPÓTESE] Também viaja no JWT de acesso. Permite tentar adivinhar a senha offline (ver SEC-02) |
| Código de recuperação | Mostrado uma vez; a pessoa guarda | Ninguém no sistema |
| Cópia local do keyring e marcas da E2EE | Dentro do cofre local (IndexedDB), cifrado pela senha | Quem tiver o aparelho **e** a senha |
| Chave do cofre local | Derivada da senha, em memória (inalterado) | — |

### 2.4 Metadados que continuam visíveis ao servidor

| Metadado | Visível? | Motivo |
|---|---|---|
| `user_id`, `kind`, `month_key` | Sim | RLS, filtro e ordenação; mostra quais meses têm dados |
| `updated_at` | Sim | Guarda contra sobrescrita (PATCH condicional) e momento de cada edição |
| Tamanho aproximado | Sim | `ct` ≈ JSON + 16 B, em Base64; revela a ordem de grandeza do volume de lançamentos |
| Quantidade de registros por tipo e mês | Sim | Uma linha por `kind`/`month_key` |
| Keyring e estado da migração | Sim, só cifrados | `user_metadata` |
| Valores, descrições, KPIs, checklists, `rev` | **Não** | Ficam dentro de `ct` |
| E-mail, perfil, pedidos de acesso | Sim (inalterado) | Outras tabelas, fora do escopo de D-009 |

---

## 3. Fluxos

| Fluxo | O que acontece | Onde no código |
|---|---|---|
| Login, conta com keyring | Abre a DEK com a senha e confere o `check`. Se o aparelho já tem cópia local e a DEK da conta é outra, **recusa** (tela de restauração). Se a marca "código não confirmado" existir, mostra a tela de gerar novo código | `resolveKeyringAtLogin` → `establishKeyring` |
| Primeira vez (sem keyring) | Se o aparelho tem cópia local, **não cria**: oferece restaurar. Senão, lista todos os documentos da conta; se houver qualquer um cifrado, ou se a lista falhar, **não cria** e mostra erro. Se estiver tudo certo, gera a DEK e o código, grava a cópia local e a marca "não confirmado", envia keyring + estado (janela aberta) num único `updateUser`, relê e confere | `establishKeyring` |
| Criação concorrente | Se a releitura mostra o keyring de outro aparelho, adota esse keyring, substitui a cópia local e remove a marca. Se o outro aparelho gravar **depois** da releitura, a conferência de I1 para a próxima sincronização deste aparelho antes de qualquer gravação | `establishKeyring`, `verifyAccountKey` |
| Código não confirmado (I3) | Tela "Seu código de recuperação não foi confirmado". "Gerar novo código" relê a conta, confere o `check`, re-cifra só a cópia `rc` com a senha, envia, relê e confere. Só então mostra o código novo; a marca sai quando a pessoa confirma os 4 últimos caracteres. Também há "Lembrar no próximo acesso" | `regenerateRecoveryCode`, `confirmRecoveryCode` |
| Keyring ausente ou trocado (C2) | Tela de restauração com caixa de confirmação. "Restaurar a chave deste aparelho" abre a cópia local com a senha (ou com o código) e só grava se todos os documentos cifrados da nuvem abrirem com ela. Recria o estado da migração a partir da marca local se o da conta não abrir. "Usar a chave atual da conta" (só no caso de troca) só funciona se todos os documentos cifrados abrirem com ela. Também há "Continuar sem sincronizar" | `restoreLocalKeyring`, `adoptServerKeyring` |
| Troca de senha | Reautentica, re-cifra só a cópia `pw` (o `check` e a `rc` não mudam), confere a DEK em memória pelo `check` e envia senha + keyring num **único** `updateUser`, dentro de `changeVaultPassword`. Atualiza a cópia local | `changeAccountPassword` |
| Recuperação (senha redefinida por e-mail) | A senha nova não abre: pede o código (ou usa a "senha anterior deste dispositivo"). Confere contra a cópia local e grava nova cópia `pw` | `repairKeyring` |
| Sincronização | (1) Relê a conta e confere a DEK pelo `check`; relê o estado da migração (I1). (2) Lê e valida todas as tabelas, sem gravar. (3) Envia pendências. (4) Recebe, migra legados dentro da janela. (5) Se não sobrou legado, fecha a janela: marca local primeiro, depois o estado da conta | `synchronize` |
| Registro em texto claro | Aceito só dentro da janela e em mês nunca visto cifrado. Fora disso: erro explícito, sem gravação local ou remota | `openPayload` |
| Versão mais antiga (rollback) | Erro explícito, sem gravação | `openPayload` |
| Offline | Sem DEK aberta, nada é enviado | `sync.ts` |

---

## 4. Testes e resultados reais

Todos os comandos rodaram na branch `e2ee-sync` (HEAD `6a1d695`), em 2026-12-19, com Node 24.18.0.

| Comando | Resultado [DADO OBSERVADO] |
|---|---|
| `npm run typecheck` | Código de saída 0, sem erros |
| `npm run build` | Código de saída 0, "built in 22.51s". Aviso do Vite: chunk `index-*.js` com 574,25 kB (> 500 kB). Na v1 eram 561,07 kB. É um aviso, não um erro |
| `npm test` | Código de saída 0. **66 testes, 66 passaram, 0 falhas** (≈ 48,7 s). Dos 66, 31 são de `e2ee` (eram 15) |
| `npx eslint` nos arquivos alterados | N/D: a cópia não tem `eslint.config.js` (o mesmo acontece no commit base) |

### 4.1 Os testes novos falham no código antigo [DADO OBSERVADO]

Montei uma worktree temporária no commit `b6993dc` (v1) e rodei uma sonda com as expectativas da v2, adaptadas à API antiga. **Resultado: 7 de 7 falharam por asserção**, não por erro de montagem. A worktree foi removida depois.

| Sonda | Falha no código antigo |
|---|---|
| [C1] texto claro após a migração, zero gravações | `Missing expected rejection`: a v1 aceitou e regravou |
| [C2] sem keyring e com documento cifrado, não cria | `Missing expected rejection`: a v1 criou o keyring |
| [C2] keyring trocado (mesma senha, outra DEK) | `Missing expected rejection`: a v1 abriu a DEK trocada |
| [I1] keyring trocado depois do login, nenhum POST | `Missing expected rejection`: a v1 sincronizou |
| [I2] DEK não extraível | `actual: true, expected: false` |
| [I3] mensagem correta | A v1 lançou "…Nada foi sincronizado; tente novamente." |
| [M1] ciphertext antigo é recusado | `Missing expected rejection`: a v1 aceitou |

### 4.2 Testes de `tests/e2ee.test.ts` (31)

O servidor simulado reproduz o Supabase Auth (com `user_metadata` mesclado e chaves reordenadas, como o jsonb pode fazer) e a tabela via REST (GET/POST/PATCH com guarda de `updated_at`). Ele registra toda gravação, e os testes conferem "zero gravações" e "cofre local idêntico".

| Grupo | Testes |
|---|---|
| Primitivas (rodada 1, adaptadas) | flag; ida e volta; AAD; adulteração; keyring (senha, código, AAD, peças misturadas); troca de senha e novo código; 19 keyrings malformados (inclusive v1 sem `check`); estado da migração |
| [I2] | DEK não extraível; `exportKey` falha; `attachDataKey` recusa chave extraível; `sameDataKey` não existe |
| Login e [I3] | criação grava keyring + estado + marca; app fechado na tela mantém a marca; resposta perdida; gravação recusada seguida de restauração; criação concorrente; recuperação pelo código e pela senha anterior (`resolveKeyringAtLogin`) |
| [C2] | documento cifrado sem keyring; falha de rede na consulta; keyring trocado (também pelo código do keyring trocado); restaurar e adotar só quando todos os documentos abrem |
| [M2] / [M3] | troca de senha por `changeAccountPassword` (um único `updateUser`, cópia local atualizada); mensagem com o código de recuperação |
| Sincronização | POST cifrado com `rev`; sem chave, sem rede; [C1] migração e fechamento da janela; [C1] texto claro após a migração; [C1] janela fechada só pela conta ou só pela marca local; [C1] mês já visto cifrado; [M1] rollback; [I1] keyring trocado, ausente ou falha na releitura; falha ao decifrar (inclusive outra chave) antes de enviar um mês novo; conteúdo fora do formato `{rev,row}`; [M4] JSON inválido |

### 4.3 Verificações fora do runner

| Verificação | Resultado |
|---|---|
| `tests/ui.test.tsx` e `tests/security.test.ts` | Não rodados de novo nesta rodada. Na v1, ambos já falhavam no commit base (ver relato da rodada 1). N/D |
| Teste manual no navegador ou no app | Não feito. N/D |
| Supabase real ou staging | Não feito (exige aprovação humana). N/D |

---

## 5. Modelo de ameaças e riscos (reescrito na v2)

### 5.1 Atacantes considerados

| # | Atacante | O que consegue fazer |
|---|---|---|
| A | **Vazamento passivo** da tabela `valorum_documents` (RLS aberto, dump, backup novo) | Ler linhas |
| B | **Operador ou admin ativo** do projeto Supabase (ou quem invadir o painel) | Ler e alterar tabelas e `user_metadata`; ver a senha que chega ao Auth e à Edge Function |
| C | **Quem tem a sessão** (token roubado) | Ler e escrever `valorum_documents` via REST e `user_metadata` via `updateUser` |
| D | **Outro aparelho da mesma conta** (corrida, versão antiga) | Gravar ao mesmo tempo |
| E | **Quem controla o código entregue** (servidor web/Vercel, loja, dependência comprometida, XSS) | Rodar código dentro do app enquanto ele está aberto |
| F | **Quem tem o aparelho** | Acesso ao IndexedDB |

### 5.2 Ameaças, mitigação e risco residual

| # | Ameaça | Atacante | Estado na v2 | Risco residual |
|---|---|---|---|---|
| 1 | Ler os valores na nuvem | A | **Mitigado** para registros cifrados | Metadados (§2.4); registros legados ainda não migrados; backups antigos |
| 2 | Injetar texto claro para "lavar" dados falsos (C1) | B, C | **Mitigado**: janela de migração + marca local + mês já visto | Um **aparelho novo**, durante a janela aberta, aceita texto claro em meses que ainda não viu. O servidor pode repetir um estado antigo "aberto" para um aparelho novo |
| 3 | Rollback: devolver um ciphertext antigo do mesmo mês (M1) | B, C | **Mitigado por aparelho** (`rev`) | Um aparelho novo, ou que nunca viu aquele mês, aceita qualquer revisão válida. **N3 (T-0013):** se um mês for apagado e recriado (admin, versão antiga, outro aparelho começando em `rev 1`), os aparelhos que viram uma revisão maior param com `RevisionRollback`, e o app não distingue esse caso de um rollback. **T-0018:** o erro abre a tela de reconciliação na área de sincronização, com o mês, as duas revisões e as datas. A opção padrão, "Manter a versão deste aparelho" (`keepDeviceMonth`), regrava o mês cifrado com `rev = known+1` e nunca aceita o rollback. "Aceitar a versão da nuvem" (`acceptCloudMonth`) exige digitar o mês, só aceita a revisão exibida e só se ela abrir com a chave da conta, e guarda a versão local no histórico com a marca do conflito. `reconcileMonthRevision` (console) foi removida. **Rodada 2 (I-1):** o filtro `month_key=eq.` é só um pedido ao servidor, e o AAD autentica o mês da linha, não o mês pedido. Por isso `request()` recusa, antes de qualquer gravação local, linha de outro mês ou de outro tipo. A reconciliação confere o mês da linha devolvida. Ver `E2EE_RECONCILIACAO.md` |
| 4 | Apagar o keyring para forçar uma DEK nova (C2) | B, C, bug | **Mitigado**: não cria se houver documento cifrado ou se a consulta falhar; cópia local recusa | Conta sem nenhum documento cifrado e aparelho sem cópia local: cria uma DEK nova (correto, pois não há dado a perder) |
| 5 | Trocar o keyring por outro que abre com a mesma senha (C2/I1) | B (que conhece a senha, ver 7) | **Detectado** no login (cópia local) e no início de cada sincronização (`check`) | Aparelho novo, sem cópia local, aceita o keyring que a conta tiver |
| 6 | Corrida na criação depois da releitura (I1) | D | **Detectado** antes de qualquer gravação; resolvível por "Usar a chave atual da conta" (exige que todos os documentos abram) | [HIPÓTESE] Muito raro (dois primeiros logins no mesmo instante). Se as duas pessoas escolherem "restaurar", os aparelhos podem se alternar até um deles adotar |
| 7 | **O servidor de autenticação vê a senha** a cada login e troca, e a senha abre a cópia `pw` (I4) | B | **Não mitigado** | Um operador malicioso, ou um Auth/Edge Function comprometido, consegue a senha, abre o keyring e lê tudo. Requisito antes do lançamento (§7) |
| 8 | Adivinhar a senha offline a partir do keyring (SEC-02) | B, C | **Não mitigado** | Senhas de 6 a 8 caracteres, sem complexidade. Os 600 mil ciclos de PBKDF2 encarecem, mas não impedem. O código de recuperação (120 bits) não tem essa fraqueza |
| 9 | Código alterado entregue ao app (web servida pelo servidor, atualização maliciosa, dependência, XSS) | E | **Não mitigado** (limite de qualquer E2EE em aplicação web) | Código malicioso pode capturar a senha digitada ou usar a DEK enquanto o app está aberto. A DEK não extraível só impede copiar a chave |
| 10 | Apagar ou corromper documentos (disponibilidade) | B, C | Detectado (erro explícito), **não impedido** | E2EE protege sigilo e integridade, não disponibilidade. A cópia local do aparelho continua. **N1 (T-0013):** quem escreve nas linhas da vítima pode inserir um documento falso com `valorum_e2ee` numa conta ainda sem keyring (ou derrubar a listagem). Isso impede a criação da chave e, portanto, a sincronização, mas **não** o login: o app mostra "Continuar sem sincronizar" e "Tentar de novo" e libera o uso local sem chave, sem gravar nada na nuvem |
| 11 | Backups/PITR anteriores à migração com texto claro | A, B | Não mitigado pelo código | [HIPÓTESE] Retenção depende do plano Supabase (N/D) |
| 12 | Registros de contas que nunca sincronizarem com a versão nova | A, B | Não mitigado pelo código | Continuam em texto claro |
| 13 | Versões antigas (web de 25/10, app 1.3.0) gravando texto claro | D | Na v2, o texto claro é **recusado** depois da migração (a sincronização para com erro) | **Bloqueante para o lançamento**: as versões antigas precisam sair de circulação juntas |
| 14 | Aparelho perdido | F | Cofre local cifrado pela senha (inalterado) | Senha fraca (SEC-02) |
| 15 | Perda da senha **e** do código | — | Aceito em D-009 | Dados da nuvem irrecuperáveis |

### 5.3 Riscos de implementação e de ambiente

| Risco | Gravidade | Detalhe | Mitigação |
|---|---|---|---|
| `updateUser({data})` substituir `user_metadata` em vez de mesclar | **Alta até ser testado** | A v2 grava `valorum_e2ee_state` sozinho ao fechar a janela. Se o Supabase **substituir** todo o `user_metadata`, o keyring seria apagado. [HIPÓTESE] O GoTrue mescla as chaves de primeiro nível (e um valor `null` apaga a chave). Não foi verificado neste projeto. Se o keyring sumisse, a v2 não cria outro: o login oferece restaurar a cópia local | Testar em staging antes de qualquer ativação. Bloqueante |
| Custo da checagem de C2 | Baixa | `listRemoteDocuments` baixa todos os `payload` da conta (cada um até 5 MB) só na criação e na restauração da chave | Aceitável no volume atual; rever se crescer |
| Leitura dobrada na sincronização | Baixa | A leitura prévia faz até 4 GETs a mais por sincronização | Aceitável; troca de custo por "nada é gravado antes de validar" |
| Não testado contra o servidor real | Alta | N/D: mescla de `user_metadata`, jsonb, limite de tamanho de metadados e JWT (o campo `check` deixou o keyring v2 cerca de 85 caracteres maior, e há o novo `valorum_e2ee_state`, com cerca de 95), triggers de `updated_at`, resposta `return=representation` | Staging com aprovação humana |
| Edge Function `valorum-recovery` | Média | Redefine a senha sem tocar no keyring, como esperado; só testado com simulação | Teste ponta a ponta em staging |

### 5.4 Reclassificação em relação à v1

| Risco da v1 | v1 | v2 |
|---|---|---|
| Keyring apagado ou trocado por quem tem a sessão | Média / futuro | **Mitigado** (ameaças 4 e 5), com residual para aparelho novo |
| Janela de corrida na criação | Baixa | **Detectada** antes de gravar (ameaça 6) |
| Código exibido uma só vez | Média | **Mitigado** (marca local + novo código) |
| XSS | Média, DEK extraível | DEK não extraível; captura da senha e uso da DEK continuam possíveis (ameaça 9) |
| Ausentes na v1 | — | Injeção de texto claro (2), rollback (3), senha vista pelo Auth (7), código alterado (9), disponibilidade (10), mescla de `user_metadata` (§5.3) |

---

## 6. Texto para a comunicação (reformulado na v2)

### 6.1 O que **pode** ser dito, somente quando **todas** as condições abaixo forem verdadeiras

Condições: (a) a versão nova está no ar na web e no mobile, e as versões antigas foram bloqueadas; (b) SEC-02 está corrigida (política de senha); (c) os testes em staging (§5.3) passaram; (d) o Revisor de Conformidade BR aprovou o texto. Enquanto a separação de segredos (§7.1) não for implementada, o texto **não pode** dizer que a Valorum "não consegue" ler os dados.

> "Seus lançamentos são criptografados no seu aparelho antes de irem para a nuvem. A chave que abre esses dados não fica guardada em claro pela Valorum: ela fica protegida pela sua senha e por um código de recuperação que só você recebe."
>
> "Importante: se você esquecer a senha **e** perder o código de recuperação, ninguém, nem a Valorum, consegue recuperar os dados da nuvem."
>
> "Para sincronizar, o servidor ainda vê informações técnicas: sua conta, quais meses têm registros, quando cada um foi alterado e o tamanho aproximado deles. Os valores, descrições e indicadores ficam cifrados."
>
> "A mesma senha que protege a chave é usada para entrar na conta e passa pelo nosso serviço de login. Use uma senha forte e exclusiva."

**Atenção para o Marketing (N4, T-0013):** "Use uma senha forte" só pode ir ao ar depois de SEC-02 corrigida (condição b). Hoje a política limita a senha a 6 a 8 caracteres. Enquanto isso, use só "Use uma senha que você não usa em outros serviços". No app, a tela do código de recuperação já mostra esse aviso (`KEY_PASSWORD_NOTE`, em `KeyringPanel.tsx`).

[HIPÓTESE] A última frase é a forma honesta de tratar I4 enquanto ele existir. A redação final é decisão de Marketing com o Revisor de Conformidade BR.

### 6.2 O que **não** pode ser dito

| Afirmação proibida | Por quê |
|---|---|
| "Nem nós vemos seus números", "a Valorum não consegue ler seus dados", "nem a equipe tem acesso" | Falso hoje: a senha passa pelo servidor de autenticação e abre a chave (I4, ameaça 7); quem controla o código entregue pode alterá-lo (ameaça 9) |
| "Seus números ficam só no seu aparelho" | Falso: vão para a nuvem, cifrados |
| "O servidor não sabe nada sobre você" ou "anonimato total" | Metadados visíveis (§2.4); e-mail e perfil ficam em claro |
| "Criptografia de nível militar", "100% seguro", "impossível de hackear" | Sem base técnica; depende da senha (SEC-02), do aparelho e do código entregue |
| "Recuperamos seus dados se você esquecer a senha" | Só com o código de recuperação |
| "Auditado" ou "certificado" | Não houve auditoria externa (N/D). A revisão interna do Engenheiro de Segurança não é auditoria |
| "Todos os dados antigos já estão cifrados" | Só os que o dono sincronizou com a versão nova; backups antigos não mudam |

Toda afirmação de privacidade deve passar pelo Revisor de Conformidade BR (CDC e LGPD) antes de ser publicada e ser registrada em `06_MARKETING/MAPA_DE_AFIRMACOES.md`.

---

## 7. Requisitos antes do lançamento (para decisão da Diretoria)

| # | Requisito | Por quê | Estado |
|---|---|---|---|
| R1 | **Separação de segredos**: a senha enviada ao Supabase Auth deve ser derivada no aparelho e ser diferente da KEK (ex.: `HKDF(PBKDF2(senha), "auth")` para o login e outra derivação para a KEK) | Sem isso, o servidor de autenticação recebe o segredo que abre a DEK (I4) | **Pendente**. Não implementado (§7.1) |
| R2 | SEC-02: política de senha unificada (mínimo de 8 a 12, máximo de 128) | Ameaças 8 e 14 | Pendente (outra tarefa) |
| R3 | Teste em staging de `updateUser({data})` (mescla) e do restante da §5.3 | Risco alto de implementação | Pendente; exige aprovação humana |
| R4 | Substituir web e mobile ao mesmo tempo e bloquear versões antigas | Ameaça 13 | Pendente (D-009) |
| R5 | Verificar a retenção de backups do Supabase | Ameaça 11 | Pendente (humano, painel) |

### 7.1 Por que a separação de segredos (R1) não foi implementada nesta rodada

[DADO OBSERVADO na leitura do código] Contas existentes têm, no Supabase Auth, o hash da senha **digitada**. Para trocar o login por uma senha derivada sem quebrar essas contas, seria preciso:

1. No login, tentar a senha derivada e, se falhar, a digitada; quando a digitada funcionar, trocar no servidor pela derivada (`updateUser({password: derivada})`).
2. Alterar a Edge Function `valorum-recovery`, que recebe a senha nova em claro e a grava no servidor. O código dela não está nesta cópia (N/D).
3. Ajustar o convite (`AccessGate`, `updateUser({password})`), a troca de senha e a política de senha do projeto no painel do Supabase (a derivada tem cerca de 43 caracteres e a política atual limita a 8).
4. Aceitar que, depois da migração de uma conta, a web de 25/10 e o app 1.3.0 deixam de conseguir entrar nela (agrava o bloqueio R4).

Os itens 2 e 3 exigem mudar código de servidor e configuração em produção, o que está fora do escopo autorizado. O item 1, sozinho, não protege nada enquanto a redefinição de senha continuar enviando a senha em claro. Por isso o R1 fica como pendência para a Diretoria decidir (escopo, tarefa própria e aprovação para mexer no servidor).

[HIPÓTESE] Mesmo com o R1, quem controla o código entregue ao navegador continua podendo capturar a senha (ameaça 9). O R1 elimina a exposição passiva ao servidor de autenticação, não a ameaça de código alterado.

---

## 8. Pendências

| Pendência | Motivo | Para quem |
|---|---|---|
| R1 a R5 (§7) | Decisão, servidor de produção ou painel | Diretoria / humano |
| Teste manual no navegador e no app | Não feito nesta rodada | Tarefa de QA |
| `tests/ui.test.tsx` (falha também no base) e `tests/security.test.ts` (não compila no base) | Anteriores a esta tarefa | Tarefa separada |
| ESLint sem configuração na cópia | Anterior a esta tarefa | Tarefa separada |
| Residuais de aparelho novo (ameaças 2, 3 e 5) | Exigiriam um registro de versão fora do alcance do servidor (ex.: verificação entre aparelhos), além do escopo de D-009 | Registro para decisão futura |
