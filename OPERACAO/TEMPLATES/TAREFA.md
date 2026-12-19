# Como criar uma tarefa

Não crie arquivos de tarefa à mão. Use:

    node OPERACAO/ops.mjs tarefa criar --titulo "..." --departamento PESQUISA \
      --responsavel "Pesquisador de Tendências" --revisor "Verificador de Realidade" \
      --produto PRODUTO_001_slug --fase F01 \
      --entregavel OPERACAO/PRODUTOS/PRODUTO_001_slug/01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md \
      --criterios "critério 1; critério 2" --entradas "entrada 1; entrada 2"

O script gera o arquivo em GESTAO/TAREFAS/T-xxxx.md com frontmatter, seções e histórico.
