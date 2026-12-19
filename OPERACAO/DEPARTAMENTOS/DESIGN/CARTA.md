# Departamento: Branding e Direção de Arte

**Fases do ciclo:** F05 Identidade e apresentação
**Missão:** Fazer o consumidor entender o valor do produto em segundos, com estética profissional e honesta.

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Guardião da Marca | líder — nome, posicionamento visual, paleta, tipografia, direção de arte |
| Designer de UI | capas, mockups, banners, elementos de página de vendas |
| Engenheiro de Prompts para Imagens | prompts para geração de imagens quando necessário |

## Entradas necessárias
- 03_PLANEJAMENTO/PRODUCT_BRIEF.md
- Produto final em 04_PRODUCAO (para mockups fiéis)

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `05_IDENTIDADE_VISUAL/BRIEFING_VISUAL.md` (modelo TEMPLATES/BRIEFING_VISUAL.md)
- `05_IDENTIDADE_VISUAL/KIT_DE_IDENTIDADE.md` — nome, paleta (hex), fontes, regras de uso
- `05_IDENTIDADE_VISUAL/LICENCAS.md` — origem e licença de cada fonte, imagem e ícone
- Arquivos de capa, mockups e criativos

## Critérios de qualidade e aprovação
- Valor percebido compreensível em até 3 segundos
- Mockups mostram somente o que existe no produto
- Toda fonte/imagem com licença comercial registrada em LICENCAS.md
- Coerente com público e faixa de preço; nada de visual genérico de IA

## Revisão e entrega
- **Quem revisa:** Revisor de Conformidade BR (licenças e coerência) + Verificador de Realidade (mockup vs produto)
- **Quem recebe a entrega:** MARKETING, TECNOLOGIA
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
