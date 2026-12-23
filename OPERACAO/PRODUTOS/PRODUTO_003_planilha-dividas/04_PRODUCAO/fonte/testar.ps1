# Testa a planilha final no Excel, sempre em cópia temporária e com a proteção ligada.
# Uso: powershell -File testar.ps1 -Parte 1|2|3|4 -Saida pasta
param([int]$Parte=1,[string]$Saida=$env:TEMP)
$ErrorActionPreference='Stop'
$aqui=Split-Path -Parent $MyInvocation.MyCommand.Path; $prod=Split-Path $aqui
$x=New-Object -ComObject Excel.Application; $x.Visible=$false; $x.DisplayAlerts=$false
$script:res=New-Object Collections.ArrayList; $copias=@()
$M='Meu mês';$D='Minhas dívidas';$C='Comparar propostas';$A='Acompanhamento'
function Abrir($arq='planilha-dividas.xlsx'){ $t=Join-Path $env:TEMP ("t_"+[guid]::NewGuid().ToString('N')+".xlsx"); Copy-Item "$prod\$arq" $t; $script:copias+=$t; $script:wb=$x.Workbooks.Open($t); $script:wb }
function Fechar{ $script:wb.Close($false) }
function P($aba,$cel,$v){ $c=$script:wb.Worksheets.Item($aba).Range($cel); if($null -eq $v){[void]$c.ClearContents()}elseif($v -is [string]){$c.Value2=$v}else{$c.Value2=[double]$v} }
function Txt($aba,$cel,$v){ $c=$script:wb.Worksheets.Item($aba).Range($cel); $c.NumberFormat='@'; $c.Value2=$v }   # colado como texto
function V($aba,$cel){ $script:wb.Worksheets.Item($aba).Range($cel).Value2 }
function T($ct,$oque,$aba,$cel,$esp,$tol=0.000001){ $o=V $aba $cel
  if($esp -is [string]){ $ok=([string]$o -ceq $esp) -and -not ($o -is [int]) } else { $ok=($o -is [double]) -and ([Math]::Abs($o-$esp) -le $tol) }
  [void]$script:res.Add([pscustomobject]@{ct=$ct;item=$oque;cel="$aba!$cel";esperado="$esp";obtido="$o";ok=$ok}) }
function B($ct,$oque,$ok,$obt){ [void]$script:res.Add([pscustomobject]@{ct=$ct;item=$oque;cel='';esperado='verdadeiro';obtido="$obt";ok=[bool]$ok}) }
function Erros{ $n=0; foreach($s in $script:wb.Worksheets){ foreach($v in $s.UsedRange.Value2){ if($v -is [int]){$n++} } }; $n }   # valor de erro do Excel chega como inteiro (Int32)
function Div($n,$nome,$saldo,$sit,$parc,$rest,$gar='Não',$jur){ $r=$n+3; P $D "B$r" $nome; P $D "D$r" $saldo; P $D "E$r" $sit; if($null -ne $parc){P $D "F$r" $parc}; if($null -ne $rest){P $D "G$r" $rest}; if($gar){P $D "I$r" $gar}; if($null -ne $jur){P $D "J$r" $jur} }
function CT01{ P $M 'B5' 3000; P $M 'B6' 200; P $M 'B13' 900; P $M 'B14' 250; P $M 'B15' 850; P $M 'B16' 220; P $M 'B17' 130; P $M 'B19' 100; P $M 'B26' 150; P $M 'B34' 100 }
function DivCT02{ Div 1 'Cartão' 2400 'Sem pagar' $null $null 'Não' 12; Div 2 'Crediário' 505 'Pagando' 260.1 2 'Não' $null; Div 3 'Energia' 300 'Sem pagar' $null $null 'Sim' $null; Div 4 'Loja' 800 'Sem pagar' $null $null 'Não' $null; Div 5 'Pessoa conhecida' 600 'Sem pagar' $null $null 'Não' 0 }
function CT02{ CT01; DivCT02 }
function Ordem($ct,$item,$esp){ $o=(4..(3+$esp.Count) | % { V $D "N$_" }) -join ','; $e=$esp -join ','; [void]$script:res.Add([pscustomobject]@{ct=$ct;item=$item;cel="$D!N4:N$(3+$esp.Count)";esperado=$e;obtido=$o;ok=($o -eq $e)}) }
function Prop($col,$ato,$tx,$n,$v){ P $C "${col}11" $ato; P $C "${col}12" $tx; P $C "${col}13" $n; P $C "${col}14" $v }
function Conf($ct,$col,$custo,$dif,$falta,$passa,$cabe,$dest){ T $ct "$col custo total" $C "${col}16" $custo; T $ct "$col diferença" $C "${col}17" $dif; T $ct "$col falta no ato" $C "${col}19" $falta; T $ct "$col passa da sobra" $C "${col}20" $passa; T $ct "$col cabe" $C "${col}21" $cabe; T $ct "$col destaque" $C "${col}22" $dest }
$SIM='Cabe nas contas informadas';$NAO='Não cabe nas contas informadas';$NEG='Não cabe: o mês já está negativo'
$m1='Há valor digitado como texto. Digite só números.';$m2='Preencha sua renda. Se não teve renda, digite 0.';$m3='Preencha os gastos essenciais. Sem eles, a sobra não pode ser calculada.'
$m4='A renda informada não cobre os gastos essenciais. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito.'
$m5='Os gastos somados ao valor para imprevistos passam da renda. Confira os valores. Nestas contas, não há espaço para parcelas. Veja abaixo onde buscar atendimento gratuito.'
$m6='Há dívida marcada como Pagando sem valor de parcela, ou com valor em texto. Complete com número para ver a sobra livre.'
$m7='As parcelas que você já paga passam da sobra. O valor negativo acima mostra quanto falta. Veja abaixo onde buscar atendimento gratuito.'
$m8='As contas informadas usam toda a renda. Nestas contas, não há espaço para parcela nova.';$m9='Este é o valor livre no mês, segundo o que você informou. Ele pode mudar de um mês para outro.'
$b1='Escolha o número da dívida.';$b2='Esta dívida está incompleta ou quitada. Confira Minhas dívidas.';$b3='Complete Meu mês e as parcelas em Minhas dívidas para saber se cabe. O custo total já pode ser comparado.'
$b4='O mês fica negativo mesmo sem contar a parcela atual desta dívida. Nestas contas, não há espaço para parcela. Veja o atendimento gratuito em Meu mês.';$b5='Complete o valor no ato ou o número e o valor das parcelas. Digite só números.'
$b6='A planilha compara contas. A decisão é sua. Antes de fechar, peça a proposta por escrito e confirme o credor.'
$r1='Liste sua primeira dívida.';$r2='A ordem não é mostrada porque a renda informada não cobre o essencial. Veja o atendimento gratuito em Meu mês.';$r3='Nestas contas não há dinheiro extra. A ordem mostra apenas o critério escolhido.';$r4='Há dívida sem taxa. A ordem pode mudar quando você informar os juros.'
$a7='Confira a taxa. Digite só o número, sem %: 3,5 para 3,5% ao mês.';$a9='A parcela é menor que os juros estimados do mês. O saldo pode crescer.'
$a12='Não foi possível estimar os juros. Confira se o saldo é o valor para quitar hoje.';$a13='Sem taxa informada. Peça ao credor os juros por mês.'
try{
if($Parte -eq 1){
 [void](Abrir); CT01
 T 'CT-01' 'Renda' $M 'B10' 3200; T 'CT-01' 'Essenciais' $M 'B23' 2450; T 'CT-01' 'Outros' $M 'B32' 150; T 'CT-01' 'Falta para o essencial' $M 'B36' 0; T 'CT-01' 'Sobra antes das dívidas' $M 'B37' 500; T 'CT-01' 'Parcelas' $M 'B38' 0; T 'CT-01' 'Sobra livre' $M 'B39' 500; T 'CT-01' 'Mensagem 9' $M 'B40' $m9
 DivCT02
 T 'CT-02' 'Total em aberto' $D 'B26' 4605; T 'CT-02' 'Parcelas' $M 'B38' 260.1; T 'CT-02' 'Sobra livre' $M 'B39' 239.9; T 'CT-02' 'Taxa estimada do Crediário' $D 'K5' 2 0.01; T 'CT-02' 'Origem' $D 'L5' 'Estimativa'
 T 'CT-02' 'Juros do mês, Crediário' $D 'M5' 10.1; T 'CT-02' 'Juros do mês, Cartão' $D 'M4' 288; T 'CT-02' 'Juros do mês, Pessoa conhecida' $D 'M8' 0; T 'CT-02' 'Juros do mês, Energia' $D 'M6' ''; T 'CT-02' 'Juros do mês, Loja' $D 'M7' ''
 Ordem 'CT-02' 'Posições, maior juro' @(2,3,1,5,4); P $D 'D2' 'Menor saldo primeiro'; Ordem 'CT-02' 'Posições, menor saldo' @(5,2,1,4,3); P $D 'D2' 'Maior juro primeiro'
 P $C 'B3' 1; P $C 'B7' 800; Prop 'B' 1200 $null $null $null; Prop 'C' 200 $null 8 175; Prop 'D' $null 15 12 150
 T 'CT-03' 'Disponível' $C 'B6' 239.9; Conf 'CT-03 (A)' 'B' 1200 -1200 160.1 0 $NAO 'Menor custo total, mas não cabe'; Conf 'CT-03 (B)' 'C' 1600 -800 0 0 $SIM 'Menor custo entre as que cabem'; Conf 'CT-03 (C)' 'D' 1815 -585 0 0 $SIM ''
 T 'CT-03' 'Manter as parcelas' $C 'B24' 'Não dá para calcular'; T 'CT-03' 'Mensagem B8' $C 'B8' $b6
 P $C 'B7' 5000; T 'B7' 'Guardado 5.000 muda o cabe de A' $C 'B21' $SIM; T 'B7' 'e mantém o custo de A' $C 'B16' 1200; T 'B7' 'e mantém o custo de C' $C 'D16' 1815
 P $C 'B3' 2; P $C 'B7' $null; Prop 'B' 480 $null $null $null; Prop 'C' $null $null 3 180; Prop 'D' $null $null 1 510
 T 'CT-04' 'Disponível' $C 'B6' 500; T 'CT-04' 'Manter as parcelas' $C 'B24' 520.2; Conf 'CT-04 (A)' 'B' 480 -25 0 0 $SIM 'Menor custo total e cabe'; Conf 'CT-04 (B)' 'C' 540 35 0 0 $SIM ''; Conf 'CT-04 (C)' 'D' 510 5 0 10 $NAO ''
 P $C 'B3' 1; P $C 'B7' 500; Prop 'B' 719.7 $null $null $null; Prop 'C' $null $null 3 239.9; Prop 'D' $null $null 3 239.91
 Conf 'CT-08 (A)' 'B' 719.7 -1680.3 0 0 $SIM 'Menor custo total e cabe'; Conf 'CT-08 (B)' 'C' 719.7 -1680.3 0 0 $SIM 'Menor custo total e cabe'; Conf 'CT-08 (C)' 'D' 719.73 -1680.27 0 0.01 $NAO ''
 B 'CT-01 a 08' 'Nenhuma célula com erro' ((Erros) -eq 0) (Erros); Fechar }
if($Parte -eq 2){
 [void](Abrir); P $M 'B5' 1800; P $M 'B13' 1950; Div 1 'Loja' 900 'Pagando' 120; P $C 'B3' 1; P $C 'B7' 600; Prop 'B' 400 $null $null $null; Prop 'C' $null $null 10 50
 T 'CT-05' 'Falta para o essencial' $M 'B36' 150; T 'CT-05' 'Sobra' $M 'B37' -150; T 'CT-05' 'Sobra livre' $M 'B39' -270; T 'CT-05' 'Ordem' $D 'N4' '—'; T 'CT-05' 'Disponível' $C 'B6' -150; T 'CT-05' 'Mensagem 4' $M 'B40' $m4; T 'CT-05' 'Mensagem B29' $D 'B29' $r2
 Conf 'CT-05 (A)' 'B' 400 -500 0 0 $NEG 'Menor custo total, mas não cabe'; Conf 'CT-05 (B)' 'C' 500 -400 0 50 $NEG ''
 Prop 'B' $null $null 10 50; Prop 'C' $null $null $null $null; T 'CT-16' 'Disponível' $C 'B6' -150; T 'CT-16' 'Cabe' $C 'B21' $NEG; T 'CT-16' 'Mensagem B8' $C 'B8' $b4; Fechar
 [void](Abrir); P $M 'B5' 2000; P $M 'B13' 1800; P $M 'B26' 200; Div 1 'Loja' 500 'Sem pagar'; P $C 'B3' 1; P $C 'B7' 300; Prop 'B' 300 $null $null $null; Prop 'C' $null $null 10 35
 T 'CT-06' 'Sobra' $M 'B37' 0; T 'CT-06' 'Sobra livre' $M 'B39' 0; T 'CT-06' 'Mensagem 8' $M 'B40' $m8; T 'CT-06' 'Mensagem B29' $D 'B29' $r3; Conf 'CT-06 (A)' 'B' 300 -200 0 0 $SIM 'Menor custo total e cabe'; Conf 'CT-06 (B)' 'C' 350 -150 0 35 $NAO ''; Fechar
 [void](Abrir); CT01; Div 1 'Banco' 3000 'Pagando' 320 12 'Não' 4; Div 2 'Financeira' 1500 'Pagando' 300 $null 'Não' 5; P $C 'B3' 1; Prop 'B' $null $null 12 190
 T 'CT-07' 'Parcelas' $M 'B38' 620; T 'CT-07' 'Sobra livre' $M 'B39' -120; T 'CT-07' 'Mensagem 7' $M 'B40' $m7; T 'CT-07' 'Juros, dívida 1' $D 'M4' 120; T 'CT-07' 'Juros, dívida 2' $D 'M5' 75; T 'CT-07' 'Disponível' $C 'B6' 200; Conf 'CT-07' 'B' 2280 -720 0 0 $SIM 'Preencha outra proposta para comparar'; T 'CT-07' 'Manter as parcelas' $C 'B24' 3840; Fechar
 [void](Abrir); B 'CT-09' 'Arquivo em branco sem erro' ((Erros) -eq 0) (Erros); T 'CT-09' 'Mensagem 2' $M 'B40' $m2; T 'CT-09' 'B29 em branco' $D 'B29' $r1; T 'CT-09' 'B8 em branco' $C 'B8' $b1; T 'CT-09' 'C2 em branco' $A 'C2' 'Digite uma data do mês, como 01/01/2027.'
 T 'CT-09' 'B36 vazio' $M 'B36' ''; T 'CT-09' 'B37 vazio' $M 'B37' ''; T 'CT-09' 'B39 vazio' $M 'B39' ''; T 'CT-09' 'B38 mostra 0' $M 'B38' 0
 P $M 'B5' 0; T 'CT-09' 'Mensagem 3' $M 'B40' $m3; P $M 'B13' 500; T 'CT-09' 'Renda 0, aluguel 500' $M 'B36' 500
 P $C 'C13' 6; T 'CT-09' '6 parcelas sem valor' $C 'C15' 'Incompleta'; T 'CT-09' 'Custo vazio' $C 'C16' ''
 P $M 'B5' 3000; Div 1 'Loja' 900 'Pagando'; P $C 'B3' 1; Prop 'B' 400 $null $null $null; T 'CT-09' 'Pagando sem parcela: sobra livre vazia' $M 'B39' ''; T 'CT-09' 'Mensagem 6' $M 'B40' $m6; T 'CT-09' 'Custo aparece' $C 'B16' 400; T 'CT-09' 'Cabe' $C 'B21' 'Falta completar os dados'; T 'CT-09' 'Mensagem B8 sem sobra' $C 'B8' $b3
 P $D 'F4' 100; T 'CT-09' 'Mensagem B8 com proposta incompleta' $C 'B8' $b5; P $C 'B3' 9; T 'CT-09' 'Mensagem B8 em dívida vazia' $C 'B8' $b2; Fechar }
if($Parte -eq 3){
 [void](Abrir); Div 1 'A' 2400 'Pagando' 200 $null 'Não' 12; T 'CT-10' 'Juros do mês' $D 'M4' 288; T 'CT-10' 'Aviso 9' $D 'O4' $a9
 P $D 'D4' 1200; P $D 'F4' 100; P $D 'G4' 10; P $D 'J4' $null; T 'CT-10' 'Origem' $D 'L4' 'Não sei'; T 'CT-10' 'Aviso 12' $D 'O4' $a12
 P $D 'E4' 'Sem pagar'; P $D 'G4' $null; T 'CT-10' 'Juros vazio' $D 'M4' ''; T 'CT-10' 'Aviso 13' $D 'O4' $a13
 P $D 'F4' $null; foreach($k in @(@('aviso 1','B4',$null,'Escreva o nome do credor.'),@('aviso 3','E4','Quitada','Quitada: fora da ordem.'),@('aviso 4','D4',$null,'Informe o saldo para quitar hoje.'),@('aviso 5','E4',$null,'Escolha a situação.'),@('aviso 6','E4','Pagando','Informe a parcela para calcular a sobra livre.'),@('aviso 8','J4',25,'Confira se a taxa é por mês, e não por ano.'),@('aviso 10','I4','Sim','Há bem em garantia ou serviço essencial. Confira o contrato e as consequências do atraso.'),@('aviso 11','I4','Não sei','Confira no contrato se há bem em garantia.'))){ $ant=V $D $k[1]; P $D $k[1] $k[2]; T 'Avisos' $k[0] $D 'O4' $k[3]; P $D $k[1] $ant }
 T 'Avisos' 'aviso 2, linha vazia' $D 'O10' ''; Fechar
 [void](Abrir); CT02; T 'Avisos' 'aviso 14' $D 'O5' 'Taxa estimada. Confira no contrato.'; P $A 'B2' 46388; P $A 'A29' 46392; P $A 'B29' 2; P $A 'D29' 160.1
 T 'CT-11' 'Só 160,10: falta em janeiro' $A 'G6' 100; T 'CT-11' 'Nome no registro' $A 'C29' 'Crediário'
 P $A 'A30' 46407; P $A 'B30' 2; P $A 'D30' 100; P $A 'A31' 46423; P $A 'B31' 2; P $A 'D31' 260.1
 foreach($k in @(@('janeiro',46388,260.1,0),@('fevereiro',46419,260.1,0),@('março',46447,0,260.1),@('janeiro, dia 31',46418,260.1,0))){ P $A 'B2' $k[1]; T 'CT-11' "Pago, $($k[0])" $A 'F6' $k[2]; T 'CT-11' "Falta, $($k[0])" $A 'G6' $k[3] }
 T 'CT-11' 'Total registrado' $A 'H6' 520.2
 P $A 'B2' 46388; Txt $A 'A29' '05/01/2027'; T 'CT-18' 'Data em texto: aviso' $A 'F29' 'Complete data, número e valor.'; T 'CT-18' 'Data em texto: não entra no mês' $A 'F6' 100; T 'CT-18' 'Data em texto: entra no total' $A 'H6' 520.2
 Txt $A 'B2' 'janeiro'; T 'CT-18' 'Mês em texto: F' $A 'F6' ''; T 'CT-18' 'Mês em texto: G' $A 'G6' ''; T 'CT-18' 'Mês em texto: mensagem' $A 'C2' 'Digite uma data do mês, como 01/01/2027.'; B 'CT-18' 'Nenhum erro' ((Erros) -eq 0) (Erros); Fechar
 [void](Abrir); CT02; Txt $M 'B13' '900,00'; foreach($k in 'B36','B37','B39'){T 'CT-18' "Aluguel em texto: $k vazio" $M $k ''}; T 'CT-18' 'Mensagem 1' $M 'B40' $m1; Fechar
 [void](Abrir); CT02; Txt $D 'F5' '260,10'; T 'CT-18' 'Parcela em texto: B38' $M 'B38' ''; T 'CT-18' 'Parcela em texto: B39' $M 'B39' ''; T 'CT-18' 'Mensagem 6' $M 'B40' $m6; T 'CT-18' 'Aviso 6' $D 'O5' 'Informe a parcela para calcular a sobra livre.'; Fechar
 [void](Abrir 'planilha-dividas-exemplo.xlsx'); Txt $C 'C11' '200,00'; T 'CT-18' 'Entrada em texto' $C 'C15' 'Incompleta'; T 'CT-18' 'Entrada em texto: custo' $C 'C16' ''; Fechar
 [void](Abrir); Div 1 'A' 500 'Sem pagar'; Div 2 'B' 500 'Sem pagar'; Ordem 'CT-12' 'Maior juro' @(1,2); P $D 'D2' 'Menor saldo primeiro'; Ordem 'CT-12' 'Menor saldo' @(1,2); Fechar
 [void](Abrir); Div 1 'A' 900 'Sem pagar' $null $null 'Sim' 0; Div 2 'B' 300 'Sem pagar' $null $null 'Sim'; Ordem 'CT-13' 'Maior juro' @(1,2); P $D 'D2' 'Menor saldo primeiro'; Ordem 'CT-13' 'Menor saldo' @(2,1); Fechar
 [void](Abrir); CT02; $j=$wb.Worksheets.Item($D).Range('J4'); $j.FormulaLocal='12%'; T 'CT-14' 'Digitado 12%: gravado' $D 'J4' 0.12; [void]$script:res.Add([pscustomobject]@{ct='CT-14';item='Digitado 12%: aparece na tela';cel="$D!J4";esperado='0,12%';obtido=$j.Text;ok=($j.Text -eq '0,12%')})
 T 'CT-14' 'Juros do mês' $D 'M4' 2.88; T 'CT-14' 'Aviso 7' $D 'O4' $a7; Ordem 'CT-14' 'Posições com 12%' @(3,2,1,5,4)
 $j.FormulaLocal='12'; T 'CT-14' 'Digitado 12' $D 'J4' 12; T 'CT-14' 'Juros do mês' $D 'M4' 288; T 'CT-14' 'Aviso 7 some' $D 'O4' ''; Ordem 'CT-14' 'Posições com 12' @(2,3,1,5,4)
 $j.FormulaLocal='0,12'; T 'CT-14' '0,12 mantido' $D 'J4' 0.12; T 'CT-14' 'Aviso 7 com 0,12' $D 'O4' $a7; $j.FormulaLocal='0'; T 'CT-14' 'Sem aviso 7 com 0' $D 'O4' ''; $j.FormulaLocal='0,3'; T 'CT-14' 'Sem aviso 7 com 0,3' $D 'O4' ''; Fechar
 [void](Abrir); DivCT02; foreach($k in 'B36','B37','B39'){T 'CT-15' "$k vazio" $M $k ''}; T 'CT-15' 'B38' $M 'B38' 260.1; T 'CT-15' 'Mensagem 2' $M 'B40' $m2; Ordem 'CT-15' 'Posições' @(2,3,1,5,4); T 'CT-15' 'B29' $D 'B29' $r4; Fechar
 [void](Abrir); P $M 'B5' 2000; P $M 'B13' 1950; P $M 'B34' 100; T 'CT-17' 'Falta para o essencial' $M 'B36' 0; T 'CT-17' 'Sobra' $M 'B37' -50; T 'CT-17' 'Parcelas' $M 'B38' 0; T 'CT-17' 'Sobra livre' $M 'B39' -50; T 'CT-17' 'Mensagem 5' $M 'B40' $m5; Fechar }
if($Parte -eq 4){
 # linhas parciais: cada campo sozinho
 [void](Abrir); $r=4; foreach($k in @('B','x'),@('C','Outro'),@('D',100),@('E','Pagando'),@('F',50),@('G',3),@('H',5),@('I','Sim'),@('J',2)){ P $D "$($k[0])$r" $k[1]; $r++ }
 Div 12 'Quitada' 100 'Quitada' 10 2; Div 13 'Sem situação' 100 $null
 $r=29; foreach($k in @('A',46392),@('B',7),@('D',10)){ P $A "$($k[0])$r" $k[1]; $r++ }; P $A 'B2' 46388; for($i=1;$i -le 20;$i++){ P $C 'B3' $i; if((Erros) -ne 0){break} }
 B 'Linhas parciais' 'Nenhum erro com cada campo sozinho e as 20 escolhas' ((Erros) -eq 0) (Erros); T 'Linhas parciais' 'Nenhuma vira dívida ativa' $D 'B27' 0
 foreach($v in 'abc'){ Txt $C 'B3' $v; Txt $A 'B29' $v }; B 'Colagem inválida' 'Texto no nº da dívida não gera erro' ((Erros) -eq 0) (Erros); Fechar
 # limites: 20 dívidas aleatórias x cálculo próprio, nos dois critérios
 [void](Abrir); CT01; $g=New-Object Random 7; $n=New-Object 'object[]' 21; $s=$wb.Worksheets.Item($D)
 for($i=1;$i -le 20;$i++){ $sal=100*$g.Next(1,8); $j=$(if($g.Next(3) -eq 0){$null}else{[double]$g.Next(0,5)}); $gar=@('Sim','Não','Não sei')[$g.Next(3)]; Div $i "D$i" $sal 'Sem pagar' $null $null $gar $j; $n[$i]=[pscustomobject]@{i=$i;s=$sal;j=$j;g=[int]($gar -ne 'Sim');u=[int]($null -eq $j);t=$(if($null -eq $j){0}else{-$j})} }
 T 'Limites' 'Total com 20 dívidas' $D 'B26' (($n[1..20]|measure s -Sum).Sum); T 'Limites' '20 dívidas ativas' $D 'B27' 20
 foreach($cr in 'Maior juro primeiro','Menor saldo primeiro'){ P $D 'D2' $cr; $o=$(if($cr -like 'Maior*'){$n[1..20]|sort g,u,t,s,i}else{$n[1..20]|sort g,s,u,t,i}); $pos=@{}; $k=1; $o|%{$pos[$_.i]=$k;$k++}; Ordem 'Limites' "Ordem de 20 dívidas, $cr" (1..20|%{$pos[$_]}) }
 Div 20 'Vigésima' 100 'Pagando' 77 3; T 'Limites' '20ª dívida entra nas parcelas' $M 'B38' 77; P $C 'B3' 20; T 'Limites' '20ª na comparação' $C 'B4' 'Vigésima'
 # 240 pagamentos
 $q=[Array]::CreateInstance([object],240,2); $w=[Array]::CreateInstance([object],240,1); for($i=0;$i -lt 240;$i++){$q[$i,0]=[double]46392;$q[$i,1]=[double]($(if($i -eq 239){20}else{1}));$w[$i,0]=1.5}
 $sa=$wb.Worksheets.Item($A); foreach($k in @('A29:B268',$q),@('D29:D268',$w)){ [void][System.__ComObject].InvokeMember('Value2',[Reflection.BindingFlags]::SetProperty,$null,$sa.Range($k[0]),[object[]](,$k[1])) }; P $A 'B2' 46388
 T 'Limites' '240º pagamento entra no mês' $A 'F24' 1.5; T 'Limites' '240º pagamento entra no total' $A 'H25' 360; T 'Limites' 'Aviso de registro cheio' $A 'B26' 'O registro está quase cheio. Salve uma cópia para continuar.'; $sa.Range('D258:D268').ClearContents()|Out-Null; T 'Limites' 'Sem aviso com 229 pagamentos' $A 'B26' ''; B 'Limites' 'Nenhum erro no limite' ((Erros) -eq 0) (Erros); Fechar
 # textos fixos presentes e união de células só onde se espera
 [void](Abrir); foreach($k in @($C,'B26','A primeira parcela vence*'),@($C,'B27','O custo total soma*'),@($C,'B28','Para guardar*'),@($C,'B29','Atualize em Minhas*'),@($A,'A3','Registrar pagamento não reduz*'),@($M,'A48','Desconfie*'),@($D,'E2','A ordem compara*'),@($D,'B43','As colunas Cálculo*'),@('Comece aqui','A2','Cabe no Mês')){ $t=V $k[0] $k[1]; B 'Textos' "$($k[0])!$($k[1])" ($t -like $k[2]) $t }
 $u=0; foreach($k in @($M,'A5:C10'),@($M,'A13:C39'),@($D,'A3:T23'),@($C,'B10:D24'),@($A,'A4:H25'),@($A,'A28:F268')){ if($wb.Worksheets.Item($k[0]).Range($k[1]).MergeCells -ne $false){$u++} }; B 'Textos' 'Sem células unidas nas áreas de dados' ($u -eq 0) $u; Fechar
 [void](Abrir); $sm=$wb.Worksheets.Item($M); $sm.Range('E1').Formula='=1/0'; B 'Contador de erros' 'Detecta um erro posto de propósito' ((Erros) -eq 1) (Erros); Fechar
 # duplicar a aba
 [void](Abrir 'planilha-dividas-exemplo.xlsx'); $wb.Worksheets.Item($C).Copy([Type]::Missing,$wb.Worksheets.Item($C)); $dup=$x.ActiveSheet.Name; P $dup 'B3' 2; P $dup 'B11' 480
 T 'Duplicar aba' 'Cópia calcula a dívida 2' $dup 'B6' 500; T 'Duplicar aba' 'Custo na cópia' $dup 'B16' 480; T 'Duplicar aba' 'Original não muda' $C 'B16' 1200; T 'Duplicar aba' 'Original segue na dívida 1' $C 'B4' 'Cartão'; B 'Duplicar aba' 'Cópia continua protegida' $wb.Worksheets.Item($dup).ProtectContents $dup
 # proteção
 $aberta=0;$fsemtrava=0; foreach($s in $wb.Worksheets){ if(-not $s.ProtectContents){$aberta++}; if($s.Name -eq 'Comece aqui'){continue}; $s.Unprotect(); foreach($ar in $s.UsedRange.SpecialCells(-4123).Areas){ if($ar.Locked -ne $true){$fsemtrava++} }; $s.Protect() }
 B 'Proteção' 'Todas as abas protegidas' ($aberta -eq 0) $aberta; B 'Proteção' 'Toda fórmula bloqueada' ($fsemtrava -eq 0) $fsemtrava
 foreach($k in @($M,'B39'),@($D,'N4'),@($C,'B16'),@($A,'H5')){ $deu=$false; try{ $wb.Worksheets.Item($k[0]).Range($k[1]).Value2=1 }catch{$deu=$true}; B 'Proteção' "Recusa escrever em $($k[0])!$($k[1])" $deu $deu }
 $ok=$true; foreach($s in $wb.Worksheets){ try{$s.Unprotect('');if($s.ProtectContents){$ok=$false}}catch{$ok=$false} }; B 'Proteção' 'Desprotege sem senha' $ok $ok; Fechar
 # validação: Excel diz se o conteúdo atende à regra
 [void](Abrir)
 foreach($k in @($M,'B5',-1,$false),@($M,'B5','abc',$false),@($M,'B5',10.5,$true),@($D,'D2','Outra',$false),@($D,'D2','Menor saldo primeiro',$true),@($D,'C4','Carro',$false),@($D,'C4','Consignado',$true),@($D,'E4','Pago',$false),@($D,'E4','Quitada',$true),@($D,'G4',0,$false),@($D,'G4',421,$false),@($D,'G4',2.5,$false),@($D,'G4',420,$true),@($D,'H4',32,$false),@($D,'H4',31,$true),@($D,'I4','Talvez',$false),@($D,'I4','Não sei',$true),@($D,'J4',101,$false),@($D,'J4',3.5,$true),@($C,'B3',21,$false),@($C,'B3',20,$true),@($C,'D13',1.5,$false),@($C,'D14','x',$false),@($A,'B2','janeiro',$false),@($A,'B2',46388,$true),@($A,'A268','05/2027x',$false),@($A,'B268',21,$false),@($A,'B268',20,$true),@($A,'D268',-5,$false)){
  P $k[0] $k[1] $k[2]; $vd=$wb.Worksheets.Item($k[0]).Range($k[1]).Validation; $ok=($vd.Value -eq $k[3]) -and ($vd.AlertStyle -eq 1) -and $vd.ShowError; B 'Validação' "$($k[0])!$($k[1]) = $($k[2]): $(if($k[3]){'aceita'}else{'rejeita'})" $ok $vd.Value }
 # vírgula decimal e data digitadas no padrão brasileiro
 $wb.Worksheets.Item($M).Range('B6').FormulaLocal='1.234,56'; T 'Digitação' '1.234,56' $M 'B6' 1234.56; $wb.Worksheets.Item($A).Range('A40').FormulaLocal='05/01/2027'; T 'Digitação' '05/01/2027 é 5 de janeiro' $A 'A40' 46392
 $sd=$wb.Worksheets.Item($D); $sd.Unprotect(); $sd.Range('V1').Formula='=CELL("format",J4)'; [void]$script:res.Add([pscustomobject]@{ct='CT-14';item='Coluna J não é formato de porcentagem';cel='';esperado='F2';obtido=$sd.Range('V1').Text;ok=($sd.Range('V1').Text -eq 'F2')}); Fechar }
} finally { try{$x.Workbooks.Close()}catch{}; $x.Quit(); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($x); [GC]::Collect(); $copias | % { Remove-Item $_ -ea 0 } }
$res | ConvertTo-Json -Depth 3 | Out-File "$Saida\res_$Parte.json" -Encoding utf8
"Parte ${Parte}: $(@($res|? ok).Count) de $($res.Count) OK"; $res | ? { -not $_.ok } | Format-List | Out-String
