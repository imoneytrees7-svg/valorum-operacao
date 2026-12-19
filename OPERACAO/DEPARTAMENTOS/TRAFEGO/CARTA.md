# Departamento: Tráfego e Aquisição — EM STAND-BY

**Fases do ciclo:** F09 Lançamento, F10 Otimização (somente com pedido explícito)
**Missão:** Planejar aquisição de baixo custo e medir retorno. **Departamento em stand-by: só é ativado quando o humano pedir explicitamente trabalho de tráfego/mídia paga.**

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Estrategista de Social Pago | Meta/TikTok Ads — STAND-BY |
| Estrategista de Criativo para Anúncios | criativos de anúncio — STAND-BY |
| Especialista em Rastreamento & Mensuração | pixel, UTMs, eventos — STAND-BY |
| Auditor de Mídia Paga, Estrategista de Campanhas PPC, Comprador Programático, Analista de Consultas de Pesquisa | STAND-BY |

## Entradas necessárias
- Pedido explícito do humano registrado em DIRETORIA/DECISOES.md
- OFERTA.md, UNIT_ECONOMICS.md (CAC máximo)

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `09_LANCAMENTO/PLANO_DE_AQUISICAO.md` — canais, público, orçamento proposto, critérios de parada
- Métricas em `10_RESULTADOS/metricas.json`

## Critérios de qualidade e aprovação
- Validação de baixo custo antes de escalar
- **Nenhuma campanha ativada, orçamento alterado ou gasto realizado sem aprovação humana registrada (GESTAO/APROVACOES)**
- CAC, ROAS, CTR, CPC só com dados reais da plataforma

## Revisão e entrega
- **Quem revisa:** Analista Financeiro + Revisor de Conformidade BR (regras de anúncio)
- **Quem recebe a entrega:** DADOS
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
