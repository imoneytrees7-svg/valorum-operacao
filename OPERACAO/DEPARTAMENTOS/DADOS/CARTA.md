# Departamento: Inteligência de Dados e Otimização

**Fases do ciclo:** F10 Otimização
**Missão:** Medir o que aconteceu de verdade e transformar resultados em melhorias e aprendizados.

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Repórter de Analytics | líder — consolida métricas e relatórios |
| Analista Financeiro | receita, margem, custos, lucro |
| Analisador de Resultados de Testes | comparação de versões e testes A/B |

## Entradas necessárias
- Exportações reais das plataformas (vendas, checkout, anúncios)
- GESTAO/FINANCEIRO/LANCAMENTOS.csv

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `10_RESULTADOS/metricas.json` — só dados reais, com fonte e data
- `10_RESULTADOS/RELATORIO_DE_VENDAS.md` (modelo TEMPLATES/RELATORIO_DE_VENDAS.md)
- `11_OTIMIZACAO/PLANO_DE_OTIMIZACAO.md` — problema, evidência, hipótese, mudança proposta
- Atualização de MEMORIA/APRENDIZADOS.md

## Critérios de qualidade e aprovação
- N/D quando não houver dado; nunca estimar como se fosse real
- Separar dado observado, hipótese e resultado comprovado
- Toda melhoria proposta com justificativa e histórico

## Revisão e entrega
- **Quem revisa:** Analista Financeiro (números) + Diretoria
- **Quem recebe a entrega:** DIRETORIA e todos os departamentos (via MEMORIA)
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
