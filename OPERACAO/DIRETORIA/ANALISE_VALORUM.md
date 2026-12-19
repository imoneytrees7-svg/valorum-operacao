# Diagnóstico — Valorum (www.valorumdash.com.br)
- Produto: (pré-produto, candidato a PRODUTO_001) · Autor: Diretoria · Data: 2026-12-19 · Versão: v1

> Fontes: arquivo `valorum-main.zip` enviado pelo humano (lido integralmente) e o site em produção (HTML + bundle `assets/index-CKHwEiBq.js`, lidos em 19/12/2026). Nenhum teste de segurança ou chamada à API de produção foi feito.

## 1. O que existe
| | Zip enviado | Site no ar |
|---|---|---|
| Tecnologia | 1 `index.html` estático (protótipo navegável) | React + Vite, Supabase |
| Login | Falso (qualquer e-mail + 6 caracteres; códigos de demonstração) | Real: cadastro, senha, login social, e-mail confirmado |
| Acesso | — | Por **convite / aprovação manual** do admin (`valorum_access_requests`, RPC `valorum_decide_request`, `valorum_activate`, papéis user/admin) |
| Dados financeiros | Fixos no código (`SEED`), edições perdidas ao recarregar | **Locais no navegador** (IndexedDB) **criptografados** (AES-GCM + PBKDF2), com exportar/importar backup e histórico de alterações |
| Telas | Visão geral, Meses, Patrimônio, Cartões, Auditoria | Mesmas + Admin |
| Página de vendas, preços, termos, privacidade | Não | **Não** — o site abre direto no login |
| Cobrança / assinatura | Não | **Não** |

**[DADO OBSERVADO]** O zip é uma versão antiga (protótipo). **Para qualquer alteração é preciso o código-fonte da versão React em produção.**

## 2. Pontos fortes
- Visual premium e diferenciado (identidade Valorum, microinterações) — atende "quem prefere algo visual a planilha".
- Privacidade forte: dados ficam no aparelho e cifrados → custo de servidor quase zero por usuário e argumento de venda real ("nem nós vemos seus números").
- Autenticação e painel de admin já funcionando.

## 3. O que falta para vender assinatura
| # | Lacuna | Por que importa | Departamento |
|---|---|---|---|
| 1 | Código-fonte da versão em produção | Sem ele nada pode ser alterado | Humano |
| 2 | Cobrança recorrente + liberação automática | Hoje o acesso depende de aprovação manual; assinatura exige: pagou → libera; não renovou → bloqueia (com carência) | Tecnologia + Comercial |
| 3 | Tabela de assinaturas e webhook | Registrar plano, status, fim do período; receber eventos do gateway (Supabase Edge Function) | Tecnologia |
| 4 | Página de vendas com preço | Visitante hoje não sabe o que é nem quanto custa | Marketing + Design |
| 5 | Termos de uso, política de privacidade, cancelamento fácil | LGPD (coleta e-mail), CDC/Decreto 7.962 (informação clara, cancelamento pelo mesmo canal), direito de arrependimento | Qualidade |
| 6 | Risco de perda de dados | Dados só no navegador: trocar de celular ou limpar o navegador apaga tudo, e backup manual com PIN é técnico demais para quem tem dificuldade com planilha | Produto + Tecnologia |
| 7 | Entrada de dados simples | O modelo "Meses" (previsto × real) lembra planilha; o público-alvo precisa de lançamento rápido, categorias prontas, uso no celular | Produto + Design |
| 8 | Teste grátis / onboarding | Reduz barreira para assinatura de baixo custo | Comercial + Produto |
| 9 | Métricas | Sem rastreamento de cadastro → teste → pagamento → cancelamento não há como medir conversão e churn | Dados |
| 10 | Revisão de segurança | Conferir RLS das tabelas e permissões das RPCs (a chave anon do Supabase é pública por natureza); conferir se há resquícios de demonstração em produção (o bundle contém o texto "123456") | Tecnologia (Engenheiro de Segurança) |

## 4. Caminho proposto (pelo ciclo da operação)
**Etapa 0 — sem custo, pode começar já**
- F01/F02: pesquisa de concorrentes (apps de controle financeiro no Brasil), preços de assinatura, dores do público "não sei usar planilha", disposição a pagar.
- Auditoria técnica e de segurança do código-fonte (quando recebido).

**Etapa 1 — assinatura funcionando** (exige aprovações: conta no gateway, termos)
- Escolher gateway de assinatura (comparar taxas de cobrança recorrente por cartão e Pix — pesquisa nova; o mapa atual cobre vendas avulsas).
- Tabela `valorum_subscriptions`, webhook, teste grátis, carência, cancelamento pelo próprio app; substituir aprovação manual por liberação automática (manter admin).
- Página de vendas, termos, privacidade, e-mails transacionais.
- Teste completo em sandbox.

**Etapa 2 — produto para quem não gosta de planilha**
- Lançamento rápido em 2 toques, categorias prontas, app instalável (PWA).
- Backup automático em nuvem **criptografado no aparelho** (mantém a promessa de privacidade e resolve a troca de celular).

**Etapa 3 — lançamento (aprovação humana) e otimização (F09–F10).**

## 4-A. Repositório GitHub `imoneytrees7-svg/Valorum-Dash` (analisado em 19/12/2026)
- **[DADO OBSERVADO]** É uma **terceira versão**, mais antiga: "RichLayer-Dashboard" criada no Bolt.new (4 commits, último em 05/09/2026, só a branch `main`). React + Supabase, painéis pessoal e empresarial, consultor por regras (sem IA externa), **sem login**, dados nas tabelas `months`, `checklist_state`, `biz_months`, `biz_kpis`.
- **Não contém** a versão em produção (sem tabelas `valorum_*`, sem criptografia local, sem login social, sem Admin).
- **Segredos:** nenhum exposto no código nem no histórico (chaves vêm de `.env`, que está no `.gitignore`). Repositório público não vaza credenciais.
- **RISCO DE SEGURANÇA:** as migrations criam políticas RLS `USING (true)` para `anon` em SELECT/INSERT/UPDATE/DELETE nas 4 tabelas → **qualquer pessoa com a URL e a chave anon pode ler, alterar e apagar todas as linhas**. Se essas tabelas existirem no projeto Supabase (inclusive o de produção) com dados reais, eles estão expostos. **Ação do humano:** no painel do Supabase, verificar se as tabelas existem e têm dados; se não forem usadas, removê-las ou restringir as políticas. A Diretoria **não** testou a API de produção.

## 4-B. Busca da versão em produção (19/12/2026)
- **Site no ar:** bundle minificado sem source maps (`index-CKHwEiBq.js.map` → 404). Dá para ler, não para editar com segurança. Backend (Edge Functions, SQL, RLS) não aparece no navegador.
- **Projeto local mais próximo:** `C:\Users\User\Documents\VALORUM\Valorum-Mobile-Independente\valorum-mobile` (v1.3.0, sem git, criado em 12/10/2026 a partir do código web; mesmas tabelas `valorum_*`, cofre AES-GCM, Admin, funções `valorum-invitations` e `valorum-recovery`). Nenhuma outra cópia do código web foi encontrada em C:\Users\User nem em F:\.
- **Defasagem [DADO OBSERVADO]:** dos 168 textos de interface em português do site no ar, 65 não existem no código local. A produção tem recursos posteriores: investimentos com proventos da B3 (função `valorum-b3`, DY, data-com), correção de saldo, busca de páginas e lançamentos, calendário, envio de convites por e-mail, validações novas.
- **Conclusão:** o código local é base útil, mas **não é** a versão publicada. Trabalhar a partir do bundle (engenharia reversa) não é recomendado.

## 4-C. Vercel (projeto `imoneytrees7-svg/valorum-dash`, consultado em 19/12/2026 com login do humano)
- [DADO OBSERVADO] Todos os deploys listados são `vercel deploy` (CLI), de 25/10, sem Git conectado. Build de 2 s com `buildCommand` vazio: foram enviados **apenas arquivos compilados** (`index.html`, `assets/`, `sw.js`, `administracao.html`, `manifest.webmanifest`, ícones, `vercel.json` com CSP).
- O código-fonte nunca foi para a Vercel. Neste computador não há pasta `.vercel`, `administracao.*` nem a CLI da Vercel → o deploy de 25/10 saiu de **outra máquina ou de um ambiente em nuvem** (ferramenta de IA).
- O `vercel.json` de produção já tem cabeçalhos de segurança bons (CSP restrita ao Supabase, X-Frame-Options DENY, nosniff).

## 5. Decisões do humano
1. Localizar o código-fonte da versão em produção — **nem o zip nem o repositório Valorum-Dash são essa versão**. Onde procurar: painel da Vercel → projeto do valorumdash.com.br → Settings → Git (mostra o repositório/branch conectado; se não houver, o deploy foi feito por upload/CLI a partir de uma pasta local); outro projeto no Bolt.new; ou outra ferramenta (Lovable, Cursor etc.).
2. Autorizar abrir `PRODUTO_001_valorum` e executar a Etapa 0.
3. Mais adiante: gateway, preço, e se os dados continuam só no aparelho ou ganham backup em nuvem.
