# Especificação técnica da cobrança do Valorum (Asaas + Supabase)
- Produto: PRODUTO_001_valorum · Fase: — · Tarefa: T-0043
- Autor: Arquiteto de Backend · Revisor previsto: Engenheiro de Segurança · Data: 23/12/2026 · Versão: v4 (correções A a G da 2ª revisão do Engenheiro de Segurança; a v3 corrigiu os itens 1 a 17 e trouxe a D-024; a v2 trouxe a D-023)

> **Isto é só desenho.** Nenhuma linha de código de produção foi alterada, nenhuma conta foi criada, nenhuma chamada foi feita à API da Asaas, à Supabase ou ao site no ar. O SQL e o código abaixo são **rascunhos** para a tarefa de implementação. Aplicar qualquer parte em produção exige aprovação humana registrada (seção 10).
> Marcas: **[DADO OBSERVADO]** (fonte e data) · **[HIPÓTESE]** · **[conferir na fonte]** (não confirmei numa página oficial) · **[DECISÃO HUMANA]** · **[PARA ADVOGADO]** · **N/D** quando não há dado.

## 0. Resumo em 8 linhas
1. Nova tabela `valorum_subscriptions` (uma linha por pessoa) guarda o estado da assinatura. **Só o servidor escreve nela.** A pessoa só lê a própria linha.
2. Sete estados: `teste`, `carencia`, `ativa`, `atrasada`, `cancelada_com_acesso`, `basico` e `encerrada`. Uma única função SQL, `valorum_nivel_acesso()`, diz o nível de cada pessoa: `completo`, `basico` ou `leitura`.
3. Sem plano (D-023), a pessoa fica no **modo básico**: lança entradas e saídas, vê e exporta tudo o que já registrou, sem prazo, e o resto fica bloqueado. Os dados ficam guardados enquanto a conta existir (D-024). **Onde o bloqueio vale:** o servidor bloqueia só o checklist, o módulo empresarial e as cotações da B3. Cartões, parcelas, investimentos, planejador e consultor ficam no mesmo documento cifrado do mês e são bloqueados **só pelo app**: por causa da criptografia de ponta a ponta, o servidor não enxerga dentro desse documento (seção 3.4). Nenhum texto ao público pode prometer bloqueio no servidor para essas funções. A chave de criptografia nunca depende do pagamento.
4. Edge Function `valorum-asaas-webhook` confere o header `asaas-access-token`, grava o evento pelo `id` (o mesmo evento chegando duas vezes é ignorado), **relê na Asaas a cobrança ou a assinatura de todo evento que muda acesso** (libera ou tira), aplica o estado e sempre responde 200 quando o evento ficou gravado. As funções internas que gravam a assinatura só podem ser chamadas pelo servidor (`service_role`).
5. Edge Function `valorum-billing` (com o login da pessoa) cria o Checkout hospedado da Asaas, cancela e faz a desistência com reembolso. A chave da Asaas fica só nos secrets da Supabase.
6. Teste de 7 dias sem cartão para quem se cadastrar depois do "dia D". No dia D, **todos** os cadastros existentes recebem `carencia` de 3 meses, num único procedimento, e os pedidos de acesso pendentes são aprovados no mesmo dia (D-024).
7. Quem assina durante os 3 meses ou durante o teste de 7 dias é cobrado **na hora** e o restante do período grátis deixa de valer (D-023, D-024). Quem desiste em 7 dias recebe o dinheiro de volta e fica no básico, sem voltar ao período grátis (D-024). O checkout e os e-mails avisam isso antes do pagamento.
7b. Renovação automática no mensal e no anual, com aviso antes de **cada** cobrança. Cartão: a Asaas cobra sozinha. Pix comum e boleto: a Asaas gera uma nova cobrança e a pessoa paga pelo link; sem pagamento, a assinatura atrasa e depois cai no modo básico.
8. Plano de teste com 62 casos no sandbox (seção 9). Planos gratuitos: Supabase Free **não tem backup automático** e pausa o projeto após 1 semana sem uso. **Bloqueio antes de cobrar:** as regras de uso justo da Vercel, até onde se sabe, limitam o Hobby a uso pessoal e não comercial [conferir na fonte] (seção 11).

---

## 1. Base usada
| Código | Fonte | O que tirei |
|---|---|---|
| OF | `07_COMERCIAL/OFERTA_ASSINATURA.md` (v2 + decisões D-020/D-021) | Preços, teste, regras de cancelamento e arrependimento, pré-requisitos §8 |
| PC | `07_COMERCIAL/PLATAFORMAS_DE_COBRANCA.md` (v2) | Eventos da Asaas, desenho inicial da integração, troca de cartão e cancelamento por API (A8) |
| RT | `08_QUALIDADE/REVISAO_TERMOS_ASSINATURA.md` (v2) | Cláusulas X.3, X.5, Y.1, Z.3, W.1, W.2 marcadas [DEPENDE DE IMPLEMENTAÇÃO]; aceite e registro da versão (§L14) |
| PR | Parecer do Engenheiro de Segurança na T-0043 (23/12/2026), itens 1 a 17 | Correções da v3 (tabela no fim) |
| DEC | `DIRETORIA/DECISOES.md` D-020, D-021, D-022, D-023, D-024 (pendentes aprovados no dia D; dados guardados enquanto a conta existir; desistência vai ao básico; teste cobra na hora) | R$ 19,90/mês ou R$ 99,90/ano; 7 dias sem cartão; anual cancelado mantém acesso sem devolução; 3 meses para todos os cadastros existentes no dia em que a cobrança for ligada, inclusive os que aguardam aprovação; Asaas; sem plano = só entradas e saídas, com ver e exportar; cobrança na hora da assinatura, mesmo nos 3 meses; renovação automática com aviso antes de cada cobrança |
| COD | `C:\Users\User\Documents\VALORUM\worktrees\integracao` (branch `integracao`, 9793d8a), só leitura | `AccessGate.tsx`, `keyringFlow.ts`, `sync.ts`, `remoteDocuments.ts`, `BackupTransfer.tsx`, `vault.ts` |
| AS | `04_PRODUCAO/AUDITORIA_SEGURANCA.md`, `BASE_TECNICA.md` | Tabelas `valorum_*`; SQL e RLS de produção **não estão no repositório** (N/D) |
| W1 | https://docs.asaas.com/docs/receba-eventos-do-asaas-no-seu-endpoint-de-webhook (aberta em 23/12/2026) | Header `asaas-access-token`; token de 32 a 255 caracteres; entrega "at least once"; usar o `id` do evento para idempotência; resposta esperada HTTP 200; "após 15 falhas consecutivas, a fila do Webhook pode ser interrompida" |
| W2 | https://docs.asaas.com/docs/webhook-para-cobrancas (23/12/2026) | Lista dos eventos `PAYMENT_*`; JSON com `id`, `event`, `dateCreated`, `account`, `payment` |
| W3 | https://docs.asaas.com/docs/eventos-para-assinaturas (23/12/2026) | `SUBSCRIPTION_CREATED/UPDATED/INACTIVATED/DELETED`; objeto `subscription` com `id`, `customer`, `value`, `nextDueDate`, `cycle`, `status`, `externalReference`; cobranças da assinatura chegam como `PAYMENT_*` com o campo `subscription`; campos novos podem aparecer |
| W4 | https://docs.asaas.com/docs/checkout-com-assinatura-recorrente.md (23/12/2026) | `POST /v3/checkouts` com `chargeTypes: ["RECURRENT"]`, objeto `subscription` (`cycle`, `nextDueDate`, `endDate`), `callback` (`successUrl`, `cancelUrl`, `expiredUrl`), `minutesToExpire` de 10 a 1440; eventos `CHECKOUT_PAID` e `SUBSCRIPTION_CREATED`; exemplos só com `CREDIT_CARD`; o `successUrl` serve só para redirecionar |
| W5 | https://docs.asaas.com/docs/autenticação-1.md (23/12/2026) | Header `access_token`; `User-Agent` obrigatório para contas criadas a partir de 13/06/2024; sandbox `https://api-sandbox.asaas.com/v3`, produção `https://api.asaas.com/v3`; chaves `$aact_hmlg_` (sandbox) e `$aact_prod_` (produção); "nunca exponha sua chave de API em ... aplicações frontend ... logs ou repositórios" |
| W6 | https://docs.asaas.com/reference/estornar-cobranca (23/12/2026) | `POST /v3/payments/{id}/refund`; sem `value` o estorno é total; cartão só se a cobrança estiver confirmada ou recebida, até 10 dias úteis para aparecer na fatura; Pix pode falhar com 400 por falta de saldo (taxas não voltam) |
| W7 | https://docs.asaas.com/docs/assinaturas-recorrência.md (23/12/2026) | Cada cobrança da assinatura é criada 40 dias antes do vencimento (padrão; pode ser 14 ou 7); no cartão a Asaas tenta cobrar no vencimento; "Criar uma assinatura não confirma o pagamento" |
| V1 | https://vercel.com/docs/plans/hobby e https://vercel.com/docs/limits/fair-use-guidelines (23/12/2026) | Limites do Hobby (seção 11) |
| SB1 | https://supabase.com/pricing (23/12/2026) | Limites do Free (seção 11) |

O que **não** consegui confirmar nas páginas abertas e está marcado [conferir na fonte]: o endpoint e o efeito de cancelar assinatura (a PC/A8 cita `DELETE` ou `INACTIVE`), se cancelar remove cobranças pendentes, o conteúdo exato do evento `CHECKOUT_PAID`, se o Checkout aceita `externalReference` e dados do cliente, cartões de teste do sandbox, a troca de cartão por página hospedada e as notificações por e-mail que a própria Asaas envia ao cliente.

---

## 2. Visão geral

```
Navegador (app Valorum)                 Supabase                                   Asaas
───────────────────────                 ────────                                   ─────
Minha assinatura ──JWT──▶ Edge Function valorum-billing ──access_token──▶ POST /v3/checkouts
   │                         (cria checkout, cancela, desiste)            DELETE /v3/subscriptions/{id}
   │                                │                                     POST /v3/payments/{id}/refund
   │◀── URL do checkout ────────────┘
   └── abre a página da Asaas (cartão digitado lá, nunca no Valorum)
                                                                          ▼ eventos (POST)
                              Edge Function valorum-asaas-webhook ◀── asaas-access-token
                                  │ grava evento (id único) → aplica estado
                                  ▼
                 valorum_subscriptions · valorum_billing_payments · valorum_billing_log
                                  │
            valorum_nivel_acesso() ─┴─▶ RLS de valorum_documents + função valorum-b3
Rotina diária (cron) ─▶ transições por data, aviso de renovação, reprocessar erros, conferência com a Asaas
```

Decisão de onde rodar: **Edge Functions da Supabase**, e não funções da Vercel. Motivos: o app já usa Edge Functions (`valorum-invitations`, `valorum-recovery`, `valorum-b3`), a chave `service_role` já está lá, e assim nada novo de servidor vai para a Vercel, cujo uso comercial no Hobby está em dúvida (seção 11).

---

## 3. Banco de dados (Supabase)

### 3.1 Tabelas
Rascunho. Não aplicar sem aprovação (seção 10). Antes de aplicar, conferir no painel as políticas atuais de `valorum_documents` e `valorum_profiles` (checklist da `AUDITORIA_SEGURANCA.md` §3, itens 2 a 4), porque o SQL de produção é N/D.

```sql
-- Configuração única da cobrança (uma linha).
create table public.valorum_billing_config (
  id                  smallint primary key default 1 check (id = 1),
  dia_d               timestamptz,            -- data fixa em que a cobrança foi ligada pela 1ª vez; base dos 3 meses. Nunca muda depois de gravada.
  cobranca_ativa      boolean not null default false, -- chave liga/desliga (item 7 do parecer). false = todos com acesso completo,
                                                      -- a rotina não rebaixa nem cancela e o webhook só grava (seção 8.3).
  carencia_meses      smallint not null default 3,
  teste_dias          smallint not null default 7,
  -- Parâmetros ainda em aberto com o humano (D-024): o código lê daqui; nenhum valor é inventado.
  tolerancia_dias     smallint,               -- acesso completo após falha de pagamento. [DECISÃO HUMANA] (Termos W.1 "[__] dias"); N/D. NULL = 0.
  aviso_dias_anual    smallint not null default 7,   -- aviso antes de cada cobrança do anual (OF §5.3, Termos X.5)
  aviso_dias_mensal   smallint,                      -- aviso antes de cada cobrança do mensal (D-023). [DECISÃO HUMANA]; NULL = não envia; sugestão [HIPÓTESE]: 3
  basico_consolidado  boolean not null default false, -- consolidado dos 12 meses liberado no básico? [DECISÃO HUMANA]
  basico_importar     boolean not null default false, -- importar backup no básico? [DECISÃO HUMANA]
  admin_isentos       uuid[] not null default '{}',   -- lista explícita de contas isentas (item 9 do parecer). Vazia = ninguém isento. [DECISÃO HUMANA]
  reprocessar_apos_min smallint not null default 10,  -- evento em 'recebido' há mais que isso é reprocessado (item 6)
  arrependimento_reabre_na_renovacao boolean not null default false, -- [PARA ADVOGADO] (H-003)
  termos_versao_vigente text                  -- versão dos Termos exigida no checkout
);
insert into public.valorum_billing_config (id) values (1);

create type public.valorum_sub_status as enum
  ('teste','carencia','ativa','atrasada','cancelada_com_acesso','basico','encerrada');

create table public.valorum_subscriptions (
  user_id               uuid primary key references auth.users(id) on delete cascade,
  status                public.valorum_sub_status not null,
  origem                text not null check (origem in ('teste','convidado')),
  -- isento: não fica aqui. Vem só de valorum_billing_config.admin_isentos (lista explícita), nunca de valorum_profiles.role.
  plano                 text check (plano in ('mensal','anual')),   -- NULL enquanto não escolheu
  valor_centavos        integer check (valor_centavos > 0),         -- 1990 ou 9990, gravado pelo servidor
  meio_pagamento        text check (meio_pagamento in ('cartao','pix','boleto')),
  teste_inicio          timestamptz,
  teste_fim             timestamptz,
  carencia_inicio       timestamptz,
  carencia_fim          timestamptz,
  acesso_ate            timestamptz not null,   -- até quando tem acesso completo (fim do teste, da carência ou do período pago)
  basico_desde          timestamptz,            -- quando caiu no modo básico (informativo)
  proxima_cobranca      date,                   -- nextDueDate da Asaas
  bloqueio_motivo       text check (bloqueio_motivo in ('contestacao')), -- bloqueio imediato de edição
  -- Arrependimento: por CONTRATO (assinatura da Asaas), não por pessoa (item 5). Zerados a cada assinatura nova.
  contrato_subscription_id text,                -- asaas_subscription_id a que os 3 campos abaixo se referem
  primeiro_pagamento_em timestamptz,            -- 1ª cobrança paga DESTE contrato: base dos 7 dias
  pagamento_base_arrependimento text,           -- id da cobrança (pay_...) que pode ser estornada na desistência
  desistencia_pedida_em timestamptz,            -- marca atômica contra dois pedidos simultâneos (seção 7.2)
  -- Assinatura em dobro (item 4): enquanto houver tentativa pendente não expirada, não abre outra.
  pendente_tipo         text check (pendente_tipo in ('checkout','pix','boleto')),
  pendente_ate          timestamptz,            -- checkout: criação + 60 min; Pix/boleto: vencimento da 1ª cobrança
  cancelado_em          timestamptz,
  carencia_encerrada_por_assinatura boolean not null default false, -- assinou durante os 3 meses (D-023)
  encerrado_motivo      text check (encerrado_motivo in ('fim_teste','fim_carencia','fim_periodo','falta_pagamento','arrependimento','estorno_externo','contestacao')),
  -- encerrado_motivo vale para 'basico' (fim_teste ... estorno_externo) e para 'encerrada' (só contestacao).
  -- O pedido da pessoa para encerrar a conta NÃO usa este estado: segue o fluxo de eliminação da minuta (6.3/11.4) (item 17).
  asaas_customer_id     text unique,
  asaas_subscription_id text unique,
  asaas_checkout_id     text,
  termos_versao_aceita  text,
  termos_aceitos_em     timestamptz,
  aviso_cobranca_para   date,                   -- já avisou desta próxima cobrança (evita aviso duplicado)
  criado_em             timestamptz not null default now(),
  atualizado_em         timestamptz not null default now()
);

-- Uma linha por cobrança da Asaas: impede prorrogar duas vezes (CONFIRMED e depois RECEIVED da mesma cobrança).
create table public.valorum_billing_payments (
  payment_id       text primary key,           -- pay_...
  user_id          uuid not null references auth.users(id) on delete cascade,
  subscription_id  text,
  status           text not null,              -- status da Asaas na última atualização
  valor_centavos   integer,
  vencimento       date,
  periodo_fim      timestamptz,                -- fim do período que esta cobrança paga
  aplicado_em      timestamptz,                -- quando prorrogou acesso_ate (NULL = ainda não)
  estornado_em     timestamptz,
  atualizado_em    timestamptz not null default now()
);
create index on public.valorum_billing_payments (user_id, vencimento desc);

-- Log de tudo: eventos da Asaas e ações feitas pelo app ou pela rotina.
create table public.valorum_billing_log (
  id            bigint generated always as identity primary key,
  origem        text not null check (origem in ('asaas','app','rotina','admin')),
  event_id      text unique,                   -- id do evento da Asaas (evt_...). Único = idempotência.
  evento        text not null,                 -- PAYMENT_CONFIRMED, cancelar, desistir...
  user_id       uuid,
  situacao      text not null check (situacao in ('recebido','processado','ignorado','erro','alerta')),
  detalhe       jsonb,                         -- só campos necessários (lista na seção 4.4); nunca dados de cartão
  erro          text,
  tentativas    smallint not null default 0,
  recebido_em   timestamptz not null default now(),
  processado_em timestamptz
);
create index on public.valorum_billing_log (situacao, recebido_em) where situacao in ('recebido','erro','alerta');
```

### 3.2 Estados e níveis de acesso
Três níveis. **Entrar, ver tudo o que já foi registrado e exportar valem em todos.**
- `completo`: todas as funções.
- `basico` (D-023): só lançar, editar e apagar entradas e saídas; o resto fica bloqueado (lista na seção 3.4).
- `leitura`: nenhuma gravação; só entrar, ver e exportar. Usado só em contestação de pagamento (chargeback). O pedido da pessoa para encerrar a conta segue o fluxo de eliminação de dados da minuta dos Termos (6.3/11.4), fora desta especificação.

| Estado | Quando entra | Nível | Sai para |
|---|---|---|---|
| `teste` | Cadastro novo depois do dia D (7 dias corridos desde a ativação) | `completo` até `teste_fim` | `ativa` (assinou e pagou: cobrança na hora, o resto do teste deixa de valer, D-024) · `basico` (fim do teste sem plano) |
| `carencia` | Cadastro existente no dia D, inclusive os pedidos de acesso pendentes, aprovados nesse dia (3 meses desde o dia D, D-024) | `completo` até `carencia_fim` | `ativa` (assinou e pagou: cobrança na hora, o resto dos 3 meses deixa de valer, D-023) · `basico` (fim dos 3 meses sem plano) |
| `ativa` | Cobrança paga (`PAYMENT_CONFIRMED` no cartão, `PAYMENT_RECEIVED` no Pix e no boleto) | `completo` até `acesso_ate` (fim do período pago) | `atrasada` · `cancelada_com_acesso` · `basico` (desistência em 7 dias ou estorno) · `encerrada` (contestação) |
| `atrasada` | Renovação não paga (`PAYMENT_OVERDUE`, `PAYMENT_CREDIT_CARD_CAPTURE_REFUSED`) | `completo` até `acesso_ate + tolerancia_dias`; depois `basico` | `ativa` (pagou) · `cancelada_com_acesso` · `basico` (tolerância vencida; a rotina cancela a assinatura na Asaas) |
| `cancelada_com_acesso` | A pessoa cancelou (no app) ou a assinatura foi inativada na Asaas | `completo` até `acesso_ate` (D-021: anual mantém o acesso até o fim, sem devolução) | `basico` quando `acesso_ate` passa · `ativa` se assinar de novo |
| `basico` | Fim do teste ou dos 3 meses sem plano; fim do período cancelado; atraso além da tolerância; desistência em 7 dias (não volta ao período grátis, D-024); estorno | `basico`, **sem prazo**: dados guardados enquanto a conta existir (D-023, D-024; compatibilidade com a LGPD arts. 15 e 16 [PARA ADVOGADO]) | `ativa` (assina) |
| `encerrada` | Contestação de pagamento (`PAYMENT_CHARGEBACK_*`), confirmada na Asaas | `leitura` | `basico` ou `ativa` (decisão do administrador depois da análise) |

Regras:
- Datas no fuso `America/Sao_Paulo`. Carência: `carencia_fim = dia D + interval '3 months'` (ex.: D = 01/02/2027 00:00 → fim em 01/05/2027 00:00; acesso completo até 30/04/2027 inclusive).
- Transições por data **não precisam** da rotina para valer: a função abaixo olha `acesso_ate` na hora. A rotina diária só atualiza o rótulo `status` e envia avisos.
- Enquanto `cobranca_ativa` for `false`, **todo mundo tem acesso completo, como hoje**, a rotina não rebaixa, não avisa e não cancela nada, e o webhook só grava os eventos (seção 8.3). Isso permite subir tabelas e funções antes de ligar a cobrança sem afetar ninguém. `dia_d` é separado: religar a chave não muda a data dos 3 meses (item 7 do parecer).
- **Desligar a chave não suspende cobranças já criadas na Asaas.** Cartões continuam sendo cobrados e Pix/boleto já emitidos continuam valendo. Para parar de cobrar de verdade, é preciso também desativar as assinaturas na Asaas (ação própria, com aprovação, seção 10.2).
- Sem linha na tabela depois do dia D → nível `basico` (nunca `leitura`), para ninguém perder o básico por uma falha de cadastro.
- Nunca usar `valorum_profiles.enabled = false` por falta de pagamento: `AccessGate.tsx` (`complete()`) recusa o login quando `enabled` é falso, e a pessoa perderia ver e exportar. `enabled` continua sendo só o bloqueio manual do administrador.
- Nunca usar `user_metadata` para assinatura: a própria pessoa escreve nele (`keyringFlow.ts` grava o keyring ali com `updateUser`). Se o status ficasse lá, bastaria um `updateUser` para se dar acesso.

```sql
-- Única fonte da regra. STABLE + SECURITY DEFINER: lê as tabelas sem abrir RLS ao cliente.
-- Sem parâmetro: só responde pela própria pessoa (auth.uid()).
create or replace function public.valorum_nivel_acesso()
returns text language sql stable security definer set search_path = public as $$
  select case
    when not (select cobranca_ativa from valorum_billing_config where id = 1) then 'completo'
    when auth.uid() is null then 'leitura'
    -- Parênteses duplos: o subselect devolve um uuid[], e "= any (array)" compara com cada item.
    -- Se a config não existir, o resultado é NULL e a linha cai no ramo seguinte: intencional (ninguém fica isento por falta de config).
    when auth.uid() = any ((select admin_isentos from valorum_billing_config where id = 1)) then 'completo'
    else coalesce((
      select case
        when s.status = 'encerrada' or s.bloqueio_motivo is not null then 'leitura'
        when now() < s.acesso_ate
                   + case when s.status = 'atrasada'
                          then make_interval(days => coalesce(c.tolerancia_dias, 0))
                          else interval '0' end then 'completo'
        else 'basico' end
      from valorum_subscriptions s cross join valorum_billing_config c
      where s.user_id = auth.uid() and c.id = 1), 'basico')
  end;
$$;
revoke all on function public.valorum_nivel_acesso() from public, anon;
grant execute on function public.valorum_nivel_acesso() to authenticated;
-- Esta é a ÚNICA função de cobrança que o cliente pode chamar: só lê e só responde por auth.uid().
-- A variante com p_user e todas as funções que gravam estão na seção 3.5, só para service_role.
```
- `admin_isentos` é uma lista explícita de ids, preenchida pelo humano. Não usa `valorum_profiles.role = 'admin'`, porque o item 4 do checklist da `AUDITORIA_SEGURANCA.md` §3 (a pessoa não consegue mudar o próprio `role`) ainda está pendente (item 9 do parecer). A isenção do administrador segue [DECISÃO HUMANA]; com a lista vazia, ninguém é isento.

### 3.3 RLS
```sql
alter table public.valorum_subscriptions     enable row level security;
alter table public.valorum_billing_payments  enable row level security;
alter table public.valorum_billing_log       enable row level security;
alter table public.valorum_billing_config    enable row level security;

-- A pessoa lê só a própria assinatura e o próprio histórico. Nenhuma política de INSERT/UPDATE/DELETE:
-- só a service_role (Edge Functions) escreve.
create policy "assinatura: dono le" on public.valorum_subscriptions
  for select to authenticated using (user_id = (select auth.uid()));
create policy "pagamentos: dono le" on public.valorum_billing_payments
  for select to authenticated using (user_id = (select auth.uid()));
-- valorum_billing_log e valorum_billing_config: nenhuma política = nenhum acesso pelo cliente.
revoke all on public.valorum_billing_log, public.valorum_billing_config from anon, authenticated;
revoke insert, update, delete on public.valorum_subscriptions, public.valorum_billing_payments from anon, authenticated;
-- anon nunca grava documentos (ajuste D): as restritivas abaixo valem só para authenticated, e uma
-- política antiga permissiva para anon (risco da SEC-03) continuaria valendo sem este revoke.
revoke insert, update, delete on public.valorum_documents from anon;

-- valorum_documents: as políticas de dono que já existem (permissivas, nomes N/D) ficam como estão.
-- As regras de nível são RESTRITIVAS (item 2 do parecer): no Postgres, políticas permissivas se somam
-- por OR, e uma política antiga esquecida liberaria tudo. Restritivas se somam por AND com as demais,
-- então valem mesmo que sobre alguma política permissiva antiga.
create or replace function public.valorum_pode_gravar_kind(p_kind text)
returns boolean language sql stable security definer set search_path = public as $$
  select case (select public.valorum_nivel_acesso())
           when 'completo' then true
           when 'basico'   then p_kind = 'months'
           else false end;
$$;
revoke all on function public.valorum_pode_gravar_kind(text) from public, anon;
grant execute on function public.valorum_pode_gravar_kind(text) to authenticated;

create policy "documentos: nivel permite inserir" on public.valorum_documents
  as restrictive for insert to authenticated
  with check (user_id = (select auth.uid()) and public.valorum_pode_gravar_kind(kind));
create policy "documentos: nivel permite atualizar" on public.valorum_documents
  as restrictive for update to authenticated
  using (user_id = (select auth.uid()) and public.valorum_pode_gravar_kind(kind))
  with check (user_id = (select auth.uid()) and public.valorum_pode_gravar_kind(kind));
create policy "documentos: nivel permite apagar" on public.valorum_documents
  as restrictive for delete to authenticated
  using (user_id = (select auth.uid()) and public.valorum_pode_gravar_kind(kind));

-- No UPDATE, kind, month_key e user_id não podem mudar (senão um 'checklist_state' viraria 'months'
-- no básico, ou o contrário). Trigger, porque WITH CHECK não enxerga a linha antiga.
create or replace function public.valorum_documents_chave_fixa()
returns trigger language plpgsql as $$
begin
  if new.kind is distinct from old.kind or new.month_key is distinct from old.month_key
     or new.user_id is distinct from old.user_id then
    raise exception 'kind, month_key e user_id não podem ser alterados' using errcode = '42501';
  end if;
  return new;
end $$;
create trigger valorum_documents_chave_fixa before update on public.valorum_documents
  for each row execute function public.valorum_documents_chave_fixa();
```
- **Antes de aplicar:** o humano exporta do painel a lista das políticas atuais de `valorum_documents` (nome, comando, `permissive`/`restrictive`, expressão). O projeto de testes precisa ter **as mesmas** políticas da produção; senão o caso 35 não prova nada. Se o humano preferir não usar restritivas, a alternativa é dar `drop policy` por nome em cada política antiga de INSERT/UPDATE/DELETE, e a lista exportada passa a ser obrigatória.
- Conferir no painel se a sincronização usa `upsert` (`on conflict`); se usar, a política de INSERT e a de UPDATE valem juntas e o trigger também. Caso 35b.
- O `(select ...)` faz o Postgres calcular a função uma vez por consulta, e não uma vez por linha.
- `kind` fica em texto claro na tabela (só o `payload` é cifrado, `sync.ts`), por isso o servidor consegue separar por tipo. Tipos hoje: `months`, `checklist_state`, `biz_months`, `biz_kpis` (`store.ts`, `TABLES`). Se a produção tiver outros tipos (a base está atrás da produção), cada um entra na lista do básico só por decisão explícita.
- **Apagar a conta inteira** (LGPD art. 18) não passa por esta regra: é pedido à parte, tratado pelo atendimento ou por uma função própria.
- Painel do administrador: se for preciso ver assinaturas, criar uma RPC `security definer` que confere `role = 'admin'` em `valorum_profiles`, no mesmo padrão de `valorum_decide_request`. Não abrir SELECT geral.

### 3.4 Modo básico: o que fica liberado e como o bloqueio é aplicado (D-023)
Base: `MonthData` em `src/lib/types.ts` (campos `entradas`, `saidasFixos`, `saidasVariaveis`, `parcelamentos`, `investRF`, `investRV`, `creditCards`) e as telas de `App.tsx`. Os nomes das telas são da branch `integracao`; a produção tem mais telas (Patrimônio, busca, notificações), que seguem a mesma regra.

| Função | No modo básico | Onde o bloqueio é aplicado |
|---|---|---|
| Entrar, desbloquear o cofre, trocar senha, código de recuperação, tema, acesso offline | Liberado | — |
| Lançar, editar e apagar **receitas** (`entradas`) e **despesas fixas e variáveis** (`saidasFixos`, `saidasVariaveis`) à vista, sem cartão e sem parcelas | Liberado | — |
| Ver o mês com o resumo de entradas, saídas e sobra (`SummaryCards`, gráfico do mês) | Liberado | — |
| Ver tudo o que já foi registrado, inclusive cartões, parcelas, investimentos e o módulo empresarial, em modo de leitura | Liberado (D-023 e Termos W.2) | — |
| Exportar backup protegido (`BackupTransfer.tsx`) | Liberado, sem prazo | — |
| "Minha assinatura" e assinar | Liberado | — |
| Cadastrar ou editar cartões; compra no cartão; compra parcelada; parar série de parcelas | Bloqueado | App (dentro do documento `months`, ver limite abaixo) |
| Investimentos e Patrimônio: lançar, editar, proventos, cotações da B3 | Bloqueado | App + **servidor**: a função `valorum-b3` passa a recusar (403) quando o nível não é `completo` |
| Planejador, simulador, projeção (`FinancialForecast`), saúde financeira (`FinancialHealth`) e consultor (`AdvisorChat`) | Bloqueado | App (cálculo feito no aparelho) |
| Consolidado dos 12 meses (`DashboardAnual`) | Bloqueado [DECISÃO HUMANA: o humano pode preferir deixar como "ver os próprios dados"] | App |
| Checklist do mês (`checklist_state`) | Bloqueado | **Servidor** (RLS por `kind`) + app |
| Módulo empresarial (`biz_months`, `biz_kpis`) | Bloqueado para gravar; ver continua | **Servidor** (RLS por `kind`) + app |
| Importar backup | Bloqueado (o arquivo traz cartões, investimentos e outros tipos) [DECISÃO HUMANA] | App + servidor (a gravação de outros tipos é recusada) |

Como o app aplica: lê `valorum_nivel_acesso()` (RPC) no login e a cada sincronização, guarda o último valor no cofre local (vale também offline) e, no básico, esconde ou desabilita os botões bloqueados com o aviso "Disponível na assinatura" e um link para "Minha assinatura". A geração automática de parcelas futuras (`projectInstallments`) não roda no básico; as parcelas já gravadas continuam visíveis.

**Limite causado pela criptografia de ponta a ponta:** entradas, saídas, cartões, parcelas e investimentos ficam todos no **mesmo** documento cifrado do mês (`months`). O servidor não consegue ler o conteúdo, então não consegue recusar só a parte "cartões" dentro dele. Quem alterar o próprio app conseguiria gravar cartões ou investimentos no básico. O servidor garante o que consegue ver: tipos de documento (`checklist_state`, `biz_*`) e a função `valorum-b3`. Duas saídas:
- (a) **Aceitar o limite na v1** [HIPÓTESE: risco baixo; exige conhecimento técnico e o ganho é uma assinatura de R$ 19,90]. Recomendado para começar.
- (b) Separar o documento do mês em dois tipos (`months` só com entradas e saídas; `months_extra` com cartões, parcelas e investimentos) e liberar no básico só o primeiro. Dá garantia no servidor, mas exige migrar todos os documentos cifrados de todos os aparelhos, com o risco já visto nas T-0012 a T-0018. Só se (a) mostrar abuso.

Nenhuma das duas abre a criptografia: o servidor continua sem ver valores.

Parâmetros em aberto: o consolidado dos 12 meses e a importação de backup no básico seguem `valorum_billing_config.basico_consolidado` e `basico_importar` (padrão `false` = bloqueado). A importação, mesmo liberada, continua limitada pelo servidor ao tipo `months`.

### 3.5 Funções internas (RPC) e quem pode chamar (item 1 do parecer)
Na Supabase, uma função nova em `public` recebe `EXECUTE` para `PUBLIC` (e portanto `anon` e `authenticated`) pelos privilégios padrão. Se `valorum_billing_apply` ficasse assim, a pessoa poderia chamá-la com o próprio login e se dar `ativa`. Regra: **toda função que grava assinatura é `security definer`, com `search_path` fixo, `EXECUTE` revogado de `public`, `anon` e `authenticated` e concedido só a `service_role`.** O revoke vai logo após cada `create`, no mesmo script.

```sql
-- Grava o evento (idempotente pelo id). Devolve 'novo', 'duplicado' ou 'reprocessar' (seção 4.2).
create or replace function public.valorum_billing_receive(p_event_id text, p_event text, p_detail jsonb)
returns text language plpgsql security definer set search_path = public as $$ ... $$;

-- Aplica um evento JÁ CONFERIDO na Asaas (recebe o recurso relido, não o corpo do webhook).
create or replace function public.valorum_billing_apply(p_event_id text, p_recurso jsonb)
returns text language plpgsql security definer set search_path = public as $$ ... $$;

create or replace function public.valorum_billing_mark_error(p_event_id text, p_erro text)
returns void language plpgsql security definer set search_path = public as $$ ... $$;

-- Nível de qualquer pessoa, para as Edge Functions (valorum-b3, valorum-billing).
create or replace function public.valorum_nivel_acesso_de(p_user uuid)
returns text language sql stable security definer set search_path = public as $$ ... $$;

-- Ações da pessoa, chamadas só pela Edge Function valorum-billing depois de conferir o JWT.
create or replace function public.valorum_billing_registrar_tentativa(p_user uuid, p_tipo text, p_ate timestamptz, p_ref text)
returns boolean language plpgsql security definer set search_path = public as $$ ... $$; -- false se já houver pendente (item 4)
create or replace function public.valorum_billing_marcar_desistencia(p_user uuid)
returns jsonb language plpgsql security definer set search_path = public as $$ ... $$;  -- marca atômica (item 5, seção 7.2)
create or replace function public.valorum_billing_cancelar(p_user uuid)
returns jsonb language plpgsql security definer set search_path = public as $$ ... $$;

-- Rotina e dia D.
create or replace function public.valorum_billing_rotina_estados()
returns jsonb language plpgsql security definer set search_path = public as $$ ... $$;
create or replace function public.valorum_billing_ligar(p_dia_d timestamptz)
returns jsonb language plpgsql security definer set search_path = public as $$ ... $$;    -- seção 6.2

-- Administrador (desistência pelo atendimento, devolver ao básico depois de contestação).
-- Chamada pela Edge Function com o JWT do administrador; a função confere o papel DENTRO dela:
create or replace function public.valorum_billing_admin(p_admin uuid, p_acao text, p_alvo uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from valorum_profiles where user_id = p_admin and role = 'admin' and enabled) then
    raise exception 'não autorizado' using errcode = '42501';
  end if;
  ...
end $$;

do $$
declare f text;
begin
  foreach f in array array[
    'valorum_billing_receive(text,text,jsonb)', 'valorum_billing_apply(text,jsonb)',
    'valorum_billing_mark_error(text,text)', 'valorum_nivel_acesso_de(uuid)',
    'valorum_billing_registrar_tentativa(uuid,text,timestamptz,text)',
    'valorum_billing_marcar_desistencia(uuid)', 'valorum_billing_cancelar(uuid)',
    'valorum_billing_rotina_estados()', 'valorum_billing_ligar(timestamptz)',
    'valorum_billing_admin(uuid,text,uuid)']
  loop
    execute format('revoke execute on function public.%s from public, anon, authenticated', f);
    execute format('grant execute on function public.%s to service_role', f);
  end loop;
end $$;

-- Para funções criadas no futuro neste schema:
-- Os privilégios padrão da Supabase vêm do papel postgres (ajuste E); sem "for role", o comando só
-- valeria para funções criadas pelo papel que o executa.
alter default privileges for role postgres in schema public revoke execute on functions from public, anon, authenticated;
-- O revoke explícito do laço acima continua sendo a garantia; o caso 38b roda depois do script inteiro.
```
- Os corpos (`...`) ficam para a implementação; as assinaturas, o `security definer`, o `search_path` e os grants acima são obrigatórios.
- O `alter default privileges` muda o padrão do schema `public` para **todas** as funções novas. Conferir antes se alguma função futura do app precisa de grant explícito a `authenticated`. As RPCs que já existem (`valorum_activate`, `valorum_decide_request`) mantêm os grants que têm hoje.

**`valorum_activate`: a única função chamada pelo cliente que grava assinatura** (ajuste A). Ela é chamada pelo app com o login da pessoa (`AccessGate.tsx:46`, `supabase.rpc('valorum_activate',{p_username})`) e, por isso, continua com EXECUTE para `authenticated`. A parte de cobrança acrescentada a ela segue estas regras, todas obrigatórias:
1. Usa **só** `auth.uid()` e valores fixos do servidor. Nenhum parâmetro do cliente chega à linha de assinatura: `p_username` serve só ao perfil, como hoje.
2. Cria a linha `teste` **só** se: `cobranca_ativa = true`, `dia_d` não é nulo e `auth.users.created_at >= dia_d` da própria conta. Valores: `status = 'teste'`, `origem = 'teste'`, `teste_inicio = now()`, `teste_fim = now() + make_interval(days => teste_dias)`, `acesso_ate = teste_fim`.
3. **Não altera linha que já existe** (`insert ... on conflict (user_id) do nothing`): chamar de novo não dá dias a mais, e quem está em carência continua em carência.
```sql
-- Trecho acrescentado ao corpo de valorum_activate (o resto da função, código de produção N/D, não muda).
insert into public.valorum_subscriptions (user_id, status, origem, teste_inicio, teste_fim, acesso_ate)
select auth.uid(), 'teste', 'teste', now(), now() + make_interval(days => c.teste_dias), now() + make_interval(days => c.teste_dias)
from public.valorum_billing_config c, auth.users u
where c.id = 1 and c.cobranca_ativa and c.dia_d is not null
  and u.id = auth.uid() and u.created_at >= c.dia_d
on conflict (user_id) do nothing;
```
A função já é `security definer` hoje [conferir no painel]; se não for, precisa ser para escrever em `valorum_subscriptions`, com `search_path` fixo. Caso 38c.
- Teste (caso 38b): com o JWT de uma pessoa comum, chamar por `/rest/v1/rpc/` cada função da lista → todas recusadas com erro de permissão; e conferir no banco `select has_function_privilege('authenticated', '<função>', 'execute')` = `false` para cada uma.

---

## 4. Webhook da Asaas: Edge Function `valorum-asaas-webhook`

### 4.1 Configuração
- Publicada **sem verificação de JWT** (`verify_jwt = false`), porque a Asaas não manda login da Supabase. A autenticidade vem do token.
- No painel da Asaas: URL `https://<projeto>.supabase.co/functions/v1/valorum-asaas-webhook`, com `authToken` gerado aleatoriamente (32 a 255 caracteres, W1; sugestão: 48 bytes aleatórios em base64url), eventos de cobrança, de assinatura e `CHECKOUT_PAID`. Um webhook no sandbox e outro em produção, com tokens diferentes.
- Secrets da função: `ASAAS_WEBHOOK_TOKEN`, `ASAAS_API_KEY`, `ASAAS_BASE_URL`. `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` já existem. **Atenção:** os secrets da Supabase valem para todas as Edge Functions do projeto, inclusive `valorum-invitations`, `valorum-recovery` e `valorum-b3` (item 11). Uma falha em qualquer uma delas pode expor a chave da Asaas (risco S1).

### 4.2 Passos de cada chamada
1. Só `POST`; outro método → 405.
2. **Conferir o token** antes de ler o corpo: comparar o header `asaas-access-token` com o secret em tempo constante. Ausente ou diferente → 401, sem gravar nada além de um contador de recusas (para alertar se houver tentativas).
3. **Limite do corpo em bytes** (item 10 do parecer): recusar com 413 se `Content-Length` passar de 64 KB e ler o fluxo contando bytes, parando em 64 KB (o tamanho de um texto em caracteres não é o tamanho em bytes). [HIPÓTESE: 64 KB cobre o payload; ajustar no sandbox]
4. Ler o JSON. Sem `id` ou sem `event` → 400.
5. **Gravar o evento** com `valorum_billing_receive` (seção 3.5): `insert` em `valorum_billing_log` com `event_id = id` e `situacao = 'recebido'`, `on conflict (event_id) do nothing`. A função devolve:
   - `novo`: primeira vez; segue para o passo 6.
   - `duplicado`: já está `processado` ou `ignorado` (W1: "at least once"). Responder 200 e parar.
   - `reprocessar`: está em `erro`, ou está em `recebido` há mais de `reprocessar_apos_min` minutos (a função caiu entre gravar e marcar; item 6 do parecer). Soma `tentativas` e segue para o passo 6. Um `recebido` mais novo que isso devolve `duplicado`, para não processar em paralelo com a chamada que ainda está em curso.
6. **Conferir na Asaas** (4.3) e **aplicar** com `valorum_billing_apply`, numa transação que trava a linha da pessoa (`select ... for update`) para que dois eventos simultâneos não se atropelem.
7. Marcar `processado`, `ignorado` (evento sem efeito) ou `erro`. No `erro`, gravar só um código curto e a mensagem sem dados pessoais: nunca o texto inteiro da resposta da Asaas, que pode trazer nome, e-mail ou CPF (item 10).
8. **Responder 200 sempre que o passo 5 deu certo**, mesmo com erro no passo 6. O erro fica no log e a rotina reprocessa. Motivo: W1 diz que, após 15 falhas consecutivas, a fila do webhook pode ser interrompida; um erro de regra nosso não pode parar a fila. Só responder 500 quando não foi possível gravar o evento (banco fora), para a Asaas reenviar.
9. Com `cobranca_ativa = false`, o webhook grava e confere, mas **não rebaixa** ninguém (não aplica atrasada, básico, encerrada nem cancelada); só atualiza ids e pagamentos. Os eventos ficam no log para conferência (item 7).

### 4.3 Defesa extra: todo evento com efeito é conferido na Asaas (item 3 do parecer)
O token protege contra quem não o conhece, mas, se ele vazar, alguém poderia forjar tanto um "pagou" quanto um "estornou" ou "contestou" e derrubar o acesso de qualquer assinante. Por isso o corpo do webhook é tratado **só como aviso** de que algo mudou. Para **todo evento que muda estado ou datas** (liberar ou tirar acesso), a função relê o recurso na própria Asaas com a chave do servidor e aplica o que a Asaas responde:

| Eventos | Releitura | O que precisa bater para aplicar |
|---|---|---|
| `PAYMENT_CONFIRMED`, `PAYMENT_RECEIVED` | `GET /v3/payments/{id}` [conferir na fonte] | `status` em `CONFIRMED` ou `RECEIVED`; `value` = 19,90 (mensal) ou 99,90 (anual); `subscription` = `asaas_subscription_id` gravado; `customer` = `asaas_customer_id` gravado (quando já houver) |
| `PAYMENT_OVERDUE`, `PAYMENT_CREDIT_CARD_CAPTURE_REFUSED`, `PAYMENT_REFUNDED`, `PAYMENT_PARTIALLY_REFUNDED`, `PAYMENT_CHARGEBACK_*`, `PAYMENT_DELETED`, `PAYMENT_RESTORED`, `PAYMENT_CREATED` | `GET /v3/payments/{id}` | o `status` relido corresponde ao evento (ex.: há estorno em `refunds`; há `chargeback`); `subscription` e `customer` batem com os ids gravados |
| `SUBSCRIPTION_CREATED`, `SUBSCRIPTION_UPDATED`, `SUBSCRIPTION_INACTIVATED`, `SUBSCRIPTION_DELETED`, `CHECKOUT_PAID` | `GET /v3/subscriptions/{id}` [conferir na fonte] | `status`/`deleted` relidos correspondem ao evento; `value` e `cycle` são os de um dos dois planos; `customer` bate |

- **Ligação ainda não gravada** (ajuste B): no cartão, `asaas_subscription_id` só é gravado no `CHECKOUT_PAID`/`SUBSCRIPTION_CREATED`, e a ordem de entrega é N/D. Se um `PAYMENT_CONFIRMED`/`RECEIVED` chegar antes, a função **não recusa** por isso. Ela resolve a ligação relendo a assinatura da cobrança (`GET /v3/subscriptions/{payment.subscription}`) e aceita quando qualquer um bate com o que **nós** gravamos ao criar a tentativa: `externalReference` = `user_id` da pessoa (mandado na criação da assinatura e do checkout, seção 5.2 e 5.3), `customer` = `asaas_customer_id`, ou o checkout de origem = `asaas_checkout_id` da tentativa pendente [conferir na fonte se a assinatura relida informa o checkout de origem]. Com a ligação resolvida, grava `asaas_subscription_id` e aplica o pagamento na mesma transação.
- Se ainda não der para ligar: marca **`erro`** (reprocessável), e não `alerta` final. O reenvio da Asaas, a chegada do `CHECKOUT_PAID` (que reprocessa os eventos em `erro` da mesma assinatura) e a conferência diária (8.3, passo 5) tentam de novo. Só depois de 10 tentativas vira `alerta`.
- Se algum item **não bater de verdade** (status, valor ou uma ligação que aponta para **outra** pessoa): **não aplica**, grava `alerta` com o motivo (sem dados pessoais) e responde 200.
- Se a releitura falhar (rede, 5xx): marca `erro`; a rotina tenta depois.
- **Eventos fora de ordem** (a ordem de entrega não aparece na W1: N/D): como sempre se aplica o estado relido, um `RECEIVED` que chega antes do `CREATED` cria a linha da cobrança na hora, e um `OVERDUE` atrasado que chega depois do `RECEIVED` relê a cobrança, vê `RECEIVED` e é marcado `ignorado`. Casos 45 e 46.
- Custo: uma chamada à API da Asaas por evento com efeito. Limite de chamadas da Asaas: N/D [conferir na fonte].
- Filtro opcional por IP: a Asaas publica os IPs oficiais de onde envia os webhooks (https://docs.asaas.com/docs/ips-oficiais-do-asaas, lista não conferida aqui [conferir na fonte]). Pode ser uma camada a mais, nunca a única (item 11).

### 4.4 Como achar a pessoa e o que guardar
- Ligação, em ordem: `payment.subscription` ou `subscription.id` → `valorum_subscriptions.asaas_subscription_id`; senão `customer` → `asaas_customer_id`; senão `externalReference` = `user_id` (gravado na criação, seção 5). Se nada bate: `situacao = 'alerta'` e o administrador vê na lista de pendências.
- O `externalReference` só é aceito se for um UUID existente **e** se o cliente ou a assinatura da Asaas ainda não estiverem ligados a outra pessoa. Isso evita que uma referência trocada libere a conta errada.
- **"Assinatura ainda válida"** (ajuste B): a `asaas_subscription_id` gravada é válida quando, ao mesmo tempo, (1) o estado da pessoa é `ativa` ou `atrasada` (não `cancelada_com_acesso`, `basico`, `teste`, `carencia` nem `encerrada`) e (2) a releitura na Asaas mostra essa assinatura ativa (não inativada nem apagada). Uma assinatura cancelada, mesmo com período pago ainda correndo, **não** é válida.
- **Quando o contrato é trocado:** a `asaas_subscription_id` gravada é substituída pela nova quando chega a ligação de uma assinatura criada por nós para esta pessoa (tentativa registrada em `valorum_billing_registrar_tentativa`) e a anterior não é mais válida. Ex.: quem cancelou e está em `cancelada_com_acesso` assina de novo; a nova vira o contrato atual, a primeira cobrança fica para o fim do período já pago (exceção do passo 4 da 5.2) e os campos de arrependimento são zerados para o novo contrato. Caso 57.
- **Segunda assinatura da mesma pessoa** (item 4 do parecer): só quando a gravada é **válida** e chega `SUBSCRIPTION_CREATED`, `CHECKOUT_PAID` ou pagamento de uma assinatura diferente. Aí não troca nada: grava `alerta`, a Edge Function cancela a segunda assinatura na Asaas e, se ela já tiver cobrança paga, pede o estorno total dessa cobrança (com a mesma trava da seção 7.2). Caso 47.
- Em `detalhe` guardar só: `event`, `dateCreated`, `payment.id`, `payment.status`, `payment.value`, `payment.dueDate`, `payment.billingType`, `payment.subscription`, `subscription.id`, `subscription.status`, `subscription.nextDueDate`, `subscription.cycle`. **Não** guardar `creditCard`, token de cartão, CPF, endereço nem o corpo inteiro. A W3 avisa que campos novos podem aparecer: o código ignora campos desconhecidos e não falha com eles.

### 4.5 Evento → estado
| Evento (W2, W3, W4) | Efeito em `valorum_subscriptions` | Efeito em `valorum_billing_payments` |
|---|---|---|
| `CHECKOUT_PAID` | Grava `asaas_subscription_id`/`asaas_customer_id` se vierem; grava `plano`, `valor_centavos` e `meio_pagamento = cartao` do checkout criado por nós. O estado só muda com o pagamento confirmado (linha abaixo). | — |
| `SUBSCRIPTION_CREATED` | Grava ids, `plano` (pelo `cycle`: `MONTHLY` → mensal, `YEARLY` → anual [conferir na fonte o nome do ciclo anual]), `proxima_cobranca = nextDueDate`. | — |
| `SUBSCRIPTION_UPDATED` | Atualiza `proxima_cobranca`, `valor_centavos`, `plano`. Se o valor mudou sem ter sido pedido por nós → `alerta`. | — |
| `PAYMENT_CREATED` | Atualiza `proxima_cobranca` com o `dueDate`. **Pix e boleto:** dispara o aviso "nova cobrança de R$ X vence em DD/MM, pague por este link" (é o aviso antes da cobrança, D-023). | Cria a linha (`status = PENDING`). |
| `PAYMENT_CONFIRMED`, `PAYMENT_RECEIVED` | Depois de conferir na Asaas (4.3: status, valor e ids), se a cobrança ainda não foi aplicada: `status = ativa`, `bloqueio_motivo = null`, `pendente_tipo`/`pendente_ate = null`. **Primeira cobrança do contrato** (`contrato_subscription_id` diferente da assinatura desta cobrança, ou `primeiro_pagamento_em` nulo): grava `contrato_subscription_id = payment.subscription`, `primeiro_pagamento_em = now()`, `pagamento_base_arrependimento = payment.id` e `desistencia_pedida_em = null` (item 5: cada assinatura nova tem os seus 7 dias); se a pessoa estava em `teste` ou `carencia`, o período grátis termina agora: `acesso_ate = periodo_fim`, `teste_fim`/`carencia_fim = now()`, `carencia_encerrada_por_assinatura = true` (D-023, D-024). **Renovação:** `acesso_ate = maior(acesso_ate, periodo_fim)`. | `periodo_fim`: na primeira cobrança, data do pagamento + 1 mês ou + 1 ano; na renovação, vencimento + 1 mês ou + 1 ano. `aplicado_em = now()`. Se `aplicado_em` já existe, **não prorroga de novo** (a mesma cobrança pode gerar os dois eventos; no cartão, o `RECEIVED` chegaria perto da liberação do dinheiro, D+32 segundo a PC/A2 [conferir na fonte se a Asaas manda os dois eventos para a mesma cobrança de cartão]). |
| `PAYMENT_OVERDUE`, `PAYMENT_CREDIT_CARD_CAPTURE_REFUSED` | **Primeira cobrança nunca paga** (Pix ou boleto gerado e não pago; cartão recusado no checkout): o estado não muda (quem estava em teste ou carência continua nele; quem estava no básico continua no básico) e a rotina remove a assinatura pendente. **Renovação:** se não está `cancelada_com_acesso`, `basico` nem `encerrada` → `status = atrasada`; `acesso_ate` não muda; a tolerância vem da config. Dispara e-mail de falha com o link para pagar (seção 5.6). | Atualiza status. |
| `PAYMENT_REFUNDED` | Se foi a desistência pedida pelo app: confirma `basico`, `encerrado_motivo = arrependimento`. Se o estorno foi feito fora do app (painel da Asaas): `basico`, `acesso_ate = now()`, `encerrado_motivo = estorno_externo` e `alerta`. | `estornado_em = now()`. |
| `PAYMENT_PARTIALLY_REFUNDED`, `PAYMENT_REFUND_DENIED` | Sem mudança de acesso; `alerta` para o humano. | Atualiza status. |
| `PAYMENT_REFUND_IN_PROGRESS` | Só log. | Atualiza status. |
| `PAYMENT_CHARGEBACK_REQUESTED`, `PAYMENT_CHARGEBACK_DISPUTE`, `PAYMENT_AWAITING_CHARGEBACK_REVERSAL` | `status = encerrada`, `bloqueio_motivo = 'contestacao'`, `encerrado_motivo = contestacao` (nível `leitura` na hora: ver e exportar continuam); `alerta`. Depois da análise o administrador devolve a `basico` ou `ativa`. [DECISÃO HUMANA] se prefere deixar no básico durante a análise. | Atualiza status. |
| `PAYMENT_DELETED` | Se fomos nós que apagamos (cancelamento ou primeira cobrança não paga): só log. Senão `alerta`. | Atualiza status. |
| `PAYMENT_RESTORED` | `alerta` (situação rara; o humano decide). | Atualiza status. |
| `SUBSCRIPTION_INACTIVATED`, `SUBSCRIPTION_DELETED` | Se ainda não estava cancelada: `status = cancelada_com_acesso`, `cancelado_em = now()`; `acesso_ate` não muda. Se `acesso_ate` já passou → `basico` (`fim_periodo`). | — |
| Qualquer outro (`PAYMENT_BANK_SLIP_VIEWED`, `PAYMENT_CHECKOUT_VIEWED`, split, risco etc.) | `ignorado`. | — |

### 4.6 Rascunho da função (Deno, mesmo estilo de `valorum-invitations`)
```ts
// supabase/functions/valorum-asaas-webhook/index.ts  — RASCUNHO, não publicado
import {createClient} from 'npm:@supabase/supabase-js@2';
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  {auth: {persistSession: false, autoRefreshToken: false}});
const TOKEN = Deno.env.get('ASAAS_WEBHOOK_TOKEN')!;
const enc = new TextEncoder();

async function sameToken(got: string | null): Promise<boolean> {
  if (!got) return false;
  // Compara os resumos SHA-256 byte a byte, sem sair no primeiro byte diferente.
  const [a, b] = await Promise.all([got, TOKEN].map(v => crypto.subtle.digest('SHA-256', enc.encode(v))));
  const x = new Uint8Array(a), y = new Uint8Array(b); let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

const MAX = 65536;
async function readLimited(req: Request): Promise<string | null> {
  const declared = Number(req.headers.get('content-length') ?? '0');
  if (declared > MAX) return null;
  const reader = req.body?.getReader(); if (!reader) return '';
  const parts: Uint8Array[] = []; let total = 0;
  for (;;) {
    const {done, value} = await reader.read(); if (done) break;
    total += value.byteLength; if (total > MAX) { await reader.cancel(); return null; }   // conta bytes, não caracteres
    parts.push(value);
  }
  const all = new Uint8Array(total); let o = 0; for (const p of parts) { all.set(p, o); o += p.byteLength; }
  return new TextDecoder().decode(all);
}

Deno.serve(async req => {
  if (req.method !== 'POST') return new Response(null, {status: 405});
  if (!(await sameToken(req.headers.get('asaas-access-token')))) return new Response(null, {status: 401});
  const raw = await readLimited(req);
  if (raw === null) return new Response(null, {status: 413});
  let body: any; try { body = JSON.parse(raw); } catch { return new Response(null, {status: 400}); }
  if (typeof body?.id !== 'string' || typeof body?.event !== 'string') return new Response(null, {status: 400});

  // Grava (idempotente pelo id do evento). service_role é o único papel com EXECUTE nesta função (3.5).
  const {data, error} = await db.rpc('valorum_billing_receive', {p_event_id: body.id, p_event: body.event, p_detail: pick(body)});
  if (error) return new Response(null, {status: 500});              // não gravou: a Asaas reenvia
  if (data === 'duplicado') return new Response('ok', {status: 200});
  // 'novo' ou 'reprocessar': relê o recurso na Asaas (4.3) e aplica o estado relido.
  try { await confirmAndApply(body); }
  catch (e) { await db.rpc('valorum_billing_mark_error', {p_event_id: body.id, p_erro: safeError(e)}); }
  return new Response('ok', {status: 200});                            // gravou: nunca derruba a fila (W1)
});
// pick(): só os campos da seção 4.4.
// confirmAndApply(): GET do pagamento ou da assinatura na Asaas, confere status, valor e ids, chama valorum_billing_apply.
// safeError(): só um código curto e a classe do erro; nunca o corpo da resposta da Asaas (pode ter dados pessoais).
```

---

## 5. Checkout hospedado, meios de pagamento e ações da pessoa: Edge Function `valorum-billing`

### 5.1 O que fica onde
| No servidor (secrets da Supabase / tabelas) | No navegador | Nunca em lugar nenhum nosso |
|---|---|---|
| `ASAAS_API_KEY` (`$aact_prod_...`), `ASAAS_WEBHOOK_TOKEN`, preços dos planos, cálculo de datas, ids da Asaas, decisão de liberar acesso | Só o JWT da própria sessão; plano (`mensal`/`anual`) e meio (`cartao`/`pix`/`boleto`) escolhidos; a URL de pagamento recebida do servidor; o CPF, se a Asaas exigir para Pix e boleto, só durante o envio (seção 5.3) | Número do cartão, CVV, validade (digitados só na página da Asaas); token de cartão; CPF guardado na Supabase |

- A chave da Asaas **não vai para a Vercel nem para o `.env` do app**. O `supabaseClient.ts` do app já tem a chave pública (`sb_publishable_...`), o que é normal; nada novo entra ali.
- O preço **nunca** vem do navegador: o app manda só `"mensal"` ou `"anual"` e o servidor escolhe R$ 19,90 (`MONTHLY`) ou R$ 99,90 (`YEARLY`).
- Toda chamada à Asaas manda `access_token`, `Content-Type: application/json` e `User-Agent: Valorum-Billing/1.0` (W5).

### 5.2 Ação `assinar` com cartão (Checkout hospedado)
Entrada: `{acao: 'assinar', plano: 'mensal'|'anual', meio: 'cartao', termos_versao: string, aceitou: true}`.
1. Confere o JWT com `auth.getUser(token)` (como `valorum-invitations`). Sem sessão → 401.
2. Recusa se `aceitou !== true` ou se `termos_versao` não é a vigente (`valorum_billing_config.termos_versao_vigente`). A caixa de aceite começa **desmarcada** (RT L14).
3. **Uma assinatura por vez** (item 4 do parecer): recusa se já existe assinatura `ativa` ou `atrasada`, ou se há tentativa pendente não expirada (`pendente_ate > now()`: checkout aberto, ou Pix/boleto da primeira cobrança ainda não vencido). A marca é gravada de forma atômica por `valorum_billing_registrar_tentativa` (`update ... set pendente_tipo, pendente_ate where pendente_ate is null or pendente_ate < now() returning`), **antes** de chamar a Asaas; se outro pedido ganhar a corrida, este é recusado. Para trocar de meio no meio do caminho, a pessoa cancela a tentativa pendente (o servidor expira o checkout [conferir na fonte se a Asaas permite cancelar um checkout] ou remove a cobrança Pix/boleto) e só então abre outra. Limite de 5 tentativas por hora por pessoa [HIPÓTESE]. Se mesmo assim surgir uma segunda assinatura, o webhook trata (4.4).
4. **Primeira cobrança = hoje** (D-023 e D-024: "cai na hora"), em qualquer estado, inclusive `teste` e `carencia`. Única exceção: `cancelada_com_acesso` ainda dentro do período pago → primeira cobrança em `acesso_ate` (a pessoa já pagou até lá).
5. Antes do botão de pagar, o app mostra (e o servidor só aceita com `aceitou`): "A cobrança é feita agora. Se você está no período sem cobrança, ele termina ao assinar." (D-023 pede que o checkout diga isso.)
6. Chama `POST /v3/checkouts` (W4) com `billingTypes: ["CREDIT_CARD"]`, `chargeTypes: ["RECURRENT"]`, `items: [{name: "Valorum mensal"|"Valorum anual", quantity: 1, value: 19.90|99.90}]`, `subscription: {cycle, nextDueDate}`, `minutesToExpire: 60`, `callback: {successUrl, cancelUrl, expiredUrl}` apontando para `https://www.valorumdash.com.br/login#assinatura`. **Ligação gravada já na criação** (ajuste B): mandar `externalReference = user_id` no checkout e na assinatura que ele cria, se o Checkout aceitar [conferir na fonte]. Se não aceitar, o servidor cria antes o cliente (`POST /v3/customers` com `externalReference = user_id`), grava `asaas_customer_id` e informa esse cliente ao checkout [conferir na fonte se o Checkout aceita um cliente já existente]. Em qualquer caso grava `asaas_checkout_id`. Assim, um pagamento que chegue antes do `CHECKOUT_PAID` já tem como ser ligado à pessoa (4.3). Caso 56.
7. Grava em `valorum_subscriptions`: `asaas_checkout_id`, `meio_pagamento = cartao`, `termos_versao_aceita`, `termos_aceitos_em = now()`; e no log (`origem = 'app'`, `evento = 'assinar'`).
8. Devolve só a URL do checkout. O app abre a URL (no celular, com `openExternal`, que já existe em `mobile/platform.ts`).
9. A volta pelo `successUrl` **não libera nada**: o app mostra "Pagamento em processamento" e relê a assinatura. Quem libera é o webhook (W4 orienta usar webhook, não o callback). O período grátis só termina quando o pagamento é confirmado; se o cartão for recusado, a pessoa continua no teste ou na carência.

Pontos a confirmar no sandbox [conferir na fonte]: (a) se o checkout recorrente com `nextDueDate` = hoje cobra na hora; (b) se o cliente criado pelo Checkout traz o e-mail que a pessoa digitou (pode ser diferente do login: a ligação não pode depender do e-mail); (c) o conteúdo do `CHECKOUT_PAID`.

### 5.3 Ação `assinar` com Pix comum ou boleto
Os exemplos de checkout recorrente da W4 usam só cartão, por isso Pix e boleto vão pela API de assinaturas (PC "O que a integração exige"; W7), também com página de pagamento hospedada pela Asaas.
1. Passos 1 a 5 da seção 5.2.
2. Cliente na Asaas: `POST /v3/customers` com nome, e-mail e `externalReference = user_id`. Se a Asaas exigir CPF para emitir Pix ou boleto [conferir na fonte], o app pede o CPF na própria tela "Minha assinatura", manda ao servidor por HTTPS, e o servidor repassa à Asaas **sem gravar** na Supabase (fica só `asaas_customer_id`). A Política de Privacidade precisa citar isso.
3. Assinatura: `POST /v3/subscriptions` com `customer`, `billingType: PIX` ou `BOLETO`, `value`, `cycle`, `nextDueDate = hoje`, `externalReference = user_id` [conferir na fonte os nomes dos campos].
4. Busca a primeira cobrança da assinatura [conferir na fonte o endpoint] e devolve ao app o link da página de pagamento da Asaas (`invoiceUrl` [conferir na fonte]). O app abre o link. Nada de QR Code ou boleto montado por nós.
5. Grava `asaas_customer_id`, `asaas_subscription_id`, `meio_pagamento`, aceite dos Termos e log.
6. O acesso só muda com `PAYMENT_RECEIVED`. Prazo até a confirmação do Pix e do boleto na Asaas: N/D (a PC registra "Prazo do Pix: N/D") [conferir na fonte]. Até lá a pessoa fica no estado em que estava.
7. Se a primeira cobrança não for paga até o vencimento, a rotina remove a assinatura pendente (seção 4.5, `PAYMENT_OVERDUE` da primeira cobrança), limpa `pendente_tipo`/`pendente_ate` e a pessoa pode tentar de novo.

**Renovação por meio de pagamento (D-023: automática nos dois planos, com aviso antes de cada cobrança):**
| Meio | Como renova | Aviso antes da cobrança | Se não pagar |
|---|---|---|---|
| Cartão | A Asaas cobra sozinha no vencimento (W7) | E-mail e faixa no app `aviso_dias_mensal` ou `aviso_dias_anual` dias antes, com data, valor e como cancelar | `atrasada` → depois da tolerância, `basico` |
| Pix comum | A Asaas gera uma nova cobrança antes do vencimento (padrão 40 dias; pode ser 14 ou 7, W7). Configurar **7 dias** no mensal [HIPÓTESE; conferir na fonte o campo], senão a cobrança de um mês nasceria antes de a anterior vencer | No `PAYMENT_CREATED`: e-mail com valor, vencimento e link de pagamento; lembrete no dia do vencimento [HIPÓTESE] | `atrasada` no `PAYMENT_OVERDUE` → depois da tolerância, `basico` |
| Boleto | Igual ao Pix | Igual ao Pix | Igual ao Pix; a tolerância precisa cobrir o prazo de compensação do boleto (N/D) |

Pix Automático: fora da v1 (tarifa da Asaas N/D na PC). Trocar de meio de pagamento: na v1, cancelar e assinar de novo pelo outro meio; a primeira cobrança da nova assinatura fica para o fim do período já pago (exceção do passo 4 da 5.2).

Custos por meio (OF, Asaas, 22/12/2026): cartão 2,99% + R$ 0,49; Pix R$ 2,15 por cobrança (10,8% do mensal); boleto: N/D na OF [conferir na fonte].

### 5.4 Ação `cancelar`
1. Confere o JWT. Só cancela a assinatura da própria pessoa.
2. Chama o cancelamento da assinatura na Asaas (PC/A8: `DELETE /v3/subscriptions/{id}` ou status `INACTIVE` [conferir na fonte qual usar e se remove as cobranças pendentes]).
3. Como a Asaas cria a cobrança antes do vencimento (40 dias no padrão, W7), pode já existir uma cobrança pendente da próxima renovação, inclusive um Pix ou boleto já enviado. Depois de cancelar, listar as cobranças pendentes da assinatura e removê-las [conferir na fonte o endpoint]. Sem isso, a pessoa cancelaria e ainda seria cobrada.
4. Grava `status = cancelada_com_acesso`, `cancelado_em = now()`, `acesso_ate` sem mudança (D-021). Se a primeira cobrança ainda não tinha sido paga (Pix ou boleto pendente), a pessoa volta ao estado anterior (teste, carência ou básico): nada foi cobrado.
5. Log (`origem = 'app'`) e e-mail de confirmação imediata (Decreto 7.962 art. 5º; Termos Y.1).
6. Idempotente: cancelar duas vezes devolve o mesmo resultado sem erro.
Sem perguntas obrigatórias e sem exigir pagar cobrança atrasada antes (OF §5.4).

### 5.5 Ação `desistir` (arrependimento em 7 dias)
Ver seção 7.

### 5.6 E-mails
A Supabase só envia e-mails de login. Os avisos da assinatura (confirmação, recibo, **aviso antes de cada cobrança** no mensal e no anual, cobrança de Pix ou boleto com link, falha de pagamento, entrada no modo básico, confirmação de cancelamento e de desistência) precisam de um serviço de e-mail transacional: **N/D**, ainda não escolhido; criar conta e ligar exigem aprovação. A própria Asaas pode mandar notificações ao cliente, inclusive o link do Pix e do boleto [conferir na fonte quais e se dá para escolher]; se usadas, o texto delas também precisa de revisão (Termos X.5 promete o aviso). Até existir o serviço, os trechos [DEPENDE DE IMPLEMENTAÇÃO] dos Termos não podem ser publicados.

---

## 6. Teste de 7 dias e carência de 3 meses

### 6.1 Teste de 7 dias (cadastros depois do dia D)
- Quando a pessoa ativa a conta (RPC `valorum_activate`, que escolhe o nome de usuário), o servidor cria a linha `teste` com as regras da seção 3.5: só `auth.uid()`, valores fixos, só para contas criadas a partir do dia D e sem mexer em linha que já existe. Sem cartão e sem checkout.
- Se o dia D ainda não existe (`dia_d` nulo), não cria nada: a pessoa entra no grupo da carência no dia D.
- **O teste não corre com a cobrança desligada** (ajuste G). Com `cobranca_ativa = false`, a ativação não cria a linha (todos têm acesso completo nesse período). Quando a chave for religada, `valorum_billing_ligar` cria, **antes** de ligar a chave, a linha `teste` de cada conta criada depois do dia D que ainda não tenha linha, com `teste_inicio = now()` do momento em que religa (seção 6.2). Assim ninguém perde dias de teste enquanto a chave esteve desligada, e ninguém cai no básico por falta de linha.
- Quem já estava em teste quando a chave foi desligada: o `teste_fim` não é empurrado [HIPÓTESE: desligar é emergência rara e curta]. Se o humano quiser compensar, o administrador prorroga por ação própria, com log.
- Uma linha por `user_id` (chave primária): a mesma conta não ganha um segundo teste. Um e-mail novo ganha outro teste; aceitar esse risco no começo [HIPÓTESE: baixo impacto].
- Assinar durante o teste: cobrança na hora e o resto do teste deixa de valer (D-024).
- Fim do teste sem plano → `basico` (`fim_teste`): entradas e saídas, ver e exportar, sem prazo. Sem cobrança automática (OF §5.1).
- Aviso no app nos 2 últimos dias do teste [HIPÓTESE] e e-mail 1 dia antes, dizendo o que continua no básico e o que fica bloqueado.
- **[DECISÃO HUMANA]:** hoje o cadastro passa por convite ou aprovação do administrador (`valorum_access_requests`). Com o teste, decidir se o cadastro fica aberto a qualquer pessoa ou continua aprovado à mão. Mudar isso altera `valorum_activate` em produção.

### 6.2 Carência de 3 meses (cadastros existentes no dia D)
Pela D-022, D-023 e D-024, valem **todos os cadastros que existirem quando a cobrança for ligada, inclusive os que aguardam aprovação de acesso**, contando a partir desse dia, e **os pedidos pendentes são aprovados no mesmo dia** (D-024). Para não deixar ninguém de fora, "cadastro" aqui = **toda conta em `auth.users` criada antes do dia D**. Isso inclui: quem tem perfil em `valorum_profiles` (ativo ou bloqueado), quem pediu acesso em `valorum_access_requests` e aguarda (ou foi aprovado e ainda não escolheu o nome de usuário) e quem se cadastrou e ainda não pediu acesso. Quantos são hoje: N/D.

Procedimento do dia D, rodado depois de aprovado, dentro de `valorum_billing_ligar(p_dia_d)` (seção 3.5, só `service_role`):
```sql
-- D = início do dia escolhido, no fuso de Brasília. Exemplo: '2027-02-01 00:00 America/Sao_Paulo'.
-- Corpo de valorum_billing_ligar(p_dia_d timestamptz). Tudo numa transação.
-- 0. RELIGAR (dia_d já gravado): o dia D não muda; p_dia_d é ignorado. Antes de religar, cria o teste
--    de quem se cadastrou depois do dia D enquanto a chave estava desligada (ajuste G).
if (select dia_d from valorum_billing_config where id = 1) is not null then
  insert into valorum_subscriptions (user_id, status, origem, teste_inicio, teste_fim, acesso_ate)
  select u.id, 'teste', 'teste', now(), now() + make_interval(days => c.teste_dias), now() + make_interval(days => c.teste_dias)
  from auth.users u cross join valorum_billing_config c
  where c.id = 1 and u.created_at >= c.dia_d
  on conflict (user_id) do nothing;
  update valorum_billing_config set cobranca_ativa = true where id = 1;
  -- log 'religar_cobranca' com a contagem de testes criados
  return ...;
end if;

-- 1. Aprova todos os pedidos de acesso pendentes (D-024) AQUI DENTRO, sem chamar valorum_decide_request
--    (ajuste F): chamada como service_role, auth.uid() é nulo e a checagem de administrador dela recusaria.
--    Repete a mesma regra que valorum_decide_request aplica ao aprovar (código de produção N/D: copiar dela,
--    conferindo no painel). No mínimo:
update valorum_access_requests set status = 'approved' /* + os mesmos campos que a função de admin grava */
where status = 'pending';
--    A pessoa ainda escolhe o nome de usuário no 1º login (valorum_activate), como hoje. Como a conta foi
--    criada antes do dia D, valorum_activate não cria teste para ela: a linha de carência abaixo prevalece.

-- 2. Uma linha de carência para toda conta criada antes do dia D.
insert into valorum_subscriptions (user_id, status, origem, carencia_inicio, carencia_fim, acesso_ate)
select u.id, 'carencia', 'convidado', p_dia_d, p_dia_d + interval '3 months', p_dia_d + interval '3 months'
from auth.users u
where u.created_at < p_dia_d
on conflict (user_id) do nothing;

-- 3. Grava a data fixa e só então liga a chave.
update valorum_billing_config set dia_d = p_dia_d, cobranca_ativa = true where id = 1;

-- 4. Log com as contagens, para conferência.
insert into valorum_billing_log (origem, evento, situacao, detalhe)
values ('admin', 'ligar_cobranca', 'processado', jsonb_build_object(
  'dia_d', p_dia_d,
  'cadastros_em_carencia', (select count(*) from valorum_subscriptions where origem = 'convidado'),
  'contas_antes_do_dia_d', (select count(*) from auth.users where created_at < p_dia_d),
  'pedidos_aprovados', /* row_count do update do passo 1 */ null));
```
- A ordem importa: aprovação e linhas entram **antes** de ligar a chave. Se a chave fosse ligada primeiro, quem não tivesse linha cairia no básico por alguns instantes.
- Conferência depois: `contas_antes_do_dia_d` deve ser igual a `cadastros_em_carencia`; nenhum pedido pode continuar `pending`. Diferença → desligar a chave (`cobranca_ativa = false`), o que devolve o acesso completo a todos na hora e **não** muda `dia_d`. Esse comando de reversão tem pedido de aprovação próprio, feito antes, para uso de emergência (seção 10.2).
- Isenção: o procedimento **não** isenta ninguém. Isento é só quem estiver em `admin_isentos` (lista explícita, seção 3.2), preenchida pelo humano; se ficar vazia, o administrador também entra na carência. [DECISÃO HUMANA]
- **[DECISÃO HUMANA]:** (a) contas com e-mail nunca confirmado recebem o e-mail da T-0044?; (b) convites enviados e ainda não aceitos no dia D: se o convite já criou a conta em `auth.users` [conferir no painel], a pessoa entra na carência; se não criou, ganha só os 7 dias ao aceitar.
- Pré-requisito: item 4 do checklist da `AUDITORIA_SEGURANCA.md` §3 (a pessoa não altera `role`, `enabled` nem `access_type`) conferido antes do dia D.
- A lista de e-mails do aviso (T-0044) sai da mesma consulta, só no dia D e só depois da aprovação do envio. A D-021 e a D-023 pedem que o e-mail explique o período sem cobrança, o preço, que a cobrança cai na hora se a pessoa assinar antes do fim e que o resto do período deixa de valer, a data em que os 3 meses terminam, o que continua no básico e como cancelar.
- Assinar durante a carência: cobrança na hora, `carencia_fim = now()`, `carencia_encerrada_por_assinatura = true` (seção 4.5). Quem não assinar até `carencia_fim` → `basico` (`fim_carencia`).

---

## 7. Cancelamento do anual, desistência em 7 dias e reembolso

### 7.1 Cancelamento (mensal ou anual)
- Seção 5.4. O acesso completo continua até `acesso_ate`, sem devolução proporcional (D-021, opção a); depois, modo básico. **[PARA ADVOGADO]:** a revisão apontou a devolução proporcional (opção b) como de menor risco (CDC art. 51 IV). Se o advogado mudar a regra, basta uma nova ação `cancelar_com_devolucao` que estorna parte da última cobrança (`POST /v3/payments/{id}/refund` com `value`, W6); a tabela já guarda o que é preciso.

### 7.2 Desistência em 7 dias (CDC art. 49)
Termo inicial [PARA ADVOGADO]; o desenho usa a posição conservadora da OF: **7 dias (168 horas) desde `primeiro_pagamento_em` do contrato atual**. O prazo é **por contrato** (item 5 do parecer): cada assinatura nova na Asaas tem os seus 7 dias, porque `primeiro_pagamento_em` e `pagamento_base_arrependimento` são zerados quando chega a primeira cobrança paga de uma `asaas_subscription_id` diferente (seção 4.5). Quem cancelou, ficou no básico e assinou de novo meses depois tem 7 dias no novo contrato. Se o advogado disser que cada renovação reabre o prazo, ligar `arrependimento_reabre_na_renovacao` e o servidor passa a usar a última cobrança paga.

Ação `desistir`:
1. Confere o JWT e o prazo **no servidor** (não confiar no relógio do aparelho). Fora do prazo → mensagem explicando e oferecendo o cancelamento comum.
2. **Trava contra dois pedidos ao mesmo tempo:** antes de chamar a Asaas, `valorum_billing_marcar_desistencia` faz, numa única instrução, `update valorum_subscriptions set desistencia_pedida_em = now() where user_id = $1 and desistencia_pedida_em is null and contrato_subscription_id = asaas_subscription_id returning pagamento_base_arrependimento`. Se não voltar linha, outro pedido já está em curso (ou já foi feito): responde "pedido já registrado" e **não** chama a Asaas. Motivo: a API de estorno não tem chave de idempotência e o Pix aceita vários estornos parciais (W6, conferido pelo revisor).
3. Antes de estornar, relê a cobrança (`GET /v3/payments/{id}`) e só segue se `refunds` estiver vazio e o status for `CONFIRMED` ou `RECEIVED`.
4. Chama `POST /v3/payments/{id}/refund` **sem `value`** (estorno total, W6), com `description: "Direito de arrependimento (CDC art. 49)"`.
5. Cancela a assinatura e remove cobranças pendentes (como 5.4).
6. Grava `status = basico`, `encerrado_motivo = arrependimento`, `acesso_ate = now()`; log; e-mail de confirmação do pedido (Termos Z.3).
7. O `PAYMENT_REFUNDED` do webhook, conferido na Asaas, fecha o ciclo (`estornado_em`).
8. Quem assinou durante o teste ou os 3 meses e desistiu: recebe a devolução e fica no básico, sem voltar ao período grátis (D-024).
9. A futura ação `cancelar_com_devolucao` (7.1) e o estorno de uma segunda assinatura (4.4) usam a mesma trava e a mesma releitura de `refunds`.
10. Falhas e meios:
   - Cartão: a W6 só permite estorno de cobrança confirmada ou recebida; o crédito pode levar até 10 dias úteis para aparecer na fatura. Avisar isso na tela e no e-mail.
   - Pix: estorno pela mesma chamada; pode falhar com 400 por falta de saldo, porque as taxas não voltam (W6).
   - Boleto: as regras de estorno não estão na W6 (há página própria "Estornar boleto" [conferir na fonte]); se pedir dados bancários, o caso vira `alerta` e o humano resolve.
   - Qualquer falha: **não** encerrar em silêncio. Gravar `alerta` "reembolso pendente", mostrar à pessoa que o pedido foi registrado e avisar o humano para resolver em até [__] dias úteis (Termos Z.2, prazo N/D).
   - Timeout na chamada: não repetir às cegas. Antes de tentar de novo, consultar a cobrança e ver se já existe estorno (`refunds`), para não estornar duas vezes. A nova tentativa é feita só pela rotina ou pelo administrador, nunca por um segundo clique da pessoa (a marca do passo 2 continua gravada).
   - Estorno manual pelo painel da Asaas (quando a API falhar): é ação do humano, com pedido de aprovação próprio (seção 10.2), e o webhook o registra como `estorno_externo`.
11. Botão "Desistir e receber o valor de volta" aparece em "Minha assinatura" só dentro do prazo. Também pode ser pedido pelo canal de atendimento; nesse caso o administrador usa a mesma função (RPC de admin), para tudo ficar no log.

---

## 8. Área "Minha assinatura" e uso sem pagamento

### 8.1 Tela "Minha assinatura" (menu da conta, ao lado de "Segurança da conta")
Lê `valorum_subscriptions` e `valorum_billing_payments` da própria pessoa (RLS da seção 3.3). Mostra:
| Situação | O que aparece |
|---|---|
| `teste` / `carencia` | "Período sem cobrança até DD/MM/AAAA." Escolha do plano (mensal R$ 19,90 ou anual R$ 99,90) e do meio (cartão, Pix ou boleto), com o resumo (preço, periodicidade, renova sozinho, aviso antes de cada cobrança, como cancelar, 7 dias de arrependimento), a frase "A cobrança é feita agora e o período sem cobrança termina ao assinar" e a caixa de aceite desmarcada logo acima do botão (RT L14). |
| Pix ou boleto aguardando pagamento | "Cobrança de R$ X gerada. Pague até DD/MM pelo link." Botões "Abrir pagamento" e "Cancelar". |
| `ativa` | Plano, meio, valor, próxima cobrança (`proxima_cobranca`), acesso até, histórico de pagamentos (Termos X.3). Botões "Cancelar assinatura" e, se dentro dos 7 dias, "Desistir e receber o valor de volta". |
| `atrasada` | "Não recebemos o pagamento de DD/MM. Você tem acesso completo até DD/MM; depois, fica no modo básico." Link para pagar na página da Asaas (`invoiceUrl` [conferir na fonte]). Botão de cancelar continua visível. |
| `cancelada_com_acesso` | "Assinatura cancelada. Você usa tudo até DD/MM/AAAA; depois, fica no modo básico. Nenhuma nova cobrança será feita." Botão "Assinar de novo". |
| `basico` | "Você está no modo básico: pode lançar entradas e saídas, ver e exportar tudo o que já registrou. As outras funções voltam quando você assinar." Lista curta do que está bloqueado (seção 3.4), botões de assinar e "Exportar backup protegido". |
| `encerrada` | "Seu acesso está em modo de leitura. Seus dados continuam aqui: você pode ver e exportar." Contato do atendimento e "Exportar backup protegido". |

- **Botão de cancelar:** um clique + uma confirmação ("Cancelar a assinatura? Você continua usando tudo até DD/MM."), sem perguntas obrigatórias. Chama `valorum-billing` `cancelar`. Funciona dentro do app; não manda a pessoa para outro site.
- **Aviso antes de cada cobrança (D-023):** no cartão, e-mail `aviso_dias_mensal` ou `aviso_dias_anual` dias antes (anual: pelo menos 7, Termos X.5), com data, valor e link para cancelar; no Pix e no boleto, o e-mail sai quando a cobrança é gerada, com o link. Faixa no topo do app nos mesmos dias. A rotina diária marca `aviso_cobranca_para` para não repetir. Recibo por e-mail a cada pagamento (OF §5.3).
- **Troca de cartão:** a Asaas troca o cartão por API (`PUT /v3/subscriptions/{id}/creditCard`, PC/A8), mas essa chamada recebe os dados do cartão, que passariam pelo nosso servidor e aumentariam o escopo PCI. **Fora da v1.** Alternativas: pagar a cobrança atrasada na página hospedada da Asaas com outro cartão [conferir na fonte se a página permite] ou cancelar e assinar de novo. Os Termos não podem prometer troca de cartão no app até isso existir.
- O app nunca decide sozinho que a pessoa pagou: depois do pagamento, mostra "em processamento" e relê a tabela a cada 5 s por até 2 min [HIPÓTESE].

### 8.2 Sem pagamento: modo básico, ver e exportar, com a criptografia de ponta a ponta
Como o app funciona hoje [DADO OBSERVADO no código]: os documentos vão cifrados para `valorum_documents` (`sync.ts`, `sealPayload`); a chave de dados (DEK) fica em `user_metadata.valorum_keyring`, cifrada pela senha e pelo código de recuperação (`keyringFlow.ts`); o servidor nunca vê a DEK aberta. O login exige `valorum_profiles.enabled` (`AccessGate.tsx`).

Regras para conviver com a cobrança:
1. **O pagamento nunca mexe na chave.** No básico e na leitura, o keyring em `user_metadata` continua legível e gravável pela pessoa (troca de senha e novo código de recuperação precisam disso). Nada na cobrança apaga, troca ou bloqueia o keyring.
2. **Ver continua sem prazo:** a RLS de SELECT de `valorum_documents` não muda. O app baixa os documentos cifrados e decifra no aparelho, como hoje. O servidor não precisa saber o conteúdo para limitar a gravação.
3. **Bloqueio no servidor:** a RLS de INSERT/UPDATE/DELETE por nível e por `kind` (3.3) e a checagem na função `valorum-b3` são as travas reais. A tela esconde o que está bloqueado, mas isso é conforto. O limite do documento do mês está na seção 3.4.
4. **Exportar sem prazo:** o "Exportar backup protegido" (`BackupTransfer.tsx`) gera o arquivo no aparelho, a partir da cópia local decifrada, com uma senha de 12 a 128 caracteres. Não grava nada na nuvem, então funciona em qualquer nível. Exigência para a implementação: no básico e na leitura, o botão de exportar fica visível e habilitado; se a cópia local estiver incompleta, baixar antes da nuvem (só leitura) e depois exportar.
5. **Sincronização recusada:** hoje uma gravação recusada vira erro de sincronização. A implementação precisa tratar a recusa por nível (resposta 401/403 da RLS [conferir no sandbox o código exato]) como estado conhecido: não gravar localmente o que o nível não permite (a tela já bloqueia), parar de reenviar o que foi recusado, mostrar "Esta função faz parte da assinatura" e **não** abrir a tela de reconciliação (T-0018) nem apagar nada local.
6. **Offline:** o cofre local fica no aparelho; não há como impedir de verdade alguém de mexer na própria cópia offline. O app aplica o último nível lido (guardado no cofre local) também offline, e o servidor recusa o que não for permitido quando a sincronização voltar.
7. **Metadados não cifrados:** plano, meio, datas e status ficam em texto claro no servidor (precisam ficar, para a RLS funcionar). A Política de Privacidade precisa citar isso e a Asaas como operadora de pagamento (RT §6).
8. **A conta não é apagada** no básico: os dados ficam guardados enquanto a conta existir (D-023, D-024). Apagar dados só a pedido da pessoa, pelo fluxo de eliminação da minuta (6.3/11.4), aprovado à parte. A regra antiga dos Termos W.3 (encerrar após [90] dias) precisa ser trocada pela regra do básico sem prazo; a compatibilidade com a LGPD (arts. 15 e 16) fica com o advogado (D-024).

### 8.3 Rotina diária `valorum-billing-rotina`
Agendada uma vez por dia (pg_cron ou agendamento de Edge Function na Supabase [conferir na fonte se o plano Free permite]). Ações, todas idempotentes.

**Chave de segurança (item 7 do parecer):** a rotina lê `cobranca_ativa` no início. Com `false`, ela só faz os passos 4 e 5 (reprocessar e conferir, sem rebaixar ninguém) e o resumo do passo 6. Não muda rótulos, não envia avisos e **não cancela nem remove nada na Asaas**.

1. Atualiza rótulos: `teste`/`carencia` vencidos sem plano → `basico`; `cancelada_com_acesso` vencida → `basico`; `atrasada` além da tolerância → `basico` (`falta_pagamento`) e cancela a assinatura na Asaas (remove cobranças pendentes). Grava `basico_desde`.
2. Remove assinaturas cuja primeira cobrança (Pix ou boleto) venceu sem pagamento.
3. Envia avisos: fim do teste, fim da carência (com preço, data e o que continua no básico), **aviso antes de cada cobrança no cartão**, lembrete de Pix ou boleto no vencimento, entrada no modo básico.
4. Reprocessa eventos com `erro` **e** eventos presos em `recebido` há mais de `reprocessar_apos_min` minutos (item 6), relendo o recurso na Asaas como o webhook faz (até 10 tentativas; depois vira `alerta`). Expira tentativas pendentes vencidas (`pendente_ate < now()`).
5. Conferência: para cada assinatura `ativa`/`atrasada`, **e também** para quem tem tentativa pendente (`pendente_tipo` não nulo) ou um pagamento `CONFIRMED`/`RECEIVED` gravado em `valorum_billing_payments` com `aplicado_em` nulo (ajuste B), relê na Asaas, aplica o que estiver pago e ligado à pessoa e grava `alerta` se divergir. Cobre webhook perdido e pagamento que chegou antes da ligação.
6. Gera um resumo para o administrador: quantos em cada estado, alertas abertos, reembolsos pendentes.

---

## 9. Plano de teste no sandbox da Asaas
Ambiente: sandbox da Asaas (`https://api-sandbox.asaas.com/v3`, chave `$aact_hmlg_`, W5) + **projeto Supabase de testes** separado (o pedido R3 da criptografia já sugeria staging; o Free permite 2 projetos ativos, SB1). Nunca testar com a Supabase de produção. Cartões de teste e como simular pagamento de Pix e boleto e atraso no sandbox: [conferir na fonte] (https://docs.asaas.com/docs/sandbox).

| # | Caso | Como provocar | Resultado esperado |
|---|---|---|---|
| 1 | Webhook sem token | POST sem `asaas-access-token` | 401; nada gravado no log de eventos |
| 2 | Webhook com token errado | Header com outro valor | 401 |
| 3 | Mesmo evento duas vezes | Reenviar o mesmo `id` (botão de reenvio nos logs da Asaas ou repetir o POST) | 2ª resposta 200 "duplicado"; `acesso_ate` não muda; 1 linha no log |
| 4 | Evento desconhecido | POST com `event: "XYZ"` | 200; `ignorado` |
| 5 | Evento sem pessoa ligada | Assinatura criada no painel, sem referência | 200; `alerta` |
| 6 | Erro interno no processamento | Forçar exceção na função SQL | resposta 200; `erro` no log; a rotina reprocessa e conclui |
| 7 | Assinar mensal no cartão durante o teste | Conta em `teste` (dia 2), checkout aprovado | cobrança na hora; `CHECKOUT_PAID`/`SUBSCRIPTION_CREATED` ligam à conta certa; `ativa`; `teste_fim = now()`; `acesso_ate` = hoje + 1 mês |
| 8 | Assinar anual no cartão durante a carência | Conta em `carencia` (mês 2) | cobrança de R$ 99,90 na hora; `carencia_encerrada_por_assinatura = true`; `acesso_ate` = hoje + 1 ano; o checkout mostrou a frase sobre o fim do período grátis |
| 9 | Cartão recusado no checkout durante a carência | Cartão de teste de recusa | continua `carencia`, com o mesmo `carencia_fim` |
| 10 | CONFIRMED e depois RECEIVED da mesma cobrança | Deixar os dois eventos chegarem | `acesso_ate` prorrogado **uma** vez |
| 11 | Preço adulterado | Chamar `valorum-billing` com `valor: 1` no corpo | campo ignorado; cobrança sai com R$ 19,90 ou R$ 99,90 |
| 12 | Assinar mensal por Pix | Meio `pix`; pagar a cobrança no sandbox | link hospedado devolvido; acesso só muda no `PAYMENT_RECEIVED`; CPF não aparece em nenhuma tabela nem log |
| 13 | Pix gerado e não pago | Deixar vencer | estado anterior mantido; assinatura pendente removida pela rotina |
| 14 | Assinar anual por boleto | Meio `boleto`; pagar no sandbox | igual ao 12, com `PAYMENT_RECEIVED` |
| 15 | Renovação mensal no cartão | Avançar 1 mês | aviso enviado `aviso_dias_mensal` dias antes (uma vez); cobrança automática; `acesso_ate` + 1 mês |
| 16 | Renovação anual no cartão | Avançar 1 ano | aviso pelo menos 7 dias antes (uma vez); cobrança automática |
| 17 | Renovação mensal por Pix | Avançar até a nova cobrança | `PAYMENT_CREATED` 7 dias antes [conferir configuração]; e-mail com link; pago → `acesso_ate` + 1 mês |
| 18 | Renovação por Pix não paga | Deixar vencer | `atrasada`; acesso completo até `acesso_ate + tolerância`; depois `basico` |
| 19 | Cartão recusado na renovação | Cartão de teste de recusa | `atrasada`; e-mail com link; depois da tolerância, `basico` e assinatura cancelada na Asaas |
| 20 | Pagar depois do atraso | Pagar a cobrança atrasada | volta a `ativa`; acesso completo |
| 21 | Cancelar mensal | Botão "Cancelar" | `cancelada_com_acesso`; `acesso_ate` igual; nenhuma cobrança pendente na Asaas |
| 22 | Cancelar anual no meio | Anual pago, cancelar no 3º mês | acesso completo até o fim do ano; sem estorno; cobrança da renovação removida; depois `basico` |
| 23 | Cancelar duas vezes | Dois cliques / duas chamadas | mesmo resultado, sem erro |
| 24 | Desistir em 7 dias (cartão) | Pagar e desistir no dia 3 | estorno total; `basico` (`arrependimento`); `PAYMENT_REFUNDED` fecha o ciclo |
| 25 | Desistir em 7 dias (Pix) | Pagar por Pix e desistir | estorno pedido; se 400 por saldo, `alerta` "reembolso pendente" e aviso à pessoa |
| 26 | Desistir no dia 8 | Pedir com 169 h | recusado no servidor; oferece cancelamento comum |
| 27 | Desistência com timeout | Cortar a resposta da Asaas | a 2ª tentativa consulta `refunds` antes; não estorna duas vezes |
| 28 | Estorno feito no painel da Asaas | Estornar à mão | `basico` (`estorno_externo`) + `alerta` |
| 29 | Contestação | Simular chargeback, se o sandbox permitir [conferir na fonte] | `encerrada`, nível `leitura` na hora; ver e exportar ok; `alerta` |
| 30 | `externalReference` de outra pessoa | Evento forjado com UUID de outra conta (token válido, ambiente de teste) | não liga a conta errada: a confirmação na Asaas (4.3) e a regra de 4.4 barram |
| 31 | Carência no dia D | Base de teste com: perfil ativo, perfil bloqueado, admin, pedido pendente, pedido aprovado sem nome de usuário, cadastro sem pedido; rodar `valorum_billing_ligar` (6.2) | 6 linhas de `carencia` (isenção só por `admin_isentos`); pedido pendente aprovado; contagem confere com `auth.users`; ninguém perde acesso durante o comando; desligar (`cobranca_ativa = false`) devolve tudo sem mudar `dia_d` |
| 32 | Pedido pendente aprovado depois do dia D | Aprovar no mês 2 | a ativação não sobrescreve a linha; a pessoa usa o restante dos 3 meses |
| 33 | Fim da carência sem plano | Avançar a data | `basico` (`fim_carencia`) |
| 34 | Modo básico: o que grava | Conta `basico`: lançar receita e despesa à vista, editar, apagar | gravação de `months` aceita |
| 35 | Modo básico: o que o servidor recusa | Com o JWT da conta `basico`: gravar `checklist_state`, `biz_months`, `biz_kpis`; chamar `valorum-b3` | recusado (RLS / 403) |
| 35b | Sincronização por `upsert` no básico | Se a sincronização usar `upsert`, gravar `checklist_state` por `upsert` com conta `basico` | recusado pelas políticas de INSERT e UPDATE |
| 36 | Modo básico: o que a tela bloqueia | Abrir cartões, parcelas, investimentos, planejador, projeção, saúde, consolidado, importar backup | botões desabilitados com "Disponível na assinatura"; dados antigos visíveis em leitura |
| 37 | Modo básico com criptografia | Conta `basico` com dados cifrados: entrar em outro aparelho, abrir com senha, exportar backup, trocar senha, gerar novo código | tudo funciona; nenhuma tela de reconciliação; nada local apagado |
| 38 | Cliente tenta se dar acesso | Com o JWT da pessoa: `update valorum_subscriptions`, `insert valorum_billing_payments`, `updateUser({data:{status:'ativa'}})` | todos recusados ou sem efeito no nível |
| 38b | Cliente chama as funções internas (item 1) | Com o JWT de uma pessoa comum, `POST /rest/v1/rpc/<função>` para cada função da lista da seção 3.5; e `has_function_privilege('authenticated', ..., 'execute')` | todas recusadas por permissão; `has_function_privilege` = `false` para `anon` e `authenticated`; `true` só para `service_role`. Rodar depois do script inteiro |
| 38c | `valorum_activate` chamada de novo (ajuste A) | Com o JWT da pessoa: chamar `valorum_activate` (a) de novo, já com linha `teste`; (b) com conta em `carencia`; (c) com conta criada antes do dia D e sem linha; (d) tentando mandar parâmetros extras (`p_status`, `p_teste_fim`) | (a) e (b): nenhuma linha nova e nenhum dia a mais; (c): nenhuma linha `teste`; (d): parâmetros extras recusados ou ignorados; a linha só usa `auth.uid()` e valores fixos |
| 39 | Chave desligada (item 7) | Com contas em atrasada, cancelada vencida e teste vencido: `cobranca_ativa = false`; rodar a rotina; mandar um `PAYMENT_OVERDUE` válido | todos com acesso completo; a rotina não muda rótulo, não envia aviso e não chama cancelamento na Asaas; o webhook grava e não rebaixa; `dia_d` igual; religar (`true`) não muda `dia_d` nem `carencia_fim` |
| 40 | Sem linha depois do dia D | Apagar a linha de uma conta de teste | nível `basico`, nunca `leitura` |
| 41 | Política permissiva antiga (item 2) | No projeto de testes, criar uma política permissiva extra "dono grava tudo" em `valorum_documents`; conta `basico` grava `biz_months` | recusado: as restritivas valem mesmo com a permissiva antiga |
| 42 | Trocar `kind` no UPDATE (item 2) | Conta `basico`: `update valorum_documents set kind = 'months' where kind = 'checklist_state'`; e o contrário com conta `completo` | recusado pelo trigger (`kind`, `month_key` e `user_id` fixos) |
| 43 | Evento de rebaixamento forjado (item 3) | Com o token válido, enviar `PAYMENT_CHARGEBACK_REQUESTED`, `PAYMENT_REFUNDED`, `SUBSCRIPTION_DELETED` e `PAYMENT_OVERDUE` inventados para uma assinatura `ativa` | a releitura na Asaas mostra outro estado: nada aplicado; `alerta`; a pessoa continua `ativa` |
| 44 | Liberação com valor ou ids errados (item 3) | Cobrança real de outro valor (ex.: R$ 1,00 criada no painel) ou de outra assinatura, com `externalReference` da pessoa | não libera; `alerta` |
| 45 | Fora de ordem: pagamento antes da ligação | Pagamento verdadeiro: entregar `PAYMENT_RECEIVED` antes de `PAYMENT_CREATED`, `SUBSCRIPTION_CREATED` e `CHECKOUT_PAID` | ligação resolvida pela releitura (`externalReference`/`customer`/checkout) ou, se não der, `erro` reprocessado na chegada do `CHECKOUT_PAID`; resultado final `ativa`, igual ao da ordem certa; cobrança aplicada uma vez; nenhum `alerta` final |
| 46 | Fora de ordem: OVERDUE depois de RECEIVED | Mandar `PAYMENT_OVERDUE` antigo depois do pagamento | releitura mostra `RECEIVED`; `ignorado`; continua `ativa` |
| 47 | Segunda assinatura (item 4) | Abrir checkout e, com ele aberto, pedir Pix; depois forçar uma 2ª assinatura paga pelo painel | 2º pedido recusado enquanto o 1º está pendente; a 2ª assinatura forçada vira `alerta`, é cancelada e a cobrança dela é estornada uma vez |
| 48 | Arrependimento em nova assinatura (item 5) | Assinar, cancelar, cair no básico, assinar de novo e desistir no dia 2 do novo contrato | desistência aceita; estorno da 1ª cobrança do novo contrato |
| 49 | Dois cliques em "Desistir" (item 5) | Duas chamadas simultâneas | um único estorno na Asaas; a 2ª responde "pedido já registrado" |
| 50 | Evento preso em `recebido` (item 6) | Derrubar a função depois de gravar e antes de marcar; esperar `reprocessar_apos_min`; reenviar e rodar a rotina | o reenvio devolve `reprocessar` e aplica; a rotina também pegaria; aplicado uma vez |
| 51 | Fim do teste de 7 dias sem plano | Conta nova; avançar 7 dias | `basico` (`fim_teste`); entradas e saídas gravam; resto bloqueado |
| 52 | Cancelar com Pix da 1ª cobrança pendente | Conta em `carencia` pede Pix e cancela antes de pagar | volta a `carencia` com o mesmo `carencia_fim`; cobrança Pix removida na Asaas; nada cobrado |
| 53 | Isenção só por lista (item 9) | Conta com `role = 'admin'` fora de `admin_isentos`; outra dentro | só a da lista tem acesso completo sem assinar |
| 54 | Pedidos pendentes no dia D (D-024) | Base de teste com 2 pedidos `pending`; rodar `valorum_billing_ligar` como `service_role` | os 2 aprovados sem passar pela checagem de administrador de `valorum_decide_request`; ambos com linha de `carencia`; chamada de novo (religar) não muda `dia_d` nem `carencia_fim` |
| 55 | Limite do corpo (item 10) | POST com `Content-Length` acima de 64 KB; e corpo de 64 KB com caracteres de vários bytes | 413 nos dois, sem gravar |
| 56 | `PAYMENT_CONFIRMED` antes do `CHECKOUT_PAID` (ajuste B) | Checkout com cartão; segurar o `CHECKOUT_PAID` e o `SUBSCRIPTION_CREATED` e entregar o pagamento primeiro | a pessoa fica `ativa` já no pagamento (ligação pela `externalReference` ou pelo cliente gravado); quando o `CHECKOUT_PAID` chega, nada muda |
| 57 | Assinar de novo em `cancelada_com_acesso` (ajuste B) | Anual pago e cancelado, com meses ainda correndo; assinar mensal | a nova assinatura **não** é tratada como segunda: vira o contrato atual, primeira cobrança no fim do período já pago, nada cancelado nem estornado; arrependimento conta do 1º pagamento do novo contrato |
| 58 | Religar com teste pendente (ajuste G) | Desligar a chave; criar conta e ativar; religar | a ativação não criou linha; o religar cria o `teste` com início no momento de religar; ninguém fica no básico por falta de linha |
| 59 | Cobrança desligada não corre o teste (ajuste G) | Com `cobranca_ativa = false`, conta nova ativa e espera 8 dias | acesso completo o tempo todo; sem linha `teste` até religar |

Critério de saída: **todos os casos** sem falha (hoje 62: 1 a 59, mais 35b, 38b e 38c), com o relatório no `08_QUALIDADE/`. O projeto de testes precisa ter as mesmas políticas de `valorum_documents` da produção (seção 3.3). Depois, revisão do Engenheiro de Segurança antes de qualquer pedido para produção.

---

## 10. Riscos de segurança e o que precisa de aprovação humana

### 10.1 Riscos
| # | Risco | Efeito | Mitigação nesta especificação |
|---|---|---|---|
| S1 | Vazamento da chave da Asaas | Terceiro cria cobranças, estorna, lê clientes | Só nos secrets da Supabase; nunca no app, na Vercel, no git ou no log (W5); trocar a chave em caso de suspeita. **Alcance:** os secrets valem para todas as Edge Functions do projeto (`valorum-invitations`, `valorum-recovery`, `valorum-b3` e as novas), então uma falha em qualquer uma expõe a chave. Restringir IPs autorizados na Asaas (W5) provavelmente não funciona, porque as Edge Functions não têm IP de saída fixo [conferir na fonte] (item 11) |
| S2 | Vazamento do token do webhook | Eventos forjados que liberam **ou tiram** acesso | Releitura na Asaas de todo evento com efeito, conferindo status, valor e ids (4.3); token longo e só em secret; tokens diferentes em sandbox e produção; filtro opcional pelos IPs oficiais da Asaas |
| S3 | Pessoa se dar acesso pelo cliente | Uso sem pagar | Sem políticas de escrita nas tabelas de cobrança; status fora de `user_metadata`; RLS de gravação em `valorum_documents`; funções internas só para `service_role` (casos 38 e 38b) |
| S4 | Evento repetido ou fora de ordem | Acesso prorrogado duas vezes ou estado errado | `event_id` único; `valorum_billing_payments.aplicado_em`; trava da linha; consulta à Asaas |
| S5 | Fila do webhook parada | Pagamentos não liberam acesso | Responder 200 após gravar (W1: 15 falhas podem parar a fila); rotina de conferência diária; alerta |
| S6 | Liberar a conta errada | Uma pessoa paga, outra recebe | Ligação por ids gravados por nós; `externalReference` só como reserva, com checagem (4.4) |
| S7 | Dados de cartão passando por nós | Escopo PCI, vazamento | Checkout hospedado; sem troca de cartão por API na v1; log sem `creditCard` |
| S8 | Bloquear a leitura ou o básico por engano | Pessoa sem acesso aos próprios dados (Termos W.2, D-023) | Nunca usar `enabled`; SELECT não muda; sem linha = básico; casos 37 e 40; chave liga/desliga (`cobranca_ativa`) |
| S9 | Mudança de RLS em produção quebrar a sincronização de todos | App para de gravar | Subir com `cobranca_ativa = false` (efeito zero), testar, só depois ligar; SQL de reversão pronto e aprovado antes. **Desligar a chave devolve acesso, mas não suspende cobranças já criadas na Asaas** (seção 3.2) |
| S9b | Funções internas chamáveis pelo cliente | Pessoa se dá `ativa` chamando a RPC | `revoke execute ... from public, anon, authenticated`; `grant` só a `service_role`; `alter default privileges` (seção 3.5); caso 38b |
| S9c | Política permissiva antiga em `valorum_documents` | Básico grava tudo | Regras de nível como `restrictive`; trigger que fixa `kind`; projeto de testes com as mesmas políticas da produção (3.3); casos 41 e 42 |
| S9d | Pausa do projeto Supabase de produção | Webhook fora do ar; após 15 falhas a fila da Asaas pode parar (W1) | Uso diário evita a pausa do Free; alerta da rotina; após religar, reativar a fila na Asaas (página "Como reativar fila interrompida" [conferir na fonte]) e deixar a conferência diária (8.3) recuperar o que faltou |
| S10 | `valorum_nivel_acesso` consultando outra pessoa | Exposição de estado alheio | Função do cliente sem parâmetro (só `auth.uid()`); revogada de `anon` (3.2) |
| S10b | Funções bloqueadas gravadas dentro do documento do mês por um app alterado | Uso de cartões e investimentos no básico | Limite da criptografia de ponta a ponta, aceito na v1, com a opção (b) da seção 3.4 pronta se houver abuso |
| S10c | CPF passando pelo servidor (Pix e boleto) | Dado pessoal exposto | Só repassado à Asaas por HTTPS, nunca gravado nem registrado no log; citar na Política (5.3) |
| S11 | Estorno duplicado ou não feito | Perda de dinheiro ou reclamação | Consultar `refunds` antes de repetir; `alerta` em falha (7.2) |
| S12 | Supabase Free sem backup automático (SB1) | Perder assinaturas e log | Backup manual periódico pelo humano ou mudar de plano (seção 11) |
| S13 | Pendências antigas: senha de 6 a 8 caracteres (SEC-02) e checklist do Supabase | Conta paga invadida com facilidade | Continuam pré-requisitos da OF §8 (itens 11) |
| S14 | Cobrança em dobro por Pix ou boleto pendente depois de cancelar | Reclamação | Remover cobranças pendentes ao cancelar (5.4); caso 21 |

### 10.2 O que precisa de aprovação humana (cada item com pedido próprio, `ops.mjs aprovacao pedir`)
| Ação | Por quê |
|---|---|
| Criar a conta na Asaas (sandbox e, depois, produção) | Criar conta e aceitar contrato (Regras §4; D-022 não autoriza) |
| Criar o projeto Supabase de testes | Nova conta/projeto |
| Colocar `ASAAS_API_KEY`, `ASAAS_WEBHOOK_TOKEN`, `ASAAS_BASE_URL` (e a chave do serviço de e-mail) nos secrets da Supabase | Chaves de produção; quem coloca é o humano |
| Contratar/criar conta no serviço de e-mail transacional | Conta nova; custo N/D |
| Aplicar o SQL em produção (tabelas, função, **mudança da RLS de `valorum_documents`**, mudança de `valorum_activate`, checagem de nível na função `valorum-b3`) | Mudança no banco de produção |
| Publicar as Edge Functions `valorum-asaas-webhook`, `valorum-billing`, `valorum-billing-rotina` | Deploy |
| Configurar o webhook no painel da Asaas de produção | Liga produção à nossa função |
| Publicar o app com "Minha assinatura" e o modo básico | Deploy na Vercel |
| Rodar o SQL do dia D (ligar a cobrança), com a aprovação de todos os pedidos pendentes (D-024) | Começa a contar a carência de todos; aprova acessos |
| Deixar aprovado antes o SQL de reversão (`cobranca_ativa = false`), para uso de emergência | Mudança no banco de produção; precisa poder ser usado na hora |
| Desativar assinaturas em massa na Asaas, se for preciso parar de cobrar de verdade | Mexe em cobranças de clientes |
| Estorno manual pelo painel da Asaas, fora do app (quando a API falhar ou no atendimento) | Devolução de dinheiro feita por pessoa |
| Recuperar ou reescrever a função `valorum-b3` (o código dela é N/D, só existe na produção; ela respondeu 503 nos testes reais) e publicá-la com a checagem de nível | Mudança e publicação de função de produção (item 12) |
| Mudar para plano pago na Supabase (backup automático) ou na Vercel (uso comercial) | Gasto novo; custo fixo deixa de ser R$ 0,00 |
| Preencher `admin_isentos`, `tolerancia_dias`, `aviso_dias_mensal`, `basico_consolidado` e `basico_importar` | Decisões ainda em aberto com o humano |
| Enviar o e-mail aos convidados (T-0044) | Envio de e-mail |
| Publicar preço e Termos com as cláusulas de assinatura | Publicação; depende do advogado |

Decisões humanas abertas, já parametrizadas em `valorum_billing_config` (o código lê o valor; nada inventado): tolerância após falha de pagamento (`tolerancia_dias`); antecedência do aviso do mensal (`aviso_dias_mensal`); consolidado e importação no básico (`basico_consolidado`, `basico_importar`); isenção do administrador (`admin_isentos`). Outras ainda abertas: prazo da devolução no Pix; e-mail a contas com e-mail não confirmado; cadastro aberto ou por convite com o teste; nível durante contestação; data do dia D. Já decididas e aplicadas aqui: D-020 a D-024.

**Bloqueios antes da primeira cobrança** (além dos pré-requisitos da OF §8): uso comercial no Vercel Hobby (seção 11); backup do Supabase Free (seção 11); item 4 do checklist da `AUDITORIA_SEGURANCA.md` §3; função `valorum-b3` recuperada; validação jurídica dos textos antes de qualquer envio ou publicação (D-024).

---

## 11. Planos gratuitos da Vercel e da Supabase para uso comercial

### Vercel Hobby [DADO OBSERVADO, V1, 23/12/2026]
- Incluído por mês: 1.000.000 de invocações de função, 100 GB de Fast Data Transfer, 10 GB de Fast Origin Transfer, 1.000.000 de requisições de CDN, 4 horas de CPU ativa, 360 GB-h de memória, 100 deploys por dia, 1 hora de logs.
- "Vercel can pause a Hobby team that exceeds its included usage limits"; em geral é preciso esperar 30 dias, e a conta pausada não volta sozinha.
- Sem suporte por e-mail no Hobby.
- **Uso comercial — BLOQUEIO ANTES DE COBRAR:** até onde se sabe, as regras de uso justo e os termos da Vercel limitam o plano Hobby a uso pessoal e não comercial (posição do revisor, item 14, e registro da OF/D-021) [conferir na fonte]. Cobrar assinatura com o site no Hobby provavelmente descumpre esses termos. Enquanto isso não for conferido pelo humano na fonte, **a cobrança não pode ser ligada** com o site no Hobby. As duas páginas abertas nesta tarefa não trazem a frase sobre uso pessoal e não comercial. A OF (D-021) registra que a Vercel descreve o Hobby como uso pessoal e não comercial. **[conferir na fonte]**: https://vercel.com/legal/terms (seção de fair use / Hobby). Se o Hobby proibir uso comercial, cobrar assinatura com o site no Hobby descumpre os termos; o plano Pro aparece na V1 a US$ 20 por usuário por mês (developer seat), o que tira o custo fixo do zero.
- Efeito nesta especificação: a cobrança não põe nada novo na Vercel (tudo roda na Supabase), mas o site do produto pago continua lá.

### Supabase Free [DADO OBSERVADO, SB1, 23/12/2026]
- 500 MB de banco por projeto (CPU compartilhada, 500 MB de RAM), 50.000 usuários ativos por mês, 500.000 invocações de Edge Function, 5 GB de egress (+ 5 GB em cache), 2 projetos ativos.
- "Free projects are paused after 1 week of inactivity." Com uso diário isso não deve ocorrer na produção, mas o projeto de testes ocupa a 2ª vaga do Free e pausa se ficar parado. Uma pausa da produção derrubaria o webhook e, após 15 falhas, a fila da Asaas pode parar (risco S9d).
- **Sem backup automático no Free.** Para um serviço pago, isso é o maior risco: perder `valorum_subscriptions` significa não saber quem pagou. Opções: backup manual periódico (comando do humano, fora desta especificação) ou plano pago (valor N/D aqui, [conferir na fonte]).
- **Uso comercial:** a página de preços não menciona proibição. [conferir na fonte] nos termos de serviço da Supabase.
- Não confirmado: se pg_cron e o agendamento de Edge Functions estão no Free, e o limite de e-mails do envio padrão de autenticação [conferir na fonte].
- Volume desta especificação [HIPÓTESE]: 1 chamada de webhook por evento, alguns eventos por assinante por mês, 1 rotina por dia. Para centenas de assinantes isso fica muito abaixo de 500.000 invocações; número de assinantes: N/D.

---

## Limitações
- O SQL, as políticas RLS e o código das Edge Functions de produção não estão no repositório (N/D, BASE_TECNICA). Os nomes das políticas atuais e o comportamento de `valorum_activate` precisam ser conferidos antes de aplicar.
- O código consultado é a branch `integracao` (9793d8a), que está atrás da produção; a tela de conta, o tema e o painel de convites mudaram depois. A implementação deve partir da branch `candidata` ou da que estiver no ar.
- A regra do modo básico depende do formato atual do documento do mês (`MonthData`); se a produção guardar cartões ou investimentos em outro tipo de documento, a RLS por `kind` passa a cobrir também esses casos, o que é melhor. Conferir antes de implementar.
- Pontos da Asaas marcados [conferir na fonte] só serão fechados no sandbox (casos 7, 8, 12, 14, 17, 21, 22, 29).
- Não é parecer jurídico. Os itens [PARA ADVOGADO] continuam abertos.

## Alterações da v2 (D-023, 23/12/2026)
1. Novo estado `basico` e três níveis (`completo`, `basico`, `leitura`); a função `valorum_pode_editar` virou `valorum_nivel_acesso`, sem parâmetro para o cliente. `encerrada` ficou para contestação (na v3, só contestação).
2. RLS de `valorum_documents` por nível e por tipo de documento; checagem de nível na função `valorum-b3`; nova seção 3.4 com o que fica liberado e bloqueado e o limite causado pela criptografia.
3. Primeira cobrança na hora da assinatura, também durante os 3 meses (e, a confirmar, no teste); o período grátis termina ao pagar; o checkout e os e-mails avisam isso.
4. Lista dos 3 meses: todas as contas de `auth.users` criadas antes do dia D, inclusive quem aguarda aprovação.
5. Pix comum e boleto pela API de assinaturas, com página de pagamento da Asaas; renovação e aviso antes de cada cobrança por meio de pagamento; aviso também no mensal.
6. Plano de teste ampliado de 32 para 40 casos.

## Alterações da v3 (parecer do Engenheiro de Segurança e D-024, 23/12/2026)
| Item do parecer | O que mudou | Onde |
|---|---|---|
| 1 (Alta) | Assinaturas de todas as funções internas, com `security definer`, `search_path` fixo, `revoke execute ... from public, anon, authenticated` e `grant` só a `service_role`; `alter default privileges`; a RPC de administrador confere o papel dentro dela; caso 38b | 3.5, 9 |
| 2 | Regras de nível como políticas `restrictive`; trigger que fixa `kind`, `month_key` e `user_id` no UPDATE; projeto de testes com as mesmas políticas da produção; casos 35b, 41 e 42 | 3.3, 9 |
| 3 | Todo evento com efeito (libera ou tira acesso) é relido na Asaas; na liberação, confere status, valor e ids; eventos fora de ordem resolvidos pelo estado relido; casos 43 a 46 | 4.3, 4.5, 9 |
| 4 | Uma assinatura por vez: marca atômica de tentativa pendente; segunda assinatura vira alerta, é cancelada e estornada; caso 47 | 3.1, 4.4, 5.2, 9 |
| 5 | Arrependimento por contrato (`contrato_subscription_id`); marca atômica `desistencia_pedida_em`; releitura de `refunds` antes de estornar; casos 48 e 49 | 3.1, 4.5, 7.2, 9 |
| 6 | `recebido` antigo é reprocessado pelo reenvio e pela rotina; caso 50 | 4.2, 8.3, 9 |
| 7 | `dia_d` (data fixa) separado de `cobranca_ativa` (chave); a chave para também a rotina e o rebaixamento pelo webhook; registrado que desligar não suspende cobranças já criadas; caso 39 ampliado | 3.1, 3.2, 4.2, 8.3, 10 |
| 8 | Casos novos para os itens 1 a 7, fim do teste sem plano (51), cancelar com Pix pendente (52); critério "todos os casos" | 9 |
| 9 | Isenção só por lista explícita (`admin_isentos`), nunca por `role`; caso 53 | 3.1, 3.2, 6.2 |
| 10 | Limite do corpo por `Content-Length` e por bytes lidos; erro gravado sem dados pessoais; caso 55 | 4.2, 4.6 |
| 11 | Alcance dos secrets em todas as Edge Functions; restrição de IP de saída provavelmente inviável [conferir na fonte]; filtro opcional pelos IPs oficiais da Asaas | 4.1, 4.3, 10.1 |
| 12 | Recuperar ou reescrever a `valorum-b3` antes, com aprovação | 10.2 |
| 13 | Resumo e textos sem prometer bloqueio no servidor para cartões, parcelas, investimentos, planejador e consultor | 0 |
| 14 | Vercel Hobby como bloqueio antes de cobrar [conferir na fonte]; pausa do Supabase e fila da Asaas (S9d) | 0, 10, 11 |
| 15 | Novos pedidos de aprovação: plano pago, `valorum-b3`, SQL de reversão, estorno manual, desativar assinaturas em massa | 10.2 |
| 16 | "CONFIRMED e depois RECEIVED perto de D+32" e "o Pix costuma cair logo" agora marcados [conferir na fonte] / N/D | 4.5, 5.3 |
| 17 | `encerrada` só para contestação; o pedido de encerramento da conta segue o fluxo de eliminação da minuta | 3.1, 3.2, 8.2 |

Decisões D-024 aplicadas: pedidos pendentes aprovados no dia D (6.2, caso 54); dados de quem fica sem plano guardados enquanto a conta existir (3.2, 8.2); quem desiste em 7 dias fica no básico, sem voltar ao período grátis (7.2); assinar durante o teste cobra na hora (5.2, 6.1). Continuam em aberto e parametrizadas: `tolerancia_dias`, `aviso_dias_mensal`, `basico_consolidado`, `basico_importar`, `admin_isentos`.

## Alterações da v4 (2ª revisão do Engenheiro de Segurança, 23/12/2026)
| Ajuste | O que mudou | Onde |
|---|---|---|
| A | `valorum_activate` incluída na regra: só `auth.uid()` e valores fixos; cria `teste` só com a chave ligada e para contas criadas a partir do dia D; não altera linha existente; caso 38c | 3.5, 6.1, 9 |
| B | Ligação gravada já na criação (`externalReference` ou cliente criado antes); pagamento sem ligação é resolvido pela releitura ou fica em `erro` reprocessável (reenvio, `CHECKOUT_PAID`, conferência diária, que agora olha tentativas pendentes e pagamentos não aplicados); definição de "assinatura ainda válida" e de quando o contrato é trocado; caso 45 ajustado; casos 56 e 57 | 4.3, 4.4, 5.2, 8.3, 9 |
| C | Comparação com `admin_isentos` com parênteses duplos; config ausente = ninguém isento, intencional | 3.2 |
| D | `revoke insert, update, delete on valorum_documents from anon` | 3.3 |
| E | `alter default privileges for role postgres`; o 38b roda depois do script inteiro | 3.5, 9 |
| F | `valorum_billing_ligar` aprova os pendentes dentro dela, sem chamar `valorum_decide_request` | 6.2, caso 54 |
| G | O teste não corre com a chave desligada; ao religar, cria os testes que faltam antes de ligar; casos 58 e 59 | 6.1, 6.2, 9 |
