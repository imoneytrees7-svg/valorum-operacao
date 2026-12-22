---
name: instagram-dia
description: Roda a rotina do Instagram da Valorum — produção da semana (pesquisa, pauta, textos, imagens de post, carrossel e story, revisão de conformidade, pasta de postagem e um pedido de aprovação) ou a conferência curta do dia. Use quando o usuário digitar /instagram-dia ou pedir o conteúdo do Instagram do dia/da semana.
---

# Instagram da Valorum — rotina

Argumento opcional:
- `semana` (modo padrão de produção, às quintas): produz a semana seguinte, de segunda a domingo, com **um** pedido de aprovação.
- `AAAA-MM-DD`: modo diário completo só para essa data (exceção: peça trocada, assunto urgente, semana atrasada).
- Sem argumento: **conferência do dia** (hoje, America/Sao_Paulo).

Siga `OPERACAO/PROCESSOS/INSTAGRAM_ROTINA_DIARIA.md` (inclusive a tabela "Pontos de falha"). Resumo, na ordem:

## Conferência do dia (sem argumento)
1. Leia `06_MARKETING/instagram/DIARIO.md`, `PECAS.md` e a pauta de hoje. Diga ao humano o que está previsto para hoje, o horário e se está aprovado (só peça com aprovação registrada pode ser postada).
2. Peças de hoje e amanhã com número: confira se a fonte ainda é a mais recente. Mudou → modo diário completo só para essa peça.
3. Registre no `DIARIO.md` o que o humano avisou que postou e o que não foi postado.
4. Se for quinta e a semana seguinte ainda não tiver pedido, avise e ofereça rodar `/instagram-dia semana`.

## Produção (`semana` ou uma data)
1. **Situação.** Leia `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, o processo acima, `06_MARKETING/instagram/ESTRATEGIA_INSTAGRAM.md` (bio, pilares, §5 frequência, §6 calendário), `DIARIO.md` (últimos 14 dias) e o último resumo semanal de métricas, se houver. Se já existe `diario/<data>.md` com revisão APROVADO, não refaça: só informe o que falta (aprovação ou postagem). No modo semana, `<data>` é a segunda-feira da semana produzida.
2. **Tarefa.** Uma tarefa por semana (ou por data, no modo diário): `node OPERACAO/ops.mjs tarefa criar --titulo "Instagram Valorum: conteúdo de <período>" --departamento MARKETING --responsavel "Estrategista de Redes Sociais" --revisor "Revisor de Conformidade BR" --entregavel OPERACAO/PRODUTOS/PRODUTO_001_valorum/06_MARKETING/instagram/diario/<data>.md --produto PRODUTO_001_valorum --aprovacao-humana` e passe para EM_EXECUCAO.
3. **Pesquisa.** Convoque o `Pesquisador de Tendências` para a seção Pesquisa de `diario/<data>.md` (temas com fonte e data de acesso; reconferir as fontes da pauta).
4. **Pauta e textos.** Convoque o `Estrategista de Redes Sociais` com a pesquisa e a pauta do §6: **4 peças de feed por semana nos dias do calendário** (em dia sem feed, só stories) e **2 a 4 stories por dia**, com enquete ou caixinha em pelo menos 4 dias; legenda com pergunta; 3 a 5 hashtags. JSON em `06_MARKETING/instagram/pecas/` (modelo em `PECAS.md`), seção Pauta e linhas novas na tabela "Peças prontas" do `PECAS.md`.
5. **Imagens e pasta.** Na pasta `06_MARKETING/instagram`, rode `node gerar-pecas.mjs pecas/<data>-*.json` (um por dia da semana) e depois `node exportar-dias.mjs` (monta `Documentos/VALORUM/Instagram Valorum` com `CALENDARIO.txt` e `LEGENDAS.txt` por dia). Abra as imagens e confira. Texto reduzido ou cortado → devolva ao Estrategista.
6. **Revisão.** Tarefa EM_REVISAO; convoque o `Revisor de Conformidade BR` (imagens, legendas, mapa de afirmações; parecer no diário e na tarefa; coluna "revisão" do `PECAS.md`). Reprovado → volte ao passo 4.
7. **Aprovação.** Tarefa APROVADO `--por "Revisor de Conformidade BR"`, depois `AGUARDANDO_APROVACAO --acao "Humano publica manualmente no Instagram da Valorum, de <início> a <fim>, as peças <ids>. Sem impulsionamento nem gasto." --escopo nenhum`. Registre as linhas no `DIARIO.md`. **Pare** e diga ao humano, em linguagem simples: o que foi feito, onde ver (`saida/index.html` ou a pasta `Instagram Valorum`), os horários sugeridos e o comando `node OPERACAO/ops.mjs aprovar A-xxxx --validade 240` (semana; no modo diário, `--validade 48`).
8. **Depois que o humano aprovar:** confira com `node OPERACAO/ops.mjs aprovacao status A-xxxx`, preencha a coluna "aprovação" do `PECAS.md` e rode `node exportar-dias.mjs` de novo, para o `LEGENDAS.txt` mostrar "aprovado".
9. **Depois que o humano postar** (ele avisa): marque a postagem no `DIARIO.md` e na coluna "postado" do `PECAS.md`. Com a última peça do período postada, conclua a tarefa e faça commit.

Nunca publique, nunca acesse a conta do Instagram, nunca impulsione posts, nunca convoque paid-media, nunca presuma nem estenda uma aprovação. Afirmação sobre a Valorum só com linha OK no `MAPA_DE_AFIRMACOES.md`.
