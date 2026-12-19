# Padrão de entregáveis

## Todo entregável
1. Fica no caminho indicado na tarefa (dentro de `PRODUTOS/<produto>/<pasta da fase>/` ou da pasta do departamento).
2. Começa com um cabeçalho:
   ```
   # <Título>
   - Produto: PRODUTO_NNN_slug · Fase: Fxx · Tarefa: T-xxxx
   - Autor: <agente> · Data: AAAA-MM-DD · Versão: v1
   ```
3. Usa os modelos de `OPERACAO/TEMPLATES/` quando houver. Nenhum `[PREENCHER]` pode sobrar (o `ops.mjs` recusa).
   Trabalho interrompido: deixe `<!-- CONTINUAR: o que falta -->` no ponto exato onde parou e descreva o restante no Relato de execução. O `ops.mjs` recusa enviar para revisão enquanto o marcador existir.
4. Marca a natureza de cada informação: **[DADO OBSERVADO]** (com fonte: URL + data de acesso), **[HIPÓTESE]**, **[RESULTADO COMPROVADO]**.
5. Usa **N/D** quando não há informação. Nunca preenche com estimativa disfarçada de dado.
6. Termina com **Limitações** e **Próximos passos**.

## Versões
- Nova versão de um entregável aprovado: crie `<NOME>_v2.md` ou atualize o mesmo arquivo e registre a mudança no `HISTORICO.md` do produto. O git guarda todas as versões (commit ao fim de cada tarefa).

## Fontes
- Fonte = link verificável + data de acesso. "Pesquisas mostram" sem fonte é proibido.
- Comentários e avaliações de consumidores: citar plataforma, data e trecho curto (sem dados pessoais).

## Arquivos de produto final
- Formatos abertos pelo cliente sem software pago quando possível (PDF, XLSX compatível com Google Sheets).
- Nome de arquivo sem acentos e sem espaços: `guia-orcamento-familiar-v1.pdf`.
