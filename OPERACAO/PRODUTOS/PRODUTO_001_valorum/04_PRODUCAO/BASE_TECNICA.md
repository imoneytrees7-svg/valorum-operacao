# Base técnica do Valorum: cópia de trabalho, build, arquitetura e diferenças para a produção
- Produto: PRODUTO_001_valorum · Fase: — · Tarefa: T-0008
- Autor: Engenheiro de Onboarding de Codebase · Data: 2026-12-19 · Versão: v1

> Fontes: projeto mobile ORIGINAL `C:\Users\User\Documents\VALORUM\Valorum-Mobile-Independente\valorum-mobile` (copiado, não alterado); cópia de trabalho `C:\Users\User\Documents\VALORUM\valorum-app`; bundle de produção `C:\Users\User\Documents\VALORUM\referencia-producao\index-CKHwEiBq.js` (baixado de www.valorumdash.com.br em 19/12/2026, segundo `LEIA.txt`); `OPERACAO/DIRETORIA/ANALISE_VALORUM.md`. Nenhuma chamada foi feita ao Supabase, e nada foi publicado, enviado por push ou implantado.

## Resumo em 1 linha
O Valorum (base 1.3.0) é uma SPA React + Vite + TypeScript, empacotável com Capacitor (Android/iOS). Os dados financeiros ficam num cofre IndexedDB cifrado no aparelho e são sincronizados com uma única tabela do Supabase (`valorum_documents`). O acesso funciona por convite e aprovação do administrador.

## Explicação de 5 minutos
- **Tarefas no código:** login/convite/cadastro com Supabase Auth; aprovação manual de acesso; desbloqueio de um cofre local AES-GCM com a senha; edição de meses pessoais (receitas, despesas, parcelas, investimentos) e empresariais (contas, recebíveis, KPIs); projeções e saúde financeira calculadas localmente; sincronização com controle de conflito; backup cifrado ou legível; painel admin de convites.
- **Entradas:** formulários de UI, link de convite `#invite=<hash>` (web) ou `appUrlOpen` (nativo), arquivos de backup JSON.
- **Saídas:** IndexedDB `valorum-vaults-v1` (cifrado), REST `valorum_documents`, RPCs `valorum_activate` e `valorum_decide_request`, Edge Functions `valorum-invitations` e `valorum-recovery`, arquivos JSON exportados.
- **Arquivos-chave:** `src/main.tsx` → `src/auth/AccessGate.tsx` → `src/auth/vault.ts` → `src/App.tsx` → `src/offline/useOffline.ts` → `src/offline/store.ts` e `src/offline/sync.ts`.
- **Caminho principal:** formulário de login → `supabase.auth.signInWithPassword` → `valorum_profiles` → `unlock()` do cofre → `App` → `useOffline.save()` → `store.edit()` (cofre) → `synchronize()` → `fetch /rest/v1/valorum_documents`.

---

## 1. Cópia de trabalho

| Item | Valor |
|---|---|
| Caminho | `C:\Users\User\Documents\VALORUM\valorum-app` |
| Origem | `C:\Users\User\Documents\VALORUM\Valorum-Mobile-Independente\valorum-mobile` (não alterada) |
| Método | `robocopy /E /XD node_modules dist android\app\build ios\App\build .idea` (292 arquivos, 7,59 MB copiados; código de saída 1 = cópia concluída sem falhas) |
| Repositório | `git init`; identidade local `Operacao IA <operacao@localhost>`; `core.autocrlf=false` |
| Commit inicial | `97cf6d31bcda9a7fabccecef7c531cae0df5bfed` (curto `97cf6d3`): "Base: projeto mobile 1.3.0 de 12/10/2026 (cópia)" |
| Arquivos versionados | 191 |
| Estado após build e testes | `git status` limpo (0 alterações); `dist/` e `.test-run/` ignorados |

**.gitignore** [DADO OBSERVADO]: o original já tinha `node_modules/`, `dist/`, `.env*` (com `!.env.example`), `*.jks`, `*.keystore`, `*.p12`, `*.mobileprovision`, `android/local.properties`, `android/.gradle/`, `android/**/build/`, `ios/**/DerivedData/`, `.test-run/`, `test-results/` e `playwright-report/`. Na cópia acrescentei `.idea/`, `android/.idea/` e `ios/App/build/`. Ficam fora do git também, por `android/.gitignore` e `ios/.gitignore`, as cópias do bundle web em `android/app/src/main/assets/public` e `ios/App/App/public`.

**Verificação de segredos** [DADO OBSERVADO]. Rodei `git grep --cached` com os padrões service_role, eyJhbGci (JWT), sb_secret, PRIVATE KEY, sk_live, SUPABASE e `password=`:
- Nenhum `.env`, keystore ou `local.properties` foi versionado. Nenhuma chave `service_role`, `sb_secret_`, JWT ou chave privada aparece no código.
- **Chave pública (publishable, equivalente à anon)** e URL do Supabase estão escritas direto no código:
  - `src/lib/supabaseClient.ts` linha 2: `source='https://eqhmitxvysklellagjuv.supabase.co'`
  - `src/lib/supabaseClient.ts` linha 3: `apiKey='sb_publishable_624OTd…'` (prefixo `sb_publishable_`, chave pública)
  - `index.html` linha 7: o domínio do Supabase também aparece no `connect-src` da CSP.
- A produção usa o **mesmo projeto Supabase** (`eqhmitxvysklellagjuv.supabase.co` aparece no bundle de produção).
- A assinatura de release Android lê variáveis de ambiente (`android/app/build.gradle` linhas 3–6: `VALORUM_UPLOAD_STORE`, `VALORUM_UPLOAD_STORE_PASSWORD`, `VALORUM_UPLOAD_ALIAS`, `VALORUM_UPLOAD_KEY_PASSWORD`). Não há valores no repositório.

## 2. Build e testes

Ambiente: Node v24.18.0, npm 11.16.0, Windows PowerShell 5.1.

| Comando | Resultado real | Observações |
|---|---|---|
| `npm ci --no-audit --no-fund` | [RESULTADO COMPROVADO] OK: "added 461 packages in 35s" | Avisos: pacotes depreciados `uuid@7.0.3`, `glob@9.3.5`, `eslint@9.39.5`; `allow-scripts` informou que `esbuild@0.28.2` e `sharp@0.32.6` têm scripts de instalação ainda não aprovados. Os scripts **não foram aprovados** nesta tarefa, e build e testes funcionaram assim mesmo. |
| `npm run typecheck` (`tsc --noEmit -p tsconfig.app.json`) | [RESULTADO COMPROVADO] OK, código de saída 0, sem erros | — |
| `npm run build` (`tsc` + `vite build`) | [RESULTADO COMPROVADO] OK, código de saída 0, "built in 13.70s", 1580 módulos | Saída: `dist/index.html` 0,92 kB; `index-fam2XW0v.css` 50,53 kB; `index-D_B1tY9G.js` 548,80 kB (gzip 155,33 kB) e 5 chunks `web-*.js` (plugins Capacitor web). O Vite avisou que há um chunk acima de 500 kB. O hash `index-D_B1tY9G.js` é igual ao do bundle já presente em `android/.../public` e `ios/.../public`, ou seja, o build é reprodutível. |
| `npm test` (`node scripts/test.mjs`) | [RESULTADO COMPROVADO] **35 aprovados, 0 falhas**, código de saída 0 | `scripts/test.mjs` compila e roda só 6 arquivos: `core`, `accounts`, `installments`, `forecast`, `health`, `mobile`. |
| Playwright (`npm run test:mobile`) | Não executado (fora do escopo) | — |

**Testes que existem mas não rodam em `npm test`** [DADO OBSERVADO]: `tests/ui.test.tsx`, `tests/invitations.test.ts`, `tests/recovery.test.ts`, `tests/security.test.ts`, `tests/worker.test.mjs` e `tests/mobile-e2e/layout.spec.ts` (Playwright). `scripts/test-accounts.mjs` roda só `accounts`. Não executei os cinco primeiros, então o resultado deles é N/D.

## 3. Arquitetura

### 3.1 Tipo e runtime
- **Tipo:** SPA (single page) web, empacotada como app nativo via Capacitor 8.5.3 (`capacitor.config.ts`: `appId br.com.valorumdash.app`, `webDir dist`).
- **Runtime:** navegador ou WebView. Dependências de produção (`package.json`): React 18.3.1, `@supabase/supabase-js` 2.117.2, `lucide-react`, plugins `@capacitor/*`. Tailwind 4 via PostCSS. Não há roteador: a navegação é feita por estado React.
- **Entry points:** `index.html` → `src/main.tsx`, que renderiza `<NativeStatus/>` e `<AccessGate/>`.

### 3.2 Estrutura de pastas

| Caminho | Finalidade | Observações |
|---|---|---|
| `src/auth/` | Login, convite, cadastro, aprovação, cofre, senha, recuperação, painel admin | `AccessGate.tsx` é a porta de entrada; `vault.ts` faz a criptografia |
| `src/offline/` | Armazenamento local, sincronização, backup e painel de dados | `store.ts`, `sync.ts`, `useOffline.ts`, `backupCrypto.ts`, `OfflinePanel.tsx`, `BackupTransfer.tsx` |
| `src/lib/` | Tipos e cálculos puros | `calc.ts`, `forecast.ts`, `health.ts`, `installments.ts`, `calendar.ts`, `bizCalc.ts`, `types.ts`, `bizTypes.ts`, `supabaseClient.ts` |
| `src/components/` | Telas pessoais | `DashboardAnual`, `MonthView` (inclui `SummaryCards`, `BudgetBlock`, `Checklist`, `InvestimentoCard`, `MonthPieChart`, `FinancialHealth`, `AdvisorChat`), `FinancialForecast`, `Sidebar` |
| `src/components/biz/` + `BizMonthView`, `BizDashboardAnual` | Telas empresariais | Burn rate, CAC/LTV, ciclo de caixa, fluxo de caixa, inadimplência, margem de contribuição, ROAS/DRE, simulador |
| `src/mobile/` | Integração nativa | `platform.ts` (abrir link externo, exportar via Filesystem/Share), `useNative.ts` (deep link de convite, botão voltar, teclado), `NativeStatus.tsx` (rede), `MobileTable.tsx`, `mobile.css` |
| `scripts/` | Testes e utilitários | `test.mjs`, `test-accounts.mjs`, `build-sw.mjs` (gera `dist/sw.js`, mas **não** é chamado por `npm run build`), `serve.py`, `windows-server.ps1` |
| `tests/` | Testes Node (esbuild + `node --test`, `fake-indexeddb`, `jsdom`) e Playwright | Ver seção 2 |
| `android/`, `ios/` | Projetos nativos gerados pelo Capacitor | `AndroidManifest.xml` com `allowBackup="false"` |
| `public/` | Ícones, marca, `manifest.webmanifest` | Não tem `sw.js`, `administracao.html` nem `vercel.json` |

### 3.3 Fluxo login → aprovação → cofre → sincronização [DADO OBSERVADO em `src/auth/AccessGate.tsx`]
1. **Modos** (linha 38): `login` ("Já tenho conta"), `invite` ("Tenho um convite"), `request` ("Solicitar convite") e `offline` ("Acesso offline").
2. **Convite:** `consumeInvitationFragment` (`src/auth/invitationLink.ts`) lê `#invite=<hex 32–256>` e limpa a URL. No app nativo, `useNative` aceita apenas `https://www.valorumdash.com.br/#invite=…`. O envio faz `supabase.auth.verifyOtp({token_hash, type:'invite'})`, depois `auth.updateUser({password})` e chama `complete()`.
3. **Cadastro:** `supabase.auth.signUp` com `emailRedirectTo:'https://www.valorumdash.com.br'` fixo no código (linha 26).
4. **Login:** `supabase.auth.signInWithPassword`, depois `complete()`.
5. **`complete()`** (linha 19): exige `email_confirmed_at`, então lê `valorum_profiles` (`user_id,email,username,role,enabled,registration_source,access_type`) do usuário.
   - Sem linha: mostra "Solicitar acesso", que faz `insert` em `valorum_access_requests` (`user_id`, `email`) e lê o `status` (`approved`, `rejected` ou pendente).
   - `enabled=false`: erro "Conta sem acesso ativo."
   - `username` nulo: tela "Escolha seu nome de usuário", que chama `supabase.rpc('valorum_activate',{p_username})`.
   - Caso contrário: `unlock(email,password,profile)`.
6. **Aprovação (admin):** `src/auth/AccountPanel.tsx` chama `supabase.functions.invoke('valorum-invitations',{action:'list'|'requests'|'invite'})` e `supabase.rpc('valorum_decide_request',{target,approve})`. O painel só abre se `profile.role==='admin'`. No app nativo, o botão abre o site no navegador.
7. **Cofre** (`src/auth/vault.ts`): a chave do registro é o SHA-256 do e-mail. A chave AES-GCM 256 vem de PBKDF2-SHA-256 com 600.000 iterações sobre a senha e um salt aleatório de 16 bytes. O envelope `{salt,iv,data,pending?}` é gravado no IndexedDB `valorum-vaults-v1`, store `vaults`. A chave fica **só em memória** (`context`), e `navigator.locks` serializa o acesso. Sem cofre local e sem perfil (modo offline no primeiro uso), dá erro. Troca de senha: `changeVaultPassword` grava um envelope `pending` antes de atualizar a senha remota. `relinkVault` re-cifra o cofre quando a senha mudou em outro lugar.
8. **App** (`src/App.tsx`): `useOffline()` carrega as entradas do cofre e monta meses pessoais e empresariais pelo calendário (`src/lib/calendar.ts`; chaves `YYYY-MM` e chaves legadas de 2026/2027).
9. **Edição:** `useOffline.save(table,row)` → `store.edit()`. A entrada vai para o cofre com `dirty=true`, `revision+1` e o estado anterior salvo em `history`. O hook avisa outras abas via `BroadcastChannel('valorum-data-<user_id>')`.
10. **Sincronização** (`src/offline/sync.ts`): roda 1,2 s depois de uma edição, a cada 60 s e quando a conexão volta, se a opção automática (`localStorage valorum-auto-<id>`) estiver ligada.
    - Envia cada entrada `dirty` sem conflito: faz GET do registro remoto; se a base local diverge do remoto, marca conflito.
    - Se o registro existe, faz `PATCH` condicional `updated_at=eq.<versão>`; se não existe, faz `POST`.
    - Depois baixa todas as tabelas com paginação de 500 e aplica com `acceptRemote`.
    - Registros que estão na base local mas sumiram da nuvem viram conflito em vez de serem apagados.
    - `localStorage valorum-last-<id>` guarda a data da última sincronização.

### 3.4 Onde os dados ficam

| Dado | Local | Evidência |
|---|---|---|
| Lançamentos pessoais e empresariais, checklist, KPIs, histórico de edições | IndexedDB `valorum-vaults-v1` / `vaults`, **cifrado** (AES-GCM) | `src/auth/vault.ts` linhas 11–15 |
| Mesmo conteúdo, no servidor | Supabase REST `valorum_documents`, colunas `user_id`, `kind` (`months`, `checklist_state`, `biz_months`, `biz_kpis`), `month_key`, `payload` (JSON), `updated_at` | `src/offline/sync.ts` linhas 9–15. **O `payload` vai em JSON legível pelo servidor (não é cifrado no cliente)** [DADO OBSERVADO: `body:JSON.stringify(record)` com `payload:body`] |
| Perfil e permissão | `valorum_profiles` (leitura no cliente) | `AccessGate.tsx` linha 19 |
| Pedidos de acesso | `valorum_access_requests` (insert e select no cliente) | `AccessGate.tsx` linha 29 |
| Ativação de usuário | RPC `valorum_activate(p_username)` | `AccessGate.tsx` linha 24 |
| Decisão de pedido | RPC `valorum_decide_request(target, approve)` | `AccountPanel.tsx` linha 14 |
| Convites, listagem de cadastros e pedidos | Edge Function `valorum-invitations` | `AccountPanel.tsx` linha 10 |
| Recuperação de senha por código | Edge Function `valorum-recovery` (fetch direto com `apikey`) | `RecoveryPanel.tsx` linha 10 |
| Preferências | `localStorage` `valorum-auto-<id>` e `valorum-last-<id>` | `useOffline.ts` linhas 12–13 |
| Sessão Supabase | Não persistida (`persistSession:false`) | `src/lib/supabaseClient.ts` linha 4 |
| Cópia legada | IndexedDB `tres-degraus-offline-v1` (somente leitura, importação pelo admin) | `AccountPanel.tsx` linha 15 |

O código SQL, as políticas RLS e o código das Edge Functions **não** estão neste repositório (N/D). O `MOBILE_README.md` afirma que nenhum backend foi alterado.

### 3.5 Variáveis de ambiente
- **App web:** nenhuma. Não há `import.meta.env` em `src/`. URL e chave do Supabase estão fixas em `src/lib/supabaseClient.ts`, e o domínio também em `index.html` (CSP) e `AccessGate.tsx` (`emailRedirectTo`).
- **Android release:** `VALORUM_UPLOAD_STORE`, `VALORUM_UPLOAD_STORE_PASSWORD`, `VALORUM_UPLOAD_ALIAS`, `VALORUM_UPLOAD_KEY_PASSWORD` (`android/app/build.gradle`).

### 3.6 Como rodar como web (sem Capacitor)
- `npm ci`, depois `npm run dev` (Vite) ou `npm run build` seguido de `npm run preview`. O código chama Capacitor só por `Capacitor.isNativePlatform()` e plugins com implementação web, e o build gera os chunks `web-*.js` para esse caso.
- Nesta tarefa o app não foi aberto no navegador, porque qualquer login chamaria o Supabase de produção (proibido nesta tarefa). Por isso a execução web foi verificada só até o build.

### 3.7 Build web equivalente ao da produção [DADO OBSERVADO]
Segundo a ANALISE 4-C, a produção tem `index.html`, `assets/`, `sw.js`, `administracao.html`, `manifest.webmanifest`, ícones e `vercel.json` com CSP.

| Arquivo em produção | Equivalente na base | Situação |
|---|---|---|
| `index.html` + `assets/` | `npm run build` → `dist/` | Existe |
| `manifest.webmanifest` | `public/manifest.webmanifest` (ícone `valorum-mark.svg`) | Existe |
| `sw.js` | `scripts/build-sw.mjs` gera `dist/sw.js` (cache `3-degraus-<hash>`, sem cachear requisições a outras origens) | **Parcial:** o script não está no `npm run build`, e a base **não registra** service worker (o `MOBILE_README` diz "Sem registro de service worker no projeto mobile"). A produção registra `/sw.js` no `load` (bundle de produção: `navigator.serviceWorker.register("/sw.js")`). |
| `administracao.html` | Nenhum | **Falta.** Não está em `public/` nem no bundle de produção (0 ocorrências de "administracao"), então é uma página separada cujo conteúdo é N/D. |
| `vercel.json` (CSP e cabeçalhos) | Só a meta CSP em `index.html` | **Falta** o arquivo (conteúdo citado na ANALISE 4-C). |
| Ícones | `public/icon-192.png`, `icon-512.png`, `brand/*`, SVGs | Existem |

## 4. Diferenças base × produção

**Método** [DADO OBSERVADO]: comparei as strings literais do bundle de produção (`index-CKHwEiBq.js`, 605.941 bytes) com as do bundle gerado pela base (`dist/assets/index-D_B1tY9G.js`), usando scripts Node em `C:\Users\User\AppData\Local\Temp\claude\s\522729526668\scratchpad\diff\` (`extract.mjs`, `extract2.mjs`; saídas `prod_only_broad.txt`, `base_only_broad.txt`, `prod_only_keys.txt`, `ids.json`). O filtro amplo achou **210** strings de UI só na produção e **16** só na base. Há falsos positivos: nomes de mês com aspas diferentes, tickers de exemplo e tokens ICS. As tabelas e RPCs são os mesmos nos dois lados: `valorum_profiles`, `valorum_access_requests`, `valorum_documents`, `valorum_activate`, `valorum_decide_request`.

### 4.1 Recursos que a produção tem e a base não tem

| Tela | Recurso faltante na base | Evidência no bundle de produção | Esforço [HIPÓTESE] |
|---|---|---|---|
| Navegação | Barra superior com 5 seções (no lugar de Sidebar Resumo/Meses/Projeções/Conta) | `[["overview","Visão geral"],["months","Meses"],["investments","Patrimônio"],["cards","Cartões"],["audit","Auditoria"]]`; `"Seções principais"` | M |
| Navegação | Busca global de páginas, meses e lançamentos | `"Buscar (Ctrl+K)"`, `"Buscar páginas e lançamentos"`, `"Busque uma página, mês ou lançamento…"` | M |
| Navegação | Central de notificações com contador | `` `Notificações: ${hr} não lidas` `` | M |
| Navegação | Ocultar/mostrar valores (guardado em `sessionStorage`) | `"Ocultar valores"`, `"Mostrar valores"`, `sessionStorage.getItem("valorum-hide-"+…)` | P |
| Navegação | Saudação por horário e menu "Mais ações" | `"Bom dia"`, `"Boa tarde"`, `"Boa noite"`, `"Mais ações"`, `"Mais ações do mês"` | P |
| Navegação | Seletor "Mês de referência" e lista "Meses do ano" | `"Mês de referência"`, `"Meses do ano"`, `"Consolidado dos meses"` | P |
| Visão geral | Tela de primeiro uso e próximos compromissos | `"Seu mês começa aqui"`, `"Adicione suas receitas e despesas"`, `"Acompanhe os próximos compromissos"` | M |
| Visão geral | Lançamento rápido de receita e despesa com categoria | `"Registrar receita"`, `"Registrar despesa"`, `"Salvar lançamento"`, `"Ex.: salário, prestação de serviço"`, `"Ex.: mercado, moradia"`, `"Custo fixo"`, `"Custo variável"`, `"Receita registrada."` | M |
| Visão geral | Desfazer último lançamento | `"Lançamento desfeito."`, `"Não foi possível desfazer."`, `"Revise o registro no mês antes de desfazer."` | M |
| Visão geral | Copiar resumo do mês | `"Copiar resumo do mês "`, `"Resumo copiado."` | P |
| Visão geral | Novos blocos de resumo | `"Distribuição da renda mensal"`, `"Sobra do mês (receitas − despesas)"`, `"Saldos mensais registrados"`, `"Receitas menos despesas registradas no mês"` | M |
| Meses | Transportar saldo anterior e classificar valores antigos | `"Transportar o último saldo anterior para este mês"`, `"Valores anteriores — A classificar"` | P |
| Patrimônio | Módulo de investimentos com 7 seções | `["Visão geral","Ações","FIIs","Renda fixa","Evolução patrimonial","Planejador","Proventos e alertas"]`; `"Gerenciar investimentos"` | G |
| Patrimônio | Consulta B3 (proventos, data-com) pela Edge Function **`valorum-b3`** | `fetch(Ia+"/functions/v1/valorum-b3",{…body:JSON.stringify({ticker:r,assetClass:e})})`; ticker validado por `/^[A-Z]{4}(3\|4\|11)$/`; `"B3 indisponível no momento."`, `"Resposta B3 inválida."` | G (o código da função é N/D) |
| Patrimônio | Caixa de investimentos, compra e venda, posições, custo médio | `"Caixa insuficiente. Registre o aporte externo antes da compra."`, `"Quantidade insuficiente para venda."`, `" · Custo médio: "`; campos novos `investmentCash`, `investmentMovements`, `positions`, `investmentOpeningRecorded` | G |
| Patrimônio | Correção de saldo, zerar saldo, excluir posição | `"Confirmar correção de saldo"`, `"Zerar saldo"`, `"Excluir posição"`, `"Cancelar correção"`, `"Correção inválida."` | M |
| Patrimônio | Renda fixa por indexador | `"CDI (% do CDI)"`, `"IPCA + (% ao ano)"`, `"LCI"`, `"LCA"`, `"Tesouro"`, `"Taxa contratada (unidade do indexador)"` | M |
| Patrimônio | Proventos: DY, eventos, recebimento | `" · Preço de referência por DY: "`, `"Confirme a quantidade elegível e o recebimento do provento."`, `"Valor recebido difere do evento."`; campos `investmentEvents`, `paymentDate`, `received` | M |
| Patrimônio | Exportar calendário de proventos (.ics) | `"BEGIN:VCALENDAR"`, `"PRODID:-//Valorum//Proventos//PT-BR"`, `download="valorum-provento.ics"`, `"Exportar calendário"` | P |
| Patrimônio | Planejador de renda e aportes; evolução patrimonial | `"Planejador de renda e aportes"`, `"Evolução patrimonial registrada"`, `"Evolução dos saldos de investimentos registrados"` | M |
| Cartões | Cadastro de cartões, compras parceladas no cartão, cartão que vira | `"Registrar compra no cartão"`, `"Salvar cartão"`, `"Virar cartão"`, `"Valor da parcela"`, `"Parcelamento exige cartão e entre 1 e 600 parcelas."`; campos `creditCards`, `cardId`, `cardPurchase` | G |
| Dados e sincronização | Avisos de offline e de conflito no topo | `"Você está offline"`, `"Conflito de sincronização"`, `"Existem alterações em outro dispositivo para revisar."`, `"Offline · cópia local criptografada"` | P |
| PWA | Registro do service worker | `navigator.serviceWorker.register("/sw.js")` | P |
| Admin | Layout "Administração de acessos" e página `administracao.html` | `"VALORUM · Administração de acessos"` (no bundle); `administracao.html` (lista da Vercel, ANALISE 4-C) | P/M (conteúdo do HTML é N/D) |
| Validações | Mensagens novas de validação | `"Valor monetário inválido."`, `"Ticker inválido."`, `"Data inválida."`, `"Cartões inválidos."`, `"Registros de investimentos inválidos ou duplicados."` | P (vêm junto com os recursos acima) |
| Cadastro | Redirect de confirmação dinâmico | Produção: `…tion.origin}` (usa `location.origin`); base: `emailRedirectTo:'https://www.valorumdash.com.br'` | P |
| Checklist | Correção de texto | Produção: `"Reinvesti todos os dividendos e juros que recebi?"`; base: `"Reeginvesti…"` | P |

**Correção da ANALISE 4-B** [DADO OBSERVADO]: "envio de convites por e-mail" **já existe na base** (`AccountPanel.tsx`: "Enviar convite por e-mail", `valorum-invitations` com `action:'invite'`). "Calendário" também existe na base para criar anos (`createCalendar`). O que a base não tem é o **calendário .ics de proventos**.

**Comum aos dois** [DADO OBSERVADO]: os 4 modos de acesso, recuperação de senha (`valorum-recovery`), painel "Convites e cadastros", "Recuperar dados antigos", ambiente Pessoal/Empresarial (a produção tem botões `Pessoal`/`Empresarial`, "Dashboard Empresarial Anual", ROAS), "Auditoria e projeções", backup protegido e legível, cofre `valorum-vaults-v1`.

### 4.2 O que a base tem e a produção não tem

| Recurso | Evidência na base |
|---|---|
| Projetos nativos Android/iOS (Capacitor) e plugins App, Browser, Filesystem, Keyboard, Network, Share, SplashScreen | `android/`, `ios/`, `package.json`, `capacitor.config.ts` |
| Aviso nativo de rede | `NativeStatus.tsx`: "Sem conexão. Alterações ficam neste dispositivo até a sincronização." |
| Deep link de convite com allowlist, botão voltar Android, classe CSS para teclado aberto | `src/mobile/useNative.ts` |
| Exportação via Filesystem + Share nativo | `src/mobile/platform.ts` |
| Navegação mobile (Resumo/Meses/Projeções/Conta, "Escolher mês", "Ambiente") | `src/components/Sidebar.tsx` |
| Tabelas convertidas em cards no celular | `src/mobile/MobileTable.tsx` |
| Admin e recuperação abrem o site no navegador quando nativo | `AccessGate.tsx` linhas 30 e 35 |

## 5. Pontos para assinatura (não implementado)

**O que existe hoje** [DADO OBSERVADO]:
- Perfil em `valorum_profiles` (não `profiles`) com `enabled` (bool), `role` (`admin` ou outro), `access_type` e `registration_source`. O painel admin traduz esses dois últimos campos por `{invitation:'Convite', purchase:'Compra', admin:'Administrador'}` (`AccountPanel.tsx` linha 16).
- O valor `purchase` já existe no rótulo, e o filtro "Compras" já existe no painel. O próprio texto da tela diz "A confirmação de pagamentos será integrada quando o meio de venda for escolhido."
- RPC `valorum_activate(p_username)`: ativa o perfil e define o nome de usuário.
- RPC `valorum_decide_request(target, approve)`: aprova ou recusa pedido em `valorum_access_requests` (status `approved`/`rejected`/pendente).
- Edge Function `valorum-invitations`: ações `list` (paginada de 50, com filtro `source`), `requests` e `invite`.

**Onde o controle por plano entraria:**

| Ponto | Local no código | Situação hoje |
|---|---|---|
| Liberação na entrada | `complete()` em `src/auth/AccessGate.tsx` linha 19 (`if(!r.data.enabled)throw …`) | Só verifica `enabled`; não há plano, validade nem carência |
| Proteção dos dados no servidor | Políticas RLS de `valorum_documents` e RPCs | N/D: SQL não está no repositório |
| Sincronização | `request()` em `src/offline/sync.ts` (mensagem de erro para status ≠ 2xx) | Um 401/403 por assinatura vencida apareceria como "Sincronização recusada (403)", sem tratamento específico |
| Modo offline | `unlock()` sem perfil em `vault.ts` (modo `offline`) | Abre o cofre local sem consultar o servidor; uma restrição por plano não alcança esse modo |
| Origem do cadastro | `registration_source` / `access_type` = `purchase` | Valor previsto; não há tabela de assinaturas, webhook de gateway nem Edge Function de pagamento na base nem no bundle de produção [DADO OBSERVADO: no bundle de produção, a busca por `subscription|assinatura|plano|checkout|stripe|hotmart|kiwify` só encontrou `{data:{subscription:i}}`, do Supabase Auth] |
| Gestão admin | `AccountPanel.tsx` (colunas "Origem", "Acesso atual", "Situação") | Só leitura de `enabled`; não há ação de bloquear ou renovar |

## 6. Riscos e limitações
- **A base não é a produção.** Pela tabela 4.1, faltam a navegação nova, o módulo Patrimônio/B3, Cartões, busca, notificações e desfazer. O código-fonte da função `valorum-b3`, das outras Edge Functions, do SQL e da RLS é N/D.
- **O payload sincronizado não é cifrado no cliente** (`sync.ts`). Isso diverge da frase "nem nós vemos seus números" da ANALISE (seção 2) [DADO OBSERVADO no código].
- **Duas regras de senha diferentes:** `passwordPolicy.ts` aceita de 6 a 8 caracteres (convite, cadastro e troca), enquanto `RecoveryPanel.tsx` exige de 8 a 128 caracteres com maiúscula, minúscula, número e símbolo.
- **Configuração fixa no código:** URL e chave do Supabase e domínio de redirect. Para usar um ambiente de homologação, seria preciso editar o código.
- **Cobertura de testes parcial:** 6 de 11 arquivos de teste Node rodam em `npm test`. O Playwright não foi executado.
- **Bundle de 549 kB** num chunk só (aviso do Vite).
- **Scripts de instalação não aprovados** (`esbuild`, `sharp`). O build funcionou, mas o comportamento em outra máquina ou numa CI é N/D.
- **Comparação por strings é heurística:** as 210 strings têm falsos positivos, e lógica sem texto (cálculos alterados) não aparece no diff. As estimativas P/M/G são [HIPÓTESE].
- **Não verificado:** app aberto no navegador, login real, comportamento contra o Supabase, Android e iOS.

## Limitações
Inspecionei: `package.json`, `index.html`, `vite.config.ts`, `capacitor.config.ts`, `.gitignore`, `MOBILE_README.md`, `WEB_ISOLATION.json`, `public/manifest.webmanifest`, `scripts/test.mjs`, `scripts/build-sw.mjs`, `scripts/test-accounts.mjs` (início), `src/main.tsx`, `src/App.tsx`, `src/lib/supabaseClient.ts`, `src/lib/calendar.ts`, `src/auth/AccessGate.tsx`, `src/auth/vault.ts`, `src/auth/AccountPanel.tsx`, `src/auth/RecoveryPanel.tsx` (início), `src/auth/invitationLink.ts`, `src/auth/passwordPolicy.ts`, `src/offline/store.ts`, `src/offline/sync.ts`, `src/offline/useOffline.ts`, `src/mobile/platform.ts`, `src/mobile/useNative.ts`, `src/mobile/NativeStatus.tsx`, os rótulos de `Sidebar.tsx` e `OfflinePanel.tsx`, `android/app/build.gradle` (linhas 3–6), `AndroidManifest.xml` (allowBackup) e o bundle de produção (buscas pontuais e extração de strings).
Não inspecionei linha a linha: os componentes de cálculo e das telas pessoais e empresariais (`src/components/**`, `src/lib/{calc,forecast,health,installments,bizCalc}.ts`), `backupCrypto.ts`, `BackupTransfer.tsx`, `PasswordPanel.tsx` (além das linhas encontradas na busca), os testes e o código nativo.

## Próximos passos
Fora do escopo desta tarefa, pendentes de decisão da Diretoria: revisão deste documento pelo Revisor de Código e definição da estratégia de recuperação dos recursos da tabela 4.1.
