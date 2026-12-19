# Validação de produto — Valorum (assinatura de controle financeiro visual)
- Produto: PRODUTO_001_valorum · Fase: F02 · Tarefa: T-0010
- Autor: Pesquisador de Tendências (consolidado pela Diretoria a partir de T-0006 v2, T-0007 v2, T-0008 e T-0009) · Data: 2026-12-19 · Versão: v1

> Marque cada informação: **[DADO OBSERVADO]** (fonte: URL/arquivo + data) · **[HIPÓTESE]** · **[RESULTADO COMPROVADO]**. Use **N/D** quando não houver dado.
> **Nota:** nenhum **[RESULTADO COMPROVADO]** de venda ou conversão existe ainda para o Valorum.

---

## 1. Oportunidade avaliada
- **Oportunidade (`O-001`):** transformar o **Valorum** (`www.valorumdash.com.br`, produto web/PWA já em produção com acesso por convite) em **assinatura de baixo custo** para adultos brasileiros que abandonam planilhas/caderno e buscam controle visual de orçamento, cartões/parcelas e patrimônio.
- **Base de evidência consolidada:**
  - `01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md` (v2, `T-0006`, aprovado pelo `Verificador de Realidade`).
  - `01_PESQUISA/VOZ_DO_CONSUMIDOR.md` (v2, `T-0007`, aprovado pelo `Verificador de Realidade`).
  - `04_PRODUCAO/BASE_TECNICA.md` (`T-0008`, aprovado pelo `Revisor de Código`).
  - `04_PRODUCAO/AUDITORIA_SEGURANCA.md` (`T-0009`, em revisão pelo `Arquiteto de Backend`).

---

## 2. Critérios de validação

| Critério | Evidência (fonte) | Nota 1–5 | Observação |
|---|---|---|---|
| **Demanda comprovada (≥3 sinais independentes)** | **[DADO OBSERVADO]** 2 proxies em `T-0006` v2 §5: (a) apps pagos ativos com grande base de avaliações (`Mobills` ~171 mil, `Organizze` ~46 mil — avaliações ≠ assinantes); (b) oferta ativa de planilhas pagas (`R$ 9,90` a `R$ 297,00`, Hotmart, vendas N/D). **3º sinal direto ausente** (`Google Trends` HTTP 429, `Reclame Aqui` HTTP 403, `Reddit` bloqueado). Pesquisas comportamentais: `48%` não controlam orçamento e `36%` usam caderno vs `9%` planilha / `7%` app (CNDL/SPC, 28/01/2020); `19%` usam app de gestão e `38%` citam disciplina/tempo (Lina Open X, 19/02/2026). | **2,5** | Demanda **parcialmente evidenciada**, **não** comprovada diretamente para o Valorum. Falta validação com público real (Android/entrevistas/lista de espera). |
| **Disposição a pagar (preços praticados)** | **[DADO OBSERVADO]** Mensal: `Minhas Economias` `R$ 24,90` · `Organizze Manual` `R$ 39,00` · `Conectado` `R$ 49,00` · `Plus` `R$ 79,00`. Anual: **`Mobills Premium` `R$ 99,90`/ano à vista (ou 12x `R$ 9,90` = `R$ 118,80`/ano) com integração automática e plano `Mobills Free R$ 0` (sinc. 1x/dia)**; `Organizze Manual` `12x R$ 29,90` (`R$ 358,80`/ano). Disposição a pagar **declarada** pelo público-alvo = **N/D** (`T-0007` v2 §4.2). | **3,0** | Há mercado pago real, mas o **piso anual é agressivo** (`Mobills` a `R$ 99,90`/ano com marca consolidada + plano grátis). |
| **Concorrência / saturação** | **[DADO OBSERVADO]** `Mobills` (grátis + `R$ 99,90`/ano com sinc.), `Organizze` (`Manual` + `Open Finance`, 7 dias grátis sem cartão), `Minhas Economias`, `Wallet`, `Nubank` (resumo de gastos sem cobrança à parte na fonte aberta), além de planilhas únicas (`R$ 9,90`–`R$ 297,00`). | **2,0** | Mercado **saturado** no genérico; exige posicionamento de nicho muito nítido (ex.: cartões/parcelas + visual limpo + sem senha do banco). |
| **Diferenciação possível** | **[DADO OBSERVADO]** Na amostra em destaque da App Store (`n=40`, `T-0007` v2): **cartões/parcelas/fatura** = `23%` das queixas; **simplicidade/interface** = `25%` dos elogios; pedidos de mais visões = `23%`. **[CRÍTICO — `T-0009` SEC-01]:** `src/offline/sync.ts:11,15,33` envia `payload` em **JSON legível** para `valorum_documents` — hoje **não** é verdadeiro anunciar `"nem nós vemos seus números"`. | **3,0** | O visual + foco em cartões/parcelas é forte; o argumento `"privacidade total / só no aparelho"` **só vale** se implementar E2EE real na nuvem antes do lançamento. |
| **Viabilidade de produção com nossos recursos** | **[DADO OBSERVADO]** Há base funcional compilável (`valorum-app`, React + Vite + Supabase, build OK, 35/35 testes unitários aprovados em `T-0008`). **Lacunas:** código de produção de 25/10/2026 (`65` strings de UI a mais, `valorum-b3`, `administracao.html`) **não localizado**; falta cobrança recorrente/webhook, tabela de assinaturas, página de vendas, termos/privacidade, backup automático simples e correção de SEC-01/SEC-02. | **3,0** | Melhor que começar do zero, mas requer **engenharia real** (reconciliar base + assinatura + segurança) antes de cobrar. |
| **Risco jurídico / de plataforma** | **[DADO OBSERVADO]** Regras CDC (art. 49 — 7 dias de arrependimento; termo inicial pendente de decisão humana `H-003`), LGPD (e-mail + dados financeiros em `valorum_documents` se mantidos em texto claro), CONAR (pendente revisão humana). Taxa fixa `R$ 2,49` corrói mensal barato (`R$ 9,90` → `32,1%` Ticto / `34,1%` Kiwify / `35,1%` Hotmart). Venda via web/PWA evita comissões de App Store/Google Play (`[HIPÓTESE]` em `T-0006` §4-B). | **2,5** | Gerenciável se vendido via **web/PWA** com **plano anual** (ou mensal ≥ `R$ 19,90`), termos revisados, cancelamento fácil e decisão sobre SEC-01/LGPD. |
| **Custo para validar** | **[DADO OBSERVADO]** Orçamento autorizado = `R$ 0,00` (`OBJETIVOS.md`). Validação de interesse (página simples + lista de espera ou entrevistas + teste orgânico) pode ser feita com custo próximo de zero **após aprovação humana** para publicar/contatar terceiros. | **4,5** | Excelente: dá para testar demanda real **antes** de construir toda a recorrência ou pagar tráfego. |

**Média simples (referência qualitativa, não métrica oficial):** `2,9 / 5,0`.

---

## 3. Riscos principais
| Risco | Probabilidade | Impacto | Mitigação obrigatória |
|---|---|---|---|
| **R1 — Quebra de integridade comercial (`SEC-01`):** anunciar `"nem nós vemos seus números"` enquanto `sync.ts` envia JSON legível | Alta (se não decidido agora) | **Crítico** (CDC art. 37, reputação, LGPD) | Decidir antes de F03: **(a)** implementar E2EE real na sincronização ou **(b)** ajustar copy/termos dizendo que dados sincronizados ficam protegidos por RLS no servidor |
| **R2 — Exposição em tabelas legadas (`ANALISE_VALORUM.md` §4-A / `SEC-03`):** RLS `USING (true)` no repo público antigo | N/D (não testado em produção) | **Crítico** | Humano executa **Checklist do Supabase** (`AUDITORIA_SEGURANCA.md` §3) antes de qualquer publicação |
| **R3 — Taxa fixa corrói mensal de baixo custo** (`R$ 2,49` = `32,1%` a `35,1%` em `R$ 9,90`) | Alta | Alto | Priorizar **plano anual** (`R$ 99,90`: `9,5%` a `12,4%` de taxa) ou pesquisar gateways de assinatura recorrente sem taxa fixa alta |
| **R4 — Baixa retenção / hábito manual (`38%` citam disciplina/tempo)** e perda de dados locais | Alta | Alto | Priorizar lançamento rápido, cartões/parcelas impecáveis (`23%` das queixas) e backup automático simples |
| **R5 — Concorrência de `Mobills Free R$ 0` e anual `R$ 99,90` com sinc. automática** | Alta | Alto | Não competir em "automação bancária"; testar posicionamento visual + cartões/parcelas + sem senha do banco |
| **R6 — Lacuna de código de produção (25/10/2026) + `SEC-02` (senha 6–8 chars)** | Certa | Médio–Alto | Decidir se a base `valorum-app` (12/10) é aceita como ponto de partida oficial; unificar política de senha (≥8–12 chars) |
| **R7 — Ausência de dados Android (`Google Play`) e disposição a pagar (`N/D`)** | Certa | Médio | Antes de construir recorrência completa, rodar validação enxuta (entrevistas / lista de espera, com aprovação humana) |

---

## 4. Recomendação

**`AJUSTAR` — seguir para F03 somente com escopo enxuto e travas prévias (NÃO lançar direto a assinatura completa ainda).**

### Justificativa
1. **Não vale descartar:** já existe um produto real e funcional em `valorum-app`, visual diferenciado e dor recorrente verificada em cartões/parcelas (`23%` na amostra App Store) e simplicidade/interface (`25%` elogios). O custo para **validar demanda real** antes de investir pesado é próximo de zero.
2. **Não vale seguir no modelo original sem ajuste:** (a) não há 3º sinal direto de intenção de compra nem disposição a pagar medida; (b) `Mobills` já entrega **plano grátis + anual `R$ 99,90` com integração automática**; (c) `SEC-01` (`sync.ts` em texto claro) **invalida** a copy atual de privacidade total; (d) `R$ 9,90/mês` perde `32%–35%` só de taxa de gateway avulsa.

### Condições / ajustes recomendados caso o humano aprove seguir para F03
1. **Faixa de preço inicial a testar (`[HIPÓTESE]` — não preço final):**
   - **Plano Anual (principal):** `R$ 79,90` a `R$ 99,90`/ano (peso da taxa na Ticto/Kiwify/Hotmart entre `9,5%` e `12,4%` sobre `R$ 99,90`, com base em `T-0006` v2 §4-A).
   - **Plano Mensal (opcional):** `R$ 14,90` a `R$ 19,90`/mês (evitar `R$ 9,90` nesses gateways; ou pesquisar gateway de assinatura sem taxa fixa alta).
   - **Teste / garantia:** 7 dias sem cartão (referência `Organizze`) + reembolso CDC art. 49 com termo inicial validado por profissional (`H-003`) + cancelamento em 1 clique.
2. **Público inicial:** pessoas no Brasil que usam **caderno ou planilha simples**, compram parcelado no cartão, têm dificuldade com manutenção manual pesada e **não querem fornecer senha/acesso bancário** (`[HIPÓTESE]` de posicionamento).
3. **Pré-requisitos obrigatórios antes de qualquer cobrança:**
   - Humano concluir o **Checklist do Supabase** (`AUDITORIA_SEGURANCA.md` §3).
   - Decisão explícita sobre **SEC-01** (E2EE na sincronização **ou** remoção da promessa `"nem nós vemos seus números"`).
   - Confirmação de que `valorum-app` (12/10/2026) será a base oficial (reconhecendo as diferenças para o deploy de 25/10).
   - Validação de demanda enxuta com público real (meta: confirmar intenção de compra antes de pagar tráfego ou contratar gateway).

> **Portão humano obrigatório (`F02 → F03`):** seguir, ajustar ou descartar o `PRODUTO_001_valorum` exige decisão **humana** registrada via `node OPERACAO/ops.mjs aprovar A-xxxx` (no seu terminal) e em `DIRETORIA/DECISOES.md`.

---

## Limitações
- Disposição a pagar declarada = **N/D**.
- Sem avaliações Android (`Google Play`), sem `Reddit`, `Reclame Aqui` apenas via títulos/trechos (`HTTP 403`), sem volume de buscas (`Google Trends` `HTTP 429`).
- `codificacao_voz_consumidor.csv` ainda pendente para auditoria das 86 unidades qualitativas.
- Código de produção de 25/10/2026 e backend do Supabase não acessíveis diretamente.
- `AUDITORIA_SEGURANCA.md` (`T-0009`) ainda aguarda parecer do `Arquiteto de Backend` no momento da redação desta v1.

## Próximos passos
1. Concluir revisão independente de `T-0009` (`Arquiteto de Backend`) e de `T-0010` (`Gerente de Produto`).
2. Emitir pedido de aprovação humana para o portão **F02 → F03** (`SEGUIR com ajustes / PAUSAR / DESCARTAR`).
3. Após decisão humana: se aprovado seguir, abrir `F03` (`PRODUCT_BRIEF.md`) incorporando SEC-01, SEC-02, foco em cartões/parcelas, plano anual e validação enxuta antes de F08 (gateway/checkout).
