# Rotina diária, priorização e aprendizado comercial

> Módulo complementar integrado à operação existente (`PROCESSOS/FLUXO_DE_TRABALHO.md`).
> Não substitui agentes, departamentos ou regras de `DIRETORIA/REGRAS_OPERACIONAIS.md`.

---

## 1. Priorização inteligente (WIP = 1 produto comercial ativo)
- A operação pode pesquisar vários nichos ao mesmo tempo, mas mantém **apenas 1 produto com situação `EM_ANDAMENTO`** por vez.
- **Trava técnica:** `node OPERACAO/ops.mjs novo-produto` recusa abrir um novo produto enquanto houver outro `EM_ANDAMENTO`. A exceção exige aprovação humana registrada (`--permitir-paralelo A-xxxx`).
- **Quando já existe produto ativo:** ele continua sendo a prioridade da equipe. Novas oportunidades descobertas na pesquisa diária entram no ranking e em `DEPARTAMENTOS/PESQUISA/OPORTUNIDADES.md` — **sem interromper** o projeto atual.
- **Quando não há produto ativo:** a Diretoria consolida as 3 melhores oportunidades do ranking (evidência comercial, viabilidade, diferenciação, rentabilidade), recomenda uma e **para** aguardando aprovação humana para iniciar o novo produto.

---

## 2. Pesquisa diária de mercado (07:00 — `America/Sao_Paulo`)
- **Departamento:** `PESQUISA` (`Pesquisador de Tendências` + `Sintetizador de Feedback`; revisão cruzada: `Verificador de Realidade`).
- **Arquivo:** `OPERACAO/RELATORIOS/PESQUISA_DIARIA/AAAA-MM-DD.md` (modelo: `TEMPLATES/PESQUISA_DIARIA.md`).
- **Preparação idempotente:** `node OPERACAO/ops.mjs rotina preparar pesquisa` (não sobrescreve se o arquivo do dia já existir — proteção contra tarefa duplicada).
- **Escopo:** nichos com demanda comercial, produtos digitais em crescimento, dores recorrentes, concorrentes e ofertas, preços praticados, evidências de intenção de compra, diferenciação, baixo custo de produção e potencial de automação.
- **Saída obrigatória:** ranking **Top 3 oportunidades**, cada uma com justificativa, evidências, fontes (URL + data), público-alvo, proposta de produto, preço estimado, viabilidade e riscos.
- **Classificação obrigatória de evidência:**
  - **[VENDA COMPROVADA]** — registro verificável de transação/faturamento oficial ou avaliação verificada de compra.
  - **[INDICADOR INDIRETO]** — volume de busca, comentários, reclamações, avaliações públicas, anúncios ativos há tempo.
  - **[ESTIMATIVA / HIPÓTESE]** — projeção de preço, demanda potencial ou suposição ainda não validada.
- Novas oportunidades relevantes são registradas em `DEPARTAMENTOS/PESQUISA/OPORTUNIDADES.md` (sem alterar o produto ativo).

---

## 3. Melhoria contínua do projeto ativo (diária)
- **Arquivo:** `OPERACAO/RELATORIOS/DIARIO/AAAA-MM-DD.md` (modelo: `TEMPLATES/REVISAO_DIARIA.md`).
- **Preparação idempotente:** `node OPERACAO/ops.mjs rotina preparar revisao`.
- **Contribuição por departamento (dentro da própria especialidade):**
  - **Pesquisa:** oportunidades e mudanças de mercado que afetam o produto ativo.
  - **Produto:** utilidade, conteúdo e experiência de uso.
  - **Design:** identidade, apresentação visual e materiais.
  - **Marketing:** comunicação, copy e posicionamento.
  - **Comercial:** oferta, preço e conversão.
  - **Tecnologia:** falhas, segurança e aprimoramento funcional.
  - **Qualidade:** revisão de entregas e riscos (CDC, LGPD, CONAR, licenças).
  - **Dados:** métricas reais e sugestões de otimização.
- **Critério de priorização da Diretoria:** **Impacto esperado × Esforço × Risco × Evidência disponível**.
- **Regra de estabilidade:** não modificar funcionalidades, ofertas ou estratégias que já funcionam sem justificativa clara registrada.

---

## 4. Fluxo diário de trabalho (Início → Distribuição → Execução → Encerramento)

### Início do ciclo
1. Ler `DIRETORIA/REGRAS_OPERACIONAIS.md` e `DIRETORIA/ESTADO_ATUAL.md`.
2. Executar `node OPERACAO/ops.mjs rotina status` e `node OPERACAO/ops.mjs retomar`.
3. Consultar `MEMORIA/APRENDIZADOS.md`, `MEMORIA/ERROS_E_CORRECOES.md` e `DIRETORIA/DECISOES.md` (não propor de novo o que já foi testado e descartado).
4. Conferir a pesquisa diária mais recente e os resultados reais em `GESTAO/PAINEL.md`.
5. Definir prioridades (interrompidas → reprovadas → em revisão → aprovadas a concluir → melhorias de maior impacto no produto ativo → pesquisa diária).

### Distribuição
- Identificar os departamentos envolvidos e criar/atualizar tarefas via `ops.mjs` (sem duplicar tarefas abertas com o mesmo objetivo).
- Executar tarefas independentes em paralelo, preservando responsável e revisor de departamentos diferentes.

### Execução
- Executar somente melhorias internas autorizadas (nunca ações externas/gastos sem aprovação humana).
- Solicitar apoio entre departamentos quando necessário por meio da Diretoria (subagentes não convocam subagentes).
- Revisar entregas, rodar testes e registrar alterações.

### Encerramento
- Atualizar `DIRETORIA/ESTADO_ATUAL.md` e `HISTORICO.md` do produto (quando aplicável).
- Registrar decisões e aprendizados em `MEMORIA/` (nunca apagar histórico).
- Rodar `node OPERACAO/ops.mjs painel` e `node OPERACAO/ops.mjs verificar`.
- Apresentar resultados, pendências e próximas prioridades ao humano.

---

## 5. Ciclo de aprendizado comercial (primeira venda real)
- **Marco inicial:** primeira venda **real e verificável**, isto é, **pagamento aprovado** (registrado em `GESTAO/FINANCEIRO/LANCAMENTOS.csv` como `receita_bruta` e/ou `10_RESULTADOS/metricas.json` com `pedidos >= 1`). Nunca simular venda.
- **Verificação técnica:** `node OPERACAO/ops.mjs ciclo-venda verificar <PRODUTO>`.
- **Roteiro obrigatório pós-1ª-venda** (registrado em `PRODUTOS/<produto>/10_RESULTADOS/POS_PRIMEIRA_VENDA.md`, modelo `TEMPLATES/POS_PRIMEIRA_VENDA.md`):
  1. Confirmar processamento correto do pagamento (valor, taxa, prazo, status aprovado).
  2. Confirmar entrega efetiva do produto (link, acesso, e-mail, arquivo íntegro).
  3. Avaliar a experiência de compra de ponta a ponta.
  4. Identificar possíveis falhas técnicas, de comunicação ou suporte.
  5. Registrar resultados reais em `LANCAMENTOS.csv` e `metricas.json`.
  6. Documentar aprendizados em `MEMORIA/APRENDIZADOS.md` e `MEMORIA/ERROS_E_CORRECOES.md`.
  7. Recomendar melhorias concretas.
- **Transição para próxima oportunidade:** a primeira venda é um marco inicial, **não** garantia de viabilidade. Continuar acompanhando margem, custos, conversão, satisfação e qualidade da entrega. A Diretoria pode avaliar a maturidade e recomendar transição, **mas a mudança exige aprovação humana**.

---

## 6. Automação gradual (pesquisa diária às 07:00 — `America/Sao_Paulo`)
### Diagnóstico real do ambiente (2026-12-19)
- Fuso do Windows: `E. South America Standard Time` (`-03:00`, equivalente a `America/Sao_Paulo`).
- Node.js `v24.18.0` disponível; `ops.mjs` é autossuficiente e idempotente.
- **`claude` CLI não encontrado no PATH** nem nos diretórios padrão (`~/.local/bin`, `%LOCALAPPDATA%\Programs\claude`, `%APPDATA%\npm`).
- Portanto, **não há automação independente ativa às 07:00** neste momento (e nenhuma afirmação de que esteja funcionando).

### Alternativas técnicas gratuitas (escolher antes de ativar)
1. **Opção A — Agendador do Windows (`Task Scheduler`) + `ops.mjs rotina preparar pesquisa`:** executa às 07:00 sem custo, cria o arquivo do dia com proteção contra duplicidade e registra no `LOG.jsonl`. Não roda agentes de IA sozinho; prepara o ciclo pronto para a sessão revisar/preencher ao abrir.
2. **Opção B — Automação agendada do Antigravity (`/automation`) ou do ambiente hospedeiro:** dispara às 07:00 em uma conversa com os agentes disponíveis, usando `ROTINA_DIARIA.md`. Depende do aplicativo estar ativo/configurado.
3. **Opção C — Agendador do Windows + `claude` CLI (modo não interativo):** exige instalar/autenticar o CLI oficial e **aprovação humana prévia** (custos de tokens diários e limites de permissão via hook).

Qualquer automação só deve ser considerada **operacional** após **um teste real de disparo, registro em log e checagem de idempotência**.
