# E2EE na sincronização do Valorum (SEC-01 / D-009)

- **Tarefa:** T-0011 · **Responsável:** Desenvolvedor Frontend · **Data:** 2026-12-19
- **Decisão de origem:** D-009 (APROVADA pelo humano: "Implementar criptografia")
- **Escopo:** só a cópia de trabalho local. Nada foi publicado, enviado ou implantado. Nenhum teste usou o Supabase real.

---

## 1. Resumo, branch e commits

[DADO OBSERVADO] O `payload` enviado a `valorum_documents` agora sai do aparelho cifrado com AES-256-GCM, usando uma chave de dados (DEK) aleatória por usuário. A DEK fica guardada na conta (`user_metadata.valorum_keyring`) apenas cifrada: uma cópia pela senha e outra por um código de recuperação de 120 bits. Registros antigos em texto claro continuam legíveis e são regravados cifrados na sincronização seguinte. Se um registro cifrado não abre, a sincronização para com erro explícito e nada é sobrescrito.

| Item | Valor |
|---|---|
| Repositório | `C:\Users\User\Documents\VALORUM\valorum-app` (git local) |
| Branch | `e2ee-sync`, criada a partir de `97cf6d3` |
| Commit 1 | `1e09887`: chave de dados, keyring e cifragem dos documentos sincronizados |
| Commit 2 | `d0a0332`: telas do código de recuperação e integração com login e troca de senha |
| Commit 3 | `b6993dc`: testes automatizados da sincronização cifrada e inclusão no runner |
| Push / deploy / publish | Não feitos (fora do escopo autorizado) |
| Pasta original `Valorum-Mobile-Independente` | Não alterada |
| Esquema do banco | Não alterado (mesmas colunas de `valorum_documents`) |

### Arquivos

| Arquivo | Tipo | O que faz |
|---|---|---|
| `src/crypto/e2eeConfig.ts` | novo | Flag central `E2EE_SYNC = true` e o aviso de compatibilidade |
| `src/crypto/encoding.ts` | novo | Base64 estrito e Base32 Crockford |
| `src/crypto/keyring.ts` | novo | Gera a DEK e o código; cria, abre, valida e re-cifra o keyring |
| `src/crypto/docCrypto.ts` | novo | Cifra e decifra o envelope dos documentos, com validação estrita |
| `src/auth/keyringFlow.ts` | novo | Fluxos com o Supabase Auth: `establishKeyring`, `repairKeyring`, `prepareKeyringForPasswordChange` |
| `src/auth/KeyringPanel.tsx` | novo | Telas "Guarde seu código de recuperação" e "Informe o código de recuperação" |
| `src/auth/vault.ts` | alterado | Mantém a DEK em memória no contexto do cofre (`attachDataKey`, `dataKey`); nunca a persiste |
| `src/offline/sync.ts` | alterado | Cifra em `request()`, decifra no mapeamento, marca registros legados e os regrava cifrados (`reencryptLegacy`) |
| `src/auth/AccessGate.tsx` | alterado | Abre ou cria o keyring no login online, antes de liberar o app; pede o código após uma redefinição de senha |
| `src/auth/PasswordPanel.tsx` | alterado | Envia a senha nova e o keyring re-cifrado no mesmo `updateUser` |
| `tests/e2ee.test.ts` | novo | 15 testes (ver seção 4) |
| `tests/core.test.ts` | alterado | Abre uma DEK de teste após o `unlock` (o envio agora exige a chave) |
| `scripts/test.mjs` | alterado | Inclui `e2ee` na lista do runner |

---

## 2. Desenho

### 2.1 Formatos

**Keyring** em `user.user_metadata.valorum_keyring`, gravado com `supabase.auth.updateUser({data:{valorum_keyring}})`:

```json
{"v":1,"kdf":"PBKDF2-SHA256","iterations":600000,
 "pw":{"salt":"<16 B b64>","iv":"<12 B b64>","wrapped":"<48 B b64>"},
 "rc":{"salt":"<16 B b64>","iv":"<12 B b64>","wrapped":"<48 B b64>"}}
```

**Documento**: o campo `payload` de `valorum_documents` passa a ser:

```json
{"valorum_e2ee":1,"iv":"<12 B b64>","ct":"<b64 de AES-256-GCM(JSON do documento) + tag 16 B>"}
```

### 2.2 Algoritmos e AAD

| Elemento | Algoritmo | AAD (texto UTF-8) |
|---|---|---|
| DEK | AES-256-GCM, `crypto.subtle.generateKey`, uma por usuário | — |
| Chave da senha (KEK pw) | PBKDF2-SHA256, 600.000 iterações, salt de 16 B | — |
| Chave do código (KEK rc) | PBKDF2-SHA256, 600.000 iterações, salt de 16 B, sobre o código normalizado | — |
| Cópia `pw` da DEK | AES-GCM `wrapKey('raw')`, IV de 12 B | `valorum-keyring:v1\|<user_id>\|pw` |
| Cópia `rc` da DEK | AES-GCM `wrapKey('raw')`, IV de 12 B | `valorum-keyring:v1\|<user_id>\|rc` |
| Documento | AES-256-GCM com a DEK, IV aleatório de 12 B a cada gravação | `valorum-doc:v1\|<user_id>\|<kind>\|<month_key>` |

Na decifragem, a AAD é montada com o `user_id` da sessão, o `kind` pedido no filtro e o `month_key` devolvido pelo servidor. Se a linha for movida para outro mês, outro tipo ou outra conta, ela deixa de abrir. Isso foi testado.

**Validação estrita ao ler**, no estilo de `backupCrypto.ts`:
- Keyring: campos exatos, `v === 1`, `kdf === 'PBKDF2-SHA256'`, `iterations === 600000`, tamanho em Base64 e tamanho decodificado de salt, IV e wrapped.
- Envelope: campos exatos `valorum_e2ee`, `iv` e `ct`; marcador igual a 1; IV de 12 B; `ct` de no mínimo 16 B e no máximo 5 MB + tag.

Um keyring malformado gera erro e nunca é substituído por um novo.

**Código de recuperação**: 15 bytes aleatórios (120 bits), em Base32 Crockford, 24 símbolos exibidos em 6 grupos (`XXXX-XXXX-XXXX-XXXX-XXXX-XXXX`). Na digitação, o app aceita minúsculas, espaços e hífens, e troca I/L por 1 e O por 0.

### 2.3 Onde fica cada chave

| Segredo | Onde fica | Persistido? |
|---|---|---|
| Senha | Digitada pela pessoa; o Supabase Auth guarda só o hash dele | Não, no aparelho |
| DEK em claro | Memória do app, no contexto do cofre (`vault.ts`), como `CryptoKey` extraível | **Não** (some ao sair ou recarregar) |
| DEK cifrada (pw, rc) | `user_metadata.valorum_keyring` no Supabase Auth | Sim, só cifrada |
| Código de recuperação | Mostrado uma única vez; a pessoa guarda | Não, em nenhum lugar do sistema |
| Chave do cofre local | Derivada da senha, em memória (inalterado) | Não |

[HIPÓTESE] A DEK precisa ser extraível em memória para ser re-cifrada na troca de senha. Um código malicioso rodando na página (XSS) conseguiria lê-la, assim como já conseguiria ler os dados em claro na tela.

### 2.4 Metadados que continuam visíveis ao servidor

| Metadado | Visível? | Motivo |
|---|---|---|
| `user_id` | Sim | RLS e filtro por dono |
| `kind` (`months`, `checklist_state`, `biz_months`, `biz_kpis`) | Sim | Filtro por tipo |
| `month_key` (ex.: `2026-03`) | Sim | Filtro e ordenação; mostra quais meses têm dados |
| `updated_at` | Sim | Guarda contra sobrescrita (PATCH condicional) e momento de cada edição |
| Tamanho aproximado | Sim | `ct` ≈ tamanho do JSON + 16 B, em Base64 (×4/3), mais cerca de 40 caracteres de envelope; revela a ordem de grandeza do volume de lançamentos |
| Quantidade de registros por tipo e mês | Sim | Uma linha por `kind`/`month_key` |
| Keyring | Sim, só cifrado | Fica em `user_metadata`. [HIPÓTESE] O Supabase costuma incluir `user_metadata` no JWT de acesso, então o keyring cifrado também viaja no token |
| Valores, descrições, KPIs, checklists | **Não** | Ficam dentro de `ct` |
| E-mail, perfil, pedidos de acesso | Sim (inalterado) | Outras tabelas, fora do escopo de D-009 |

---

## 3. Fluxos

| Fluxo | O que acontece | Onde no código |
|---|---|---|
| Login online, conta já com keyring | Depois do `unlock` do cofre local, abre a DEK com a senha (`establishKeyring`) e a guarda em memória; só então o app é liberado e a sincronização pode rodar | `AccessGate.tsx` → `keyringFlow.ts` |
| Primeira vez (sem keyring) | Gera DEK e código, grava com `updateUser({data:{valorum_keyring}})` e relê com `getUser()`. Se outro aparelho gravou um keyring no mesmo instante, usa o do servidor. Mostra o código **uma única vez**, com o aviso de perda; o app só abre depois que a pessoa digita os 4 últimos caracteres | `establishKeyring`, `RecoveryCodeNotice` |
| Convite | Define a senha (`updateUser({password})`) e segue o fluxo de primeira vez | `AccessGate.tsx` |
| Troca de senha (Segurança) | Reautentica com a senha atual, abre o keyring do usuário recém-autenticado e confere que a DEK em memória é a mesma. Re-cifra só a cópia `pw` e envia `updateUser({password, data:{valorum_keyring}})` numa **única** chamada, dentro de `changeVaultPassword` (que mantém a proteção de resposta perdida). Os documentos não são re-cifrados | `PasswordPanel.tsx`, `prepareKeyringForPasswordChange` |
| Recuperação (senha redefinida por e-mail) | A senha nova não abre o keyring (`KeyringLocked`). Se a pessoa informou a "senha anterior deste dispositivo" (fluxo `relinkVault`), o app tenta abrir com ela. Se não der, pede o código de recuperação; com ele, abre a DEK e grava nova cópia `pw` com a senha nova. Há a opção "Continuar sem sincronizar": o app abre e a sincronização avisa que a chave não está aberta | `repairKeyring`, `RecoveryCodePrompt` |
| Offline | `unlock` sem rede, como antes. A DEK não é aberta e nada é sincronizado: `request()` exige sessão e, ao enviar, exige a DEK. Teste: nenhuma chamada de rede sem a chave | `sync.ts` |
| Migração de registro legado | Payload sem `valorum_e2ee` é aceito e marcado (`isLegacyRow`). Depois de `acceptRemote`, `synchronize()` o regrava cifrado via PATCH com `updated_at=eq.<versão lida>` e `updated_at` novo. Se 0 linhas forem atualizadas (outro aparelho mudou o registro), nada é gravado e a próxima sincronização tenta de novo | `reencryptLegacy` |
| Registro cifrado que não abre | Erro explícito com tipo/mês. A sincronização inteira é interrompida, sem POST/PATCH e sem mudança no cofre local | `docCrypto.ts`, `sync.ts` |
| Flag desligada (`E2EE_SYNC=false`) | Volta a enviar texto claro e pula o keyring no login; ainda decifra registros cifrados se a DEK estiver aberta | `e2eeConfig.ts` |

---

## 4. Testes e resultados reais

Todos os comandos rodaram na branch `e2ee-sync`, em 2026-12-19, com Node 24.18.0.

| Comando | Resultado [DADO OBSERVADO] |
|---|---|
| `npm run typecheck` | Código de saída 0, sem erros |
| `npm run build` | Código de saída 0, "built in 15.32s". Aviso do Vite: chunk `index-*.js` com 561,07 kB (> 500 kB). Não é erro; pode ser anterior à mudança (não comparado) |
| `npm test` | **50 testes, 50 passaram, 0 falhas** (duração ≈ 19,2 s). Inclui os 15 novos de `e2ee` |

### Testes novos (`tests/e2ee.test.ts`, sem rede, com WebCrypto do Node, `fetch` e cliente Supabase simulados)

| # | Teste | Cobre |
|---|---|---|
| 1 | flag central de E2EE ligada nesta branch | `E2EE_SYNC` |
| 2 | documento faz ida e volta e não expõe texto claro | Ida e volta; IV novo a cada cifragem |
| 3 | AAD: trocar month_key, kind ou user_id faz a decifragem falhar | AAD (e chave errada) |
| 4 | ciphertext ou IV adulterados e envelope malformado falham | Adulteração; validação do envelope |
| 5 | keyring: senha errada falha, código de recuperação abre a mesma DEK | Senha errada; código abre; código errado ou curto; AAD do keyring (outra conta, troca pw↔rc) |
| 6 | troca de senha re-cifra o keyring e a DEK continua a mesma | `rc` intacto; senha antiga deixa de abrir; documentos antigos continuam legíveis |
| 7 | keyring malformado é rejeitado na leitura | 14 variantes inválidas |
| 8 | login online: primeira vez cria keyring e código; depois abre com a senha | Criação única; senha errada; keyring malformado nunca é substituído |
| 9 | criação concorrente: se outro aparelho gravou antes, usa a chave do servidor | Corrida entre aparelhos |
| 10 | recuperação: senha nova não abre; código abre e re-cifra com a senha nova | Fluxo (c); também pela senha anterior |
| 11 | troca de senha envia senha e keyring no mesmo updateUser | Fluxo (b), via `changeVaultPassword` |
| 12 | sincronização envia payload cifrado e decifra a resposta | POST cifrado sem texto claro; GET decifrado; linha movida de mês falha |
| 13 | sem a chave aberta não envia nada (ex.: acesso offline) | Zero chamadas de rede |
| 14 | registro legado em claro é aceito e regravado cifrado com guarda de updated_at | Migração; não regrava duas vezes |
| 15 | falha ao decifrar registro cifrado interrompe a sincronização sem sobrescrever | Zero gravações; cofre local idêntico; chave diferente também falha |

### Verificações fora do runner

| Verificação | Resultado [DADO OBSERVADO] |
|---|---|
| `tests/ui.test.tsx` rodado à parte | 1 passa, 1 falha ("interface abre offline…", `TypeError … reading 'click'`). **A mesma falha ocorre no commit base `97cf6d3`**, então não foi causada por esta mudança |
| `tests/security.test.ts` | Não compila nem no base: importa `../server/valorum-invitations/security`, que não existe na cópia. N/D |
| Teste manual no navegador ou no app | Não feito. N/D |

---

## 5. Limitações e riscos

| Risco | Gravidade | Detalhe | Mitigação |
|---|---|---|---|
| Perda da senha **e** do código | Alta (aceita em D-009) | Os dados da nuvem ficam ilegíveis para sempre; nem a Valorum recupera. A cópia local do aparelho continua abrindo com a senha do cofre | Aviso na tela do código; confirmação dos 4 últimos caracteres; dizer isso claramente na comunicação e nos termos |
| Código exibido uma só vez | Média | Se a pessoa fechar o app na tela do código, ele não aparece de novo. A senha continua funcionando | Futuro: função "gerar novo código" (re-cifra a cópia `rc` com a DEK em memória). Não implementado |
| Backups antigos do Supabase | Alta | Backups e PITR anteriores à migração podem conter os payloads em texto claro. Regravar cifrado não apaga backups. [HIPÓTESE] retenção depende do plano Supabase (N/D) | Verificar no painel a retenção de backups; avaliar se é preciso esperar o ciclo expirar antes de afirmar que "não há texto claro no servidor" |
| Registros nunca sincronizados após o deploy | Média | Um registro legado só é regravado quando o dono sincroniza com a versão nova. Contas inativas continuam em texto claro | Comunicar; avaliar migração assistida ou exclusão de contas inativas |
| Compatibilidade com produção e mobile | **Bloqueante** | A web em produção (25/10) e o app 1.3.0 não leem o envelope. [HIPÓTESE, pela leitura do código base] Para eles o documento parece um mês vazio (`payload.data` inexistente). Uma edição feita neles grava texto claro por cima do registro, e o espalhamento `{...sent.row}` tende a manter `valorum_e2ee`/`iv`/`ct` junto com os dados novos. A versão nova recusa esse envelope misto como "formato inválido" e para a sincronização daquele usuário até a correção manual | Ativar web e mobile ao mesmo tempo; bloquear versões antigas (ex.: versão mínima); `E2EE_SYNC` permite gerar build sem cifragem |
| Keyring apagado ou trocado por quem tem a sessão | Média | `user_metadata` pode ser alterado pelo próprio usuário autenticado (ou por quem roubar a sessão). Se o keyring for apagado, o próximo login cria uma DEK nova: os registros antigos passam a falhar (erro explícito, sem sobrescrita), mas meses **novos** seriam gravados com a DEK nova | Futuro: recusar criar keyring se já houver documentos cifrados na conta; ou guardar o keyring em tabela com RLS restritiva (exige mudar o esquema, fora do escopo) |
| Janela de corrida na criação | Baixa | Dois aparelhos criando keyring no mesmo instante: o app relê e adota o do servidor, mas um intervalo mínimo permanece | Testado o caso principal (teste 9) |
| Metadados visíveis | Média | `month_key`, `updated_at`, tamanho e número de registros continuam visíveis (seção 2.4) | Documentado; a comunicação não pode dizer que o servidor "não sabe nada" |
| Política de senha fraca (SEC-02) | Alta | A cópia `pw` é tão forte quanto a senha (hoje de 6 a 8 caracteres, sem complexidade). Com o keyring em `user_metadata`, quem obtiver o keyring pode tentar adivinhar a senha offline; os 600 mil ciclos de PBKDF2 encarecem, mas não impedem, um ataque a senhas de 6 a 8 caracteres | Corrigir SEC-02 (mínimo de 8 a 12 caracteres, máximo de 128) antes do lançamento. O código de recuperação (120 bits) não tem essa fraqueza |
| Não testado contra o servidor real | Alta | N/D: o comportamento real de `updateUser({data})` (mesclar ou substituir `user_metadata`), a reordenação jsonb, o limite de tamanho de metadados/JWT, se há trigger que altera `updated_at`, e a resposta `return=representation` do PATCH | Testar em projeto Supabase de staging, com aprovação humana, antes de qualquer ativação |
| Edge Function `valorum-recovery` | Média | Redefine a senha no servidor sem tocar no keyring, como esperado. O fluxo (c) foi testado só com mocks | Teste ponta a ponta em staging |
| XSS | Média | A DEK fica extraível em memória (seção 2.3) | CSP e revisão de dependências (fora do escopo) |

---

## 6. Texto para a comunicação

### 6.1 O que **pode** ser dito, somente depois que a versão nova estiver no ar na web e no mobile e as versões antigas forem bloqueadas

> "Seus lançamentos são criptografados no seu aparelho antes de irem para a nuvem. A chave fica protegida pela sua senha e por um código de recuperação que só você recebe. A equipe da Valorum não tem essa chave e não consegue ler os valores dos seus lançamentos guardados na nuvem."
>
> "Importante: se você esquecer a senha **e** perder o código de recuperação, ninguém, nem a Valorum, consegue recuperar os dados da nuvem."
>
> "Para sincronizar, o servidor ainda vê informações técnicas: sua conta, quais meses têm registros, quando cada um foi alterado e o tamanho aproximado deles. Os valores, descrições e indicadores ficam cifrados."

### 6.2 O que **não** pode ser dito

| Afirmação proibida | Por quê |
|---|---|
| "Seus números ficam só no seu aparelho" | Falso: vão para a nuvem, cifrados |
| "Nem nós vemos seus números", **antes** do lançamento nas duas plataformas e da migração | Hoje a produção (25/10) e o app 1.3.0 ainda enviam texto claro; registros antigos e backups podem ter texto claro |
| "O servidor não sabe nada sobre você" ou "anonimato total" | Metadados visíveis (seção 2.4); e-mail e perfil ficam em claro |
| "Criptografia de nível militar", "100% seguro" ou "impossível de hackear" | Sem base técnica; segurança depende da senha (SEC-02), do aparelho e de XSS |
| "Recuperamos seus dados se você esquecer a senha" | Só com o código de recuperação; sem ele, não há recuperação dos dados da nuvem |
| "Auditado" ou "certificado" | Não houve auditoria externa (N/D) |
| "Todos os dados antigos já estão cifrados" | Só os que o dono sincronizou com a versão nova; backups antigos não são alterados |

Toda afirmação de privacidade deve passar pelo Revisor de Conformidade BR (CDC e LGPD) antes de ser publicada.
