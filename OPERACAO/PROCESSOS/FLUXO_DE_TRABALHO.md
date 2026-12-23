# Fluxo de trabalho

## Papéis
- **Humano:** define metas, aprova decisões críticas (no terminal dele), autoriza gastos e publicações.
- **Diretoria = sessão principal do Claude Code** (comando `/operacao`): planeja, cria tarefas, convoca especialistas, verifica, muda estados, consolida. Convoca um especialista quando o trabalho é grande e independente ou depende da especialidade dele (pesquisa, produção, copy, design, código). O que se resolve em poucas chamadas de ferramenta, a própria Diretoria faz, como responsável `Diretoria`.
- **Especialistas = subagentes** (`.claude/agents/` do projeto e `~/.claude/agents/`): executam uma tarefa e escrevem o entregável + relato.
- **Revisores = subagentes de outro departamento:** escrevem o parecer. Nunca revisam o próprio trabalho.

> Regra da operação: subagentes não convocam outros subagentes. Toda convocação passa pela Diretoria, para que cada tarefa fique registrada em `ops.mjs`.

## Ciclo de uma tarefa
```
PENDENTE ──(dependências concluídas)──▶ EM_EXECUCAO ──(entregável válido + relato)──▶ EM_REVISAO
   EM_REVISAO ──(parecer do revisor designado)──▶ APROVADO | REPROVADO
   REPROVADO ──▶ EM_EXECUCAO (corrige com base no parecer)
   APROVADO ──▶ CONCLUIDO                      (tarefa comum)
   APROVADO ──▶ AGUARDANDO_APROVACAO ──(humano aprova no terminal)──▶ CONCLUIDO   (tarefa com aprovação humana)
```
Todas as transições são feitas com `node OPERACAO/ops.mjs tarefa estado ...`, que **recusa** transições inválidas, entregáveis inexistentes/vazios/com `[PREENCHER]`, relato ou parecer vazios, revisor igual ao executor e conclusão sem aprovação humana registrada.

## Roteiro da Diretoria para cada tarefa
1. `ops.mjs tarefa criar ...` com responsável, revisor, entregável(is), dependências e critérios.
2. `ops.mjs tarefa estado T-x EM_EXECUCAO`.
3. Se a responsável for a Diretoria, ela mesma executa e preenche o relato. Senão, convocar o especialista (ferramenta Agent, `subagent_type` = nome do agente) com o **briefing padrão** abaixo.
4. Conferir que o entregável existe e o relato foi preenchido → `EM_REVISAO`.
5. Convocar o revisor com o briefing de revisão → ler o parecer → `APROVADO --por "<revisor>"` ou `REPROVADO --por "<revisor>"`.
6. `CONCLUIDO` (ou `AGUARDANDO_APROVACAO` quando a tarefa exige o humano).
7. Registrar aprendizados/erros em `MEMORIA/`, atualizar `ESTADO_ATUAL.md`, `ops.mjs painel`, commit no git.

Tarefas independentes (sem dependência entre si) são convocadas **em paralelo** na mesma mensagem.

**Se o agente não for encontrado pelo nome** (acontece com agentes criados/copiados durante a sessão, pois a lista é carregada ao abrir o Claude Code): convoque `subagent_type: general-purpose` e comece o briefing com "PRIMEIRO: leia `<caminho>/.claude/agents/<arquivo>.md` (ou `~/.claude/agents/<arquivo>.md`) e adote integralmente essa persona". Registre em `MEMORIA/ERROS_E_CORRECOES.md` se for um caso novo.

## Briefing padrão (execução)
```
Você está trabalhando na operação de produtos digitais deste repositório.
Tarefa: OPERACAO/GESTAO/TAREFAS/<T-id>.md
1. Leia OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md, OPERACAO/DEPARTAMENTOS/<DEP>/CARTA.md e o arquivo da tarefa.
2. Leia as entradas listadas na tarefa e OPERACAO/MEMORIA/APRENDIZADOS.md.
3. Salve o entregável exatamente em: <caminho>.
4. Preencha a seção "Relato de execução" do arquivo da tarefa (o que fez, fontes com URL e data, hipóteses marcadas [HIPÓTESE], limitações).
5. Não altere o frontmatter/estado da tarefa. Não publique, não envie, não gaste.
```

## Briefing padrão (revisão)
```
Você é o revisor designado da tarefa OPERACAO/GESTAO/TAREFAS/<T-id>.md.
1. Leia as regras, a carta do departamento executor, a tarefa e o entregável.
2. Confira cada critério de aceite com evidência (abra os arquivos; não confie no relato).
3. Escreva na seção "Parecer da revisão": Veredito APROVADO ou REPROVADO, evidências conferidas e pendências (BLOQUEANTE/IMPORTANTE/SUGESTÃO).
4. Não altere o entregável nem o estado da tarefa.
```

## Ciclo de um produto (10 fases)
| Fase | Nome | Departamento | Entregável obrigatório (em `PRODUTOS/<produto>/`) |
|---|---|---|---|
| F01 | Descoberta | Pesquisa | `01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md` |
| F02 | Validação | Pesquisa | `02_VALIDACAO/VALIDACAO.md` |
| F03 | Planejamento | Produto | `03_PLANEJAMENTO/PRODUCT_BRIEF.md` |
| F04 | Produção | Produto | arquivos finais + `04_PRODUCAO/CHECKLIST_DE_ENTREGA.md` |
| F05 | Identidade e apresentação | Design | `05_IDENTIDADE_VISUAL/BRIEFING_VISUAL.md`, `KIT_DE_IDENTIDADE.md`, `LICENCAS.md` |
| F06 | Oferta e comunicação | Marketing + Comercial | `06_MARKETING/COPY_PAGINA_DE_VENDAS.md`, `BRIEFING_PUBLICITARIO.md`, `MAPA_DE_AFIRMACOES.md`, `07_COMERCIAL/OFERTA.md`, `UNIT_ECONOMICS.md` |
| F07 | Qualidade e conformidade | Qualidade | `08_QUALIDADE/RELATORIO_DE_QUALIDADE.md` com `VEREDITO: APROVADO` |
| F08 | Preparação comercial | Tecnologia | `07_COMERCIAL/PREPARACAO_COMERCIAL.md` (testado em sandbox) |
| F09 | Lançamento | Diretoria + humano | `09_LANCAMENTO/REGISTRO_DE_LANCAMENTO.md` com `APROVACAO: A-xxxx` aprovada |
| F10 | Otimização | Dados | `10_RESULTADOS/RELATORIO_DE_VENDAS.md`, `11_OTIMIZACAO/PLANO_DE_OTIMIZACAO.md` |

`ops.mjs fase concluir <produto> <Fxx>` só conclui a fase se os entregáveis existirem, estiverem preenchidos e todas as tarefas da fase estiverem CONCLUIDO.

**Portões humanos:** entre F02→F03 (seguir ou não com o produto — decisão registrada em `DECISOES.md`), em F08 (criar contas/checkout) e em F09 (publicar). Tráfego pago: só por pedido explícito.

## Ao concluir um produto/projeto
1. Consolidar resultados (F10). 2. Acertos e falhas. 3. `MEMORIA/APRENDIZADOS.md`. 4. Atualizar processos (propor, se for regra central). 5. Sugerir melhorias. 6. Oportunidades relacionadas em `DEPARTAMENTOS/PESQUISA/OPORTUNIDADES.md`. 7. Nada é apagado.

## Rotina diária, priorização (WIP = 1) e primeira venda
Ver `PROCESSOS/ROTINA_DIARIA.md`:
- Apenas **1 produto comercial ativo (`EM_ANDAMENTO`)** por vez (`ops.mjs novo-produto` bloqueia o segundo sem aprovação humana).
- Pesquisa diária às 07:00 (`America/Sao_Paulo`) com ranking Top 3 em `RELATORIOS/PESQUISA_DIARIA/`.
- Revisão diária de melhoria contínua em `RELATORIOS/DIARIO/`.
- Ciclo obrigatório de 7 passos após a **1ª venda real (pagamento aprovado)** (`ops.mjs ciclo-venda verificar <PRODUTO>`).
