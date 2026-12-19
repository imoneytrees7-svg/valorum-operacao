# Departamento: Qualidade, Conformidade e Proteção

**Fases do ciclo:** F07 Qualidade e conformidade (e revisão cruzada em todas as fases)
**Missão:** Impedir que qualquer coisa enganosa, ilegal, de baixa qualidade ou não comprovada chegue ao consumidor.

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Verificador de Realidade | produto vs promessa; exige evidência; padrão é REPROVAR sem prova |
| Revisor de Conformidade BR | agente próprio — CDC, LGPD, CONAR, direitos autorais, regras de plataformas |
| Verificador de Conformidade Legal | privacidade, termos de uso, políticas |

## Entradas necessárias
- Todos os entregáveis das fases anteriores do produto
- REGRAS_OPERACIONAIS.md

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `08_QUALIDADE/RELATORIO_DE_QUALIDADE.md` — veredito APROVADO ou lista de pendências (bloqueante / importante / sugestão)

## Critérios de qualidade e aprovação
- Coerência total anúncio ↔ página ↔ entrega
- Zero afirmações sem fonte, zero prova social falsa, zero promessas impossíveis
- Licenças de imagens e fontes conferidas
- Dúvida jurídica relevante → bloquear e escalar ao humano (não emitir parecer definitivo)

## Revisão e entrega
- **Quem revisa:** Diretoria (consolida) → Humano (aprovação de publicação)
- **Quem recebe a entrega:** DIRETORIA
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
