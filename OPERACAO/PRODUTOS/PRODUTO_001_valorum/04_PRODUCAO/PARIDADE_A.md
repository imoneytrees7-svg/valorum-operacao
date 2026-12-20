# Paridade A: navegação, visão geral, meses, avisos e ajustes gerais (base × produção web 25/10)
- Produto: PRODUTO_001_valorum · Fase: — · Tarefa: T-0014
- Autor: Desenvolvedor Frontend · Data: 2026-12-19 · Versão: v1

> Código em `C:\Users\User\Documents\VALORUM\worktrees\paridade-a`, branch `paridade-a`, a partir de `6a1d695` (já com E2EE). Referência de comportamento: bundle `C:\Users\User\Documents\VALORUM\referencia-producao\index-CKHwEiBq.js`. Para ler o bundle eu o reformatei (esbuild + prettier) numa cópia temporária, e todas as evidências abaixo são trechos literais dele [DADO OBSERVADO, arquivo local baixado em 19/12/2026 segundo `LEIA.txt`]. Nenhum trecho do bundle foi copiado para o código: tudo foi reescrito em TypeScript/React legível, nos padrões da base. Não houve deploy, push, publicação, instalação de pacotes nem acesso ao Supabase ou à API de produção. `node_modules` já existia na worktree e não foi versionado.

## Resumo
- Feito: navegação nova (seções, busca, notificações, ocultar valores, saudação, mês de referência, trilho de meses), Visão geral, lançamento rápido com Desfazer, Copiar resumo, avisos de offline e conflito, registro do service worker, layout de Administração de acessos, redirect dinâmico do cadastro, correção do texto do checklist e ajustes do gráfico de distribuição da renda.
- Não feito, por pertencer a Patrimônio (T-0015) ou Cartões (T-0016): os itens "Meses: transportar saldo / A classificar" (estão dentro do painel de investimentos da produção), as validações de investimentos e de cartões e a página `administracao.html`, cujo conteúdo é N/D.
- Testes [RESULTADO COMPROVADO]: `npm run typecheck` sem erros; `npm test` com **76/76** (suíte principal) + **8/8** (casca em jsdom) = **84 aprovados, 0 falhas**. A linha de base era 66/66. `npm run build` OK, já gerando `dist/sw.js`.

## Commits (branch `paridade-a`)
| Commit | Conteúdo |
|---|---|
| `7cdd225` | Texto do checklist; redirect do cadastro com `location.origin` |
| `34510e0` | Registro do service worker na web; `build-sw.mjs` no `npm run build` |
| `60b2676` | Lógica pura: seções, rotas por hash, saudação, mês de referência, busca, notificações, lançamento rápido/desfazer, resumo copiável, máscara de valores, resumo da carteira |
| `f15c497` | Casca nova do App, Visão geral, janelas, lançamento rápido com toast e Desfazer, layout de administração, `save` com retorno booleano |
| `38c939d` | Gráfico "Distribuição da renda mensal" (rótulo acessível, centro, cores) |

## Itens da seção 4.1 da BASE_TECNICA
Todos os itens marcados como FEITO são [RESULTADO COMPROVADO] pelos testes citados na mesma linha. A coluna "Evidência" traz texto literal do bundle de produção.

| # | Item (4.1) | Status | Evidência na produção | Arquivos alterados | Teste | Commit |
|---|---|---|---|---|---|---|
| 1 | Navegação: barra superior com 5 seções | **PARCIAL** | `items: h === "pessoal" ? [["overview","Visão geral"],["months","Meses"],["investments","Patrimônio"],["cards","Cartões"],["audit","Auditoria"]] : [["overview","Visão geral"],["months","Meses"]]`; `"aria-label": "Seções principais"`; indicador `v-nav-indicator` | `src/App.tsx`, `src/components/shell/MainNav.tsx`, `src/lib/navigation.ts`, `src/components/shell/shell.css`; removido `src/components/Sidebar.tsx` | `paridade.test.ts` "seções principais…", "rotas por hash…"; `shell.test.tsx` "cabeçalho…", "hash #meses…" | 60b2676, f15c497 |
| 2 | Busca global (Ctrl+K) | FEITO | `title: "Buscar (Ctrl+K)"`; `"aria-label": "Buscar páginas e lançamentos"`; `placeholder: "Busque uma página, mês ou lançamento…"`; atalho `(ctrlKey\|\|metaKey) && key==="k" \|\| key==="/"`; `.slice(0, 20)` | `src/lib/navigation.ts` (`searchTargets`), `src/App.tsx` | `paridade.test.ts` "busca global…"; `shell.test.tsx` "busca com Ctrl+K…" | 60b2676, f15c497 |
| 3 | Central de notificações com contador | FEITO | `` "aria-label": `Notificações: ${hr} não lidas` ``; avisos `"Você está offline"`, `"Conflito de sincronização"`, `" sem marcação de pagamento"`; `"Marcar todas como lidas"` | `src/lib/navigation.ts` (`buildNotifications`), `src/App.tsx` | `paridade.test.ts` "notificações…"; `shell.test.tsx` "cabeçalho…" (contador 1 offline), "hash #meses…" (lista) | 60b2676, f15c497 |
| 4 | Ocultar/mostrar valores (`sessionStorage`) | FEITO | `sessionStorage.getItem("valorum-hide-" + c.user_id) === "true"`; formatação `sm ? "R$ ••••••" : …` | `src/lib/calc.ts` (`setMaskedValues`, `fmtBRL`), `src/App.tsx` | `paridade.test.ts` "resumo copiável e ocultação…"; `shell.test.tsx` "ocultar valores…" | 60b2676, f15c497 |
| 5 | Saudação por horário e "Mais ações" | FEITO | `getHours() < 12 ? "Bom dia" : getHours() < 18 ? "Boa tarde" : "Boa noite"`; `title: "Mais ações"`; `"aria-label": "Mais ações do mês"` | `src/lib/navigation.ts` (`greeting`), `src/App.tsx`, `src/components/Overview.tsx` | `paridade.test.ts` "saudação…"; `shell.test.tsx` "cabeçalho…", "mais ações copia…" | 60b2676, f15c497 |
| 6 | "Mês de referência", "Meses do ano", "Consolidado dos meses" | FEITO | `"aria-label": "Mês de referência"`; `className: "v-month-rail", "aria-label": "Meses do ano"`; `children: "Consolidado dos meses"`; mês padrão `b * 12 + (b === ke.getFullYear() ? ke.getMonth() + 1 : 1)` | `src/lib/navigation.ts` (`referenceMonth`), `src/App.tsx` | `paridade.test.ts` "saudação, mês de referência…"; `shell.test.tsx` "hash #meses…" | 60b2676, f15c497 |
| 7 | Visão geral: primeiro uso e próximos compromissos | FEITO | `v.totalSaidas ? "Tudo marcado como pago" : "Seu mês começa aqui"`; `"Acompanhe os próximos compromissos" : "Adicione suas receitas e despesas"` | `src/components/Overview.tsx` | `shell.test.tsx` "cabeçalho…" (primeiro uso), "visão geral: aviso…" | f15c497 |
| 8 | Lançamento rápido de receita/despesa com categoria | **PARCIAL** | `"Registrar receita"`, `"Registrar despesa"`, `"Salvar lançamento"`, `"Ex.: salário, prestação de serviço"`, `"Ex.: mercado, moradia"`, `"Custo variável"`, `"Custo fixo"`, `"Receita registrada."`; gravação `{id, item, previsto, real, recordedOn, pago:false, cardId?, parcelasRestantes?…}` | `src/lib/navigation.ts` (`addQuickEntry`, `monthForDate`), `src/components/QuickEntryDialog.tsx`, `src/App.tsx` | `paridade.test.ts` "lançamento rápido…"; `shell.test.tsx` "lançamento rápido…" | 60b2676, f15c497 |
| 9 | Desfazer último lançamento | FEITO | `ce("Lançamento desfeito.")`; `"Não foi possível desfazer."`; `"Revise o registro no mês antes de desfazer."` (lê o cofre de novo e recusa conflito) | `src/lib/navigation.ts` (`removeQuickEntry`), `src/App.tsx` | `paridade.test.ts` "lançamento rápido…"; `shell.test.tsx` "lançamento rápido…" | 60b2676, f15c497 |
| 10 | Copiar resumo do mês | FEITO | `` `Valorum · ${me.label} / ${me.year}\nRenda: …\nDespesas: …\nSobra: …` ``; `"Resumo copiado."`; `"Não foi possível copiar. Verifique a permissão do navegador."` | `src/lib/navigation.ts` (`monthSummaryText`), `src/App.tsx` | `paridade.test.ts` "resumo copiável…"; `shell.test.tsx` "mais ações copia…" | 60b2676, f15c497 |
| 11 | Novos blocos de resumo | **PARCIAL** | Visão geral: `"Receitas menos despesas registradas no mês"`, `"Sobra de "`, `"Evolução do patrimônio"`, `"Sua carteira"`. Gráfico do mês: `"aria-label": "Distribuição da renda mensal"`, `"Renda do mês"`, cores `{ fixos: "#0C1A2E", variaveis: "#C9A35A", sobra: "#1E7A55" }`. "Sobra do mês (receitas − despesas)" já existia na base. | `src/components/Overview.tsx`, `src/lib/portfolio.ts`, `src/components/MonthPieChart.tsx` | `shell.test.tsx` "visão geral…", "gráfico de distribuição…"; `paridade.test.ts` "resumo da carteira…" | f15c497, 38c939d |
| 12 | Meses: transportar saldo anterior e "Valores anteriores — A classificar" | NÃO FEITO (escopo de T-0015) | Os dois textos estão **dentro do painel de investimentos** (`pw`, seção "Gerenciar investimentos"): `children: "Transportar o último saldo anterior para este mês" }), a.jsx(vw, …), … a.jsx("h2", { children: "Valores anteriores — A classificar" })`. Não pertencem à tela de Meses. | — | — | — |
| 13 | Avisos de offline e de conflito no topo | FEITO | `"Existem alterações em outro dispositivo para revisar."` com botão `"Revisar"` (`role: "alert"`, `v-warning`); rodapé `"Offline · cópia local criptografada"` / `"Alterações aguardando sincronização"`; marca `Offline` no cabeçalho; painel de dados em janela `"Dados e sincronização"` | `src/App.tsx`, `src/components/shell/Dialog.tsx` | `shell.test.tsx` "cabeçalho…" (offline e rodapé), "hash #meses…" (aviso offline) | f15c497 |
| 14 | PWA: registro do service worker | FEITO | `"serviceWorker" in navigator && window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => console.warn("Cache offline indisponível; mantenha o servidor local aberto.")))` | `src/pwa/registerServiceWorker.ts`, `src/main.tsx`, `package.json` (build chama `scripts/build-sw.mjs`), `MOBILE_README.md` | `paridade.test.ts` "service worker é registrado só na web…" | 34510e0 |
| 15 | Admin: layout "Administração de acessos" e `administracao.html` | **PARCIAL** | `a.jsx("span", { children: "VALORUM · Administração de acessos" })` com `"Meu dashboard"` e `"Sair e bloquear"`; `title: "Segurança da conta"` em janela. `administracao.html` não aparece no bundle (conteúdo N/D). | `src/auth/AccessGate.tsx`, `src/components/shell/shell.css` | Coberto por typecheck/build. Sem teste automatizado (o fluxo depende do perfil admin vindo do Supabase). | f15c497 |
| 16 | Validações novas | **PARCIAL** | Feitas: `"Confira o valor, a descrição e a data."`, `"Parcelamento exige cartão e entre 1 e 600 parcelas."`, `"Crie o calendário do mês escolhido antes de registrar."`, `"Resolva o conflito deste mês em Dados e sincronização."`, `"A alteração não foi salva. Confira o painel de dados."`, `"Valor monetário inválido."` (`money`). Ficam para T-0015/T-0016: `"Ticker inválido."`, `"Data inválida."`, `"Cartões inválidos."`, `"Registros de investimentos inválidos ou duplicados."` e a validação de `valorInicial`/`rendimentoMensal` no backup. | `src/lib/navigation.ts`, `src/lib/portfolio.ts`, `src/App.tsx` | `paridade.test.ts` "lançamento rápido…", "resumo da carteira…" | 60b2676, f15c497 |
| 17 | Cadastro: redirect de confirmação dinâmico | FEITO | `emailRedirectTo: location.origin` | `src/auth/signupRedirect.ts`, `src/auth/AccessGate.tsx` | `paridade.test.ts` "redirect do cadastro…" | 7cdd225 |
| 18 | Checklist: correção de texto | FEITO | `label: "Reinvesti todos os dividendos e juros que recebi?"` | `src/components/Checklist.tsx` | `shell.test.tsx` "gráfico… e texto do checklist…" | 7cdd225 |

**Fora da seção 4.1, também reproduzido** [DADO OBSERVADO no bundle]: tela de abertura `"Abrindo seu espaço financeiro…"` com `"Tentar novamente"`; rotas por hash `#dashboard`, `#visao`, `#auditoria`, `#meses`, `#meses/<chave>`, gravadas com `history.replaceState`; `save()` do `useOffline` retornando `true`/`false`; página empresarial `"AMBIENTE EMPRESARIAL"` / `"Clareza para o seu negócio"`; janela modal com foco preso, Esc e clique fora.

## Compatibilidade de dados com a produção
- Nenhum formato novo de armazenamento. Tabelas, chaves (`months/<mês>`), cofre `valorum-vaults-v1` e sincronização ficam iguais. `src/crypto`, `src/offline/sync.ts`, `src/offline/store.ts` e `src/auth/keyring*` **não foram alterados**.
- A linha criada pelo lançamento rápido tem os mesmos campos da produção (`id` UUID, `item`, `previsto`, `real`, `recordedOn`, `pago:false` em despesas e, com cartão, `cardId`, `parcelasRestantes`, `parcelaAtual`, `totalParcelas`). Ela vai para o mesmo bloco que a produção usaria: `entradas`, `saidasFixos`, `saidasVariaveis` ou `parcelamentos`.
- `sessionStorage` usa a mesma chave da produção: `valorum-hide-<user_id>`.
- Única mudança em arquivo de dados/estado: `src/offline/useOffline.ts`, onde `save` agora retorna `Promise<boolean>`. Os chamadores antigos ignoravam o retorno, então nada quebra.

## Diferenças conscientes
1. **Patrimônio e Cartões fora da barra de seções** até T-0015/T-0016 (`AVAILABLE_SECTIONS` em `src/App.tsx`). A busca também omite essas páginas. Os botões "Gerenciar investimentos" e "Explorar patrimônio" da Visão geral abrem o mês de referência, onde a base guarda os saldos de investimento. Os hashes `#patrimonio` e `#cartoes` são ignorados.
2. **Lançamento rápido sem campos de cartão e parcelas na tela.** A regra pura (`addQuickEntry`) já implementa e testa o caminho com cartão, mas a tela só vai expor esses campos com o módulo Cartões (T-0016).
3. **Redirect do cadastro no app nativo** continua `https://www.valorumdash.com.br`, porque a origem do WebView (`https://localhost`) não serve como destino de e-mail. Na web usa `location.origin`, como a produção.
4. **Service worker só na web.** O app nativo continua sem SW, porque os arquivos já vêm embarcados. O conteúdo de `sw.js` é o do `scripts/build-sw.mjs` da base, já que o `sw.js` da produção não está na referência (N/D).
5. **Estilos.** A folha CSS da produção não faz parte da referência. Reescrevi as classes `v-*` em `src/components/shell/shell.css` (mobile primeiro, com foco visível e respeito a `prefers-reduced-motion`), com as cores do bundle (#0C1A2E, #C9A35A). A aparência é aproximada, não idêntica.
6. **Barra inferior móvel removida.** A produção não tem `Sidebar`. O botão voltar do Android (`valorum:back`) agora fecha a janela aberta ou volta à Visão geral.
7. **Ano sem calendário.** Se o ano corrente não tiver calendário, a casca abre o ano mais recente existente. Na produção, o seletor ficaria sem meses. É um efeito defensivo e não acrescenta recurso.
8. **"Convites e cadastros" no app nativo** continua abrindo o site no navegador, como a base já fazia.

## Pendências
- Itens 12 e 16 (parte de investimentos) → T-0015 (Patrimônio). Parte de cartões dos itens 8 e 16 → T-0016 (Cartões). As seções `investments` e `cards` entram em `AVAILABLE_SECTIONS` e em `available()` no `src/App.tsx`. `src/lib/portfolio.ts` já existe com o resumo mínimo da carteira e deve ser ampliado, não duplicado.
- `administracao.html` (item 15): conteúdo N/D. Depende de obter o arquivo publicado.
- Sem teste automatizado do layout de administração. Falta também a verificação visual em navegador real e em Android/iOS: o app não foi aberto, porque o login chamaria o Supabase de produção.
- O bundle subiu de 548,80 kB (BASE_TECNICA) para 600,39 kB, e o aviso do Vite de chunk acima de 500 kB continua. Code splitting fica fora do escopo.

## Limitações
- A comparação com a produção foi feita lendo o bundle minificado. Lógica sem texto pode ter diferenças que não percebi [HIPÓTESE].
- O teste de integração da casca roda em jsdom, com o navegador simulado offline. A sincronização real e o Supabase não foram exercitados.
- As classes CSS seguem os nomes da produção, mas o visual não foi comparado com telas da produção.

## Próximos passos
- Revisão do código pelo Revisor de Código (T-0014).
- T-0015 e T-0016 ativam suas seções na casca. Depois, merge das branches de paridade com a branch de T-0013, com atenção a `src/auth/AccessGate.tsx`, que as duas tarefas alteram.
