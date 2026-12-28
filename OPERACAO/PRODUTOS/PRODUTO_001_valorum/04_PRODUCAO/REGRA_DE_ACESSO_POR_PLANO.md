# Regra de acesso por plano (T-0058, decisão D-028)

**Situação:** o código está no branch `empresarial-simples`, commit `10d51e7`, e fica **desligado**. Ninguém perde acesso: com `COBRANCA_LIGADA = false`, todo mundo continua vendo o Pessoal e o Empresarial, como hoje. Nada foi publicado e nada foi aplicado no Supabase.

## A regra
| Assinatura | Pessoal | Empresarial |
|---|---|---|
| `plan_scope: 'personal'` | libera | bloqueia |
| `plan_scope: 'business'` | libera | libera |
| Sem assinatura, cancelada, atrasada (`past_due`), "em breve" ou com o período vencido | bloqueia | bloqueia |

O teste grátis (`trialing`) vale como ativo. Para quem está com pagamento atrasado, a regra bloqueia até o titular decidir uma carência. Isso é um ponto em aberto.

## Arquivos (app)
- `src/lib/entitlements.ts`:
  - tipos `PlanScope`, `BillingCycle`, `SubscriptionStatus` e `Subscription`;
  - a função pura `canAccessEnvironment(sub, env)`;
  - `ambienteLiberado(sub, env, cobrancaLigada)`, que o app usa;
  - a chave `COBRANCA_LIGADA = false`.
- `src/App.tsx`:
  - quando o Empresarial não está liberado, o botão mostra um cadeado e abre a janela "Ambiente Empresarial", com o link "Ver os planos" (`/planos?tab=empresarial`);
  - o ambiente exibido é calculado antes de desenhar a tela, então nada da aba Empresarial é renderizado sem o plano.
  - A assinatura ainda não tem origem (`null`). Quando a cobrança ligar, ela virá da tabela de assinaturas.
- `supabase/rascunho-assinaturas.sql` é um **rascunho não aplicado**:
  - a tabela `valorum_subscriptions`;
  - a chave `cobranca_ligada`, que começa em false;
  - a função `valorum_pode_empresarial`;
  - uma política **restritiva** em `valorum_documents`, que só entrega ou aceita `biz_months` e `biz_kpis` com plano Empresarial.
- `tests/entitlements.test.ts`: 7 testes, cobrindo a regra, os status, o período vencido e a chave desligada.

## Limites (para quando a cobrança for ligada)
- **A trava do app é só de tela.** A proteção real dos dados empresariais é a política do banco do rascunho. Aplicá-la exige um pedido próprio e acesso ao Supabase, que a Diretoria não tem.
- **Os recursos por nível de plano ainda não são controlados.** Por exemplo, o Essencial não teria Patrimônio. Hoje a regra separa só Pessoal e Empresarial.
- **Quem fica sem plano:** a regra da D-023/D-024 (lança só entradas e saídas, mas continua vendo e exportando os dados) não está implementada.

## Ajustes depois do parecer (28/12/2026)
Parecer do Revisor de Código em `GESTAO/TAREFAS/T-0058.md` (APROVADO COM RESSALVAS). Commit b844e1d.
- **SQL (bloqueante para aplicar):** a trava agora vale só para inserir e alterar `biz_months`/`biz_kpis`. Leitura e exclusão seguem livres para o dono (D-023/D-024, LGPD), e o sync não vê leitura vazia como conflito.
- **Função:** usa `auth.uid()` em vez de receber um id, sem execução para `public`/`anon`, chamada como `(select ...)`. Fica fechada se faltar a linha `cobranca_ligada` e lê o valor jsonb sem cast frágil. Há também checagem de coerência entre escopo e nível.
- **Janela do plano:** o texto passou a ser "Para usar o Empresarial, é preciso um plano Empresarial ativo.", e o link https completo abre por `openExternal`, que funciona no app instalado.
- **Pendências anotadas no próprio SQL, para antes de ligar:**
  - pular `biz_*` no sync ou tratar o 403 por registro;
  - ligar a origem da assinatura, hoje `null`;
  - separar os recursos por nível do plano.
- O rascunho continua **não aplicado**.
