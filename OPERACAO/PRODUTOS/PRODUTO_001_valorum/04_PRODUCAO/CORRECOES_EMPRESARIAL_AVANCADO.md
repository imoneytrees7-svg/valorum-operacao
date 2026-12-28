# Correções do modo avançado da aba Empresarial (T-0052)

**Data:** 2026-12-28 · **Por:** Diretoria · **Branch:** `empresarial-simples` do valorum-app (commit 0ce7418, sobre a T-0051) · **Nada publicado.**

Pedido do titular: "Corrija os erros do modo avançado e deixe abrir no modo simples."

| # | Problema (auditoria T-0051) | Correção |
|---|---|---|
| a | O consolidado do ano somava os saldos dos meses (R$ 50.500 com dois meses de R$ 25.250). | O cartão e o resumo mostram o saldo do **último mês preenchido**. A tabela traz só a "Margem do ano" como total, com a nota "saldo e contas em aberto são a posição de cada mês e não se somam". |
| b | "A receber (30d)" e "A pagar (30d)" mostravam o total, incluindo o que já foi recebido ou pago. Havia um cartão repetido ("Total devido"). | Os cartões passam a se chamar **A receber (em aberto)** e **A pagar (em aberto)**, com 7/15/30 dias. O cartão repetido virou **Já recebido e pago**. A tabela do ano usa os valores em aberto. |
| c | Três critérios diferentes para a reserva ("saudável" com 2,6 meses). | Um só critério em todo o app (`faixaReserva`): menos de 2 meses é baixa, de 2 a 4 é atenção, 4 ou mais é confortável. Sem custo fixo informado, aparece "—" com o pedido para informar. |
| d | A inadimplência marcava como "atrasado" tudo que tinha prazo de 7 dias, sem data de vencimento. | Foram retirados o cartão, a rosca, o farol, a coluna e o sinalizador de inadimplência. O motivo está anotado no código. Ela pode voltar quando as contas tiverem data de vencimento. |
| e | O simulador mostrava "+R$ 1.650 em 60 dias" sem nenhuma mudança e usava o LTV como se fosse receita de 60 dias. | O simulador agora mostra a **mudança em relação a hoje**: sem mudança, o resultado é R$ 0. Ele exibe o resultado de hoje e o simulado, explica que o LTV é o valor ao longo da vida do cliente e usa a margem em uso. "CPA" foi trocado por "CAC". |
| f | Duas margens diferentes: a digitada (42%) e a dos produtos (60%). | Passa a valer uma só: a dos produtos, quando há receita cadastrada. A digitada vale só quando não há produtos. O campo mostra qual margem está em uso, e o resultado dos anúncios diz de onde ela vem. |
| — | O farol de despesas somava o devido e o custo fixo, contando o mesmo gasto duas vezes. | O farol usa as contas do mês, pagas e em aberto, sem somar de novo o custo fixo. |
| — | Rótulos que confundiam. | "Capital de giro (Burn)" virou "Custo fixo mensal"; "Burn rate & sobrevida" virou "Custo fixo & reserva"; "Giro de estoque" virou "Dias até o dinheiro investido voltar ao caixa"; "ROAS integrado ao DRE" virou "Resultado dos anúncios"; a coluna "Barra" virou "Movimento", com explicação. |
| — | Modo padrão. | Continua abrindo no **modo simples**, inclusive para quem já usa o app, porque a preferência ainda não está gravada em nenhum aparelho. |

## Verificação
- typecheck OK; `npm test` 176/176 (dois testes novos: margem única + reserva; simulador sem mudança = 0); `npm run build` OK.
- Edge com dados fictícios, em 1440 px e 390 px:
  - abre no modo simples, sem erros de página;
  - no avançado, o saldo de dezembro é R$ 25.250, e não mais a soma;
  - a margem em uso é 59,9%, a dos produtos;
  - o simulador mostra R$ 0,00 sem mudança.
- O modo simples não mudou.

## Ajustes depois do parecer (commit 0c2bbe1)
| Ponto do parecer | O que foi feito |
|---|---|
| 1. Simulador e tabela de anúncios davam dois "resultados de hoje" diferentes | O simulador agora diz "Resultado ao longo da vida dos clientes (LTV), hoje" e explica que é diferente da tabela, que usa o ROAS informado e só a venda imediata. "Novo ROAS" virou "Retorno na vida (LTV ÷ CAC)". |
| 2. Farol da reserva vermelho quando falta custo fixo | Fica cinza, com o rótulo "Sem dados". |
| 3. "—" verde quando falta custo fixo | O ícone e o número ficam cinzas. |
| 4. O modo escolhido fica gravado no aparelho | O app abre no modo simples. Se a pessoa escolher o avançado, o aparelho lembra a escolha e volta a abrir no avançado. **Decisão do humano (28/12):** "Ao cadastrar abrir no modo simples, se a pessoa escolher o modo avançado fica salvo, mas podendo alternar nos modos a qualquer momento". É o comportamento atual; o código fica como está. |
| 5 a 8 (detalhes menores) | Anotados para depois, sem mudança: o cartão "Já Recebido e Pago" mostra a diferença, "Fluxo 30d" conta só o prazo de 30 dias, "mês preenchido" tem critério diferente nos dois modos, e há nomes internos antigos. |

typecheck OK; `npm test` 185/185 (já com os 9 testes da T-0053); `npm run build` OK.
