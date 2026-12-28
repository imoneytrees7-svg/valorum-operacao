# Preparação da publicação: aba Empresarial e Análise do ano (T-0054)

Em 28/12/2026 o titular escreveu: "Sim, prepare o pacote de publicação".

**Situação:** o pacote está pronto e testado, e **nada foi publicado**. Para publicar, falta o titular aprovar o pedido **A-0020** e rodar o script de publicação no próprio terminal.

## Pacote
`C:\Users\User\Documents\VALORUM\publicar\site-2a2e7e0`

| Parte | Origem | Comparado com o que está no ar (site-ecb8615-v4) |
|---|---|---|
| App (`/login`) | worktree `empresarial-simples`, commit 2a2e7e0. São 8 commits (T-0051 a T-0053) sobre a versão no ar, 0a55b3d (`candidata`) | **Muda**, como descrito abaixo |
| Página de vendas (`/`), `landing.js`, `entrada.js`, `lenis.min.js` | `06_MARKETING/landing-v4` | Iguais, byte a byte |
| Política (`/privacidade`) | `06_MARKETING/landing/privacidade.html` | Igual, byte a byte |
| Regras de segurança e cabeçalhos (`config.json`) | gerado pelo `montar-site.mjs` | Igual, byte a byte |

Montado com:
`node 09_LANCAMENTO/montar-site.mjs <worktree empresarial-simples> <saída> 06_MARKETING/landing-v4`

## O que muda para quem usa o app
1. **Aba Empresarial** (T-0051):
   - abre no **modo simples**, com quatro números (dinheiro disponível, a receber, a pagar e previsão de caixa) e a reserva para os custos fixos;
   - um botão alterna para o **modo avançado**;
   - a escolha do avançado fica gravada no aparelho (decisão D-027);
   - a conta a receber pode ser marcada como **recebida**;
   - as barras do fluxo de caixa voltam a aparecer.
2. **Modo avançado corrigido** (T-0052):
   - o saldo do ano deixou de somar os meses;
   - a receber e a pagar mostram só o que está em aberto;
   - a reserva segue um critério só;
   - foi retirada a inadimplência que marcava como atrasado o que não tinha vencimento;
   - a margem é uma só;
   - o simulador dá R$ 0 quando nada muda;
   - o farol de despesas não conta o custo fixo duas vezes.
3. **Análise do ano em dezembro**, nas abas Pessoal e Empresarial (T-0053):
   - mostra o nível do balde, os 4 pilares, acertos, gargalos com o valor envolvido e um plano de ação;
   - é calculada por regras no aparelho, e nada é enviado;
   - o texto foi revisado pelo Revisor de Conformidade BR, sem meta de aporte nem recomendação de investimento.

## Dados e banco
- **Sem mudança no banco nem no formato dos dados salvos.**
  - O campo `recebido` das contas a receber já existia no formato.
  - A inadimplência retirada era só calculada, nunca salva.
  - O modo escolhido fica no próprio aparelho.
- Dados antigos sem `recebido` contam como "a receber". Há um teste para isso.
- A criptografia dos dados (E2EE) não muda. A Análise do ano usa os números já decifrados no aparelho e não os envia a lugar nenhum.

## Conferências
1. **Teste do site** (`teste-site.mjs`): **13 de 13 OK**. Ele confere:
   - a página de vendas e a rolagem suave;
   - os 7 links para /login;
   - os cabeçalhos de segurança;
   - a política de privacidade e a página 404;
   - os links de convite e de confirmação de e-mail que chegam na raiz;
   - o app abrindo sem internet;
   - nenhum bloqueio da regra de segurança;
   - nenhum acesso externo além de cdnjs e Google Fonts.
2. **App:**
   - typecheck OK;
   - `npm test` 195/195;
   - build OK;
   - o pacote contém a "Análise do ano" e o "Modo simples";
   - o banco de testes local não entrou no pacote.
3. **Telas** conferidas no Edge com dados fictícios: tema claro e escuro em 1440 px, e 390 px no celular.
4. **Revisões:**
   - T-0051: Revisor de Código;
   - T-0052: Revisor de Código;
   - T-0053: Revisor de Código, em duas rodadas, e Revisor de Conformidade BR.

   Os achados foram corrigidos e estão registrados em `04_PRODUCAO/AUDITORIA_EMPRESARIAL.md`, `CORRECOES_EMPRESARIAL_AVANCADO.md` e `ANALISE_ANUAL.md`.

## Pendências que não bloqueiam este pacote
- O Revisor de Conformidade sugeriu levar a um advogado, numa só consulta:
  - a meta de 35% de aporte, que aparece nas telas já publicadas "Auditoria financeira" e "Pergunte ao planejador";
  - o subtítulo "Gestão financeira e patrimonial".

  A Análise do ano não usa essa meta.
- Os detalhes menores da T-0052 (itens 5 a 8) ficam para depois.

## Como publicar (o titular, depois de aprovar o pedido)
1. No seu terminal, registre a decisão: `node OPERACAO/ops.mjs aprovar A-0020`, digitando APROVO.
2. Rode `node OPERACAO/PRODUTOS/PRODUTO_001_valorum/09_LANCAMENTO/publicar.mjs`, ou dê dois cliques em `09_LANCAMENTO/publicar.cmd`.

O script segue estes passos:
1. Confere se o A-0020 está aprovado e se o pacote é o `site-2a2e7e0`, recusando qualquer outro.
2. Pergunta se as tabelas do banco foram exportadas.
3. Faz o login na Vercel.
4. Gera uma prévia.
5. Só põe no ar depois que você digitar PUBLICAR.

**Para voltar atrás:** o pacote `site-ecb8615-v4`, que está no ar hoje, continua guardado. Republicá-lo pede um novo pedido de aprovação.
