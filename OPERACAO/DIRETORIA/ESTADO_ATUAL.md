# Estado atual

**Atualizado em:** 2026-12-24 · **Por:** Diretoria (publicação da página de vendas v4, A-0019)

## Situação
Infraestrutura implementada e validada (`OPERACAO/RELATORIO_VALIDACAO_FINAL.md`, motor `ops.mjs` com **57/57 testes passando**). Tarefas de base concluídas (`T-0001` a `T-0005`).
- **Módulo complementar integrado (`D-007`):** rotina diária (`PROCESSOS/ROTINA_DIARIA.md`), trava técnica **WIP = 1**, `rotina status|preparar` (idempotentes) e `ciclo-venda verificar`.
- **Produto ativo (`WIP = 1`):** `PRODUTO_001_valorum` (*Valorum — assinatura de controle financeiro visual*) — **F01 CONCLUÍDA**, **F02 AGUARDANDO APROVAÇÃO HUMANA (`A-0002`)**.
  - **`T-0006`** (`CONCLUIDO` — v2 aprovada pelo `Verificador de Realidade`) → `01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md`.
  - **`T-0007`** (`CONCLUIDO` — v2 aprovada pelo `Verificador de Realidade`) → `01_PESQUISA/VOZ_DO_CONSUMIDOR.md`.
  - **`T-0008`** (`CONCLUIDO` — aprovada pelo `Revisor de Código`) → `04_PRODUCAO/BASE_TECNICA.md`.
  - **`T-0009`** (`CONCLUIDO` — aprovada pelo `Arquiteto de Backend`) → `04_PRODUCAO/AUDITORIA_SEGURANCA.md`.
  - **`T-0011`** (`CONCLUIDO` — rodada 2 aprovada pelo `Engenheiro de Segurança`) → `04_PRODUCAO/E2EE_SINCRONIZACAO.md` · criptografia de ponta a ponta na branch `e2ee-sync` de `C:\Users\User\Documents\VALORUM\valorum-app` (HEAD `6a1d695`, 66/66 testes). **Lançamento bloqueado** até R1–R4.
  - **`T-0012` a `T-0018`, `T-0020` e `T-0021`** (`CONCLUIDO`) → criptografia, reconciliação, paridade A/B/C, landing (prévia privada) e integração na branch `integracao` (9793d8a), em `C:\Users\User\Documents\VALORUM\worktrees\integracao`.
  - **Teste funcional em navegador (21/12):** `08_QUALIDADE/TESTE_FUNCIONAL.md`. Seis defeitos confirmados (F1 a F6).
  - **`T-0022`, `T-0023` e `T-0025`** (`CONCLUIDO`) → 6 defeitos, novo planejador e perda de dados entre aparelhos corrigidos.
  - **`T-0024`** (`CONCLUIDO`, aprovada na rodada 2 em 21/12/2026) → visual do site no ar. Menores abertos no parecer (valores acima de R$ 10 milhões em 360 px, entre outros).
  - **Versão candidata:** branch `candidata`, worktree `C:\Users\User\Documents\VALORUM\worktrees\candidata`, com tudo junto. Commit a4ba0b3: 163 testes e 137 checagens no navegador sem falha. Teste com servidor real (A-0004, conta de teste, 21/12/2026): rodada 3 com 11 de 12. Tudo funcionou, menos a função valorum-b3 do servidor, que respondeu 503 (falha do servidor, a mesma função do site no ar; código N/D). Relatórios em 08_QUALIDADE/teste-real/saida/. Publicar exige outra autorização.
  - **`T-0019`** (`APROVADO` pelo Revisor de Conformidade BR na rodada 2) → landing v3. Não publicar: faltam dados do fornecedor, termos, política, advogado (CVM), INPI e autoria do emblema.
  - **Página de vendas no site (21/12):** pedido do humano: página de vendas em www.valorumdash.com.br e app em /login. Montado e testado em C:\Users\User\Documents\VALORUM\publicar\site-a914ea0 (09_LANCAMENTO/montar-site.mjs e teste-site.mjs: 11 de 11; app em /login: 137 de 137). Publicação da página de vendas bloqueada: fornecedor, termos de uso e política de privacidade pendentes (data-pendente na página; publicar.mjs recusa). O pacote só do app também abre em /login.
  - **Dados legais (21/12, informados pelo humano):** nome empresarial 68.288.824 VALORUM DASH, CNPJ 68.288.824/0001-42, e-mail valorumdash@gmail.com e política de privacidade temporária (texto dele, só com os campos [PREENCHER] completados) em /privacidade (06_MARKETING/landing/privacidade.html). Novo pacote: publicar\site-a914ea0-v2 (teste-site 12 de 12). Endereço e termos de uso: o humano decidiu publicar sem eles por enquanto (D-013). Pacote final: publicar\site-a914ea0-v3 (teste-site 12 de 12; teste real rodada 5: migração OK, 12 de 13, só B3 503), pedido A-0006 APROVADO. **PUBLICADO em 22/12/2026 01:31 UTC** pelo humano; conferido no ar. Pendências pós-publicação: textos da página de vendas ainda dizem que a nuvem não tem criptografia de ponta a ponta (agora tem); ícone da aba na página de vendas e na política (corrigido na fonte, entra na próxima publicação); função valorum-b3 do servidor responde 503.
  - **`T-0010`** (`AGUARDANDO_APROVACAO` — tecnicamente **APROVADA** pelo `Gerente de Produto`, recomendação **`AJUSTAR`**, pedido **`A-0002`**) → `02_VALIDACAO/VALIDACAO.md`.
- **Rotina diária `2026-12-19` concluída:**
  - `RELATORIOS/PESQUISA_DIARIA/2026-12-19.md` (Top 3: `O-001` Valorum ativo, `O-002` Notion Concursos backlog, `O-003` Kit MEI backlog).
  - `RELATORIOS/DIARIO/2026-12-19.md` (revisão dos 8 departamentos).

## Ativos reutilizáveis aprovados
- `DEPARTAMENTOS/COMERCIAL/PLATAFORMAS_DE_CHECKOUT.md` (v3)
- `DEPARTAMENTOS/MARKETING/GUIA_DE_AFIRMACOES.md` (v2)
- `DEPARTAMENTOS/COMERCIAL/MODELO_UNIT_ECONOMICS.md` (v2)

## Próximo passo
**Parado no portão obrigatório F02 → F03.** Somente após sua decisão no terminal (`A-0002`), a Diretoria conclui `T-0010`/`F02` e abre `F03` (`PRODUCT_BRIEF.md`) — incorporando as 4 observações `IMPORTANTE` do `Gerente de Produto` (status final de `T-0009`, origem de `"65 strings"`, piso mensal `≥ R$ 19,90` vs `R$ 14,90` e amostra/janela da validação enxuta), os 2 itens `IMPORTANTE` do `Arquiteto de Backend` (`valorum-b3`, RLS de `valorum_access_requests`/`valorum_activate`) e os resultados do Checklist do Supabase.

## Aguardando o humano
- **`A-0002` (PORTÃO F02 → F03 — `PRODUTO_001_valorum`):** no seu terminal, rode:
  - `node OPERACAO/ops.mjs aprovar A-0002` (ou `reprovar A-0002 --nota "..."`)
- **Criptografia (D-009 implementada, T-0011) — decisões antes de lançar:** R1 separar senha de login e chave de cifragem (ou aceitar a limitação documentada); R2 política de senha mínima (hoje 6–8 caracteres); R3 autorizar um projeto Supabase de testes (staging) para validar a gravação do keyring; R4 trocar web e app ao mesmo tempo e bloquear versões antigas.
- **Checklist do Supabase (`AUDITORIA_SEGURANCA.md` §3):** verificar tabelas legadas (`months`, `checklist_state`, `biz_months`, `biz_kpis`), RLS de `valorum_*` e `valorum_access_requests`, RPCs (`valorum_activate`, `valorum_decide_request`) e Edge Functions (`valorum-invitations`, `valorum-recovery`, `valorum-b3`).
- **`A-0001`:** pedido de teste do protocolo de aprovação (aprovar/reprovar no terminal).
- **Decisão jurídica (`H-003`):** termo inicial dos 7 dias de arrependimento (art. 49 CDC) + conferência manual do CONAR.
- **Metas numéricas (`DIRETORIA/OBJETIVOS.md`):** N/D.
- **Automação às 07:00 (`D-008`):** escolher opção A (Windows Task Scheduler + `ops.mjs rotina preparar pesquisa`), B (`/automation` no Antigravity) ou C (`claude` CLI).
- **Segurança (arquivos protegidos — só o humano pode editar):** adicionar `"onFailure": "block"` ao hook em `.claude/settings.json` e corrigir `guardiao.mjs` (`catch` falhar fechado + falsos positivos).

## Excluir convites no painel do administrador (22/12, pedido do humano)
- Pedido: "coloque a opção de excluir convites, para que eu mantenha somente os que estão ativos"; só acrescentar, convidados não enviam convites (inalterado: painel e função exigem admin).
- Código da função `valorum-invitations` (index.ts) recebido do humano; original guardado em `C:\Users\User\Documents\VALORUM\funcoes\valorum-invitations\original\`. Versão para colar: `...\funcoes\valorum-invitations\index.ts` (só acréscimos: função excluirConvite + ação delete_invite).
- App: botão "Excluir convite" no painel (commit 03c57b5, branch candidata). Testes: npm test 170 de 170 (7 novos).
- security.ts conferido (readBody aceita user_id; cópia em original/). Pacote site-03c57b5: teste-site 12 de 12, bateria no navegador 137 de 137. Pedido A-0007 APROVADO; site publicado pelo humano em 22/12 02:01 UTC (conferido: assets/index-C_QgfRyC.js e ícone no ar); função colada pelo humano (não verificável daqui sem login). Histórico: atualizar a função no Supabase (mudança em produção: precisa de pedido de aprovação) e publicar o site com o botão (novo pacote + aprovação). Ordem: função primeiro.

## Tema escuro do painel (22/12, pedido do humano)
- Pedido: "criar uma versão dark ... leve, mantendo a paleta ... botão na parte superior para alterar o tema".
- Feito em `candidata` (ecb8615): `src/styles/tema-escuro.css` (~2 KB comprimido, só vale com html[data-theme=dark] e só no painel e janelas), `src/lib/tema.ts` (escolha guardada no aparelho, padrão claro), botão sol/lua no topo (App.tsx), rosca com cores por variável (Overview.tsx).
- Testes: npm test 170 de 170; bateria no navegador 151 de 151 (nova suíte "Tema": botão, persistência, contraste WCAG de todos os textos visíveis no escuro em 5 seções, janela e 360 px); bateria inteira também com TEMA=escuro: 137 de 137. Pacote site-ecb8615: teste-site 12 de 12, bateria 151 de 151 em /login.
- Pedido A-0008 APROVADO; **publicado pelo humano em 22/12/2026 18:33 UTC**; conferido no ar (assets/index-By06BG74.js com o tema; /, /privacidade e 404 iguais).

## Texto de criptografia da página de vendas (22/12, pedido do humano)
- Rodada 1 (texto "ponta a ponta"): REPROVADO pelo Revisor de Conformidade BR — lacuna I4 (senha da chave = senha do login, passa pelo serviço de login), §6.1 do E2EE_SINCRONIZACAO exige SEC-02 corrigida antes de divulgar cifra na nuvem.
- Rodada 2 (correção mínima: tirar as frases "nuvem sem criptografia", manter "acesso técnico", acrescentar aviso do código de recuperação): APROVADO; ajustes I1/S1/S2 aplicados. MAPA_DE_AFIRMACOES linhas 27 e 27b.
- Pacote site-ecb8615-v2 (só index.html da página de vendas muda), teste-site 12 de 12. Pedido A-0009 APROVADO e publicado em 22/12 18:47 UTC pelo humano; conferido no ar: /, /login e /privacidade 200; o aviso de recuperação aparece 2 vezes; "ponta a ponta", "nem a Valorum" e "não para a cópia na nuvem" não aparecem; app sem mudança (index-By06BG74.js).
- Página de vendas v4 (movimentação Lenis + GSAP, seções alternando azul e branco; T-0049/T-0050): pacote site-ecb8615-v4, teste-site 13 de 13. Pedido A-0019 APROVADO e publicado em 24/12 15:30 UTC pelo humano; conferido no ar: /, /login, /privacidade, /lenis.min.js e /landing.js 200; rolagem suave ativa; sem erros no console em 1440 px e 390 px; sem rolagem lateral; 7 botões levam a /login; app sem mudança (index-By06BG74.js). Para voltar ao v2 é preciso pedido novo.
- Futuro: divulgar a criptografia na nuvem exige SEC-02 (política de senha) e, idealmente, R1 (separar senha de login e chave), com nova revisão.

## Instagram orgânico da Valorum (22/12/2026)
- Pedido do humano: organizar o Instagram (bio, pesquisa do nicho, cards de post/carrossel/story, rotina diária) para crescer organicamente antes do tráfego pago. Postagem **manual** pelo humano (decisão de 22/12; conexão com a API da Meta não será feita por ora).
- T-0026 pesquisa do nicho (Pesquisador de Tendências; Verificador de Realidade APROVADO, 12 dados conferidos). T-0027 plano de métricas e planilha (Repórter de Analytics; Verificador de Realidade APROVADO). T-0028 estratégia: bio, destaques, pilares, calendário de 4 semanas 28/12–24/01 (Estrategista de Redes Sociais; Revisor de Conformidade BR APROVADO com ajustes J1–J7, E1–E4). T-0029 peças: gerador `instagram/gerar-pecas.mjs`, 70 imagens (perfil, 7 destaques, 3 fixados, semana 1). T-0030 rotina `PROCESSOS/INSTAGRAM_ROTINA_DIARIA.md` + comando `/instagram-dia` (Otimizador de Processos APROVADO; modo padrão: `/instagram-dia semana` às quintas, 1 pedido por semana).
- Mapa de afirmações: linha 31 atualizada (política e identificação publicadas; endereço e Termos pendentes, D-013); linhas I1–I4 do Instagram.
- Pasta de postagem: `C:\Users\User\Documents\VALORUM\Instagram Valorum` (CALENDARIO.txt, LEGENDAS.txt por dia, BIO E PERFIL.txt), gerada por `instagram/exportar-dias.mjs`.
- **Pedido A-0010 APROVADO** pelo humano em 22/12 21:21Z, válido até 03/01/2027: publicação manual das 13 peças da semana 1 + bio, foto e destaques. Pasta re-exportada com "aprovado". Peças refeitas no mesmo dia (cards alternados claro/escuro e CTA final nos stories, pedido do humano), revisão APROVADA; novo pedido A-0011 (superado). Modelo visual v2 (referências do humano: ilustrações em código, ícones, passos, faixa de dica, novas capas de destaque), Revisor de Conformidade BR APROVADO na 2ª rodada; pedido A-0012 APROVADO pelo humano em 22/12 22:10Z (até 03/01). @ confirmado: @valorumdash (marca.json); CTA passou a "Siga @valorumdash" — alteração mínima no pedido A-0013, APROVADO em 22/12 22:14Z (até 03/01). Semana 1 pronta para postar a partir de 28/12.
- Pendências: revisar `telas/cartoes.png` antes da semana 2; semanas 2–4 pelo `/instagram-dia`; linha 3 do mapa (CVM) com advogado.

## 23/12/2026: cobrança, materiais e auditoria
- **Decisões:**
  - D-019: PRODUTO_003, a planilha, descartado.
  - D-020 a D-024: oferta da assinatura.
    - R$ 19,90 por mês ou R$ 99,90 por ano, com 7 dias de teste.
    - 3 meses grátis para os cadastros atuais e modo básico sem plano.
    - Pagamento pela Asaas.
    - Primeira cobrança na hora e renovação automática.
- **Aprovações:** A-0017 (oferta como documento) e A-0018 (texto dos e-mails; não autoriza envio).
- **Tarefas concluídas:**
  - T-0043: especificação da cobrança (`04_PRODUCAO/ESPEC_COBRANCA.md`).
  - T-0044: e-mails aos convidados.
  - T-0045: rascunho dos Termos para o advogado.
  - T-0047: vídeo de campanha (`C:\Users\User\Documents\VALORUM\videos\valorum-campanha-v1.mp4`, não publicado).
- **T-0046 (intro do painel):** recusada pelo humano ("não insira no site"). Retirada da `candidata` (`0a55b3d`); o código ficou na branch `intro-painel-arquivo`.
- **Aguardando o humano:**
  - as 4 respostas da cobrança, que viram D-026;
  - o advogado;
  - o endereço do fornecedor;
  - as contas Asaas e Supabase de teste;
- **Prontidão para venda:** cerca de 57%. Detalhe em `DIRETORIA/AUDITORIA_2026-12-23.md`.
- **Cópia de segurança (D-025):** GitHub privado (`valorum-operacao` e `valorum-app`), atualizado pelo humano com `OPERACAO\backup-github.ps1`.
