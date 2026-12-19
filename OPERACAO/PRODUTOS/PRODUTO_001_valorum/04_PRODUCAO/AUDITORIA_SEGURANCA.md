# Auditoria de segurança da base e checklist do Supabase
- Produto: PRODUTO_001_valorum · Fase: — (base técnica) · Tarefa: T-0009
- Autor: Engenheiro de Segurança (consolidado pela Diretoria em leitura direta do código) · Data: 2026-12-19 · Versão: v1

> **Escopo e restrição:** auditoria estática **somente em leitura** na cópia de trabalho `C:\Users\User\Documents\VALORUM\valorum-app`. **Nenhum** arquivo de código foi modificado, o projeto original `Valorum-Mobile-Independente` não foi tocado e **nenhuma chamada ou teste** foi feito contra a API de produção do Supabase.
> **Legenda:** **[DADO OBSERVADO]** (arquivo:linha) · **[HIPÓTESE]** · **N/D** (não verificável sem acesso ao painel do Supabase / código das Edge Functions).

---

## 1. Resumo executivo
| Severidade | Qtd | Principais achados |
|---|---|---|
| **CRÍTICA** | 1 | `payload` enviado em **JSON legível (sem criptografia E2E)** ao sincronizar com `valorum_documents` (`src/offline/sync.ts:11,15,33`), conflitando diretamente com a promessa `"nem nós vemos seus números"` |
| **ALTA** | 2 | Política de senha fraca e divergente (`6–8` caracteres em `passwordPolicy.ts:1-7` vs `8–128` com complexidade em `RecoveryPanel.tsx:9`); risco de RLS aberto `USING (true)` nas tabelas legadas citadas em `ANALISE_VALORUM.md` §4-A (**N/D** em produção até conferência humana) |
| **MÉDIA** | 2 | Acesso `offline` não revalida `enabled` após desativação/cancelamento (`AccessGate.tsx:23` + `vault.ts:28-40`); URL/chave pública e `emailRedirectTo` fixos para produção (`supabaseClient.ts:2-3`, `AccessGate.tsx:26`), elevando risco ao testar sandbox |
| **BAIXA** | 3 | Cofre local (`vault.ts`) reutiliza `salt` nas mutações sem `additionalData` (AAD); ausência de checagem de versão/integridade extra no `AccountPanel.tsx:10` (`r.data.error` sem optional chaining); metadados em `localStorage` (`useOffline.ts:12-13,50`) sem dados financeiros |

**Pontos positivos confirmados:**
- **[DADO OBSERVADO]** Nenhum segredo/credencial privada encontrado no repositório (`service_role`, `sb_secret`, `.env`, keystores, `.p12`, `.jks`, `PRIVATE KEY`, `sk_live` — apenas `android/local.properties` local e a chave pública `sb_publishable_...`).
- **[DADO OBSERVADO]** Criptografia local sólida no desenho: `AES-GCM` 256 bits, `PBKDF2-SHA256` com **600.000 iterações**, salt aleatório de 16 bytes, IV novo de 12 bytes a cada `encrypt()`, chave não extraível em memória (`extractable: false`), e `backupCrypto.ts:24,33` usa `additionalData` (AAD) + limite de 30 MB + validação estrutural em `store.ts:32-53`.
- **[DADO OBSERVADO]** `persistSession: false` e `detectSessionInUrl: false` em `supabaseClient.ts:4` reduzem persistência de token no `localStorage`.
- **[DADO OBSERVADO]** Nenhum uso de `dangerouslySetInnerHTML`, `innerHTML`, `eval()` ou `new Function` em `src/`.
- **[DADO OBSERVADO]** `navigator.locks` protege contra concorrência de escrita no cofre e na sincronização (`vault.ts:31,44,52`, `sync.ts:63`).

---

## 2. Achados detalhados (código auditado)

| ID | Severidade | Local exato | Evidência / impacto | Recomendação |
|---|---|---|---|---|
| SEC-01 | **CRÍTICA** | `src/offline/sync.ts:11,15,33` | **[DADO OBSERVADO]** `record = { user_id: owner, kind: table, month_key: ..., payload: body, updated_at: ... }` envia `body` (receitas, despesas, patrimônio, cartões, KPIs) em **JSON legível**. Embora o armazenamento local no IndexedDB (`vault.ts`) seja cifrado, a cópia sincronizada na nuvem **não é cifrada ponta a ponta**. **Impacto comercial/jurídico (Regras §1):** não é verdadeiro afirmar `"nem nós vemos seus números"` ou `"seus números ficam só no seu aparelho"` enquanto `sync.ts` enviar texto claro ao servidor. | **Opção 1 (recomendada se mantiver promessa de privacidade local):** cifrar `payload` com a chave do cofre (E2EE) antes do `POST`/`PATCH` em `valorum_documents` (exige tratar busca/conflito por versão). **Opção 2:** ajustar a copy, termos e política de privacidade (LGPD) deixando explícito que dados sincronizados ficam legíveis no servidor protegido por RLS. |
| SEC-02 | **ALTA** | `src/auth/passwordPolicy.ts:1-7`, `src/auth/PasswordPanel.tsx:19-20`, `src/auth/RecoveryPanel.tsx:9` | **[DADO OBSERVADO]** `passwordPolicy.ts` **restringe** cadastro/convite/troca a **6–8 caracteres** sem requisito de complexidade, mas a chave do cofre AES-256-GCM deriva dessa senha (`vault.ts:16-19`). Em contraste, `RecoveryPanel.tsx:9` exige **8–128 caracteres** com maiúscula, minúscula, número e símbolo. Quem redefine senha com ≥9 caracteres fica incompatível com `changeVaultPassword()` e `PasswordPanel` (`maxLength={8}`). | Unificar política em `passwordPolicy.ts` (mín. 8–12 caracteres, máx. 128, sem teto de 8), atualizar `PasswordPanel.tsx` e `AccessGate.tsx:33` para usar a mesma regra. |
| SEC-03 | **ALTA** | `ANALISE_VALORUM.md` §4-A (backend Supabase — **N/D** no código local) | **[DADO OBSERVADO no repo público antigo]** As migrations de `Valorum-Dash` criavam políticas RLS `USING (true)` para `anon` em `months`, `checklist_state`, `biz_months`, `biz_kpis`. Não é possível confirmar se essas tabelas existem ou contêm dados no projeto de produção sem acesso ao painel do Supabase. | Executar imediatamente o **Checklist do Supabase (seção 3)** antes de qualquer publicação comercial ou anúncio. |
| SEC-04 | **MÉDIA** | `src/auth/AccessGate.tsx:19,23` + `src/auth/vault.ts:28-40` | **[DADO OBSERVADO]** No `mode === 'offline'`, `unlock(email, password)` não recebe `profile` online e confia no `state.profile` gravado no cofre. Uma conta desativada (`enabled = false`) ou com assinatura vencida continua acessando dados locais indefinidamente sem internet. | Para modelo de assinatura, decidir explicitamente: (a) acesso offline de leitura sempre liberado aos próprios dados (modelo pró-usuário) **ou** (b) exigir revalidação online a cada X dias (com aviso claro antes da compra — CDC). |
| SEC-05 | **MÉDIA** | `src/lib/supabaseClient.ts:2-3`, `src/auth/AccessGate.tsx:26` | **[DADO OBSERVADO]** URL do Supabase (`eqhmitxvysklellagjuv.supabase.co`), chave pública `sb_publishable_...` e `emailRedirectTo: 'https://www.valorumdash.com.br'` estão fixos no código. Chave publishable é pública por natureza (segurança real depende de RLS), mas dificulta isolar staging/sandbox de produção ao testar checkout/webhooks. | Parametrizar via `import.meta.env.VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` / `VITE_APP_URL` antes de F08 (sandbox). |
| SEC-06 | **BAIXA** | `src/auth/vault.ts:15,44` | **[DADO OBSERVADO]** `iv` é renovado corretamente a cada gravação (`getRandomValues(12)`), mas não há `additionalData` (AAD) ligando o envelope ao `user_id`/`id` (diferente de `backupCrypto.ts:24,33`). | Incluir `additionalData` (ex.: `valorum-vault:v1:${id}`) em nova versão do envelope com migração compatível. |
| SEC-07 | **BAIXA** | `src/auth/AccountPanel.tsx:10` | **[DADO OBSERVADO]** `if (r.data.error)` pode lançar `TypeError` se a Edge Function retornar corpo vazio/nulo (`r.data === null`). Também usa `confirm()` nativo em decisões administrativas (`AccountPanel.tsx:14-15`). | Trocar por `r.data?.error` e validar schema de resposta. |
| SEC-08 | **BAIXA** | `src/offline/useOffline.ts:12-13,50` | **[DADO OBSERVADO]** `localStorage` guarda apenas `valorum-auto-<user_id>` e `valorum-last-<user_id>` (preferência booleana e timestamp ISO). Sem dados financeiros ou tokens. | Manter (risco residual mínimo); opcionalmente mover para dentro do cofre cifrado ou limpar ao excluir conta (LGPD). |

**Dependências (`package.json`):** não foi executado `npm audit` com rede nem qualquer instalação. **[DADO OBSERVADO]** `@supabase/supabase-js` `2.117.2`, `react` `18.3.1`, `vite` `7.3.6`, `@capacitor/core` `8.5.3`. Recomenda-se rodar `npm audit` em momento autorizado antes de F08.

---

## 3. Checklist acionável para o humano verificar no painel do Supabase
> **Por que humano:** a operação não possui (e não deve receber) credenciais administrativas do Supabase. Nenhum teste foi feito contra a API de produção.

| # | Onde no painel do Supabase | O que verificar | Risco se falhar | Status |
|---|---|---|---|---|
| 1 | **Table Editor / Database → Tables** | Conferir se existem as tabelas legadas `months`, `checklist_state`, `biz_months`, `biz_kpis` | Exposição pública se houver políticas `USING (true)` (seção 4-A de `ANALISE_VALORUM.md`) | [ ] Pendente |
| 2 | **Authentication → Policies (RLS)** | Confirmar que **RLS está ATIVADO (`ON`)** em **todas** as tabelas `valorum_*` (`valorum_profiles`, `valorum_documents`, `valorum_access_requests`, futura `valorum_subscriptions`) e que nenhuma política usa `USING (true)` ou `WITH CHECK (true)` para `anon` | Leitura/alteração/exclusão de dados de outros clientes | [ ] Pendente |
| 3 | **Policies de `valorum_documents`** | Confirmar filtro `auth.uid() = user_id` em SELECT, INSERT, UPDATE e DELETE | Vazamento cruzado entre contas (note: `sync.ts:9` envia `user_id` no query param, mas **somente a RLS no servidor** garante isolamento!) | [ ] Pendente |
| 4 | **Policies de `valorum_profiles`** | Confirmar que usuário comum **não** consegue atualizar `role`, `enabled` ou `access_type` (impedir auto-promoção a `admin` ou reativação após cancelamento) | Escalada de privilégio / fraude de assinatura | [ ] Pendente |
| 5 | **Database → Functions (RPCs)** | Revisar `valorum_activate` e `valorum_decide_request`: conferir `SECURITY DEFINER`, `search_path` fixo, checagem de `role = 'admin'` em `valorum_decide_request` e `REVOKE EXECUTE FROM PUBLIC/anon` | Qualquer usuário aprovar convites ou ativar contas | [ ] Pendente |
| 6 | **Edge Functions (`valorum-invitations`, `valorum-recovery`, `valorum-b3`)** | Conferir: validação de JWT/admin em `invitations`; rate limit/expiração/tentativas máximas do código de 6 dígitos em `recovery`; CORS restrito a `https://www.valorumdash.com.br`; ausência de logs com senha/token/dados financeiros | Enumeração de e-mails, força bruta no OTP de 6 dígitos, abuso de envio de e-mail | [ ] Pendente |
| 7 | **Authentication → URL Configuration** | Conferir `Site URL` e `Redirect URLs` permitidas (somente domínios oficiais; remover `localhost` se não usado em produção) | Open redirect / sequestro de link de convite | [ ] Pendente |
| 8 | **Authentication → Providers / Password** | Alinhar comprimento mínimo de senha com SEC-02 e conferir proteção contra vazamento/rate limit | Contas com senhas fracas | [ ] Pendente |
| 9 | **Database → Backups / Logs & API Keys** | Confirmar política de backup (e compatibilidade com exclusão a pedido do titular — LGPD) e confirmar que `service_role` nunca apareceu em bundles front-end ou repositórios | Perda definitiva de dados / não conformidade LGPD | [ ] Pendente |

---

## Limitações
- Código-fonte de produção (`index-CKHwEiBq.js` de 25/10/2026) não foi localizado; a auditoria inspecionou a base `valorum-app` (12/10/2026). As diferenças listadas em `BASE_TECNICA.md` (ex.: `valorum-b3`, `administracao.html`) precisam de auditoria adicional quando o código for consolidado.
- Backend (SQL, RLS, Edge Functions, secrets do Supabase, CORS e configurações do Auth) = **N/D** nesta auditoria estática; depende da verificação humana via checklist acima.
- Nenhum teste dinâmico (DAST/pentest) ou `npm audit` online foi executado.

## Próximos passos
1. Humano executa o **Checklist do Supabase** (seção 3) e registra o resultado (sem colar chaves/segredos no repositório).
2. Decisão de **Produto + Comercial + Diretoria** sobre **SEC-01**: implementar E2EE real na sincronização **ou** remover a afirmação `"nem nós vemos seus números"` / `"só no seu aparelho"` da copy e adequar termos/privacidade (LGPD).
3. Na etapa de engenharia (se F02 for aprovado pelo humano): corrigir SEC-02 (política de senha unificada ≥8–12 caracteres), SEC-04 (regra de expiração/leitura offline), SEC-05 (variáveis de ambiente para sandbox), SEC-06 e SEC-07.
