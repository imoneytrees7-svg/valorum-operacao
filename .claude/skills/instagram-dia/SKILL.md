---
name: instagram-dia
description: Roda a rotina diária do Instagram da Valorum — pesquisa do dia, pauta, textos, geração das imagens (post, carrossel, story), revisão de conformidade e pedido de aprovação para o humano postar. Use quando o usuário digitar /instagram-dia ou pedir o conteúdo do Instagram do dia/da semana.
---

# Instagram da Valorum — rotina do dia

Argumento opcional: a data (AAAA-MM-DD) ou "semana" para produzir os 7 dias de uma vez. Sem argumento: hoje (America/Sao_Paulo).

Siga `OPERACAO/PROCESSOS/INSTAGRAM_ROTINA_DIARIA.md`. Resumo do que fazer, na ordem:

1. **Situação.** Leia `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, o processo acima, `06_MARKETING/instagram/ESTRATEGIA_INSTAGRAM.md` (bio, pilares, calendário), `06_MARKETING/instagram/DIARIO.md` (últimos 14 dias) e o último resumo semanal de métricas, se houver. Se já existe `diario/<data>.md` com revisão APROVADO, não refaça: só informe o que falta (aprovação ou postagem).
2. **Tarefa.** Crie a tarefa do dia: `node OPERACAO/ops.mjs tarefa criar --titulo "Instagram Valorum: conteúdo de <data>" --departamento MARKETING --responsavel "Estrategista de Redes Sociais" --revisor "Revisor de Conformidade BR" --entregavel OPERACAO/PRODUTOS/PRODUTO_001_valorum/06_MARKETING/instagram/diario/<data>.md --produto PRODUTO_001_valorum --aprovacao-humana` e passe para EM_EXECUCAO.
3. **Pesquisa.** Convoque o `Pesquisador de Tendências` para a seção Pesquisa de `diario/<data>.md` (3 temas com fonte e data).
4. **Pauta e textos.** Convoque o `Estrategista de Redes Sociais` com a pesquisa: 1 peça de feed + 2 a 4 stories, em JSON em `06_MARKETING/instagram/pecas/` (modelo em `PECAS.md`), e a seção Pauta.
5. **Imagens.** Rode `node gerar-pecas.mjs pecas/<data>-*.json` na pasta `06_MARKETING/instagram`. Abra as imagens e confira. Texto reduzido ou cortado → devolva ao Estrategista.
6. **Revisão.** Tarefa EM_REVISAO; convoque o `Revisor de Conformidade BR` (imagens, legendas, mapa de afirmações). Reprovado → volte ao passo 4.
7. **Aprovação.** Tarefa APROVADO pelo revisor, depois `AGUARDANDO_APROVACAO --acao "publicar no Instagram da Valorum as peças <ids>" --escopo nenhum`. Registre a linha do dia no `DIARIO.md`. **Pare** e diga ao humano, em linguagem simples: o que foi feito, onde ver (`saida/index.html`), o horário sugerido e o comando `node OPERACAO/ops.mjs aprovar A-xxxx`.
8. **Depois que o humano postar** (ele avisa): marque a postagem no `DIARIO.md`, conclua a tarefa e faça commit.

Nunca publique, nunca acesse a conta do Instagram, nunca impulsione posts, nunca convoque paid-media. Afirmação sobre a Valorum só com linha OK no `MAPA_DE_AFIRMACOES.md`.
