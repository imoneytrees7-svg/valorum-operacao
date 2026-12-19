# Departamento: Gestão (apoio à Diretoria)

**Fases do ciclo:** Todas
**Missão:** Manter tarefas, painel, finanças e relatórios atualizados para a Diretoria decidir.

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Diretoria (sessão principal do Claude Code) | líder — usa o comando /operacao e o script OPERACAO/ops.mjs |
| Gerador de Sumário Executivo | relatórios semanais e mensais |
| Controlador Financeiro | livro de lançamentos e separação de custos |

## Entradas necessárias
- GESTAO/TAREFAS, GESTAO/LOG.jsonl, GESTAO/FINANCEIRO/LANCAMENTOS.csv

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `GESTAO/PAINEL.md` (gerado por `node OPERACAO/ops.mjs painel`)
- `RELATORIOS/SEMANAL/AAAA-Www.md`, `RELATORIOS/MENSAL/AAAA-MM.md`

## Critérios de qualidade e aprovação
- Painel gerado a partir dos arquivos, nunca editado à mão
- Custos separados: operacional, produção, aquisição; receita bruta, líquida, margem, lucro

## Revisão e entrega
- **Quem revisa:** Humano
- **Quem recebe a entrega:** Humano
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
