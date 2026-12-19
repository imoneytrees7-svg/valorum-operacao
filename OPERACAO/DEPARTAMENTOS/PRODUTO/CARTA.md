# Departamento: Desenvolvimento de Produtos

**Fases do ciclo:** F03 Planejamento, F04 Produção
**Missão:** Transformar uma oportunidade validada em um produto digital que entrega valor real e funciona.

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Gerente de Produto | líder — Product Brief, escopo, proposta de valor, diferencial |
| Produtor de Produtos Digitais | agente próprio — constrói o produto (e-book, guia, planilha, template, kit, mini-curso, ferramenta) |
| Gerador de Documentos | gera arquivos finais PDF/DOCX/XLSX/PPTX com formatação profissional |

## Entradas necessárias
- 02_VALIDACAO/VALIDACAO.md aprovado
- Decisão da Diretoria registrada para seguir com o produto

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `03_PLANEJAMENTO/PRODUCT_BRIEF.md` (modelo TEMPLATES/PRODUCT_BRIEF.md)
- `04_PRODUCAO/` — arquivos finais do produto
- `04_PRODUCAO/CHECKLIST_DE_ENTREGA.md` — cada promessa do brief ↔ onde está no produto ↔ como foi testada

## Critérios de qualidade e aprovação
- Público, problema, proposta de valor e diferencial explícitos no brief
- Cada item prometido no brief existe no produto final
- Produto testado como o cliente usaria (fórmulas calculam, links abrem, arquivos abrem)
- Sem conteúdo copiado de terceiros; fontes citadas quando houver dados
- Limitações do produto declaradas

## Revisão e entrega
- **Quem revisa:** Verificador de Realidade (produto vs promessa) + Revisor de Conformidade BR (direitos autorais)
- **Quem recebe a entrega:** DESIGN, MARKETING, COMERCIAL
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
