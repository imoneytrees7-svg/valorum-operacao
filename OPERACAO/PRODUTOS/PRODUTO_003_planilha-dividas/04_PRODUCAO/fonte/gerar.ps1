# Gera planilha-dividas.xlsx e planilha-dividas-exemplo.xlsx pelo Excel (automação COM).
# Uso: powershell -File gerar.ps1 -Modo branco|exemplo
# Nome do produto, atendimento e versão: só em config.json.
param([ValidateSet('branco','exemplo')][string]$Modo='branco')
$ErrorActionPreference='Stop'
[Threading.Thread]::CurrentThread.CurrentCulture='en-US'
$aqui=Split-Path -Parent $MyInvocation.MyCommand.Path
$cfg=Get-Content "$aqui\config.json" -Raw -Encoding UTF8 | ConvertFrom-Json
$ex=($Modo -eq 'exemplo')
$nome= if($ex){'planilha-dividas-exemplo.xlsx'}else{'planilha-dividas.xlsx'}
$tmp=Join-Path $env:TEMP ("dividas_"+[guid]::NewGuid().ToString('N')+".xlsx")

function Cor($hex){ $r=[Convert]::ToInt32($hex.Substring(0,2),16);$g=[Convert]::ToInt32($hex.Substring(2,2),16);$b=[Convert]::ToInt32($hex.Substring(4,2),16); $r+256*$g+65536*$b }
$ESC=Cor '1F4E5F'; $CINZA=Cor 'E6E9EC'; $CLARO=Cor 'FFFBE8'; $BORDA=Cor '7A8791'; $TEXTO=Cor '1E2A32'; $AZUL=Cor 'E3F0F4'; $BRANCO=Cor 'FFFFFF'
# formatos na notação do Excel em português (é a que a automação interpreta neste computador)
$RS='"R$" #.##0,00;-"R$" #.##0,00'; $PCT='0,00"%"'; $DT='dd/mm/aaaa'

$x=New-Object -ComObject Excel.Application
try {
$x.Visible=$false; $x.DisplayAlerts=$false; $x.ScreenUpdating=$false; $x.SheetsInNewWorkbook=1
$wb=$x.Workbooks.Add()
$f=$wb.Styles.Item('Normal').Font; $f.Name='Calibri'; $f.Size=12
$nomes='Comece aqui','Meu mês','Minhas dívidas','Comparar propostas','Acompanhamento'
$s=@{}; $s[0]=$wb.Worksheets.Item(1); $s[0].Name=$nomes[0]
for($i=1;$i -lt 5;$i++){ $s[$i]=$wb.Worksheets.Add([Type]::Missing,$s[$i-1]); $s[$i].Name=$nomes[$i] }
$med=$wb.Worksheets.Add([Type]::Missing,$s[4]); $med.Range('A1').WrapText=$true
$ini,$mes,$div,$cmp,$aco=$s[0],$s[1],$s[2],$s[3],$s[4]

# ---------- ajudantes ----------
function Altura($texto,[double]$larg,$tam=12,$neg=$false){ # altura necessária para um texto numa largura em caracteres
  $med.Columns.Item(1).ColumnWidth=[Math]::Min(250,$larg*0.93); $c=$med.Range('A1'); $c.Font.Size=$tam; $c.Font.Bold=$neg; $c.Value2=$texto
  [void]$med.Rows.Item(1).AutoFit(); [Math]::Min(400,[double]$med.Rows.Item(1).RowHeight+8) }
function Coluna($sh,$larguras){ $i=1; foreach($l in $larguras){ $sh.Columns.Item($i).ColumnWidth=$l; $i++ } }
function Bloco($sh,$end,$linhas){ # escreve matriz de uma vez
  $n=$linhas.Count; $m=1; foreach($l in $linhas){ $m=[Math]::Max($m,@($l).Count) }
  $a=[Array]::CreateInstance([object],[int]$n,[int]$m)
  for($i=0;$i -lt $n;$i++){ $l=@($linhas[$i]); for($j=0;$j -lt $l.Count;$j++){ $v=$l[$j]; if($v -is [string]){$a[$i,$j]=[string]$v}elseif($null -ne $v){$a[$i,$j]=[double]$v} } }
  $r=$sh.Range($end).Resize($n,$m); [void][System.__ComObject].InvokeMember('Value2',[Reflection.BindingFlags]::SetProperty,$null,$r,[object[]](,$a)) }
function Solto($p){ [void][System.__ComObject].InvokeMember('FitToPagesTall',[Reflection.BindingFlags]::SetProperty,$null,$p,[object[]](,$false)) }
function Borda($r){ $r.Borders.LineStyle=1; $r.Borders.Weight=2; $r.Borders.Color=$BORDA }
$entradas=@{}; foreach($n in $nomes){$entradas[$n]=@()}
function Entrada($sh,$end,$fmt=$null){ $r=$sh.Range($end); $r.Interior.Color=$CLARO; Borda $r; if($fmt){$r.NumberFormat=$fmt}; $entradas[$sh.Name]+=$end }
function Calc($sh,$end,$fmt=$null){ $r=$sh.Range($end); $r.Interior.Color=$CINZA; Borda $r; if($fmt){$r.NumberFormat=$fmt} }
function Titulo($sh,$t){ $c=$sh.Range('A1'); $c.Value2= $(if($ex){"Exemplo fictício: $t"}else{$t}); $c.Font.Size=18; $c.Font.Bold=$true; $c.Font.Color=$ESC; $c.WrapText=$false; $sh.Rows.Item(1).RowHeight=30 }
function Cab($sh,$end){ $r=$sh.Range($end); $r.Interior.Color=$ESC; $r.Font.Color=$BRANCO; $r.Font.Bold=$true; $r.WrapText=$true; $r.VerticalAlignment=-4108; Borda $r }
function Texto($sh,$end,$t,$larg,$cor=$null){ # texto fixo, em células unidas fora das áreas de dados
  $r=$sh.Range($end); if($r.Cells.Count -gt 1){$r.Merge()}; $r.WrapText=$true; $r.VerticalAlignment=-4108; $r.HorizontalAlignment=-4131
  $r.Cells.Item(1,1).Value2=$t; $sh.Rows.Item($r.Row).RowHeight=[Math]::Max(24,(Altura $t $larg))
  if($cor){$r.Interior.Color=$cor} }
function Valida($sh,$end,$tipo,$op,$f1,$f2,$msgErro,$tit=$null,$msg=$null){
  $v=$sh.Range($end).Validation; $v.Delete()
  if($f2 -ne $null){[void]$v.Add($tipo,1,$op,$f1,$f2)}else{[void]$v.Add($tipo,1,$op,$f1)}
  $v.IgnoreBlank=$true; $v.ErrorTitle='Confira o valor'; $v.ErrorMessage=$msgErro; $v.ShowError=$true
  if($tipo -eq 3){$v.InCellDropdown=$true}
  if($msg){$v.InputTitle=$tit; $v.InputMessage=$msg; $v.ShowInput=$true} }
$eD='Digite só números, igual ou maior que zero. Exemplo: 150,00'
function Dinheiro($sh,$end,$tit=$null,$msg=$null){ Valida $sh $end 2 7 '0' $null $eD $tit $msg }
$quadro=@(
 'As contas não fecham? Você pode buscar ajuda gratuita.',
 'Procon da sua cidade ou estado: orientação ao consumidor. Pergunte se há atendimento para superendividamento.',
 'Defensoria Pública do seu estado: assistência jurídica gratuita, conforme as regras de atendimento.',
 'Consumidor.gov.br: serviço público e gratuito para falar com empresas participantes.',
 'Relatório de Empréstimos e Financiamentos do Banco Central (SCR): mostra dívidas com bancos e financeiras. Exige conta gov.br prata ou ouro com verificação em duas etapas.',
 'Desconfie de quem pede pagamento adiantado para liberar crédito ou acordo.')
foreach($sh in $s.Values){ $sh.Cells.Font.Color=$TEXTO; $sh.Cells.VerticalAlignment=-4108; $sh.Cells.Locked=$false }

# ---------- 1. Comece aqui ----------
Coluna $ini @(74)
Titulo $ini 'Comece aqui'
$L=@(
 @('t',$cfg.titulo),@('p',$cfg.subtitulo),
 @('p','Liste suas dívidas, veja quanto sobra no mês e compare propostas de acordo com as contas que você informar.'),
 @('h','Passo a passo'),
 @('p','1. Preencha Meu mês.'),@('p','2. Liste o que deve em Minhas dívidas.'),@('p','3. Recebeu uma proposta? Use Comparar propostas.'),@('p','4. Pagou? Registre em Acompanhamento.'),
 @('h','Como ler as cores'),
 @('e','Fundo claro com borda: preencha.'),@('c','Fundo cinza: a planilha calcula.'),
 @('h','Antes de preencher'),
 @('p','Não digite CPF, senha, número de cartão ou de conta.'),
 @('p','Os cálculos são estimativas feitas com os números que você digitar. O valor oficial é o do contrato ou do credor.'),
 @('p','Este material é educativo e não substitui orientação jurídica, contábil ou financeira individual. Ele não negocia dívidas nem consulta cadastros.'),
 @('h','Atendimento gratuito'))
foreach($q in $quadro){$L+=,@('q',$q)}
$L+=,@('h','Sobre este arquivo'); $L+=,@('p',"Versão $($cfg.versao), de $($cfg.data)"); $L+=,@('p',$cfg.atendimento)
Bloco $ini 'A2' @($L | % { ,@($_[1]) })
$ini.Range("A2:A$($L.Count+1)").WrapText=$true
for($i=0;$i -lt $L.Count;$i++){ $c=$ini.Range("A$($i+2)"); $k=$L[$i][0]; $tam=12;$neg=$false
  if($k -eq 't'){$tam=22;$neg=$true}
  if($k -eq 'h'){Cab $ini "A$($i+2)"; $tam=14;$neg=$true}
  if($k -eq 'e'){$c.Interior.Color=$CLARO; Borda $c}; if($k -eq 'c'){$c.Interior.Color=$CINZA; Borda $c}; if($k -eq 'q'){$c.Interior.Color=$AZUL}
  if($L[$i][1] -eq $quadro[0]){$neg=$true}
  $c.Font.Size=$tam; $c.Font.Bold=$neg
  $c.RowHeight=[Math]::Max(26,(Altura $L[$i][1] 74 $tam $neg)) }

# ---------- 2. Meu mês ----------
Coluna $mes @(25,19,46); $lm=90
Titulo $mes 'Meu mês'
Texto $mes 'A2:C2' 'Preencha os campos de fundo claro com o valor de um mês. Deixe vazio o que não se aplica. A sobra aparece no fim desta aba.' $lm
Bloco $mes 'A4' @(
 @('Renda','Valor por mês','Ajuda'),
 @('Salário ou benefício',$null,'Use o valor que cai na conta. Se varia, use um mês mais baixo.'),
 @('Trabalho extra',$null,'Se varia, use um mês mais baixo.'),@('Pensão recebida',$null,'Só o valor que você recebe no mês.'),
 @('Outra renda 1',$null,'Você pode trocar o nome ao lado.'),@('Outra renda 2',$null,'Você pode trocar o nome ao lado.'),
 @('Total da renda',$null))
Texto $mes 'A11:C11' 'Não inclua aqui parcelas ou contas atrasadas que estão em Minhas dívidas. Senão, o valor é contado duas vezes. Compras do mês no cartão entram aqui; saldo antigo do cartão entra nas dívidas.' $lm $AZUL
Bloco $mes 'A12' @(
 @('Gastos essenciais','Valor por mês','Ajuda'),
 @('Aluguel ou condomínio',$null,'Se paga os dois, some.'),@('Água, luz e gás',$null,'Some as contas do mês.'),@('Alimentação',$null,'Mercado, feira e refeições do dia a dia.'),
 @('Transporte',$null,'Passagens, combustível e aplicativos para trabalhar ou estudar.'),@('Saúde e remédios',$null,'Plano, consultas e remédios de uso constante.'),
 @('Educação e creche',$null,'Mensalidade, material e transporte escolar.'),@('Internet e telefone',$null,'Some os planos do mês.'),
 @('Impostos e contas anuais',$null,'Some o valor do ano e divida por 12.'),
 @('Outro essencial 1',$null,'Você pode trocar o nome ao lado.'),@('Outro essencial 2',$null,'Você pode trocar o nome ao lado.'),
 @('Total essencial',$null))
Bloco $mes 'A25' @(
 @('Outros gastos','Valor por mês','Ajuda'),
 @('Lazer',$null,'Passeios, bares e eventos.'),@('Roupas',$null,'Média de um mês comum.'),@('Assinaturas',$null,'Filmes, música, aplicativos e clubes.'),
 @('Cuidados pessoais',$null,'Cabelo, higiene e beleza.'),@('Outro 1',$null,'Você pode trocar o nome ao lado.'),@('Outro 2',$null,'Você pode trocar o nome ao lado.'),
 @('Total de outros gastos',$null),@($null,$null),
 @('Valor que quero deixar para imprevistos',$null,'Opcional. Vazio vale 0.'),
 @('Resultados','Valor','O que significa'),
 @('Falta para o essencial',$null,'Quanto falta na renda para cobrir os gastos essenciais.'),
 @('Sobra antes das dívidas',$null,'Renda menos essenciais, outros gastos e imprevistos.'),
 @('Parcelas que já paga',$null,'Soma das dívidas marcadas como Pagando em Minhas dívidas.'),
 @('Sobra livre',$null,'Sobra antes das dívidas menos as parcelas que já paga.'),
 @('Mensagem',$null))
$mes.Range('A4:C40').WrapText=$true
foreach($r in '5:10','13:23','26:32','34:34','36:39'){$mes.Range($r).RowHeight=36}
foreach($r in 'A4:C4','A12:C12','A25:C25','A35:C35'){Cab $mes $r; $mes.Range($r).RowHeight=28; $mes.Range($r).Font.Size=14}
Entrada $mes 'B5:B9' $RS; Entrada $mes 'B13:B22' $RS; Entrada $mes 'B26:B31' $RS; Entrada $mes 'B34' $RS
foreach($r in 'A8:A9','A21:A22','A30:A31'){Entrada $mes $r}
foreach($r in 'B5:B9','B13:B22','B26:B31','B34'){Dinheiro $mes $r}
$mes.Range('B10').Formula='=SUM(B5:B9)'; $mes.Range('B23').Formula='=SUM(B13:B22)'; $mes.Range('B32').Formula='=SUM(B26:B31)'
$tudo='COUNTA(B5:B9,B13:B22,B26:B31,B34)>COUNT(B5:B9,B13:B22,B26:B31,B34)'
$mes.Range('B36').Formula='=IF(OR(COUNT(B5:B9)=0,COUNT(B13:B22)=0,'+$tudo+'),"",MAX(0,ROUND(B23-B10,2)))'
$mes.Range('B37').Formula='=IF(B36="","",ROUND(B10-B23-B32-N(B34),2))'
$mes.Range('B38').Formula='=IF(SUMPRODUCT((''Minhas dívidas''!E4:E23="Pagando")*(1-ISNUMBER(''Minhas dívidas''!F4:F23)))>0,"",SUMIF(''Minhas dívidas''!E4:E23,"Pagando",''Minhas dívidas''!F4:F23))'
$mes.Range('B39').Formula='=IF(OR(B37="",B38=""),"",ROUND(B37-B38,2))'
$mes.Range('B40').Formula='=IF('+$tudo+',"Há valor digitado como texto. Digite só números.",IF(COUNT(B5:B9)=0,"Preencha sua renda. Se não teve renda, digite 0.",IF(COUNT(B13:B22)=0,"Preencha os gastos essenciais. Sem eles, a sobra não pode ser calculada.",IF(B36>0,"A renda informada não cobre os gastos essenciais. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito.",IF(B37<0,"Os gastos somados ao valor para imprevistos passam da renda. Confira os valores. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito.",IF(B38="","Há dívida marcada como Pagando sem valor de parcela, ou com valor em texto. Complete com número para ver a sobra livre.",IF(B39<0,"As parcelas que você já paga passam da sobra. O valor negativo acima mostra quanto falta. Veja abaixo onde buscar atendimento gratuito.",IF(B39=0,"As contas informadas usam toda a renda. Nestas contas, não há espaço para parcela nova.","Este é o valor livre no mês, segundo o que você informou. Ele pode mudar de um mês para outro."))))))))'
foreach($r in 'B10','B23','B32','B36:B39'){Calc $mes $r $RS}
foreach($r in 'A10:B10','A23:B23','A32:B32','A39:B39','A40'){$mes.Range($r).Font.Bold=$true}
$mes.Range('A39:B39').Font.Size=14
$mes.Range('B40:C40').Merge(); Calc $mes 'B40:C40'; $mes.Range('B40').HorizontalAlignment=-4131; $mes.Range('40:40').RowHeight=88
$mes.Range('A42:C42').Merge(); $mes.Range('A42').Value2='Atendimento gratuito'; Cab $mes 'A42:C42'; $mes.Range('A42').Font.Size=14; $mes.Range('A42').RowHeight=28
$i=43; foreach($q in $quadro){ Texto $mes "A${i}:C$i" $q $lm $AZUL; $i++ }; $mes.Range('A43').Font.Bold=$true

# ---------- 3. Minhas dívidas ----------
Coluna $div @(4,17,20,18,14,17,13,13,20,14,14,14,17,10,48,3,15,15,15,15)
Titulo $div 'Minhas dívidas'
$div.Range('C2').Value2='Como ordenar'; $div.Range('C2').Font.Bold=$true; $div.Range('C2').HorizontalAlignment=-4152
Entrada $div 'D2'; $div.Range('D2').Value2='Maior juro primeiro'; $div.Range('D2').WrapText=$true
Texto $div 'E2:J2' 'A ordem compara para onde iria um dinheiro extra, depois do essencial e das parcelas em dia. Não é orientação para deixar de pagar as outras. Você escolhe o critério.' 91
$div.Rows.Item(2).RowHeight=52
Bloco $div 'A3' @(,@('Nº','Credor ou apelido','Tipo','Saldo para quitar hoje','Situação','Parcela mensal','Parcelas restantes','Dia do vencimento','Bem em garantia ou serviço essencial?','Juros por mês, em %','Juros usados, em %','Origem dos juros','Juros estimados no mês','Ordem','Aviso',$null,'Cálculo interno: dívida ativa','Cálculo interno: grupo','Cálculo interno: 1º critério','Cálculo interno: 2º critério'))
Cab $div 'A3:O3'; Cab $div 'Q3:T3'; $div.Rows.Item(3).RowHeight=54; $div.Range('A3:T3').HorizontalAlignment=-4108
Bloco $div 'A4' @(1..20 | % { ,@($_) })
Calc $div 'A4:A23'; $div.Range('A4:A23').HorizontalAlignment=-4108
Entrada $div 'B4:J23'; $div.Range('B4:C23').WrapText=$true; $div.Range('I4:I23').HorizontalAlignment=-4108; $div.Range('E4:E23').HorizontalAlignment=-4108
$div.Range('D4:D23').NumberFormat=$RS; $div.Range('F4:F23').NumberFormat=$RS; $div.Range('G4:H23').NumberFormat='0'; $div.Range('J4:J23').NumberFormat=$PCT
$div.Range('K4:K23').Formula='=IF(Q4=0,"",IF(ISNUMBER(J4),J4,IF(AND(E4="Pagando",N(F4)>0,N(G4)>0,ROUND(N(F4)*N(G4)-D4,2)>0),IFERROR(100*RATE(G4,-F4,D4),""),"")))'
$div.Range('L4:L23').Formula='=IF(Q4=0,"",IF(ISNUMBER(J4),"Informada",IF(ISNUMBER(K4),"Estimativa","Não sei")))'
$div.Range('M4:M23').Formula='=IF(ISNUMBER(K4),ROUND(D4*K4/100,2),"")'
$div.Range('N4:N23').Formula='=IF(Q4=0,"",IF(N(''Meu mês''!$B$36)>0,"—",1+SUMPRODUCT(($Q$4:$Q$23=1)*(($R$4:$R$23<R4)+($R$4:$R$23=R4)*($S$4:$S$23<S4)+($R$4:$R$23=R4)*($S$4:$S$23=S4)*($T$4:$T$23<T4)+($R$4:$R$23=R4)*($S$4:$S$23=S4)*($T$4:$T$23=T4)*($A$4:$A$23<A4)))))'
$div.Range('O4:O23').Formula='=IF(AND(B4="",COUNTA(C4:J4)>0),"Escreva o nome do credor.",IF(COUNTA(B4:J4)=0,"",IF(E4="Quitada","Quitada: fora da ordem.",IF(N(D4)<=0,"Informe o saldo para quitar hoje.",IF(E4="","Escolha a situação.",IF(AND(E4="Pagando",ISNUMBER(F4)=FALSE),"Informe a parcela para calcular a sobra livre.",IF(AND(ISNUMBER(J4),N(J4)>0,N(J4)<0.3),"Confira a taxa. Digite só o número, sem %: 3,5 para 3,5% ao mês.",IF(AND(ISNUMBER(J4),N(J4)>20),"Confira se a taxa é por mês, e não por ano.",IF(AND(N(F4)>0,ISNUMBER(M4),N(F4)<N(M4)),"A parcela é menor que os juros estimados do mês. O saldo pode crescer.",IF(I4="Sim","Há bem em garantia ou serviço essencial. Confira o contrato e as consequências do atraso.",IF(I4="Não sei","Confira no contrato se há bem em garantia.",IF(AND(L4="Não sei",N(F4)>0,N(G4)>0,ROUND(N(F4)*N(G4)-N(D4),2)<=0),"Não foi possível estimar os juros. Confira se o saldo é o valor para quitar hoje.",IF(L4="Não sei","Sem taxa informada. Peça ao credor os juros por mês.",IF(L4="Estimativa","Taxa estimada. Confira no contrato.",""))))))))))))))'
$div.Range('Q4:Q23').Formula='=IF(AND(B4<>"",ISNUMBER(D4),N(D4)>0,OR(E4="Pagando",E4="Sem pagar")),1,0)'
$div.Range('R4:R23').Formula='=IF(Q4=0,9,IF(I4="Sim",1,IF(AND($D$2<>"Menor saldo primeiro",K4=""),3,2)))'
$div.Range('S4:S23').Formula='=IF(Q4=0,0,IF($D$2="Menor saldo primeiro",D4,IF(K4="",1,-ROUND(K4,6))))'
$div.Range('T4:T23').Formula='=IF(Q4=0,0,IF($D$2="Menor saldo primeiro",IF(K4="",1,-ROUND(K4,6)),D4))'
Calc $div 'K4:O23'; Calc $div 'Q4:T23'; $div.Range('K4:K23').NumberFormat=$PCT; $div.Range('M4:M23').NumberFormat=$RS; $div.Range('S4:T23').NumberFormat='0,00'
$div.Range('L4:L23').HorizontalAlignment=-4108; $div.Range('N4:N23').HorizontalAlignment=-4108; $div.Range('N4:N23').Font.Bold=$true; $div.Range('O4:O23').WrapText=$true; $div.Range('O4:O23').HorizontalAlignment=-4131
$div.Range('4:23').RowHeight=38
Valida $div 'D2' 3 1 'Maior juro primeiro,Menor saldo primeiro' $null 'Escolha uma das duas opções da lista.'
Valida $div 'C4:C23' 3 1 'Cartão de crédito,Cheque especial,Empréstimo,Consignado,Financiamento,Loja ou crediário,Conta de consumo,Imposto ou taxa,Pessoa conhecida,Outro' $null 'Escolha uma opção da lista ou deixe vazio.' 'Tipo' 'Opcional. Não altera os cálculos.'
Dinheiro $div 'D4:D23' 'Saldo para quitar hoje' 'Peça ao credor. Não é a soma das parcelas futuras.'
Valida $div 'E4:E23' 3 1 'Pagando,Sem pagar,Quitada' $null 'Escolha Pagando, Sem pagar ou Quitada.' 'Situação' 'Pagando: você paga parcela todo mês.'
Dinheiro $div 'F4:F23' 'Parcela mensal' 'Necessária se a situação for Pagando. Se o valor varia, use o previsto para o mês.'
Valida $div 'G4:G23' 1 1 '1' '420' 'Digite um número inteiro de 1 a 420.' 'Parcelas restantes' 'Opcional. Quantas ainda faltam pagar.'
Valida $div 'H4:H23' 1 1 '1' '31' 'Digite um dia de 1 a 31.' 'Dia do vencimento' 'Opcional. De 1 a 31.'
Valida $div 'I4:I23' 3 1 'Sim,Não,Não sei' $null 'Escolha Sim, Não ou Não sei.' 'Garantia ou essencial' 'Exemplos: casa, veículo, água, luz.'
Valida $div 'J4:J23' 2 1 '0' '100' 'Digite um número de 0 a 100. Exemplo: 3,5' 'Juros por mês, em %' 'Digite só o número, sem %: 3,5 para 3,5% ao mês. Não sabe? Deixe vazio.'
$div.Range('B25').Value2='Resumo'; $div.Range('B25').Font.Bold=$true; $div.Range('B25').Font.Size=14
Bloco $div 'C26' @(@('Total em aberto'),@('Dívidas ativas'),@('Dívidas ativas sem taxa'))
$div.Range('B26').Formula='=SUMIF(Q4:Q23,1,D4:D23)'; $div.Range('B27').Formula='=SUM(Q4:Q23)'; $div.Range('B28').Formula='=SUMPRODUCT((Q4:Q23=1)*(L4:L23="Não sei"))'
$div.Range('B29').Formula='=IF(B27=0,"Liste sua primeira dívida.",IF(N(''Meu mês''!$B$36)>0,"A ordem não é mostrada porque a renda informada não cobre o essencial. Veja o atendimento gratuito em Meu mês.",IF(AND(ISNUMBER(''Meu mês''!B39),N(''Meu mês''!B39)<=0),"Nestas contas não há dinheiro extra. A ordem mostra apenas o critério escolhido.",IF(AND(B28>0,D2<>"Menor saldo primeiro"),"Há dívida sem taxa. A ordem pode mudar quando você informar os juros.",""))))'
Calc $div 'B26:B28'; $div.Range('B26').NumberFormat=$RS; $div.Range('B27:B28').NumberFormat='0'; $div.Range('B26:B28').Font.Bold=$true; $div.Range('26:28').RowHeight=28
$div.Range('B29:G29').Merge(); Calc $div 'B29:G29'; $div.Range('B29').WrapText=$true; $div.Range('B29').HorizontalAlignment=-4131; $div.Range('B29').RowHeight=44
$div.Range('B31:G31').Merge(); $div.Range('B31').Value2='Ajuda para preencher'; Cab $div 'B31:G31'; $div.Range('B31').Font.Size=14; $div.Range('B31').RowHeight=28
$i=32; foreach($t in 'Nº: não reordene as linhas e não use de novo o número de uma dívida quitada que já tenha pagamentos.',
 'Credor ou apelido: escreva um nome fácil. Exemplo: Cartão azul.',
 'Tipo: opcional. Não altera os cálculos.',
 'Saldo para quitar hoje: peça ao credor. Não é a soma das parcelas futuras.',
 'Situação: Pagando quer dizer que você paga parcela todo mês.',
 'Parcela mensal: necessária se a situação for Pagando. Se o valor varia, use o previsto para o mês.',
 'Parcelas restantes e dia do vencimento: opcionais.',
 'Bem em garantia ou serviço essencial? Exemplos: casa, veículo, água, luz.',
 'Juros por mês: digite só o número, sem %: 3,5 para 3,5% ao mês. Não sabe? Deixe vazio. Se não há juros, digite 0.',
 'Estimativa de juros: supõe parcelas iguais, a próxima daqui a um mês e o saldo para quitar hoje. Pode incluir tarifas e seguros embutidos. Não é a taxa do contrato.',
 'Ordem: as dívidas com Sim em garantia ou serviço essencial vêm primeiro. Depois vale o critério escolhido em Como ordenar.',
 'As colunas Cálculo interno, à direita, são usadas pela planilha. Não digite nelas.'){ Texto $div "B${i}:G$i" $t 98; $i++ }

# ---------- 4. Comparar propostas ----------
Coluna $cmp @(21,19,19,19,46)
Titulo $cmp 'Comparar propostas'
$cmp.Range('A2').Value2='Uma dívida por vez, com até 3 propostas.'
Bloco $cmp 'A3' @(
 @('Nº da dívida',$null,$null,$null,'Escolha de 1 a 20, como em Minhas dívidas.'),
 @('Credor',$null,$null,$null,'Vem de Minhas dívidas.'),
 @('Saldo informado',$null,$null,$null,'Vem de Minhas dívidas.'),
 @('Disponível por mês para este acordo',$null,$null,$null,'Sobra livre, mais a parcela atual desta dívida se você já a paga. O acordo substituiria essa parcela.'),
 @('Dinheiro guardado que você considera usar',$null,$null,$null,'Opcional. Vazio vale 0.'),
 @('Mensagem',$null),@($null,$null),
 @('Propostas','Proposta A','Proposta B','Proposta C','Ajuda'),
 @('Valor no ato (à vista ou entrada)',$null,$null,$null,'Quanto você paga para fechar o acordo.'),
 @('Taxas cobradas no ato',$null,$null,$null,'Opcional. Só o que é cobrado junto com o valor no ato.'),
 @('Número de parcelas, sem a entrada',$null,$null,$null,'Deixe vazio se for à vista.'),
 @('Valor de cada parcela',$null,$null,$null,'Inclua boleto e tarifas.'),
 @('Forma',$null,$null,$null,'À vista, parcelada ou incompleta.'),
 @('Custo total',$null,$null,$null,'Valor no ato, taxas e todas as parcelas somadas.'),
 @('Diferença para o saldo',$null,$null,$null,'Negativa: paga menos que o saldo. Positiva: paga mais.'),
 @('Total no ato',$null,$null,$null,'Valor no ato mais taxas.'),
 @('Falta para pagar o ato',$null,$null,$null,'Quanto falta depois de usar o dinheiro guardado e o disponível do mês.'),
 @('Quanto a parcela passa da sobra',$null,$null,$null,'0,00 quer dizer que a parcela não passa do disponível por mês.'),
 @('Cabe no mês?',$null,$null,$null,'Cabe quando o ato e a parcela cabem no valor disponível.'),
 @('Destaque',$null,$null,$null,'Compara só os números preenchidos aqui.'),
 @('Cálculo interno: custo das que cabem',$null,$null,$null,'Usado pela planilha. Não digite aqui.'),
 @('Total se mantiver as parcelas atuais',$null,$null,$null,'Parcela atual vezes parcelas restantes, em Minhas dívidas.'),
 @($null,$null),
 @('Datas',$null),@('Prazo',$null),@('Outra dívida',$null),@('Depois do acordo',$null))
$cmp.Range('A3:E29').WrapText=$true; Cab $cmp 'A10:E10'; $cmp.Range('A10:E10').Font.Size=14
$cmp.Range('A3:A8').Font.Bold=$true; $cmp.Range('A11:A29').Font.Bold=$true
Entrada $cmp 'B3' '0'; Entrada $cmp 'B7' $RS; Entrada $cmp 'B11:D12' $RS; Entrada $cmp 'B13:D13' '0'; Entrada $cmp 'B14:D14' $RS
$cmp.Range('B4').Formula='=IF(B3="","",IFERROR(INDEX(''Minhas dívidas''!B4:B23,B3)&"",""))'
$cmp.Range('B5').Formula='=IF(B3="","",IFERROR(IF(INDEX(''Minhas dívidas''!Q4:Q23,B3)=1,INDEX(''Minhas dívidas''!D4:D23,B3),""),""))'
$cmp.Range('B6').Formula='=IF(OR(B5="",''Meu mês''!B39=""),"",ROUND(''Meu mês''!B39+IF(INDEX(''Minhas dívidas''!E4:E23,B3)="Pagando",N(INDEX(''Minhas dívidas''!F4:F23,B3)),0),2))'
$cmp.Range('B8').Formula='=IF(B3="","Escolha o número da dívida.",IF(B5="","Esta dívida está incompleta ou quitada. Confira Minhas dívidas.",IF(B6="","Complete Meu mês e as parcelas em Minhas dívidas para saber se cabe. O custo total já pode ser comparado.",IF(B6<0,"O mês fica negativo mesmo sem contar a parcela atual desta dívida. Nestas contas, não há espaço para parcela. Veja o atendimento gratuito em Meu mês.",IF(OR(B15="Incompleta",C15="Incompleta",D15="Incompleta"),"Complete o valor no ato ou o número e o valor das parcelas. Digite só números.","A planilha compara contas. A decisão é sua. Antes de fechar, peça a proposta por escrito e confirme o credor.")))))'
$cmp.Range('B15:D15').Formula='=IF(COUNTA(B11:B14)=0,"",IF(COUNTA(B11:B14)>COUNT(B11:B14),"Incompleta",IF(AND(N(B13)=0,N(B14)=0,N(B11)>0),"À vista",IF(AND(N(B13)>=1,N(B14)>0),"Parcelada","Incompleta"))))'
$cmp.Range('B16:D16').Formula='=IF(OR(B15="À vista",B15="Parcelada"),ROUND(N(B11)+N(B12)+N(B13)*N(B14),2),"")'
$cmp.Range('B17:D17').Formula='=IF(OR(B16="",$B$5=""),"",ROUND(B16-$B$5,2))'
$cmp.Range('B18:D18').Formula='=IF(B16="","",ROUND(N(B11)+N(B12),2))'
$cmp.Range('B19:D19').Formula='=IF(OR(B16="",$B$6=""),"",MAX(0,ROUND(B18-N($B$7)-MAX(0,$B$6),2)))'
$cmp.Range('B20:D20').Formula='=IF(OR(B16="",$B$6=""),"",MAX(0,ROUND(N(B14)-MAX(0,$B$6),2)))'
$cmp.Range('B21:D21').Formula='=IF(B16="","",IF($B$6="","Falta completar os dados",IF($B$6<0,"Não cabe: o mês já está negativo",IF(AND(B19=0,B20=0),"Cabe nas contas informadas","Não cabe nas contas informadas"))))'
$cmp.Range('B22:D22').Formula='=IF(B16="","",IF(COUNT($B$16:$D$16)<2,"Preencha outra proposta para comparar",IF(B16=MIN($B$16:$D$16),IF($B$6="","Menor custo total",IF(B23<>"","Menor custo total e cabe","Menor custo total, mas não cabe")),IF(B23="","",IF(B23=MIN($B$23:$D$23),"Menor custo entre as que cabem","")))))'
$cmp.Range('B23:D23').Formula='=IF(B21="Cabe nas contas informadas",B16,"")'
$cmp.Range('B24').Formula='=IF(B5="","",IF(AND(INDEX(''Minhas dívidas''!E4:E23,B3)="Pagando",N(INDEX(''Minhas dívidas''!F4:F23,B3))>0,N(INDEX(''Minhas dívidas''!G4:G23,B3))>0),ROUND(INDEX(''Minhas dívidas''!F4:F23,B3)*INDEX(''Minhas dívidas''!G4:G23,B3),2),"Não dá para calcular"))'
Calc $cmp 'B4'; Calc $cmp 'B5:B6' $RS; Calc $cmp 'B15:D15'; Calc $cmp 'B16:D20' $RS; Calc $cmp 'B21:D22'; Calc $cmp 'B23:D23' $RS; Calc $cmp 'B24' $RS
$cmp.Range('B3:B7').HorizontalAlignment=-4152; $cmp.Range('B11:D24').HorizontalAlignment=-4152; $cmp.Range('B10:D10').HorizontalAlignment=-4108
$cmp.Range('A16:D16').Font.Size=14; $cmp.Range('B16:D16').Font.Bold=$true; $cmp.Range('B21:D21').Font.Bold=$true
$cmp.Range('3:5').RowHeight=36; $cmp.Range('6:7').RowHeight=54; $cmp.Range('10:10').RowHeight=28; $cmp.Range('11:20').RowHeight=38; $cmp.Range('21:24').RowHeight=54
$cmp.Range('B8:D8').Merge(); Calc $cmp 'B8:D8'; $cmp.Range('B8').HorizontalAlignment=-4131; $cmp.Range('8:8').RowHeight=76
$i=26; foreach($t in 'A primeira parcela vence no mês seguinte ao pagamento do ato. Se as duas caem no mesmo mês, some a parcela ao valor no ato só para testar se cabe; nesse teste, o custo total fica maior que o real.',
 'O custo total soma os valores. Ele não mede o efeito do prazo sobre o valor do dinheiro.',
 'Para guardar esta comparação ou analisar outra dívida, duplique esta aba. O guia rápido mostra como.',
 'Atualize em Minhas dívidas o saldo informado pelo credor, a parcela, a quantidade e a situação.'){ Texto $cmp "B${i}:D$i" $t 57; $i++ }
Valida $cmp 'B3' 3 1 ((1..20) -join ',') $null 'Escolha um número de 1 a 20.'
foreach($r in 'B7','B11:D12','B14:D14'){Dinheiro $cmp $r}
Valida $cmp 'B13:D13' 1 1 '1' '420' 'Digite um número inteiro de 1 a 420, ou deixe vazio se for à vista.'
function Realce($r,$txt,$fundo,$letra){ $c=$r.FormatConditions.Add(1,3,"=""$txt"""); $c.Interior.Color=(Cor $fundo); $c.Font.Color=(Cor $letra) }
$r=$cmp.Range('B21:D21'); Realce $r 'Cabe nas contas informadas' 'DDEFE3' '14532D'; Realce $r 'Não cabe nas contas informadas' 'F9E4D4' '7A2E0B'; Realce $r 'Não cabe: o mês já está negativo' 'F9E4D4' '7A2E0B'

# ---------- 5. Acompanhamento ----------
Coluna $aco @(15,18,20,18,20,20,17,18)
Titulo $aco 'Acompanhamento'
$aco.Range('A2').Value2='Mês para ver'; $aco.Range('A2').Font.Bold=$true
Entrada $aco 'B2' $DT; $aco.Range('B2').HorizontalAlignment=-4108
$aco.Range('C2:H2').Merge(); $aco.Range('C2').Formula='=IF(COUNT($B$2)=0,"Digite uma data do mês, como 01/01/2027.","")'; $aco.Range('C2').HorizontalAlignment=-4131; $aco.Rows.Item(2).RowHeight=34
Texto $aco 'A3:H3' 'Registrar pagamento não reduz o saldo sozinho, porque juros e tarifas podem mudar o valor. Peça o saldo atual ao credor e atualize Minhas dívidas. Atualize também as parcelas restantes. Não use de novo o número de uma dívida quitada que já tenha pagamentos.' 146 $AZUL
Bloco $aco 'A4' @(,@('Nº','Dívida','Ordem','Vence dia','Parcela','Pago no mês','Falta no mês','Total registrado'))
Cab $aco 'A4:H4'; $aco.Range('A4:H4').HorizontalAlignment=-4108; $aco.Range('4:4').RowHeight=30
Bloco $aco 'A5' @(1..20 | % { ,@($_) })
$aco.Range('B5:B24').Formula='=''Minhas dívidas''!B4&""'
$aco.Range('C5:C24').Formula='=''Minhas dívidas''!N4'
$aco.Range('D5:D24').Formula='=IF(''Minhas dívidas''!H4="","",''Minhas dívidas''!H4)'
$aco.Range('E5:E24').Formula='=IF(AND(''Minhas dívidas''!E4="Pagando",ISNUMBER(''Minhas dívidas''!F4)),''Minhas dívidas''!F4,"")'
$aco.Range('F5:F24').Formula='=IF(COUNT($B$2)=0,"",SUMIFS($D$29:$D$268,$B$29:$B$268,A5,$A$29:$A$268,">="&DATE(YEAR($B$2),MONTH($B$2),1),$A$29:$A$268,"<"&EDATE(DATE(YEAR($B$2),MONTH($B$2),1),1)))'
$aco.Range('G5:G24').Formula='=IF(OR(F5="",E5=""),"",MAX(0,ROUND(E5-F5,2)))'
$aco.Range('H5:H24').Formula='=SUMIF($B$29:$B$268,A5,$D$29:$D$268)'
$aco.Range('A25').Value2='Total'; $aco.Range('E25:H25').Formula='=SUM(E5:E24)'
Calc $aco 'A5:D25'; Calc $aco 'E5:H25' $RS; $aco.Range('A25:H25').Font.Bold=$true; $aco.Range('A5:A24').HorizontalAlignment=-4108; $aco.Range('C5:D24').HorizontalAlignment=-4108; $aco.Range('B5:B24').WrapText=$true
$aco.Range('5:25').RowHeight=34
$aco.Range('A26').Value2='Aviso'; $aco.Range('A26').Font.Bold=$true
$aco.Range('B26:H26').Merge(); $aco.Range('B26').Formula='=IF(COUNT(D29:D268)>=230,"O registro está quase cheio. Salve uma cópia para continuar.","")'; $aco.Range('B26').HorizontalAlignment=-4131; $aco.Range('26:26').RowHeight=28
$aco.Range('A27').Value2='Registro de pagamentos'; $aco.Range('A27').Font.Size=14; $aco.Range('A27').Font.Bold=$true; $aco.Range('27:27').RowHeight=30
Bloco $aco 'A28' @(,@('Data','Nº da dívida','Nome da dívida','Valor pago','Observação (opcional)','Aviso'))
Cab $aco 'A28:F28'; $aco.Range('A28:F28').HorizontalAlignment=-4108; $aco.Range('28:28').RowHeight=36
Entrada $aco 'A29:B268'; Entrada $aco 'D29:E268'; $aco.Range('A29:A268').NumberFormat=$DT; $aco.Range('B29:B268').NumberFormat='0'; $aco.Range('D29:D268').NumberFormat=$RS
$aco.Range('A29:B268').HorizontalAlignment=-4108; $aco.Range('C29:C268').WrapText=$true; $aco.Range('E29:F268').WrapText=$true
$aco.Range('C29:C268').Formula='=IF(B29="","",IFERROR(INDEX(''Minhas dívidas''!$B$4:$B$23,B29)&"",""))'
$aco.Range('F29:F268').Formula='=IF(COUNTA(A29,B29,D29)=0,"",IF(COUNT(A29,B29,D29)<3,"Complete data, número e valor.",""))'
Calc $aco 'C29:C268'; Calc $aco 'F29:F268'; $aco.Range('29:268').RowHeight=36
Valida $aco 'B2' 4 1 '36526' '73050' 'Digite uma data válida, como 01/01/2027.'
Valida $aco 'A29:A268' 4 1 '36526' '73050' 'Digite uma data válida, como 05/01/2027.'
Valida $aco 'B29:B268' 3 1 ((1..20) -join ',') $null 'Escolha um número de 1 a 20.'
Dinheiro $aco 'D29:D268'

# respiro entre texto e borda
$mes.Range('C5:C10').IndentLevel=1; $mes.Range('C13:C23').IndentLevel=1; $mes.Range('C26:C39').IndentLevel=1
foreach($e in 'B5:B10','B13:B23','B26:B32','B34','B36:B39'){ $q=$mes.Range($e); $q.HorizontalAlignment=-4152; $q.IndentLevel=1 }
$mes.Range('C35').IndentLevel=0; $mes.Range('B40').IndentLevel=1
foreach($e in 'D4:D23','F4:H23','J4:K23','M4:M23','B26:B28'){ $q=$div.Range($e); $q.HorizontalAlignment=-4152; $q.IndentLevel=1 }
foreach($e in 'E2','B4:C23','O4:O23','C26:C28','B29'){ $q=$div.Range($e); $q.HorizontalAlignment=-4131; $q.IndentLevel=1 }
$cmp.Range('B3:B7').IndentLevel=1; $cmp.Range('B11:D24').IndentLevel=1; $cmp.Range('B8').IndentLevel=1
foreach($e in 'E3:E7','E11:E24','B26','B27','B28','B29'){ $q=$cmp.Range($e); $q.HorizontalAlignment=-4131; $q.IndentLevel=1 }
foreach($e in 'E5:H25','D29:D268'){ $q=$aco.Range($e); $q.HorizontalAlignment=-4152; $q.IndentLevel=1 }
foreach($e in 'C2','B5:B24','B26','C29:C268','E29:F268'){ $q=$aco.Range($e); $q.HorizontalAlignment=-4131; $q.IndentLevel=1 }

# ---------- dados fictícios (CT-01 a CT-03) ----------
if($ex){
 $mes.Range('B5').Value2=3000; $mes.Range('B6').Value2=200
 Bloco $mes 'B13' @(@(900),@(250),@(850),@(220),@(130)); $mes.Range('B19').Value2=100; $mes.Range('B26').Value2=150; $mes.Range('B34').Value2=100
 $p=$null
 Bloco $div 'B4' @(@('Cartão',$p,2400,'Sem pagar',$p,$p,$p,'Não',12),@('Crediário',$p,505,'Pagando',260.1,2,$p,'Não',$p),@('Energia',$p,300,'Sem pagar',$p,$p,$p,'Sim',$p),@('Loja',$p,800,'Sem pagar',$p,$p,$p,'Não',$p),@('Pessoa conhecida',$p,600,'Sem pagar',$p,$p,$p,'Não',0))
 $cmp.Range('B3').Value2=1; $cmp.Range('B7').Value2=800
 Bloco $cmp 'B11' @(@(1200,200,$p),@($p,$p,15),@($p,8,12),@($p,175,150))
 $aco.Range('B2').Value2=46388   # 01/01/2027, só para mostrar o mês
}

# ---------- impressão, janela, proteção ----------
[void]$med.Delete()
$pi=@{0='A2';1='B5';2='B4';3='B3';4='B2'}
for($i=0;$i -lt 5;$i++){ $sh=$s[$i]
  foreach($t in 2,-4123){ try{ $sh.UsedRange.SpecialCells($t).Locked=$true }catch{} }
  foreach($e in $entradas[$sh.Name]){ $sh.Range($e).Locked=$false }
  $ps=$sh.PageSetup; $ps.PaperSize=9; $ps.Orientation=$(if($i -in 2,4){2}else{1}); $ps.Zoom=$false; $ps.FitToPagesWide=1; if($i -in 0,3){$ps.FitToPagesTall=1}else{Solto $ps}
  $ps.LeftMargin=36;$ps.RightMargin=36;$ps.TopMargin=36;$ps.BottomMargin=36; $ps.CenterFooter='&A - página &P de &N'
  if($i -eq 2){$ps.PrintArea='A1:O43'}
  $sh.Activate(); $w=$x.ActiveWindow; $w.DisplayGridlines=$false; $w.Zoom=100; $w.ScrollRow=1; $w.ScrollColumn=1
  if($i -eq 2){$w.SplitColumn=2;$w.SplitRow=3;$w.FreezePanes=$true}; if($i -eq 3){$w.SplitColumn=1;$w.SplitRow=0;$w.FreezePanes=$true}
  [void]$sh.Range($pi[$i]).Select()
  # sem senha; permite ajustar formato, largura e altura
  $sh.Protect([Type]::Missing,$true,$true,$true,$false,$true,$true,$true) }
$ini.Activate(); $wb.RemovePersonalInformation=$true
$x.CalculateFull(); $wb.SaveAs($tmp,51); $wb.Close($false)
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($x); [GC]::Collect(); [GC]::WaitForPendingFinalizers() }
python "$aqui\limpar_xlsx.py" $tmp (Join-Path (Split-Path $aqui) $nome) $cfg.titulo
Remove-Item $tmp
"gerado: $nome"
