# Auditoria do projeto Valorum: registro, feito, falta e % para vender (23/12/2026)

Feita pela Diretoria em 23/12/2026, a pedido do humano: "Faça uma auditoria de todo o projeto, se está tudo registrado no computador, o que foi feito e o que falta, faça uma metrificação em % ...".

## 1. Está tudo registrado no computador?
**Sim, com três riscos.**

| Item | Situação |
|---|---|
| Operação (`OPERACAO/`) | Versionada em git local, 91 commits. `ops.mjs verificar`: 47 tarefas consistentes |
| Tarefas | 47 no total: 42 concluídas, 1 aprovada não fechada, 2 aguardando o humano, 1 em revisão, 1 pendente |
| Decisões | D-001 a D-024 em `DECISOES.md` |
| Aprovações | A-0001 a A-0018 em `GESTAO/APROVACOES/` (o registro é só do humano) |
| Código do app | `C:\Users\User\Documents\VALORUM\valorum-app` (git, branches `candidata`, `e2ee-sync`, `integracao`, `paridade-*`, `planejador`, `intro-painel-arquivo`). A `candidata` está limpa (`0a55b3d`) |
| Pacotes já publicados | `C:\Users\User\Documents\VALORUM\publicar\site-*` |
| Função `valorum-invitations` | `C:\Users\User\Documents\VALORUM\funcoes\` |
| Instagram | `C:\Users\User\Documents\VALORUM\Instagram Valorum` |
| Vídeos | `C:\Users\User\Documents\VALORUM\videos\` (campanha v1 e prévia da intro recusada). Fora do git, porque são binários |
| Termos do humano | `Valorum_Termos_de_Uso_e_Politica_de_Privacidade.docx`, de propósito sem commit |

**Riscos encontrados:**
1. **Alto: sem cópia fora do computador.** O repositório da operação e o do app não têm remoto (`git remote` vazio). Se o disco falhar, tudo se perde. Para resolver, o humano precisa escolher onde guardar: um GitHub privado (push só com aprovação), um disco externo ou uma nuvem.
2. **Médio: mudança não salva nas regras do processo.** `OPERACAO/PROCESSOS/FLUXO_DE_TRABALHO.md` tem 3 linhas alteradas sem commit, sobre quando a Diretoria executa sozinha. Não foram feitas nesta conversa e mudam uma regra central. O humano precisa confirmar se a mudança é dele antes de salvar ou descartar.
3. **Baixo: tarefas abertas de produtos descartados.** T-0041 (planilha, PRODUTO_003, descartado) está EM_REVISAO e T-0037 (PRODUTO_002, descartado) está PENDENTE. T-0019 (landing) está APROVADO, mas não foi concluída. Ficam assim porque o motor não tem estado "cancelado". O registro está no STATUS de cada produto.

O `ESTADO_ATUAL.md` não tinha o trabalho de 23/12. Foi atualizado nesta auditoria.

## 2. O que já foi feito (Valorum)
- **App no ar** (www.valorumdash.com.br):
  - página de vendas na raiz e app em /login;
  - criptografia publicada (D-012);
  - Patrimônio, Cartões e planejador;
  - tema escuro;
  - excluir convite;
  - 170 testes automáticos e baterias no navegador.
- **Pesquisa de mercado e voz do consumidor** (F01). A validação F02 está pronta, mas aguarda a decisão A-0002.
- **Oferta decidida:**
  - R$ 19,90 por mês ou R$ 99,90 por ano;
  - 7 dias de teste;
  - 3 meses grátis para os cadastros atuais;
  - modo básico sem plano;
  - Asaas;
  - planos gratuitos da Vercel e do Supabase.

  Decisões D-020 a D-024. O documento da oferta foi aprovado na A-0017.
- **Especificação técnica da cobrança** aprovada pelo Engenheiro de Segurança (T-0043). É o projeto. O código ainda não existe.
- **E-mails aos convidados** aprovados como texto (A-0018), condicionados ao advogado. Envio não autorizado.
- **Rascunho dos Termos de assinatura** pronto para o advogado (T-0045).
- **Comunicação:**
  - Instagram orgânico com processo diário e semana 1 aprovada (A-0010);
  - vídeo de campanha de 25 s aprovado pela conformidade (T-0047), não publicado.

## 3. O que falta para vender
**Do humano:**
- responder as 4 perguntas da cobrança: dias de tolerância, aviso antes do mensal, o que fica liberado no modo básico e se a conta de administrador é isenta;
- levar ao advogado:
  - os Termos;
  - a CVM (linhas 3 e 4 do mapa e o subtítulo "Gestão financeira e patrimonial");
  - os pontos dos e-mails;
- informar o endereço do fornecedor (D-013);
- criar a conta Asaas (sandbox e produção) e um projeto de teste no Supabase, cada um com aprovação;
- decidir a cópia de segurança fora do computador.

**Da operação:**
- programar a cobrança numa branch separada:
  - tabelas e regras de acesso;
  - função que recebe os avisos da Asaas;
  - checkout;
  - tela "Minha assinatura";
  - modo básico;
- rodar os 62 casos de teste no sandbox;
- revisão de segurança do código;
- página de vendas com preço e botão de assinar, no lugar de "preço ainda não definido" e "por convite" (linhas 6 e 10 do mapa);
- SEC-02 (senha de 6 a 8 caracteres, curta para a criptografia);
- conferir a Vercel para uso comercial (provável plano Pro, cerca de US$ 20 por mês);
- backup do Supabase;
- B3 com erro 503.

**Publicação, cada passo com pedido próprio:** publicar o app com cobrança, ligar a cobrança (dia D) e enviar o e-mail 1.

## 4. Métrica: quanto falta para colocar à venda
Pesos definidos pela Diretoria [HIPÓTESE]: representam o esforço e o risco de cada bloco até a primeira venda possível. Percentual de cada bloco pelo que existe e está verificado.

| Bloco | Peso | Feito | Pontos | Por quê |
|---|---:|---:|---:|---|
| App funcionando no ar | 25 | 100% | 25,0 | Publicado e testado |
| Oferta e preço | 10 | 85% | 8,5 | Decidida e aprovada. Faltam as 4 respostas |
| Cobrança (Asaas) | 20 | 20% | 4,0 | Só a especificação aprovada. Código, contas e testes: 0 |
| Jurídico | 15 | 35% | 5,3 | Rascunho dos Termos e política temporária. Advogado, CVM e endereço: 0 |
| Página de vendas pronta para vender | 10 | 50% | 5,0 | Publicada, mas sem preço nem botão de assinar |
| Segurança antes de cobrar | 10 | 50% | 5,0 | Criptografia publicada. SEC-02 e checklist do Supabase abertos |
| Infraestrutura para venda | 5 | 10% | 0,5 | Uso comercial da Vercel e backup do Supabase não resolvidos |
| Comunicação | 5 | 70% | 3,5 | Instagram rodando, e-mails e vídeo aprovados como texto e peça |
| **Total** | **100** | | **≈ 57%** | **Faltam ≈ 43%** |

**O que trava a venda** (não é questão de porcentagem): cobrança programada e testada, advogado, endereço do fornecedor e a decisão sobre a Vercel. Sem esses quatro, não dá para cobrar, mesmo com o resto pronto.
