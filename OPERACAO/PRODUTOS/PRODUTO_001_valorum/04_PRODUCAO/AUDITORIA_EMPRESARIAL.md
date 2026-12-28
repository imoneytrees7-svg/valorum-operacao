# Auditoria da aba Empresarial e modo simplificado (T-0051)

**Data:** 2026-12-28 · **Por:** Diretoria · **Código auditado:** app no ar (branch `candidata`, 0a55b3d) · **Mudança:** branch `empresarial-simples` (worktree `C:\Users\User\Documents\VALORUM\worktrees\empresarial-simples`) · **Nada publicado.**

Método: leitura dos 14 arquivos da aba (`BizMonthView`, `BizDashboardAnual`, `biz/*`, `lib/bizCalc.ts`, `lib/bizTypes.ts`) e uso da aba no navegador com dados fictícios (contas R$ 25.250, 3 recebimentos, 3 pagamentos, custos fixos R$ 9.800, 2 produtos). [DADO OBSERVADO] = visto no código ou na tela; [HIPÓTESE] = avaliação de relevância, sem pesquisa com usuários.

## 1. O que existe hoje

A aba tem duas telas.

- **Mês:** 9 cartões de resumo, 3 painéis do "Módulo 1", 4 tabelas de edição, 4 painéis do "Módulo 2", 8 campos de "parâmetros de KPIs" e 2 painéis do "Módulo 3".
- **Consolidado do ano:** 4 cartões, a tabela mês a mês, um resumo e os sinalizadores.

Nenhum desses números vem de lançamentos automáticos. Tudo é digitado à mão no mês.

## 2. Avaliação item a item

Legenda:
- **Essencial:** responde "quanto tenho, quanto entra, quanto sai".
- **Útil:** ajuda quem preenche o dado.
- **Pouca relevância:** só repete o que foi digitado, ou serve a um público pequeno.
- **Problema:** número errado ou que pode enganar.

### Tela do mês

| Elemento | Veredito | Motivo |
|---|---|---|
| Contas bancárias e caixa (tabela) | Essencial | É a base de tudo. |
| Custos fixos mensais (campo) | Essencial | Base da reserva em meses. |
| Contas a receber (tabela) | Essencial · **Problema corrigido** | Não havia como marcar um valor como recebido; tudo ficava "a receber" para sempre [DADO OBSERVADO]. Agora há o botão "Recebido", igual ao "Pago". |
| Contas a pagar (tabela) | Essencial | Já tinha "Pago" e os totais Pago e Devido. |
| Cartão Saldo disponível | Essencial | — |
| Cartão "A receber (30d)" | Útil · **Problema** | Mostra o total de todos os prazos, não só 30 dias. Também somava o que já tinha sido recebido. |
| Cartão "A pagar (30d)" | Pouca relevância · **Problema** | Mostra o total, incluindo o que já foi pago. O número certo é o "Total devido" do cartão ao lado, então são dois cartões para a mesma pergunta. |
| Cartão Total devido | Essencial | É o "a pagar em aberto". |
| Cartão e gráfico de rosca Inadimplência | **Problema** | Conta como "em atraso" tudo o que tem prazo de 7 dias e não foi recebido. Não existe data de vencimento, então o app não sabe o que está atrasado. No exemplo marcou **32,1% "crítico"** sem nenhuma conta atrasada [DADO OBSERVADO]. |
| Cartão "Capital de giro (Burn)" | Pouca relevância · **Problema** | O nome está errado: é o custo fixo mensal. Aparece 3 vezes (este cartão, o campo e o painel "Burn rate"). |
| Cartão Meses de sobrevida | Útil · **Problema** | Com 2,6 meses o cartão diz "Reserva saudável", enquanto o painel e o farol dizem "Atenção". Os limites são diferentes (2 meses aqui, 4 meses lá) [DADO OBSERVADO]. |
| Cartão Fluxo líquido 7d | Pouca relevância | Repete o gráfico de fluxo. |
| Cartão Margem total | Útil | Só para quem preenche os produtos. |
| Gráfico "Projeção de fluxo de caixa" | Útil · **Problema corrigido** | As barras não apareciam, só os valores [DADO OBSERVADO]. Agora aparecem. |
| Painel "Burn rate e sobrevida" | Pouca relevância | Repete dois cartões. |
| Painel "CAC vs. LTV" | Pouca relevância [HIPÓTESE] | Desenha dois números digitados à mão. Só serve a quem mede aquisição de clientes. |
| Painel "Ciclo de caixa" | Pouca relevância | Mostra o número digitado. O rótulo "Giro de estoque" confunde quem não tem estoque. |
| Tabela "ROAS integrado ao DRE" | Pouca relevância [HIPÓTESE] | Só para quem faz anúncios pagos. "DRE" promete mais do que entrega: são 7 linhas sobre anúncios. |
| Tabela "Margem de contribuição por produto" | Útil | Mostra que produto dá mais resultado. Exige preencher receita e custo. |
| Campos "Parâmetros de KPIs" (8) | Pouca relevância · **Problema** | A margem de contribuição é digitada (42% no exemplo), mas a margem calculada pelos produtos dá outra (60%). Ficam dois números para a mesma coisa. |
| Faróis de metas e limites | Útil para quem define metas · **Problema** | "Despesas" soma o devido e os custos fixos. Se o aluguel está nos dois lugares, conta duas vezes. "Inadimplência" herda o erro acima. |
| Simulador de cenários | Pouca relevância · **Problema** | Mesmo com 0% de mudança mostra "+R$ 1.650 de impacto em 60 dias". Ele multiplica as vendas pelo LTV, que é o valor de toda a vida do cliente, como se entrasse em 60 dias. Superestima o resultado [DADO OBSERVADO]. |

### Consolidado do ano

| Elemento | Veredito | Motivo |
|---|---|---|
| Cartão "Saldo consolidado" | **Problema** | Soma o saldo de todos os meses. Com R$ 25.250 em novembro e em dezembro, mostrou **R$ 50.500** [DADO OBSERVADO]. Saldo é a posição de um dia, não uma soma. O certo é o do último mês. |
| Cartões "Total a receber" e "Total a pagar" | Pouca relevância | Somam os meses e incluem o que já foi recebido ou pago. |
| Tabela mês a mês | Útil | A coluna "Barra" não tem explicação. |
| Resumo e sinalizadores | Útil · **Problema** | Herdam o saldo somado e a inadimplência. |

### Conclusão

O que realmente importa para a maioria são 4 números e uma faixa:
- quanto há disponível;
- quanto falta receber;
- quanto falta pagar;
- a previsão (disponível + a receber − a pagar);
- quantos meses o dinheiro cobre os custos fixos.

O resto serve a quem anuncia, mede aquisição de clientes ou define metas. Vários desses números só repetem o que foi digitado ou estão com cálculo errado.

## 3. O que foi feito (branch `empresarial-simples`, commit na T-0051)

1. **Modo simples**, que é o padrão:
   - na tela do mês: os 4 cartões (disponível, a receber, a pagar, previsão), a faixa de reserva para custos fixos e as 4 tabelas de edição;
   - no consolidado: os 4 cartões do último mês preenchido e a tabela mês a mês (disponível, a receber, a pagar, previsão, reserva).
   - Os cálculos novos não têm os problemas acima: contam só o que está em aberto, não somam saldos e usam um único limite de reserva (menos de 2 meses é baixa, de 2 a 4 é atenção, 4 ou mais é confortável).
2. **Botão "Modo simples / Modo avançado"** no topo da tela do mês e do consolidado.
   - O modo avançado mostra tudo como era antes.
   - A escolha fica guardada no aparelho.
   - Os dados são os mesmos nos dois modos: trocar de modo não apaga nem esconde nada salvo.
3. **Botão "Recebido"** nas contas a receber, nos dois modos. O que é marcado como recebido sai dos valores "a receber" também no modo avançado (cartões, fluxo de 7/15/30 dias e gráfico). Contas antigas, sem essa marcação, continuam "a receber".
4. **Barras do gráfico de fluxo de caixa** voltam a aparecer no modo avançado.
5. **Verificação:**
   - typecheck OK;
   - `npm test`: 173 testes, 0 falhas, incluindo 3 novos dos cálculos do modo simples;
   - `npm run build` OK;
   - no navegador (Edge), com dados fictícios:
     - marcar como recebido baixa o "a receber" de R$ 13.100 para R$ 8.900;
     - a marcação continua no modo avançado;
     - a escolha de modo continua depois de recarregar;
     - tema claro e escuro e celular de 390 px conferidos.

O app no ar não mudou.

## 4. Decisões que ficam com o titular

1. **Corrigir os problemas do modo avançado?** Recomendação:
   - (a) saldo do consolidado = último mês;
   - (b) a receber e a pagar só em aberto;
   - (c) um único limite de reserva;
   - (d) tirar ou rebaixar a inadimplência até existir data de vencimento;
   - (e) rever o simulador ou retirá-lo;
   - (f) usar só a margem calculada pelos produtos.
2. **Modo padrão para quem já usa:** simples (como está) ou avançado.
3. **Publicar:** só com pedido de aprovação novo, depois do parecer do revisor.

## 5. Ajustes depois do parecer do Revisor de Código (commit 3a854a8)

- **Achado 1:** no modo avançado, o que foi marcado como recebido agora sai do "a receber", do fluxo de 7/15/30 dias e do gráfico. Há um teste novo para isso.
- **Achado 2:** o botão "Recebido" ganhou um rótulo fixo com o nome da conta, mantém o estado "pressionado" e tem `type="button"`.
  - A área de toque de cerca de 24 px é igual à do botão "Pago", que já existia. Fica para um ajuste de acessibilidade das duas tabelas juntas.
- **Achado 3:** o cartão "Previsão" do consolidado mostra o mês.
- **Achados 4 e 5:** ficaram registrados, sem mudança.
  - O modo não acompanha a troca feita em outra aba do navegador. Afeta só a tela.
  - Ainda não há teste de tela para o botão de modo.
- **Achado 6:** o número de arquivos foi corrigido para 14.
- **Verificação depois dos ajustes:** typecheck OK; `npm test` 174/174; os cliques no navegador foram refeitos e passaram.
