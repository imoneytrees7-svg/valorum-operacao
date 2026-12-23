# Checklist de entrega
- Produto: PRODUTO_003_planilha-dividas ("Cabe no Mês") · Fase: F04 · Tarefa: T-0041
- Autor: Produtor de Produtos Digitais · Data: 2026-12-23 · Arquivo versão 1.0

**Resultado no Excel 2013 (15.0.4420, português, Windows 10): 296 de 296 conferências OK, com CT-01 a CT-18 aprovados.** Google Planilhas e celular: **não testado**.

## 1. Promessas e entregas
| Promessa do brief | Onde está | Como foi testada | Status |
|---|---|---|---|
| Planilha em branco, 5 abas, sem macros | `planilha-dividas.xlsx` | Aberta no Excel; XML conferido | OK |
| Planilha de exemplo com CT-01 a CT-03 | `planilha-dividas-exemplo.xlsx`; "Exemplo fictício" no topo das 5 abas | Valores vistos na exportação em PDF | OK |
| Guia de até 4 páginas | `guia-rapido.pdf`, 3 páginas | Páginas vistas; texto selecionável, títulos marcados, nenhum link | OK |
| Listar dívidas | Aba Minhas dívidas, 20 linhas | CT-02, 10, 12 a 15; limites | OK |
| Ver quanto sobra no mês | Aba Meu mês, B36 a B40 | CT-01, 05 a 07, 09, 17 | OK |
| Comparar propostas com a sobra | Aba Comparar propostas | CT-03 a 08, 16 | OK |
| Acompanhar pagamentos | Aba Acompanhamento, 240 linhas | CT-11, 18; limites | OK |
| Ordem por juro ou por saldo | Minhas dívidas, D2 e coluna N | CT-02, 12, 13; 20 dívidas sorteadas contra cálculo próprio | OK |
| Atendimento gratuito em duas abas e no guia | Comece aqui; Meu mês, linha 42 em diante; guia, seção 6 | Leitura | OK |
| Limites e caráter educativo | Comece aqui; guia, seção 8 | Leitura | OK |
| Funcionar no Google Planilhas e no celular | — | — | **Não testado**; não anunciar |

## 2. Critérios de aceite (seção 15 do brief)
| Critério | Situação |
|---|---|
| 3 arquivos, 5 abas em cada planilha | OK |
| Fórmulas das mensagens entregues | OK, seção 5; falta a conferência do revisor |
| CT-01 a CT-18 exatos | OK no Excel; **não testado** no Google Planilhas |
| Outro agente refaz as contas | Pendente: revisor |
| Aberto e editado em Excel, Google Planilhas e celular | Só Excel 2013 |
| Listas, proteção, datas e vírgula após importar no Google | **Não testado** |
| Nenhum erro técnico com vazio, linhas parciais e limites | OK no Excel |
| 20ª dívida e 240º pagamento nos totais | OK |
| Duplicar a aba mantém as fórmulas | OK: a cópia calcula outra dívida e a original não muda |
| Mudar B7 altera "cabe", nunca o custo | OK |
| Sem macro, link, conexão ou dado pessoal | OK: XML sem autor, "modificado por", empresa ou caminho do computador |
| Mensagens iguais às do brief | OK: as 9 de Meu mês, os 14 avisos, as 4 de B29 e as 6 de B8 foram comparadas por texto exato |
| Quadro da seção 9 em duas abas e no guia | OK |
| Aprovação dos dois revisores | Pendente |

## 3. Diferenças em relação ao texto do brief
| Diferença | Motivo |
|---|---|
| `SEERRO` em Comparar propostas B4 e B5 e em Acompanhamento C29 | Texto colado no nº da dívida faria aparecer erro técnico, contra a regra 3.8. Resultados válidos não mudam |
| Títulos, rótulos e a coluna Nº também estão bloqueados | O brief só deixa editáveis os nomes "Outro"; sem senha |
| Células unidas em mensagens e textos longos | Legibilidade. Nenhuma nas áreas de dados |
| Coluna J mostra "%" sem mudar o valor | Sugestão do parecer da T-0040: quem digita 12% vê 0,12% |
| Rótulos do resumo de Minhas dívidas à direita do valor | A coluna A é estreita para o congelamento caber no celular |
| Exemplo com 01/01/2027 em Acompanhamento B2 | Só para o mês aparecer; não há pagamentos fictícios |
| Nome e subtítulo | Decisão D-018, comunicada pela Diretoria |

## 4. Limitações e o que não foi testado
- **Digitação:** simulada por automação do Excel, com a interpretação brasileira de números, datas e "%". Não houve teclado físico nem clique nas listas. As regras de validação foram conferidas com 29 valores aceitos ou recusados.
- **Impressão em papel:** não testada. A área de impressão de Minhas dívidas exclui os cálculos internos, mas a exportação por automação ainda os mostrou.
- **Leitor de tela:** não testado.
- **Colar valores** passa por cima da validação. Número em texto gera aviso nos campos previstos no CT-18; juros em texto aparecem como "Não sei".
- **Taxa de 30% ou mais digitada com "%"** não gera aviso (limite aceito no brief).
- **"Pagando" com parcela 0** e pagamento lançado em número de dívida ainda vazio não geram aviso.
- **Acessibilidade:** contraste mínimo medido de 7,6:1; letra de 12 ou mais. Colunas congeladas somam 178 pixels em Minhas dívidas e 173 em Comparar propostas, menos da metade de 360.

### Roteiro para o humano (Google Planilhas e celular)
1. Envie uma **cópia** de `planilha-dividas-exemplo.xlsx` ao Google Drive e abra no Google Planilhas. Em Arquivo, Configurações, confira a localidade Brasil. Anote navegador e data.
2. Confira: sobra livre 239,90; ordem 2, 3, 1, 5, 4; propostas 1.200,00, 1.600,00 e 1.815,00; só a primeira não cabe.
3. Troque "Como ordenar" para Menor saldo primeiro: 5, 2, 1, 4, 3.
4. Em Acompanhamento, registre 05/01/2027, dívida 2, valor 160,10. Falta no mês: 100,00.
5. Digite "abc" em um valor: deve ser recusado. Tente apagar uma fórmula: deve avisar ou impedir. Duplique Comparar propostas e troque a dívida.
6. No celular, com a planilha em branco: preencha uma dívida, compare duas propostas e registre um pagamento. Anote aparelho, aplicativo, versão e qualquer texto cortado.

Se tudo passar, atualizar a seção 1 do guia (`fonte/guia.html`) antes de anunciar essas opções.

## 5. Fórmulas das mensagens
Lidas do arquivo final pelo Excel em português.

**Minhas dívidas!O4**
```
=SE(E(B4="";CONT.VALORES(C4:J4)>0);"Escreva o nome do credor.";SE(CONT.VALORES(B4:J4)=0;"";SE(E4="Quitada";"Quitada: fora da ordem.";SE(N(D4)<=0;"Informe o saldo para quitar hoje.";SE(E4="";"Escolha a situação.";SE(E(E4="Pagando";ÉNÚM(F4)=FALSO);"Informe a parcela para calcular a sobra livre.";SE(E(ÉNÚM(J4);N(J4)>0;N(J4)<0,3);"Confira a taxa. Digite só o número, sem %: 3,5 para 3,5% ao mês.";SE(E(ÉNÚM(J4);N(J4)>20);"Confira se a taxa é por mês, e não por ano.";SE(E(N(F4)>0;ÉNÚM(M4);N(F4)<N(M4));"A parcela é menor que os juros estimados do mês. O saldo pode crescer.";SE(I4="Sim";"Há bem em garantia ou serviço essencial. Confira o contrato e as consequências do atraso.";SE(I4="Não sei";"Confira no contrato se há bem em garantia.";SE(E(L4="Não sei";N(F4)>0;N(G4)>0;ARRED(N(F4)*N(G4)-N(D4);2)<=0);"Não foi possível estimar os juros. Confira se o saldo é o valor para quitar hoje.";SE(L4="Não sei";"Sem taxa informada. Peça ao credor os juros por mês.";SE(L4="Estimativa";"Taxa estimada. Confira no contrato.";""))))))))))))))
```

**Comparar propostas!B4**
```
=SE(B3="";"";SEERRO(ÍNDICE('Minhas dívidas'!B4:B23;B3)&"";""))
```

**Comparar propostas!B8**
```
=SE(B3="";"Escolha o número da dívida.";SE(B5="";"Esta dívida está incompleta ou quitada. Confira Minhas dívidas.";SE(B6="";"Complete Meu mês e as parcelas em Minhas dívidas para saber se cabe. O custo total já pode ser comparado.";SE(B6<0;"O mês fica negativo mesmo sem contar a parcela atual desta dívida. Nestas contas, não há espaço para parcela. Veja o atendimento gratuito em Meu mês.";SE(OU(B15="Incompleta";C15="Incompleta";D15="Incompleta");"Complete o valor no ato ou o número e o valor das parcelas. Digite só números.";"A planilha compara contas. A decisão é sua. Antes de fechar, peça a proposta por escrito e confirme o credor.")))))
```

**Meu mês!B40**
```
=SE(CONT.VALORES(B5:B9;B13:B22;B26:B31;B34)>CONT.NÚM(B5:B9;B13:B22;B26:B31;B34);"Há valor digitado como texto. Digite só números.";SE(CONT.NÚM(B5:B9)=0;"Preencha sua renda. Se não teve renda, digite 0.";SE(CONT.NÚM(B13:B22)=0;"Preencha os gastos essenciais. Sem eles, a sobra não pode ser calculada.";SE(B36>0;"A renda informada não cobre os gastos essenciais. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito.";SE(B37<0;"Os gastos somados ao valor para imprevistos passam da renda. Confira os valores. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito.";SE(B38="";"Há dívida marcada como Pagando sem valor de parcela, ou com valor em texto. Complete com número para ver a sobra livre.";SE(B39<0;"As parcelas que você já paga passam da sobra. O valor negativo acima mostra quanto falta. Veja abaixo onde buscar atendimento gratuito.";SE(B39=0;"As contas informadas usam toda a renda. Nestas contas, não há espaço para parcela nova.";"Este é o valor livre no mês, segundo o que você informou. Ele pode mudar de um mês para outro."))))))))
```

**Acompanhamento!C29**
```
=SE(B29="";"";SEERRO(ÍNDICE('Minhas dívidas'!$B$4:$B$23;B29)&"";""))
```

**Acompanhamento!B26**
```
=SE(CONT.NÚM(D29:D268)>=230;"O registro está quase cheio. Salve uma cópia para continuar.";"")
```

**Acompanhamento!C2**
```
=SE(CONT.NÚM($B$2)=0;"Digite uma data do mês, como 01/01/2027.";"")
```

**Comparar propostas!B5**
```
=SE(B3="";"";SEERRO(SE(ÍNDICE('Minhas dívidas'!Q4:Q23;B3)=1;ÍNDICE('Minhas dívidas'!D4:D23;B3);"");""))
```

**Minhas dívidas!B29**
```
=SE(B27=0;"Liste sua primeira dívida.";SE(N('Meu mês'!$B$36)>0;"A ordem não é mostrada porque a renda informada não cobre o essencial. Veja o atendimento gratuito em Meu mês.";SE(E(ÉNÚM('Meu mês'!B39);N('Meu mês'!B39)<=0);"Nestas contas não há dinheiro extra. A ordem mostra apenas o critério escolhido.";SE(E(B28>0;D2<>"Menor saldo primeiro");"Há dívida sem taxa. A ordem pode mudar quando você informar os juros.";""))))
```

## 6. Esperado × obtido no Excel
Taxa estimada com tolerância de 0,01 ponto; demais valores, exatos. "vazio" = célula sem conteúdo visível.

| Grupo | Conferências | OK |
|---|---|---|
| CT-01 | 8 | 8 |
| CT-02 | 12 | 12 |
| CT-03 | 21 | 21 |
| CT-04 | 20 | 20 |
| CT-05 | 19 | 19 |
| CT-06 | 16 | 16 |
| CT-07 | 13 | 13 |
| CT-08 | 18 | 18 |
| CT-09 | 20 | 20 |
| CT-10 | 6 | 6 |
| CT-11 | 11 | 11 |
| CT-12 | 2 | 2 |
| CT-13 | 2 | 2 |
| CT-14 | 14 | 14 |
| CT-15 | 7 | 7 |
| CT-16 | 3 | 3 |
| CT-17 | 5 | 5 |
| CT-18 | 17 | 17 |
| B7 | 3 | 3 |
| CT-01 a 08 | 1 | 1 |
| Avisos | 10 | 10 |
| Linhas parciais | 2 | 2 |
| Colagem inválida | 1 | 1 |
| Limites | 11 | 11 |
| Textos | 10 | 10 |
| Contador de erros | 1 | 1 |
| Duplicar aba | 5 | 5 |
| Proteção | 7 | 7 |
| Validação | 29 | 29 |
| Digitação | 2 | 2 |

### CT-01
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Renda | Meu mês!B10 | 3200 | 3200 | OK |
| Essenciais | Meu mês!B23 | 2450 | 2450 | OK |
| Outros | Meu mês!B32 | 150 | 150 | OK |
| Falta para o essencial | Meu mês!B36 | 0 | 0 | OK |
| Sobra antes das dívidas | Meu mês!B37 | 500 | 500 | OK |
| Parcelas | Meu mês!B38 | 0 | 0 | OK |
| Sobra livre | Meu mês!B39 | 500 | 500 | OK |
| Mensagem 9 | Meu mês!B40 | Este é o valor livre no mês, segundo o que você informou. Ele pode mudar de um mês para outro. | Este é o valor livre no mês, segundo o que você informou. Ele pode mudar de um mês para outro. | OK |

### CT-02
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Total em aberto | Minhas dívidas!B26 | 4605 | 4605 | OK |
| Parcelas | Meu mês!B38 | 260,1 | 260,1 | OK |
| Sobra livre | Meu mês!B39 | 239,9 | 239,9 | OK |
| Taxa estimada do Crediário | Minhas dívidas!K5 | 2 | 2 | OK |
| Origem | Minhas dívidas!L5 | Estimativa | Estimativa | OK |
| Juros do mês, Crediário | Minhas dívidas!M5 | 10,1 | 10,1 | OK |
| Juros do mês, Cartão | Minhas dívidas!M4 | 288 | 288 | OK |
| Juros do mês, Pessoa conhecida | Minhas dívidas!M8 | 0 | 0 | OK |
| Juros do mês, Energia | Minhas dívidas!M6 | (vazio) | (vazio) | OK |
| Juros do mês, Loja | Minhas dívidas!M7 | (vazio) | (vazio) | OK |
| Posições, maior juro | Minhas dívidas!N4:N8 | 2,3,1,5,4 | 2,3,1,5,4 | OK |
| Posições, menor saldo | Minhas dívidas!N4:N8 | 5,2,1,4,3 | 5,2,1,4,3 | OK |

### CT-03
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Disponível | Comparar propostas!B6 | 239,9 | 239,9 | OK |
| Proposta A: custo total | Comparar propostas!B16 | 1200 | 1200 | OK |
| Proposta A: diferença | Comparar propostas!B17 | -1200 | -1200 | OK |
| Proposta A: falta no ato | Comparar propostas!B19 | 160,1 | 160,1 | OK |
| Proposta A: passa da sobra | Comparar propostas!B20 | 0 | 0 | OK |
| Proposta A: cabe | Comparar propostas!B21 | Não cabe nas contas informadas | Não cabe nas contas informadas | OK |
| Proposta A: destaque | Comparar propostas!B22 | Menor custo total, mas não cabe | Menor custo total, mas não cabe | OK |
| Proposta B: custo total | Comparar propostas!C16 | 1600 | 1600 | OK |
| Proposta B: diferença | Comparar propostas!C17 | -800 | -800 | OK |
| Proposta B: falta no ato | Comparar propostas!C19 | 0 | 0 | OK |
| Proposta B: passa da sobra | Comparar propostas!C20 | 0 | 0 | OK |
| Proposta B: cabe | Comparar propostas!C21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| Proposta B: destaque | Comparar propostas!C22 | Menor custo entre as que cabem | Menor custo entre as que cabem | OK |
| Proposta C: custo total | Comparar propostas!D16 | 1815 | 1815 | OK |
| Proposta C: diferença | Comparar propostas!D17 | -585 | -585 | OK |
| Proposta C: falta no ato | Comparar propostas!D19 | 0 | 0 | OK |
| Proposta C: passa da sobra | Comparar propostas!D20 | 0 | 0 | OK |
| Proposta C: cabe | Comparar propostas!D21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| Proposta C: destaque | Comparar propostas!D22 | (vazio) | (vazio) | OK |
| Manter as parcelas | Comparar propostas!B24 | Não dá para calcular | Não dá para calcular | OK |
| Mensagem B8 | Comparar propostas!B8 | A planilha compara contas. A decisão é sua. Antes de fechar, peça a proposta por escrito e confirme o credor. | A planilha compara contas. A decisão é sua. Antes de fechar, peça a proposta por escrito e confirme o credor. | OK |

### CT-04
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Disponível | Comparar propostas!B6 | 500 | 500 | OK |
| Manter as parcelas | Comparar propostas!B24 | 520,2 | 520,2 | OK |
| Proposta A: custo total | Comparar propostas!B16 | 480 | 480 | OK |
| Proposta A: diferença | Comparar propostas!B17 | -25 | -25 | OK |
| Proposta A: falta no ato | Comparar propostas!B19 | 0 | 0 | OK |
| Proposta A: passa da sobra | Comparar propostas!B20 | 0 | 0 | OK |
| Proposta A: cabe | Comparar propostas!B21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| Proposta A: destaque | Comparar propostas!B22 | Menor custo total e cabe | Menor custo total e cabe | OK |
| Proposta B: custo total | Comparar propostas!C16 | 540 | 540 | OK |
| Proposta B: diferença | Comparar propostas!C17 | 35 | 35 | OK |
| Proposta B: falta no ato | Comparar propostas!C19 | 0 | 0 | OK |
| Proposta B: passa da sobra | Comparar propostas!C20 | 0 | 0 | OK |
| Proposta B: cabe | Comparar propostas!C21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| Proposta B: destaque | Comparar propostas!C22 | (vazio) | (vazio) | OK |
| Proposta C: custo total | Comparar propostas!D16 | 510 | 510 | OK |
| Proposta C: diferença | Comparar propostas!D17 | 5 | 5 | OK |
| Proposta C: falta no ato | Comparar propostas!D19 | 0 | 0 | OK |
| Proposta C: passa da sobra | Comparar propostas!D20 | 10 | 10 | OK |
| Proposta C: cabe | Comparar propostas!D21 | Não cabe nas contas informadas | Não cabe nas contas informadas | OK |
| Proposta C: destaque | Comparar propostas!D22 | (vazio) | (vazio) | OK |

### CT-05
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Falta para o essencial | Meu mês!B36 | 150 | 150 | OK |
| Sobra | Meu mês!B37 | -150 | -150 | OK |
| Sobra livre | Meu mês!B39 | -270 | -270 | OK |
| Ordem | Minhas dívidas!N4 | — | — | OK |
| Disponível | Comparar propostas!B6 | -150 | -150 | OK |
| Mensagem 4 | Meu mês!B40 | A renda informada não cobre os gastos essenciais. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito. | A renda informada não cobre os gastos essenciais. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito. | OK |
| Mensagem B29 | Minhas dívidas!B29 | A ordem não é mostrada porque a renda informada não cobre o essencial. Veja o atendimento gratuito em Meu mês. | A ordem não é mostrada porque a renda informada não cobre o essencial. Veja o atendimento gratuito em Meu mês. | OK |
| Proposta A: custo total | Comparar propostas!B16 | 400 | 400 | OK |
| Proposta A: diferença | Comparar propostas!B17 | -500 | -500 | OK |
| Proposta A: falta no ato | Comparar propostas!B19 | 0 | 0 | OK |
| Proposta A: passa da sobra | Comparar propostas!B20 | 0 | 0 | OK |
| Proposta A: cabe | Comparar propostas!B21 | Não cabe: o mês já está negativo | Não cabe: o mês já está negativo | OK |
| Proposta A: destaque | Comparar propostas!B22 | Menor custo total, mas não cabe | Menor custo total, mas não cabe | OK |
| Proposta B: custo total | Comparar propostas!C16 | 500 | 500 | OK |
| Proposta B: diferença | Comparar propostas!C17 | -400 | -400 | OK |
| Proposta B: falta no ato | Comparar propostas!C19 | 0 | 0 | OK |
| Proposta B: passa da sobra | Comparar propostas!C20 | 50 | 50 | OK |
| Proposta B: cabe | Comparar propostas!C21 | Não cabe: o mês já está negativo | Não cabe: o mês já está negativo | OK |
| Proposta B: destaque | Comparar propostas!C22 | (vazio) | (vazio) | OK |

### CT-06
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Sobra | Meu mês!B37 | 0 | 0 | OK |
| Sobra livre | Meu mês!B39 | 0 | 0 | OK |
| Mensagem 8 | Meu mês!B40 | As contas informadas usam toda a renda. Nestas contas, não há espaço para parcela nova. | As contas informadas usam toda a renda. Nestas contas, não há espaço para parcela nova. | OK |
| Mensagem B29 | Minhas dívidas!B29 | Nestas contas não há dinheiro extra. A ordem mostra apenas o critério escolhido. | Nestas contas não há dinheiro extra. A ordem mostra apenas o critério escolhido. | OK |
| Proposta A: custo total | Comparar propostas!B16 | 300 | 300 | OK |
| Proposta A: diferença | Comparar propostas!B17 | -200 | -200 | OK |
| Proposta A: falta no ato | Comparar propostas!B19 | 0 | 0 | OK |
| Proposta A: passa da sobra | Comparar propostas!B20 | 0 | 0 | OK |
| Proposta A: cabe | Comparar propostas!B21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| Proposta A: destaque | Comparar propostas!B22 | Menor custo total e cabe | Menor custo total e cabe | OK |
| Proposta B: custo total | Comparar propostas!C16 | 350 | 350 | OK |
| Proposta B: diferença | Comparar propostas!C17 | -150 | -150 | OK |
| Proposta B: falta no ato | Comparar propostas!C19 | 0 | 0 | OK |
| Proposta B: passa da sobra | Comparar propostas!C20 | 35 | 35 | OK |
| Proposta B: cabe | Comparar propostas!C21 | Não cabe nas contas informadas | Não cabe nas contas informadas | OK |
| Proposta B: destaque | Comparar propostas!C22 | (vazio) | (vazio) | OK |

### CT-07
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Parcelas | Meu mês!B38 | 620 | 620 | OK |
| Sobra livre | Meu mês!B39 | -120 | -120 | OK |
| Mensagem 7 | Meu mês!B40 | As parcelas que você já paga passam da sobra. O valor negativo acima mostra quanto falta. Veja abaixo onde buscar atendimento gratuito. | As parcelas que você já paga passam da sobra. O valor negativo acima mostra quanto falta. Veja abaixo onde buscar atendimento gratuito. | OK |
| Juros, dívida 1 | Minhas dívidas!M4 | 120 | 120 | OK |
| Juros, dívida 2 | Minhas dívidas!M5 | 75 | 75 | OK |
| Disponível | Comparar propostas!B6 | 200 | 200 | OK |
| B custo total | Comparar propostas!B16 | 2280 | 2280 | OK |
| B diferença | Comparar propostas!B17 | -720 | -720 | OK |
| B falta no ato | Comparar propostas!B19 | 0 | 0 | OK |
| B passa da sobra | Comparar propostas!B20 | 0 | 0 | OK |
| B cabe | Comparar propostas!B21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| B destaque | Comparar propostas!B22 | Preencha outra proposta para comparar | Preencha outra proposta para comparar | OK |
| Manter as parcelas | Comparar propostas!B24 | 3840 | 3840 | OK |

### CT-08
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Proposta A: custo total | Comparar propostas!B16 | 719,7 | 719,7 | OK |
| Proposta A: diferença | Comparar propostas!B17 | -1680,3 | -1680,3 | OK |
| Proposta A: falta no ato | Comparar propostas!B19 | 0 | 0 | OK |
| Proposta A: passa da sobra | Comparar propostas!B20 | 0 | 0 | OK |
| Proposta A: cabe | Comparar propostas!B21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| Proposta A: destaque | Comparar propostas!B22 | Menor custo total e cabe | Menor custo total e cabe | OK |
| Proposta B: custo total | Comparar propostas!C16 | 719,7 | 719,7 | OK |
| Proposta B: diferença | Comparar propostas!C17 | -1680,3 | -1680,3 | OK |
| Proposta B: falta no ato | Comparar propostas!C19 | 0 | 0 | OK |
| Proposta B: passa da sobra | Comparar propostas!C20 | 0 | 0 | OK |
| Proposta B: cabe | Comparar propostas!C21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| Proposta B: destaque | Comparar propostas!C22 | Menor custo total e cabe | Menor custo total e cabe | OK |
| Proposta C: custo total | Comparar propostas!D16 | 719,73 | 719,73 | OK |
| Proposta C: diferença | Comparar propostas!D17 | -1680,27 | -1680,27 | OK |
| Proposta C: falta no ato | Comparar propostas!D19 | 0 | 0 | OK |
| Proposta C: passa da sobra | Comparar propostas!D20 | 0,01 | 0,01 | OK |
| Proposta C: cabe | Comparar propostas!D21 | Não cabe nas contas informadas | Não cabe nas contas informadas | OK |
| Proposta C: destaque | Comparar propostas!D22 | (vazio) | (vazio) | OK |

### CT-09
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Arquivo em branco sem erro |  | sim | 0 | OK |
| Mensagem 2 | Meu mês!B40 | Preencha sua renda. Se não teve renda, digite 0. | Preencha sua renda. Se não teve renda, digite 0. | OK |
| B29 em branco | Minhas dívidas!B29 | Liste sua primeira dívida. | Liste sua primeira dívida. | OK |
| B8 em branco | Comparar propostas!B8 | Escolha o número da dívida. | Escolha o número da dívida. | OK |
| C2 em branco | Acompanhamento!C2 | Digite uma data do mês, como 01/01/2027. | Digite uma data do mês, como 01/01/2027. | OK |
| B36 vazio | Meu mês!B36 | (vazio) | (vazio) | OK |
| B37 vazio | Meu mês!B37 | (vazio) | (vazio) | OK |
| B39 vazio | Meu mês!B39 | (vazio) | (vazio) | OK |
| B38 mostra 0 | Meu mês!B38 | 0 | 0 | OK |
| Mensagem 3 | Meu mês!B40 | Preencha os gastos essenciais. Sem eles, a sobra não pode ser calculada. | Preencha os gastos essenciais. Sem eles, a sobra não pode ser calculada. | OK |
| Renda 0, aluguel 500 | Meu mês!B36 | 500 | 500 | OK |
| 6 parcelas sem valor | Comparar propostas!C15 | Incompleta | Incompleta | OK |
| Custo vazio | Comparar propostas!C16 | (vazio) | (vazio) | OK |
| Pagando sem parcela: sobra livre vazia | Meu mês!B39 | (vazio) | (vazio) | OK |
| Mensagem 6 | Meu mês!B40 | Há dívida marcada como Pagando sem valor de parcela, ou com valor em texto. Complete com número para ver a sobra livre. | Há dívida marcada como Pagando sem valor de parcela, ou com valor em texto. Complete com número para ver a sobra livre. | OK |
| Custo aparece | Comparar propostas!B16 | 400 | 400 | OK |
| Cabe | Comparar propostas!B21 | Falta completar os dados | Falta completar os dados | OK |
| Mensagem B8 sem sobra | Comparar propostas!B8 | Complete Meu mês e as parcelas em Minhas dívidas para saber se cabe. O custo total já pode ser comparado. | Complete Meu mês e as parcelas em Minhas dívidas para saber se cabe. O custo total já pode ser comparado. | OK |
| Mensagem B8 com proposta incompleta | Comparar propostas!B8 | Complete o valor no ato ou o número e o valor das parcelas. Digite só números. | Complete o valor no ato ou o número e o valor das parcelas. Digite só números. | OK |
| Mensagem B8 em dívida vazia | Comparar propostas!B8 | Esta dívida está incompleta ou quitada. Confira Minhas dívidas. | Esta dívida está incompleta ou quitada. Confira Minhas dívidas. | OK |

### CT-10
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Juros do mês | Minhas dívidas!M4 | 288 | 288 | OK |
| Aviso 9 | Minhas dívidas!O4 | A parcela é menor que os juros estimados do mês. O saldo pode crescer. | A parcela é menor que os juros estimados do mês. O saldo pode crescer. | OK |
| Origem | Minhas dívidas!L4 | Não sei | Não sei | OK |
| Aviso 12 | Minhas dívidas!O4 | Não foi possível estimar os juros. Confira se o saldo é o valor para quitar hoje. | Não foi possível estimar os juros. Confira se o saldo é o valor para quitar hoje. | OK |
| Juros vazio | Minhas dívidas!M4 | (vazio) | (vazio) | OK |
| Aviso 13 | Minhas dívidas!O4 | Sem taxa informada. Peça ao credor os juros por mês. | Sem taxa informada. Peça ao credor os juros por mês. | OK |

### CT-11
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Só 160,10: falta em janeiro | Acompanhamento!G6 | 100 | 100 | OK |
| Nome no registro | Acompanhamento!C29 | Crediário | Crediário | OK |
| Pago, janeiro | Acompanhamento!F6 | 260,1 | 260,1 | OK |
| Falta, janeiro | Acompanhamento!G6 | 0 | 0 | OK |
| Pago, fevereiro | Acompanhamento!F6 | 260,1 | 260,1 | OK |
| Falta, fevereiro | Acompanhamento!G6 | 0 | 0 | OK |
| Pago, março | Acompanhamento!F6 | 0 | 0 | OK |
| Falta, março | Acompanhamento!G6 | 260,1 | 260,1 | OK |
| Pago, janeiro, dia 31 | Acompanhamento!F6 | 260,1 | 260,1 | OK |
| Falta, janeiro, dia 31 | Acompanhamento!G6 | 0 | 0 | OK |
| Total registrado | Acompanhamento!H6 | 520,2 | 520,2 | OK |

### CT-12
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Maior juro | Minhas dívidas!N4:N5 | 1,2 | 1,2 | OK |
| Menor saldo | Minhas dívidas!N4:N5 | 1,2 | 1,2 | OK |

### CT-13
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Maior juro | Minhas dívidas!N4:N5 | 1,2 | 1,2 | OK |
| Menor saldo | Minhas dívidas!N4:N5 | 2,1 | 2,1 | OK |

### CT-14
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Digitado 12%: gravado | Minhas dívidas!J4 | 0,12 | 0,12 | OK |
| Digitado 12%: aparece na tela | Minhas dívidas!J4 | 0,12% | 0,12% | OK |
| Juros do mês | Minhas dívidas!M4 | 2,88 | 2,88 | OK |
| Aviso 7 | Minhas dívidas!O4 | Confira a taxa. Digite só o número, sem %: 3,5 para 3,5% ao mês. | Confira a taxa. Digite só o número, sem %: 3,5 para 3,5% ao mês. | OK |
| Posições com 12% | Minhas dívidas!N4:N8 | 3,2,1,5,4 | 3,2,1,5,4 | OK |
| Digitado 12 | Minhas dívidas!J4 | 12 | 12 | OK |
| Juros do mês | Minhas dívidas!M4 | 288 | 288 | OK |
| Aviso 7 some | Minhas dívidas!O4 | (vazio) | (vazio) | OK |
| Posições com 12 | Minhas dívidas!N4:N8 | 2,3,1,5,4 | 2,3,1,5,4 | OK |
| 0,12 mantido | Minhas dívidas!J4 | 0,12 | 0,12 | OK |
| Aviso 7 com 0,12 | Minhas dívidas!O4 | Confira a taxa. Digite só o número, sem %: 3,5 para 3,5% ao mês. | Confira a taxa. Digite só o número, sem %: 3,5 para 3,5% ao mês. | OK |
| Sem aviso 7 com 0 | Minhas dívidas!O4 | (vazio) | (vazio) | OK |
| Sem aviso 7 com 0,3 | Minhas dívidas!O4 | (vazio) | (vazio) | OK |
| Coluna J não é formato de porcentagem |  | F2 | F2 | OK |

### CT-15
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| B36 vazio | Meu mês!B36 | (vazio) | (vazio) | OK |
| B37 vazio | Meu mês!B37 | (vazio) | (vazio) | OK |
| B39 vazio | Meu mês!B39 | (vazio) | (vazio) | OK |
| B38 | Meu mês!B38 | 260,1 | 260,1 | OK |
| Mensagem 2 | Meu mês!B40 | Preencha sua renda. Se não teve renda, digite 0. | Preencha sua renda. Se não teve renda, digite 0. | OK |
| Posições | Minhas dívidas!N4:N8 | 2,3,1,5,4 | 2,3,1,5,4 | OK |
| B29 | Minhas dívidas!B29 | Há dívida sem taxa. A ordem pode mudar quando você informar os juros. | Há dívida sem taxa. A ordem pode mudar quando você informar os juros. | OK |

### CT-16
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Disponível | Comparar propostas!B6 | -150 | -150 | OK |
| Cabe | Comparar propostas!B21 | Não cabe: o mês já está negativo | Não cabe: o mês já está negativo | OK |
| Mensagem B8 | Comparar propostas!B8 | O mês fica negativo mesmo sem contar a parcela atual desta dívida. Nestas contas, não há espaço para parcela. Veja o atendimento gratuito em Meu mês. | O mês fica negativo mesmo sem contar a parcela atual desta dívida. Nestas contas, não há espaço para parcela. Veja o atendimento gratuito em Meu mês. | OK |

### CT-17
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Falta para o essencial | Meu mês!B36 | 0 | 0 | OK |
| Sobra | Meu mês!B37 | -50 | -50 | OK |
| Parcelas | Meu mês!B38 | 0 | 0 | OK |
| Sobra livre | Meu mês!B39 | -50 | -50 | OK |
| Mensagem 5 | Meu mês!B40 | Os gastos somados ao valor para imprevistos passam da renda. Confira os valores. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito. | Os gastos somados ao valor para imprevistos passam da renda. Confira os valores. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito. | OK |

### CT-18
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Data em texto: aviso | Acompanhamento!F29 | Complete data, número e valor. | Complete data, número e valor. | OK |
| Data em texto: não entra no mês | Acompanhamento!F6 | 100 | 100 | OK |
| Data em texto: entra no total | Acompanhamento!H6 | 520,2 | 520,2 | OK |
| Mês em texto: F | Acompanhamento!F6 | (vazio) | (vazio) | OK |
| Mês em texto: G | Acompanhamento!G6 | (vazio) | (vazio) | OK |
| Mês em texto: mensagem | Acompanhamento!C2 | Digite uma data do mês, como 01/01/2027. | Digite uma data do mês, como 01/01/2027. | OK |
| Nenhum erro |  | sim | 0 | OK |
| Aluguel em texto: B36 vazio | Meu mês!B36 | (vazio) | (vazio) | OK |
| Aluguel em texto: B37 vazio | Meu mês!B37 | (vazio) | (vazio) | OK |
| Aluguel em texto: B39 vazio | Meu mês!B39 | (vazio) | (vazio) | OK |
| Mensagem 1 | Meu mês!B40 | Há valor digitado como texto. Digite só números. | Há valor digitado como texto. Digite só números. | OK |
| Parcela em texto: B38 | Meu mês!B38 | (vazio) | (vazio) | OK |
| Parcela em texto: B39 | Meu mês!B39 | (vazio) | (vazio) | OK |
| Mensagem 6 | Meu mês!B40 | Há dívida marcada como Pagando sem valor de parcela, ou com valor em texto. Complete com número para ver a sobra livre. | Há dívida marcada como Pagando sem valor de parcela, ou com valor em texto. Complete com número para ver a sobra livre. | OK |
| Aviso 6 | Minhas dívidas!O5 | Informe a parcela para calcular a sobra livre. | Informe a parcela para calcular a sobra livre. | OK |
| Entrada em texto | Comparar propostas!C15 | Incompleta | Incompleta | OK |
| Entrada em texto: custo | Comparar propostas!C16 | (vazio) | (vazio) | OK |

### B7
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Guardado 5.000 muda o cabe de A | Comparar propostas!B21 | Cabe nas contas informadas | Cabe nas contas informadas | OK |
| e mantém o custo de A | Comparar propostas!B16 | 1200 | 1200 | OK |
| e mantém o custo de C | Comparar propostas!D16 | 1815 | 1815 | OK |

### CT-01 a 08
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Nenhuma célula com erro |  | sim | 0 | OK |

### Avisos
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| aviso 1 | Minhas dívidas!O4 | Escreva o nome do credor. | Escreva o nome do credor. | OK |
| aviso 3 | Minhas dívidas!O4 | Quitada: fora da ordem. | Quitada: fora da ordem. | OK |
| aviso 4 | Minhas dívidas!O4 | Informe o saldo para quitar hoje. | Informe o saldo para quitar hoje. | OK |
| aviso 5 | Minhas dívidas!O4 | Escolha a situação. | Escolha a situação. | OK |
| aviso 6 | Minhas dívidas!O4 | Informe a parcela para calcular a sobra livre. | Informe a parcela para calcular a sobra livre. | OK |
| aviso 8 | Minhas dívidas!O4 | Confira se a taxa é por mês, e não por ano. | Confira se a taxa é por mês, e não por ano. | OK |
| aviso 10 | Minhas dívidas!O4 | Há bem em garantia ou serviço essencial. Confira o contrato e as consequências do atraso. | Há bem em garantia ou serviço essencial. Confira o contrato e as consequências do atraso. | OK |
| aviso 11 | Minhas dívidas!O4 | Confira no contrato se há bem em garantia. | Confira no contrato se há bem em garantia. | OK |
| aviso 2, linha vazia | Minhas dívidas!O10 | (vazio) | (vazio) | OK |
| aviso 14 | Minhas dívidas!O5 | Taxa estimada. Confira no contrato. | Taxa estimada. Confira no contrato. | OK |

### Linhas parciais
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Nenhum erro com cada campo sozinho e as 20 escolhas |  | sim | 0 | OK |
| Nenhuma vira dívida ativa | Minhas dívidas!B27 | 0 | 0 | OK |

### Colagem inválida
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Texto no nº da dívida não gera erro |  | sim | 0 | OK |

### Limites
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Total com 20 dívidas | Minhas dívidas!B26 | 7600 | 7600 | OK |
| 20 dívidas ativas | Minhas dívidas!B27 | 20 | 20 | OK |
| Ordem de 20 dívidas, Maior juro primeiro | Minhas dívidas!N4:N23 | 1,15,13,20,14,2,17,10,4,19,8,5,11,6,9,18,16,3,7,12 | 1,15,13,20,14,2,17,10,4,19,8,5,11,6,9,18,16,3,7,12 | OK |
| Ordem de 20 dívidas, Menor saldo primeiro | Minhas dívidas!N4:N23 | 3,12,18,15,11,1,14,8,4,9,10,5,16,6,20,19,13,2,7,17 | 3,12,18,15,11,1,14,8,4,9,10,5,16,6,20,19,13,2,7,17 | OK |
| 20ª dívida entra nas parcelas | Meu mês!B38 | 77 | 77 | OK |
| 20ª na comparação | Comparar propostas!B4 | Vigésima | Vigésima | OK |
| 240º pagamento entra no mês | Acompanhamento!F24 | 1,5 | 1,5 | OK |
| 240º pagamento entra no total | Acompanhamento!H25 | 360 | 360 | OK |
| Aviso de registro cheio | Acompanhamento!B26 | O registro está quase cheio. Salve uma cópia para continuar. | O registro está quase cheio. Salve uma cópia para continuar. | OK |
| Sem aviso com 229 pagamentos | Acompanhamento!B26 | (vazio) | (vazio) | OK |
| Nenhum erro no limite |  | sim | 0 | OK |

### Textos
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Comparar propostas!B26 |  | sim | A primeira parcela vence no mês seguinte ao pagamento do ato. Se as duas caem no mesmo mês, some a parcela ao valor no ato só para testar se cabe; nesse teste, o custo total fica maior que o real. | OK |
| Comparar propostas!B27 |  | sim | O custo total soma os valores. Ele não mede o efeito do prazo sobre o valor do dinheiro. | OK |
| Comparar propostas!B28 |  | sim | Para guardar esta comparação ou analisar outra dívida, duplique esta aba. O guia rápido mostra como. | OK |
| Comparar propostas!B29 |  | sim | Atualize em Minhas dívidas o saldo informado pelo credor, a parcela, a quantidade e a situação. | OK |
| Acompanhamento!A3 |  | sim | Registrar pagamento não reduz o saldo sozinho, porque juros e tarifas podem mudar o valor. Peça o saldo atual ao credor e atualize Minhas dívidas. Atualize também as parcelas restantes. Não use de novo o número de uma dívida quitada que já tenha pagamentos. | OK |
| Meu mês!A48 |  | sim | Desconfie de quem pede pagamento adiantado para liberar crédito ou acordo. | OK |
| Minhas dívidas!E2 |  | sim | A ordem compara para onde iria um dinheiro extra, depois do essencial e das parcelas em dia. Não é orientação para deixar de pagar as outras. Você escolhe o critério. | OK |
| Minhas dívidas!B43 |  | sim | As colunas Cálculo interno, à direita, são usadas pela planilha. Não digite nelas. | OK |
| Comece aqui!A2 |  | sim | Cabe no Mês | OK |
| Sem células unidas nas áreas de dados |  | sim | 0 | OK |

### Contador de erros
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Detecta um erro posto de propósito |  | sim | 1 | OK |

### Duplicar aba
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Cópia calcula a dívida 2 | Comparar propostas (2)!B6 | 500 | 500 | OK |
| Custo na cópia | Comparar propostas (2)!B16 | 480 | 480 | OK |
| Original não muda | Comparar propostas!B16 | 1200 | 1200 | OK |
| Original segue na dívida 1 | Comparar propostas!B4 | Cartão | Cartão | OK |
| Cópia continua protegida |  | sim | Comparar propostas (2) | OK |

### Proteção
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Todas as abas protegidas |  | sim | 0 | OK |
| Toda fórmula bloqueada |  | sim | 0 | OK |
| Recusa escrever em Meu mês!B39 |  | sim | sim | OK |
| Recusa escrever em Minhas dívidas!N4 |  | sim | sim | OK |
| Recusa escrever em Comparar propostas!B16 |  | sim | sim | OK |
| Recusa escrever em Acompanhamento!H5 |  | sim | sim | OK |
| Desprotege sem senha |  | sim | sim | OK |

### Validação
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| Meu mês!B5 = -1: rejeita |  | sim | não | OK |
| Meu mês!B5 = abc: rejeita |  | sim | não | OK |
| Meu mês!B5 = 10.5: aceita |  | sim | sim | OK |
| Minhas dívidas!D2 = Outra: rejeita |  | sim | não | OK |
| Minhas dívidas!D2 = Menor saldo primeiro: aceita |  | sim | sim | OK |
| Minhas dívidas!C4 = Carro: rejeita |  | sim | não | OK |
| Minhas dívidas!C4 = Consignado: aceita |  | sim | sim | OK |
| Minhas dívidas!E4 = Pago: rejeita |  | sim | não | OK |
| Minhas dívidas!E4 = Quitada: aceita |  | sim | sim | OK |
| Minhas dívidas!G4 = 0: rejeita |  | sim | não | OK |
| Minhas dívidas!G4 = 421: rejeita |  | sim | não | OK |
| Minhas dívidas!G4 = 2.5: rejeita |  | sim | não | OK |
| Minhas dívidas!G4 = 420: aceita |  | sim | sim | OK |
| Minhas dívidas!H4 = 32: rejeita |  | sim | não | OK |
| Minhas dívidas!H4 = 31: aceita |  | sim | sim | OK |
| Minhas dívidas!I4 = Talvez: rejeita |  | sim | não | OK |
| Minhas dívidas!I4 = Não sei: aceita |  | sim | sim | OK |
| Minhas dívidas!J4 = 101: rejeita |  | sim | não | OK |
| Minhas dívidas!J4 = 3.5: aceita |  | sim | sim | OK |
| Comparar propostas!B3 = 21: rejeita |  | sim | não | OK |
| Comparar propostas!B3 = 20: aceita |  | sim | sim | OK |
| Comparar propostas!D13 = 1.5: rejeita |  | sim | não | OK |
| Comparar propostas!D14 = x: rejeita |  | sim | não | OK |
| Acompanhamento!B2 = janeiro: rejeita |  | sim | não | OK |
| Acompanhamento!B2 = 46388: aceita |  | sim | sim | OK |
| Acompanhamento!A268 = 05/2027x: rejeita |  | sim | não | OK |
| Acompanhamento!B268 = 21: rejeita |  | sim | não | OK |
| Acompanhamento!B268 = 20: aceita |  | sim | sim | OK |
| Acompanhamento!D268 = -5: rejeita |  | sim | não | OK |

### Digitação
| Item | Célula | Esperado | Obtido | |
|---|---|---|---|---|
| 1.234,56 | Meu mês!B6 | 1234,56 | 1234,56 | OK |
| 05/01/2027 é 5 de janeiro | Acompanhamento!A40 | 46392 | 46392 | OK |

## 7. Arquivos testados (SHA-256)
- `planilha-dividas.xlsx`: `03d4b8016b8c6c42988655c092c149ae2c89f16009215105cc8e5338c1bf72bc`
- `planilha-dividas-exemplo.xlsx`: `2959e297759a05aac3d3b8527f29bb4fcef7f4f294b3adcf7823930225777ba2`
- `guia-rapido.pdf`: `de2614a7e2d7d11144a223ac7510638ec7770c4c28b35692b530658c960ccda9`

Refazer: `fonte/gerar.ps1 -Modo branco` e `-Modo exemplo`, `fonte/gerar_guia.ps1` e `fonte/testar.ps1 -Parte 1` a `4`. Nome, subtítulo, atendimento e versão ficam em `fonte/config.json`.
