# Product Brief
- Produto: PRODUTO_003_planilha-dividas · Fase: F03 · Tarefa: T-0040
- Autor: Gerente de Produto · Data: 23/12/2026 · Versão: v2

> As escolhas de escopo são decisão de produto. Compatibilidade e demanda são **[HIPÓTESE]** até haver teste ou venda. N/D = sem dado.

## Alterações da v2
Correções do parecer da 1ª rodada (T-0040). O escopo não mudou.

| Pendência | O que mudou | Teste |
|---|---|---|
| 1 | Taxa desconhecida não empata mais com taxa 0 (6.2, colunas S e T) | CT-13 |
| 2 | Aviso para taxa digitada com "%"; o valor não é trocado (6.4, aviso 7) | CT-14 |
| 3 | Renda vazia não é tratada como falta para o essencial (6.3 e 6.5) | CT-15 |
| 4 | Nova mensagem quando o mês fica negativo (7.2) | CT-16 |
| 5 | Mensagem cita o valor para imprevistos (seção 5, mensagem 5) | CT-17 |
| 6 | CT-09 corrigido: B38 mostra 0,00 sem dívidas | CT-09 |
| 7 | Nome da função corrigido para ÉNÚM | — |
| 8 e 9 | Números e datas em texto são barrados ou avisados | CT-18 |
| 10 | Avisos 8 e 9 exigem número; o Produtor entrega as fórmulas das mensagens para revisão | CT-10 |

As mensagens de Meu mês e os avisos de Minhas dívidas foram renumerados.

## 1. Resumo
**Nome de trabalho:** Planilha para organizar dívidas e planejar pagamentos (nome final: decisão do humano).

**Promessa:** "Liste suas dívidas, veja quanto sobra no mês e compare propostas de acordo com as contas que você informar."

**O que ela não faz:** não recomenda aceitar ou recusar. Mostra as contas, e a pessoa decide.

**Público [HIPÓTESE]:** adulto com duas ou mais dívidas, que recebeu ou espera uma proposta, usa o celular e pode não saber os juros. Pode sentir vergonha: o texto não culpa, não assusta e não presume.

**Problema:** a pessoa vê o valor da parcela, mas não o custo total nem se ele cabe junto com as outras contas.

**Diferencial:** sobra do mês, propostas e pagamentos no mesmo arquivo. Comparar propostas já existe de graça, e uma rival paga também simula. Nunca usar "única" nem "a primeira".

**Preço:** R$ 29,90 sem cupom; R$ 19,90 com cupom de cadastro (D-016). O arquivo é o mesmo nos dois preços.

## 2. Entregas
| Entrega | Formato | Para que serve |
|---|---|---|
| Planilha em branco | `.xlsx`, 5 abas, sem macros | Uso da pessoa |
| Planilha de exemplo | `.xlsx`, mesma versão, com os dados de CT-01 a CT-03 | Ver o resultado antes de preencher |
| Guia rápido | PDF de até 4 páginas | Abrir, preencher e entender os avisos |

O exemplo fica em arquivo separado para ninguém precisar apagar dados fictícios. Escrever "Exemplo fictício" no topo de cada aba dele.

**Corte de escopo:** a pesquisa sugeriu 6 abas. A ordem de pagamento virou uma coluna de "Minhas dívidas", o que evita repetir a lista e reduz fórmulas.

## 3. Regras de construção
1. **Fórmulas:** abaixo estão em português, com `;`. Se o arquivo for gerado por código, gravar os nomes em inglês e com `,`, como o formato `.xlsx` exige (exemplo: ÉNÚM = `ISNUMBER`).
2. **Funções permitidas:** SE, E, OU, N, ÉNÚM, SEERRO, SOMA, SOMASE, SOMASES, SOMARPRODUTO, CONT.NÚM, CONT.VALORES, ARRED, MÁXIMO, MÍNIMO, ÍNDICE, TAXA, DATA, ANO, MÊS, DATAM.
3. **Não usar:** macros, PROCX, FILTRO, CLASSIFICAR, LET, MÍNIMOSES, TEXTO, matrizes dinâmicas, tabelas estruturadas ou conexões. TEXTO fica fora porque o formato de número varia com o idioma: valores aparecem em célula própria, não dentro da frase.
4. **Dinheiro:** formato R$ com 2 casas. Arredondar só onde a fórmula indica.
5. **Campo vazio é diferente de zero.** Taxa vazia = "não sei"; taxa 0 = sem juros.
6. **Proteção:** bloquear só as células de fórmula, sem senha. Se a proteção impedir o uso no celular, retirá-la e manter a cor e o rótulo "não digite aqui".
7. **Células auxiliares:** manter visíveis, à direita ou abaixo, com o rótulo "Cálculo interno".
8. **Nenhum erro técnico visível** (`#N/D`, `#VALOR!`, `#DIV/0!`).
9. **Validação de entrada:** dinheiro ≥ 0; quantidade de parcelas inteira de 1 a 420; dia inteiro de 1 a 31; juros de 0 a 100; datas válidas; listas só com as opções indicadas. Configurar para **rejeitar** a entrada inválida, inclusive texto. A validação não cobre valores colados: por isso as fórmulas também tratam número em texto.

## 4. Aba 1: Comece aqui
Só texto, sem fórmula:
1. "Preencha **Meu mês**." 2. "Liste o que deve em **Minhas dívidas**." 3. "Recebeu uma proposta? Use **Comparar propostas**." 4. "Pagou? Registre em **Acompanhamento**."
- Legenda: "Fundo claro com borda: preencha. Fundo cinza: a planilha calcula."
- "Não digite CPF, senha, número de cartão ou de conta."
- "Os cálculos são estimativas feitas com os números que você digitar. O valor oficial é o do contrato ou do credor."
- "Este material é educativo e não substitui orientação jurídica, contábil ou financeira individual. Ele não negocia dívidas nem consulta cadastros."
- Quadro **"Atendimento gratuito"** da seção 9.
- Versão do arquivo e e-mail de atendimento, como texto simples.

## 5. Aba 2: Meu mês
Coluna A = descrição (editável nos itens "Outro"), B = valor mensal, C = ajuda curta.

| Linhas | Conteúdo | Tipo |
|---|---|---|
| 5 a 9 | Renda: Salário ou benefício; Trabalho extra; Pensão recebida; Outra renda 1; Outra renda 2 | R$, digitar |
| 10 | Total da renda | `=SOMA(B5:B9)` |
| 13 a 22 | Essenciais: Aluguel ou condomínio; Água, luz e gás; Alimentação; Transporte; Saúde e remédios; Educação e creche; Internet e telefone; Impostos e contas anuais; Outro essencial 1; Outro essencial 2 | R$, digitar |
| 23 | Total essencial | `=SOMA(B13:B22)` |
| 26 a 31 | Outros gastos: Lazer; Roupas; Assinaturas; Cuidados pessoais; Outro 1; Outro 2 | R$, digitar |
| 32 | Total de outros gastos | `=SOMA(B26:B31)` |
| 34 | Valor que quero deixar para imprevistos | R$, opcional; vazio vale 0 |

**Ajudas obrigatórias**
- Renda: "Use o valor que cai na conta. Se varia, use um mês mais baixo."
- Contas anuais: "Some o valor do ano e divida por 12."
- Gastos: "Não inclua aqui parcelas ou contas atrasadas que estão em Minhas dívidas. Senão, o valor é contado duas vezes. Compras do mês no cartão entram aqui; saldo antigo do cartão entra nas dívidas."

**Resultados**
| Célula | Rótulo | Regra e fórmula |
|---|---|---|
| B36 | Falta para o essencial | Vazio se faltar renda ou essencial, ou se houver valor em texto. `=SE(OU(CONT.NÚM(B5:B9)=0;CONT.NÚM(B13:B22)=0;CONT.VALORES(B5:B9;B13:B22;B26:B31;B34)>CONT.NÚM(B5:B9;B13:B22;B26:B31;B34));"";MÁXIMO(0;ARRED(B23-B10;2)))` |
| B37 | Sobra antes das dívidas | Renda − essenciais − outros − imprevistos. `=SE(B36="";"";ARRED(B10-B23-B32-N(B34);2))` |
| B38 | Parcelas que já paga | Soma das dívidas "Pagando"; vazio se alguma parcela faltar ou estiver em texto; 0,00 sem dívidas "Pagando". `=SE(SOMARPRODUTO(('Minhas dívidas'!E4:E23="Pagando")*(1-ÉNÚM('Minhas dívidas'!F4:F23)))>0;"";SOMASE('Minhas dívidas'!E4:E23;"Pagando";'Minhas dívidas'!F4:F23))` |
| B39 | **Sobra livre** | Sobra antes das dívidas − parcelas que já paga. `=SE(OU(B37="";B38="");"";ARRED(B37-B38;2))` |
| B40 | Mensagem | Primeira condição verdadeira da tabela abaixo |

| Ordem | Condição | Mensagem em B40 |
|---|---|---|
| 1 | `CONT.VALORES(B5:B9;B13:B22;B26:B31;B34)>CONT.NÚM(B5:B9;B13:B22;B26:B31;B34)` | "Há valor digitado como texto. Digite só números." |
| 2 | Nenhuma renda digitada | "Preencha sua renda. Se não teve renda, digite 0." |
| 3 | Nenhum essencial digitado | "Preencha os gastos essenciais. Sem eles, a sobra não pode ser calculada." |
| 4 | B36 > 0 | "A renda informada não cobre os gastos essenciais. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito." |
| 5 | B37 < 0 | "Os gastos somados ao valor para imprevistos passam da renda. Confira os valores. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito." |
| 6 | B38 vazio | "Há dívida marcada como Pagando sem valor de parcela, ou com valor em texto. Complete com número para ver a sobra livre." |
| 7 | B39 < 0 | "As parcelas que você já paga passam da sobra. O valor negativo acima mostra quanto falta. Veja abaixo onde buscar atendimento gratuito." |
| 8 | B39 = 0 | "As contas informadas usam toda a renda. Nestas contas, não há espaço para parcela nova." |
| 9 | B39 > 0 | "Este é o valor livre no mês, segundo o que você informou. Ele pode mudar de um mês para outro." |

Linhas 42 em diante: repetir o quadro "Atendimento gratuito".

## 6. Aba 3: Minhas dívidas
Linha 1 = título. C2 = "Como ordenar", D2 = lista **"Maior juro primeiro"** (já preenchida) ou **"Menor saldo primeiro"**. Linha 3 = cabeçalho. Linhas 4 a 23 = 20 dívidas.

### 6.1 Campos para preencher
| Col. | Campo | Tipo | Ajuda |
|---|---|---|---|
| A | Nº | 1 a 20, fixo | Não reordenar as linhas |
| B | Credor ou apelido | Texto | "Exemplo: Cartão azul" |
| C | Tipo | Lista opcional: Cartão de crédito; Cheque especial; Empréstimo; Consignado; Financiamento; Loja ou crediário; Conta de consumo; Imposto ou taxa; Pessoa conhecida; Outro | Não altera cálculos |
| D | Saldo para quitar hoje | R$ | "Peça ao credor. Não é a soma das parcelas futuras." |
| E | Situação | Lista: Pagando; Sem pagar; Quitada | "Pagando: você paga parcela todo mês." |
| F | Parcela mensal | R$ | Necessária se "Pagando". Valor variável: usar o previsto para o mês |
| G | Parcelas restantes | Inteiro, opcional | |
| H | Dia do vencimento | 1 a 31, opcional | |
| I | Bem em garantia ou serviço essencial? | Lista: Sim; Não; Não sei | "Exemplos: casa, veículo, água, luz." |
| J | Juros por mês, em % | Número, opcional | "Digite só o número, sem %: 3,5 para 3,5% ao mês. Não sabe? Deixe vazio." |

### 6.2 Cálculos (linha 4; copiar até a 23)
| Col. | Campo | Fórmula e significado |
|---|---|---|
| K | Juros usados, em % | Usa a taxa digitada; se faltar, estima quando a dívida está sendo paga em parcelas iguais. `=SE(Q4=0;"";SE(ÉNÚM(J4);J4;SE(E(E4="Pagando";N(F4)>0;N(G4)>0;ARRED(N(F4)*N(G4)-D4;2)>0);SEERRO(100*TAXA(G4;-F4;D4);"");"")))` |
| L | Origem | `=SE(Q4=0;"";SE(ÉNÚM(J4);"Informada";SE(ÉNÚM(K4);"Estimativa";"Não sei")))` |
| M | Juros estimados no mês | `=SE(ÉNÚM(K4);ARRED(D4*K4/100;2);"")` |
| N | Ordem | Regra 6.3 |
| O | Aviso | Regra 6.4 |
| Q | Interno: dívida ativa | 1 se há nome, saldo > 0 e situação "Pagando" ou "Sem pagar". `=SE(E(B4<>"";ÉNÚM(D4);N(D4)>0;OU(E4="Pagando";E4="Sem pagar"));1;0)` |
| R | Interno: grupo | `=SE(Q4=0;9;SE(I4="Sim";1;SE(E($D$2<>"Menor saldo primeiro";K4="");3;2)))` |
| S | Interno: 1º critério | Taxa desconhecida vale 1, para ficar depois da taxa 0. `=SE(Q4=0;0;SE($D$2="Menor saldo primeiro";D4;SE(K4="";1;-ARRED(K4;6))))` |
| T | Interno: 2º critério | `=SE(Q4=0;0;SE($D$2="Menor saldo primeiro";SE(K4="";1;-ARRED(K4;6));D4))` |

A estimativa supõe parcelas iguais, a próxima daqui a um mês e saldo para quitar hoje. Pode incluir tarifas e seguros embutidos. Não é a taxa do contrato.

### 6.3 Regra da ordem
1. **Primeiro grupo:** dívidas com "Sim" na coluna I.
2. **Depois, conforme D2:**
   - *Maior juro:* da maior para a menor taxa. As sem taxa ficam no fim, do menor para o maior saldo.
   - *Menor saldo:* do menor para o maior saldo, com ou sem taxa.
3. O primeiro grupo segue o mesmo critério de D2; nele, taxa desconhecida vai ao fim no critério de juros.
4. **Empate:** no critério de juros, menor saldo; no de saldo, maior taxa, com taxa desconhecida por último. Se continuar, menor nº.
5. Quitada, incompleta ou sem saldo: sem posição.
6. Se faltar dinheiro para o essencial (`N('Meu mês'!$B$36)>0`), mostrar "—" em todas as ativas. Com renda ou gastos ainda vazios, a ordem aparece.

```
N4: =SE(Q4=0;"";SE(N('Meu mês'!$B$36)>0;"—";1+SOMARPRODUTO(($Q$4:$Q$23=1)*(($R$4:$R$23<R4)+($R$4:$R$23=R4)*($S$4:$S$23<S4)+($R$4:$R$23=R4)*($S$4:$S$23=S4)*($T$4:$T$23<T4)+($R$4:$R$23=R4)*($S$4:$S$23=S4)*($T$4:$T$23=T4)*($A$4:$A$23<A4)))))
```

**Texto fixo junto de D2:** "A ordem compara para onde iria um dinheiro extra, depois do essencial e das parcelas em dia. Não é orientação para deixar de pagar as outras. Você escolhe o critério."

### 6.4 Avisos da coluna O (mostrar só o primeiro que valer)
| Ordem | Condição | Mensagem |
|---|---|---|
| 1 | B vazio e algum campo de C a J preenchido | "Escreva o nome do credor." |
| 2 | Linha toda vazia | (vazio) |
| 3 | E = Quitada | "Quitada: fora da ordem." |
| 4 | D vazio, 0 ou em texto: `N(D4)<=0` | "Informe o saldo para quitar hoje." |
| 5 | E vazio | "Escolha a situação." |
| 6 | Pagando e F vazio ou em texto | "Informe a parcela para calcular a sobra livre." |
| 7 | `E(ÉNÚM(J4);J4>0;J4<0,3)` | "Confira a taxa. Digite só o número, sem %: 3,5 para 3,5% ao mês." |
| 8 | `E(ÉNÚM(J4);J4>20)` | "Confira se a taxa é por mês, e não por ano." |
| 9 | `E(N(F4)>0;ÉNÚM(M4);N(F4)<N(M4))` | "A parcela é menor que os juros estimados do mês. O saldo pode crescer." |
| 10 | I = Sim | "Há bem em garantia ou serviço essencial. Confira o contrato e as consequências do atraso." |
| 11 | I = Não sei | "Confira no contrato se há bem em garantia." |
| 12 | L = Não sei, F e G numéricos maiores que 0 e F × G ≤ D | "Não foi possível estimar os juros. Confira se o saldo é o valor para quitar hoje." |
| 13 | L = Não sei | "Sem taxa informada. Peça ao credor os juros por mês." |
| 14 | L = Estimativa | "Taxa estimada. Confira no contrato." |

**Aviso 7:** "12%" é gravado como 0,12. A planilha avisa e **não corrige o valor sozinha**, porque 0,12% ao mês também pode ser verdadeiro; nesse caso, a pessoa confere e mantém. Taxas de 30% ou mais digitadas com "%" não acionam o aviso: a ajuda do campo e o guia cobrem esse limite.

### 6.5 Resumo abaixo da lista
- B26, total em aberto: `=SOMASE(Q4:Q23;1;D4:D23)`
- B27, dívidas ativas: `=SOMA(Q4:Q23)`
- B28, ativas sem taxa: `=SOMARPRODUTO((Q4:Q23=1)*(L4:L23="Não sei"))`
- B29, mensagem, primeira que valer:
  1. Nenhuma ativa: "Liste sua primeira dívida."
  2. `N('Meu mês'!$B$36)>0`: "A ordem não é mostrada porque a renda informada não cobre o essencial. Veja o atendimento gratuito em Meu mês."
  3. `'Meu mês'!B39` numérico e ≤ 0: "Nestas contas não há dinheiro extra. A ordem mostra apenas o critério escolhido."
  4. B28 > 0 e critério de juros: "Há dívida sem taxa. A ordem pode mudar quando você informar os juros."

## 7. Aba 4: Comparar propostas
Uma dívida por vez, com até 3 propostas nas colunas B, C e D. O guia ensina a duplicar a aba para guardar a comparação ou analisar outra dívida.

| Linha | Campo | Tipo ou fórmula |
|---|---|---|
| B3 | Nº da dívida | Lista de 1 a 20 |
| B4 | Credor | `=SE(B3="";"";ÍNDICE('Minhas dívidas'!B4:B23;B3)&"")` |
| B5 | Saldo informado | `=SE(B3="";"";SE(ÍNDICE('Minhas dívidas'!Q4:Q23;B3)=1;ÍNDICE('Minhas dívidas'!D4:D23;B3);""))` |
| B6 | Disponível por mês para este acordo | `=SE(OU(B5="";'Meu mês'!B39="");"";ARRED('Meu mês'!B39+SE(ÍNDICE('Minhas dívidas'!E4:E23;B3)="Pagando";N(ÍNDICE('Minhas dívidas'!F4:F23;B3));0);2))` |
| B7 | Dinheiro guardado que você considera usar | R$, opcional; vazio vale 0 |
| B8 | Mensagem | Tabela 7.2 |
| 10 | Cabeçalho | Proposta A, B, C |
| 11 | Valor no ato (à vista ou entrada) | R$ |
| 12 | Taxas cobradas no ato | R$, opcional |
| 13 | Número de parcelas, sem a entrada | Inteiro; vazio se à vista |
| 14 | Valor de cada parcela | R$, com boleto e tarifas |
| 15 | Forma | Calculado |
| 16 | **Custo total** | Calculado |
| 17 | Diferença para o saldo | Calculado |
| 18 | Total no ato | Calculado |
| 19 | Falta para pagar o ato | Calculado |
| 20 | Quanto a parcela passa da sobra | Calculado |
| 21 | **Cabe no mês?** | Calculado |
| 22 | Destaque | Calculado |
| 23 | Interno: custo das que cabem | Calculado |
| B24 | Total se mantiver as parcelas atuais | `=SE(B5="";"";SE(E(ÍNDICE('Minhas dívidas'!E4:E23;B3)="Pagando";N(ÍNDICE('Minhas dívidas'!F4:F23;B3))>0;N(ÍNDICE('Minhas dívidas'!G4:G23;B3))>0);ARRED(ÍNDICE('Minhas dívidas'!F4:F23;B3)*ÍNDICE('Minhas dívidas'!G4:G23;B3);2);"Não dá para calcular"))` |

### 7.1 Regras exatas
- **Disponível por mês** = sobra livre + parcela atual da dívida escolhida, se ela estiver "Pagando". O acordo substituiria essa parcela.
- **À vista:** há valor no ato e nenhuma parcela. **Parcelada:** há número e valor de parcela; a entrada é opcional. Outro caso: **Incompleta**.
- **Custo total** = valor no ato + taxas no ato + (número de parcelas × valor da parcela).
- **Diferença** = custo total − saldo informado. Negativa: paga menos que o saldo. Positiva: paga mais. Não chamar de "economia".
- **Cabe** quando as duas condições valem, com o disponível maior ou igual a zero:
  1. total no ato ≤ dinheiro guardado + disponível do mês;
  2. parcela ≤ disponível por mês.
- **Disponível negativo:** nenhuma proposta aparece como "cabe", mesmo com dinheiro guardado. O custo continua visível.
- **Suposição exibida na aba:** "A primeira parcela vence no mês seguinte ao pagamento do ato. Se as duas caem no mesmo mês, some a parcela ao valor no ato só para testar se cabe; nesse teste, o custo total fica maior que o real."
- **Juros não são necessários.** Não calcular taxa do acordo. Informar: "O custo total soma os valores. Ele não mede o efeito do prazo sobre o valor do dinheiro."

Fórmulas da coluna B; copiar para C e D:
```
B15: =SE(CONT.VALORES(B11:B14)=0;"";SE(CONT.VALORES(B11:B14)>CONT.NÚM(B11:B14);"Incompleta";SE(E(N(B13)=0;N(B14)=0;N(B11)>0);"À vista";SE(E(N(B13)>=1;N(B14)>0);"Parcelada";"Incompleta"))))
B16: =SE(OU(B15="À vista";B15="Parcelada");ARRED(N(B11)+N(B12)+N(B13)*N(B14);2);"")
B17: =SE(OU(B16="";$B$5="");"";ARRED(B16-$B$5;2))
B18: =SE(B16="";"";ARRED(N(B11)+N(B12);2))
B19: =SE(OU(B16="";$B$6="");"";MÁXIMO(0;ARRED(B18-N($B$7)-MÁXIMO(0;$B$6);2)))
B20: =SE(OU(B16="";$B$6="");"";MÁXIMO(0;ARRED(N(B14)-MÁXIMO(0;$B$6);2)))
B21: =SE(B16="";"";SE($B$6="";"Falta completar os dados";SE($B$6<0;"Não cabe: o mês já está negativo";SE(E(B19=0;B20=0);"Cabe nas contas informadas";"Não cabe nas contas informadas"))))
B22: =SE(B16="";"";SE(CONT.NÚM($B$16:$D$16)<2;"Preencha outra proposta para comparar";SE(B16=MÍNIMO($B$16:$D$16);SE($B$6="";"Menor custo total";SE(B23<>"";"Menor custo total e cabe";"Menor custo total, mas não cabe"));SE(B23="";"";SE(B23=MÍNIMO($B$23:$D$23);"Menor custo entre as que cabem";"")))))
B23: =SE(B21="Cabe nas contas informadas";B16;"")
```
Empate: todas as propostas empatadas recebem o mesmo destaque.

### 7.2 Mensagens de B8 (primeira que valer)
| Condição | Mensagem |
|---|---|
| B3 vazio | "Escolha o número da dívida." |
| B5 vazio | "Esta dívida está incompleta ou quitada. Confira Minhas dívidas." |
| B6 vazio | "Complete Meu mês e as parcelas em Minhas dívidas para saber se cabe. O custo total já pode ser comparado." |
| B6 < 0 | "O mês fica negativo mesmo sem contar a parcela atual desta dívida. Nestas contas, não há espaço para parcela. Veja o atendimento gratuito em Meu mês." |
| Alguma forma Incompleta | "Complete o valor no ato ou o número e o valor das parcelas. Digite só números." |
| Demais casos | "A planilha compara contas. A decisão é sua. Antes de fechar, peça a proposta por escrito e confirme o credor." |

**Depois do acordo:** o guia manda atualizar em "Minhas dívidas" o saldo informado pelo credor, a parcela, a quantidade e a situação.

## 8. Aba 5: Acompanhamento
**B2:** qualquer data do mês desejado. Se `CONT.NÚM($B$2)=0` (vazia ou em texto), mostrar em C2: "Digite uma data do mês, como 01/01/2027."

**Resumo:** cabeçalho na linha 4 e 20 dívidas nas linhas 5 a 24, na mesma sequência de "Minhas dívidas".

| Col. | Campo | Fórmula na linha 5 |
|---|---|---|
| A | Nº | 1 a 20 |
| B | Dívida | `='Minhas dívidas'!B4&""` |
| C | Ordem | `='Minhas dívidas'!N4` |
| D | Vence dia | `=SE('Minhas dívidas'!H4="";"";'Minhas dívidas'!H4)` |
| E | Parcela | `=SE(E('Minhas dívidas'!E4="Pagando";ÉNÚM('Minhas dívidas'!F4));'Minhas dívidas'!F4;"")` |
| F | Pago no mês | `=SE(CONT.NÚM($B$2)=0;"";SOMASES($D$29:$D$268;$B$29:$B$268;A5;$A$29:$A$268;">="&DATA(ANO($B$2);MÊS($B$2);1);$A$29:$A$268;"<"&DATAM(DATA(ANO($B$2);MÊS($B$2);1);1)))` |
| G | Falta no mês | `=SE(OU(F5="";E5="");"";MÁXIMO(0;ARRED(E5-F5;2)))` |
| H | Total registrado | `=SOMASE($B$29:$B$268;A5;$D$29:$D$268)` |

**Linha 25:** somas de E a H. **B26:** se `CONT.NÚM(D29:D268)>=230`, "O registro está quase cheio. Salve uma cópia para continuar."

**Registro:** cabeçalho na linha 28 e 240 pagamentos nas linhas 29 a 268.
- A = data; B = nº da dívida (lista de 1 a 20); C = nome, calculado; D = valor pago; E = observação opcional; F = aviso, calculado.
- C29: `=SE(B29="";"";ÍNDICE('Minhas dívidas'!$B$4:$B$23;B29)&"")`
- F29: `=SE(CONT.VALORES(A29;B29;D29)=0;"";SE(CONT.NÚM(A29;B29;D29)<3;"Complete data, número e valor.";""))`

**Regra do saldo, visível na aba:** "Registrar pagamento não reduz o saldo sozinho, porque juros e tarifas podem mudar o valor. Peça o saldo atual ao credor e atualize Minhas dívidas." Parcelas restantes também são atualizadas pela pessoa. Não reutilizar o nº de uma dívida quitada que já tenha pagamentos.

## 9. Quadro "Atendimento gratuito"
Usar este texto, sem link nem endereço de site:

> **As contas não fecham? Você pode buscar ajuda gratuita.**
> - **Procon da sua cidade ou estado:** orientação ao consumidor. Pergunte se há atendimento para superendividamento.
> - **Defensoria Pública do seu estado:** assistência jurídica gratuita, conforme as regras de atendimento.
> - **Consumidor.gov.br:** serviço público e gratuito para falar com empresas participantes.
> - **Relatório de Empréstimos e Financiamentos do Banco Central (SCR):** mostra dívidas com bancos e financeiras. Exige conta gov.br prata ou ouro com verificação em duas etapas.
>
> Desconfie de quem pede pagamento adiantado para liberar crédito ou acordo.

**Fontes [DADO OBSERVADO], 23/12/2026:** [Consumidor.gov.br](https://www.consumidor.gov.br/pages/conteudo/publico/1), "serviço público e gratuito"; [SCR](https://www.gov.br/pt-br/servicos/obter-relatorio-do-sistema-de-informacoes-de-credito-scr), "gratuito ao usuário". Procon e Defensoria: apoio visto só em resultado de busca, com exemplos de [Belo Horizonte](https://diariodocomercio.com.br/financas/procon-bh-superendividados/). A disponibilidade varia; o Revisor de Conformidade BR confere o texto final. O alerta contra pagamento adiantado é cuidado nosso.

## 10. Casos de teste
Campos não citados ficam vazios. Valores em R$. "Não" na coluna I, salvo indicação. Contas feitas à mão, com centavos exatos; situação do script na seção 16.

**CT-01, sobra positiva.** Renda 3.000,00 + 200,00. Essenciais: aluguel 900,00; água, luz e gás 250,00; alimentação 850,00; transporte 220,00; saúde 130,00; internet 100,00. Lazer 150,00. Imprevistos 100,00. Nenhuma dívida.
- Renda 3.200,00; essenciais 2.450,00; outros 150,00. Sobra: 3.200 − 2.450 − 150 − 100 = **500,00**. Falta para o essencial 0,00; parcelas 0,00; sobra livre 500,00.

**CT-02, ordem e taxa.** CT-01 mais estas dívidas:

| Nº | Credor | Saldo | Situação | Parcela × restantes | Garantia/essencial | Juros |
|---|---|---|---|---|---|---|
| 1 | Cartão | 2.400,00 | Sem pagar | — | Não | 12 |
| 2 | Crediário | 505,00 | Pagando | 260,10 × 2 | Não | vazio |
| 3 | Energia | 300,00 | Sem pagar | — | Sim | vazio |
| 4 | Loja | 800,00 | Sem pagar | — | Não | vazio |
| 5 | Pessoa conhecida | 600,00 | Sem pagar | — | Não | 0 |

- Total 4.605,00; parcelas 260,10; sobra livre 500,00 − 260,10 = **239,90**.
- Dívida 2: taxa estimada de **2,00% ao mês**. Prova: 505,00 × 1,02 − 260,10 = 255,00; 255,00 × 1,02 = 260,10. Juros do mês: 10,10.
- Dívida 1: juros do mês 2.400,00 × 12% = 288,00. Dívida 5: 0,00. Dívidas 3 e 4: vazio.
- **Maior juro, ordem de pagamento:** 3, 1, 2, 5, 4. Posições nas linhas 1 a 5: 2, 3, 1, 5, 4.
- **Menor saldo, ordem de pagamento:** 3, 2, 5, 4, 1. Posições nas linhas 1 a 5: 5, 2, 1, 4, 3.

**CT-03, três propostas para a dívida 1.** Dados do CT-02; dinheiro guardado 800,00. Disponível 239,90.

| | A: 1.200,00 à vista | B: 200,00 + 8 × 175,00 | C: taxa no ato 15,00 + 12 × 150,00 |
|---|---|---|---|
| Custo total | 1.200,00 | 1.600,00 | 1.815,00 |
| Diferença para o saldo | −1.200,00 | −800,00 | −585,00 |
| Falta no ato | 160,10 | 0,00 | 0,00 |
| Passa da sobra | 0,00 | 0,00 | 0,00 |
| Cabe? | Não | Sim | Sim |
| Destaque | Menor custo total, mas não cabe | Menor custo entre as que cabem | (vazio) |

Conta da falta em A: 1.200,00 − 800,00 − 239,90 = 160,10. B24: "Não dá para calcular".

**CT-04, acordo substitui parcela atual.** Dados do CT-02, dívida 2, dinheiro guardado vazio. Disponível: 239,90 + 260,10 = **500,00**. Manter as parcelas: 520,20.

| | A: 480,00 à vista | B: 3 × 180,00 | C: 1 × 510,00 |
|---|---|---|---|
| Custo total | 480,00 | 540,00 | 510,00 |
| Diferença | −25,00 | +35,00 | +5,00 |
| Falta no ato / passa da sobra | 0,00 / 0,00 | 0,00 / 0,00 | 0,00 / 10,00 |
| Cabe? | Sim | Sim | Não |
| Destaque | Menor custo total e cabe | (vazio) | (vazio) |

**CT-05, essencial não coberto.** Renda 1.800,00; aluguel 1.950,00. Dívida 1: saldo 900,00, Pagando, parcela 120,00. Dinheiro guardado 600,00.
- Falta para o essencial 150,00; sobra −150,00; sobra livre −270,00; ordem "—"; disponível para a dívida 1: −270,00 + 120,00 = −150,00.
- A, 400,00 à vista: custo 400,00; diferença −500,00; falta no ato 0,00. B, 10 × 50,00: custo 500,00; diferença −400,00; passa da sobra 50,00.
- As duas: "Não cabe: o mês já está negativo". A recebe "Menor custo total, mas não cabe". Mensagem 4 em Meu mês.

**CT-06, sobra zero.** Renda 2.000,00; aluguel 1.800,00; lazer 200,00. Dívida 1: saldo 500,00, Sem pagar. Guardado 300,00.
- Sobra e sobra livre 0,00.
- A, 300,00 à vista: diferença −200,00; cabe; "Menor custo total e cabe". B, 10 × 35,00: custo 350,00; diferença −150,00; passa 35,00; não cabe.

**CT-07, parcelas passam da sobra.** Meu mês do CT-01. Dívida 1: saldo 3.000,00, Pagando, 320,00 × 12, juros 4. Dívida 2: saldo 1.500,00, Pagando, 300,00, juros 5.
- Parcelas 620,00; sobra livre **−120,00**, mensagem 7. Juros do mês: 120,00 e 75,00.
- Dívida 1: disponível −120,00 + 320,00 = 200,00. Proposta A, 12 × 190,00: custo 2.280,00; diferença −720,00; cabe; "Preencha outra proposta para comparar". Manter as parcelas: 3.840,00.

**CT-08, limite e empate.** Dados do CT-02, dívida 1, guardado 500,00.
- A, 719,70 à vista, e B, 3 × 239,90: custo 719,70; diferença −1.680,30; as duas cabem e recebem "Menor custo total e cabe".
- C, 3 × 239,91: custo 719,73; diferença −1.680,27; passa 0,01; não cabe; destaque vazio.

**CT-09, dados ausentes.**
- Arquivo em branco: nenhum erro; mensagem 2 em Meu mês; "Liste sua primeira dívida."
- Renda vazia e nenhuma dívida: B36, B37 e B39 vazios; B38 mostra 0,00. Renda 0,00 com aluguel 500,00: falta para o essencial 500,00.
- Proposta com 6 parcelas e sem valor: "Incompleta" e custo vazio.
- Dívida "Pagando" sem parcela: sobra livre vazia, mas o custo das propostas aparece.

**CT-10, avisos de juros.**
- Saldo 2.400,00, Pagando, parcela 200,00, juros 12: juros do mês 288,00 e aviso 9.
- Saldo 1.200,00, Pagando, 100,00 × 10, juros vazio: "Não sei" e aviso 12.
- Saldo 1.200,00, Sem pagar, parcela 100,00, juros vazio: M vazio; o aviso 9 **não** aparece; aparece o 13.

**CT-11, pagamentos.** Dados do CT-02, dívida 2, parcela 260,10.
- Só 160,10 em 05/01/2027: em janeiro, falta 100,00.
- Somar 100,00 em 20/01/2027 e 260,10 em 05/02/2027: janeiro pago 260,10 e falta 0,00; fevereiro pago 260,10 e falta 0,00; março pago 0,00 e falta 260,10. Total registrado 520,20.

**CT-12, empate na ordem.** Duas dívidas "Sem pagar", saldo 500,00, sem taxa: a de menor nº vem antes nos dois critérios.

**CT-13, taxa 0 e taxa desconhecida no primeiro grupo.** Duas dívidas "Sem pagar", com "Sim" na coluna I: nº 1 com saldo 900,00 e juros 0; nº 2 com saldo 300,00 e juros vazio.
- Maior juro: posições 1 e 2 (a nº 1 vem antes). Menor saldo: posições 2 e 1 (a nº 2 vem antes).

**CT-14, taxa com "%".** Dados do CT-02, critério de maior juro.
- Cartão com "12%": gravado 0,12; juros do mês 2,88; aviso 7. Posições nas linhas 1 a 5: 3, 2, 1, 5, 4.
- Cartão com 12: juros do mês 288,00; aviso 7 some; posições 2, 3, 1, 5, 4.
- Cartão com 0,12, digitado de propósito: o valor é mantido e o aviso 7 aparece. Com 0 ou 0,3: sem aviso 7.

**CT-15, dívidas antes da renda.** Meu mês em branco e dívidas do CT-02, critério de maior juro.
- B36, B37 e B39 vazios; B38 mostra 260,10; mensagem 2 em Meu mês.
- A ordem aparece: 2, 3, 1, 5, 4. B29 mostra a mensagem 4 ("Há dívida sem taxa..."), e **não** "a renda informada não cobre o essencial".

**CT-16, troca por parcela menor com o mês negativo.** Dados do CT-05, só com a proposta 10 × 50,00.
- Disponível −150,00; "Não cabe: o mês já está negativo". B8: "O mês fica negativo mesmo sem contar a parcela atual desta dívida. Nestas contas, não há espaço para parcela. Veja o atendimento gratuito em Meu mês."
- Conta que impede dizer "aumentaria a falta": −270,00 + 120,00 − 50,00 = −200,00. A falta cai de 270,00 para 200,00.

**CT-17, falta causada pelo valor para imprevistos.** Renda 2.000,00; aluguel 1.950,00; imprevistos 100,00; nenhuma dívida.
- Falta para o essencial 0,00; sobra −50,00; parcelas 0,00; sobra livre −50,00. Mensagem 5: "Os gastos somados ao valor para imprevistos passam da renda. ..."

**CT-18, número ou data em texto.** Colar como texto, um item por vez:

| Base | Valor em texto | Resultado esperado |
|---|---|---|
| CT-02 | Aluguel "900,00" | B36, B37 e B39 vazios; mensagem 1 |
| CT-02 | Parcela do Crediário "260,10" | B38 e B39 vazios; mensagem 6; aviso 6 na dívida |
| CT-03 | Entrada da proposta B "200,00" | "Incompleta"; custo vazio |
| CT-11 | Mês em B2 "janeiro" | Colunas F e G vazias; mensagem em C2; nenhum erro |
| CT-11 | Data de um pagamento "05/01/2027" | "Complete data, número e valor."; não entra no mês, mas entra no total registrado |

## 11. Guia rápido em PDF
1. **Abrir:** passos para Excel no computador, Google Planilhas e celular, só para versões testadas. No Google Planilhas, conferir se a localidade do arquivo é **Brasil**: em outra, 05/01 pode virar 1º de maio e a vírgula decimal pode virar texto.
2. **Primeiros 10 minutos [HIPÓTESE]:** renda, essenciais e uma dívida.
3. **Preencher sem saber os juros** e pedir ao credor saldo, parcela, taxa e proposta por escrito. Digitar a taxa sem "%".
4. **Ler a comparação:** exemplo do CT-03, custo total, diferença e "cabe".
5. **Entender a ordem:** os dois critérios, sem dizer qual é melhor para a pessoa.
6. **Se não sobra:** quadro da seção 9.
7. **Guardar e continuar:** cópia de segurança, duplicar a comparação e atualizar o saldo.
8. **Limites, privacidade e atendimento.** Avisar que, ao usar serviço de nuvem, os dados ficam na conta da pessoa e seguem as regras desse serviço.

PDF com texto selecionável, títulos marcados, ordem de leitura correta e nenhum link clicável.

## 12. O que não entra
- Macros, senhas, conexões externas, envio de dados ou cópia compartilhada conosco.
- Qualquer link externo, inclusive Valorum, Google Planilhas, fontes e canais de ajuda, até a Kiwify confirmar por escrito.
- Promessa de quitar, reduzir dívida, limpar nome, aumentar score, parar cobrança ou economizar.
- Conselho individual, negociação, prescrição, modelos jurídicos ou orientação para parar de pagar.
- Data de quitação, projeção mês a mês, juros do acordo, investimentos e renda extra.
- Soma automática de vários acordos ao mesmo tempo. Para testar outro, a pessoa atualiza primeiro "Minhas dívidas".
- Bônus, depoimentos, urgência e comparação com "preço antigo".

**Limites:** 5 rendas, 10 essenciais, 6 outros gastos, 20 dívidas, 3 propostas por comparação e 240 pagamentos.

## 13. Acessibilidade e celular
- Letra de 12 ou mais nos dados e 14 ou mais nos títulos; contraste mínimo de 4,5:1.
- Cor sempre acompanhada de texto. Números negativos com sinal de menos.
- Sem células mescladas nas áreas de dados, sem imagem com informação e sem texto só em comentário.
- Rótulos curtos, quebra de linha ativa e linhas altas o bastante para tocar.
- "Minhas dívidas": congelar até a linha 3 e a coluna B. "Comparar propostas": congelar a coluna A. Se o congelamento ocupar mais da metade da tela, reduzir.
- Teste de celular em tela de cerca de 360 px de largura: preencher uma dívida, comparar duas propostas e registrar um pagamento sem computador.

## 14. Experiência de uso
A pessoa baixa os arquivos, abre o exemplo, copia a planilha em branco e preenche "Meu mês". O primeiro resultado é a sobra; o segundo, uma proposta comparada. Tempo real: N/D até o teste.

## 15. Critérios de aceite
- [ ] Existem os 3 arquivos da seção 2, em `04_PRODUCAO/`, com 5 abas em cada planilha.
- [ ] O Produtor entrega, no `CHECKLIST_DE_ENTREGA.md`, as fórmulas das mensagens (Meu mês B40; Minhas dívidas coluna O e B29; Comparar propostas B8), e o revisor as confere.
- [ ] CT-01 a CT-18 dão o resultado exato em Excel e Google Planilhas; taxa estimada com tolerância de 0,01 ponto percentual.
- [ ] Outro agente refaz as contas sem usar as fórmulas da planilha.
- [ ] O arquivo final foi aberto e editado em Excel no computador, Google Planilhas na web e ao menos um celular. Versões registradas em `CHECKLIST_DE_ENTREGA.md`. O que não foi testado não é anunciado.
- [ ] Listas, proteção, datas e vírgula decimal funcionam após importar no Google Planilhas.
- [ ] Nenhum erro técnico aparece com tudo vazio, linhas parciais ou limites completos.
- [ ] A 20ª dívida e o 240º pagamento entram nos totais.
- [ ] Duplicar "Comparar propostas" mantém as fórmulas.
- [ ] Mudar B7 altera "cabe", mas nunca o custo total.
- [ ] Não há macro, link, conexão nem dado pessoal, inclusive nas propriedades do arquivo.
- [ ] Mensagens iguais às deste brief, sem "aceite", "recuse", "melhor proposta" ou promessa.
- [ ] O quadro da seção 9 aparece em duas abas e no guia.
- [ ] Verificador de Realidade e Revisor de Conformidade BR aprovam.

## 16. Pendências e situação da conferência
**Contas dos casos:** script executado pela Diretoria em 23/12/2026, **11 de 11 OK** (CT-01 a CT-08 e CT-10 a CT-12, versão v1). Ele refaz as regras em código próprio; não prova as fórmulas da planilha. CT-13 a CT-18 e o item novo do CT-10 foram calculados à mão e não estão no script.

**Fórmulas:** o revisor simulou parte delas por script e testou as correções das pendências 1 e 8. As de data (pendência 9) não foram executadas. **Nenhuma foi aberta em Excel nem Google Planilhas.**

| Item | Responsável | Trava o quê |
|---|---|---|
| Testar as fórmulas no Excel 2013 desta máquina e no Google Planilhas | Produtor | Aprovação do produto |
| Testar em ao menos um celular | Produtor, com apoio do humano se faltar aparelho | Aprovação do produto |
| Confirmar links com a Kiwify | Humano | Só a inclusão de links |
| Nome final, vendedor e endereço do fornecedor | Humano | Publicação |
| Forma de contar visitantes | Diretoria | Lançamento: sem ela, a regra de parada não funciona |

## 17. Métricas de sucesso
- **Principal:** primeira venda real a pessoa desconhecida.
- **Apoio:** visitas, cadastros, compras em cada preço, reembolsos, dúvidas de uso e erros de cálculo confirmados (meta: zero).
- **Valorum:** quantidade de aceites confirmados na caixa opcional, sem condicionar o cupom.
- **Parada:** seção 7 de `02_VALIDACAO/VALIDACAO.md`. Valores atuais: N/D.
