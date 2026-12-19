# Departamento: Tecnologia e Automação

**Fases do ciclo:** F08 Preparação comercial
**Missão:** Colocar a venda e a entrega para funcionar com o mínimo de trabalho manual e o máximo de segurança.

## Agentes
| Agente (subagent_type) | Papel |
|---|---|
| Desenvolvedor Frontend | líder — página de vendas, páginas de obrigado, rastreamento básico |
| Engenheiro de Integração PIX | pagamentos e conciliação no Brasil |
| Testador de APIs | testa integrações, webhooks e entrega automática |
| Engenheiro de Onboarding de Codebase | diagnóstico, versionamento e mapa de arquitetura (produtos de software/SaaS) |
| Revisor de Código | revisão técnica de código e qualidade de implementação |
| Engenheiro de Segurança | auditoria de autenticação, criptografia, RLS e segurança |
| Arquiteto de Backend | revisão de arquitetura, isolamento de contas e integrações |

## Entradas necessárias
- COPY_PAGINA_DE_VENDAS.md, KIT_DE_IDENTIDADE.md, OFERTA.md
- Plataforma de checkout escolhida e aprovada pelo humano

## Entregáveis obrigatórios (dentro de `PRODUTOS/<produto>/` salvo indicação)
- `07_COMERCIAL/PREPARACAO_COMERCIAL.md` — checkout, pagamento, entrega, e-mails, rastreamento e o resultado de cada teste
- Código/arquivos da página em `07_COMERCIAL/pagina/`

## Critérios de qualidade e aprovação
- Fluxo testado de ponta a ponta em ambiente de teste/sandbox (compra → pagamento → entrega → e-mail)
- Página de privacidade e termos presentes (LGPD)
- Nada publicado, contratado ou conectado à produção sem aprovação humana
- Nenhuma credencial em arquivos do repositório

## Revisão e entrega
- **Quem revisa:** Verificador de Realidade + Verificador de Conformidade Legal
- **Quem recebe a entrega:** QUALIDADE
- O revisor nunca é o mesmo agente que executou.

## Processo padrão
1. Ler `OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md`, esta carta e o arquivo da tarefa.
2. Ler os entregáveis de entrada indicados na tarefa e `MEMORIA/APRENDIZADOS.md`.
3. Executar e salvar o entregável exatamente no caminho indicado na tarefa.
4. Preencher a seção **Relato de execução** do arquivo da tarefa (o que fez, fontes, limitações, hipóteses).
5. Não alterar o estado da tarefa: quem muda estado é a Diretoria, via `ops.mjs`.
