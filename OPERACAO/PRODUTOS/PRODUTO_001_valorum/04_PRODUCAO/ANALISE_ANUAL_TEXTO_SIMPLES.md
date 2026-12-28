# Análise do ano em linguagem simples (T-0055)

Pedido do titular (28/12/2026): "Achei a linguagem da análise um pouco confusa, a metáfora era somente para ilustrar a minha visão do que queria. Não use a metáfora ao pé da letra, use somente como base de raciocínio. A linguagem precisa ser simples e direta."

App: branch `empresarial-simples`, commit 5a7d108, sobre a versão no ar (2a2e7e0). **Nada publicado.** As contas não mudaram, só os textos.

## O que mudou no texto
| Antes | Pessoal | Empresarial |
|---|---|---|
| "Diagnóstico geral do balde" / "O nível da água subiu" | "Resumo do ano": "Sobrou dinheiro no ano", "O ano fechou no zero a zero" ou "Faltou dinheiro no ano" | "Resumo do ano": "O caixa da empresa cresceu", "ficou estável" ou "diminuiu" |
| "Tampar os buracos do balde" | Desperdícios: juros, multas, tarifas e gastos acima do previsto | Desperdícios: juros, multas, tarifas e produtos vendidos com prejuízo |
| "Fechar os ralos" | Custo de vida: quanto custou manter a rotina | Custos fixos: custos que se repetem todo mês |
| "Abrir a torneira principal" | Renda: quanto entrou e de onde veio | Faturamento: quanto a empresa vendeu |
| "Instalar torneiras automáticas" | Patrimônio: o que foi guardado e os proventos registrados | Reserva de caixa: quantos meses o caixa cobre os custos fixos |

Outras trocas:
- "Entraram / saíram" virou "Você ganhou / gastou".
- "Da primeira para a segunda metade dos meses" virou "do começo para o fim do ano".
- "Constância (oscilação mês a mês)" virou "Diferença de um mês para outro", com os valores pequena, média ou grande.
- "Dependência de uma torneira" virou "Quase toda a renda vem de uma fonte só" ou "A maior parte das vendas vem de um produto só".
- "O padrão de vida subiu" saiu da frase.
- "Vazamento" virou "um gasto fora do normal".

Ficaram como estavam: os ajustes de conformidade da T-0053 (sem meta de aporte, "Valor envolvido" e avisos do rodapé), as contas e os testes de cálculo.

## Verificação
- typecheck OK.
- `npm test` 196/196. Há um teste novo: nenhum texto visível usa "balde", "torneira", "ralo", "água", "vazamento" ou "metade dos meses". O teste também confere os títulos dos blocos.
- Saída completa conferida no Edge com o ano fictício, nas abas Pessoal e Empresarial.

## Ajustes depois do parecer de conformidade (app: commit aac01bc)
- **Veracidade 1:** quando nenhum saldo de conta foi informado no ano, o resumo da aba Empresarial não fala de caixa. Ele diz "Entrou mais do que saiu", "Saiu mais do que entrou" ou "Entrou e saiu quase o mesmo valor". Há um teste para esse caso.
- **Veracidade 2:** "Você ganhou" virou "Você recebeu", porque a renda pode incluir resgates.
- **Linguagem:**
  - "zero a zero" virou "O que entrou e o que saiu ficaram quase iguais";
  - "teto" virou "limite";
  - "Criar uma segunda fonte" virou "Pensar em uma segunda fonte";
  - "margem" virou "quanto cada produto deixa de lucro";
  - a frase da receita mista ficou só "As vendas registradas somaram";
  - "aportes" e "proventos" ganharam explicação no subtítulo do bloco Patrimônio;
  - o rodapé passou a citar também os "4 meses de reserva";
  - a etiqueta vermelha passou de "Gargalo" para "Problema";
  - o ícone de gota d'água foi trocado por um calendário.
- typecheck OK; `npm test` 197/197.
