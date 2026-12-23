# Gera guia-rapido.pdf com o Edge em modo headless. Nome e versão vêm de config.json.
$aqui=Split-Path -Parent $MyInvocation.MyCommand.Path
$c=Get-Content "$aqui\config.json" -Raw -Encoding UTF8 | ConvertFrom-Json
$h=Get-Content "$aqui\guia.html" -Raw -Encoding UTF8
foreach($k in 'titulo','subtitulo','versao','data','atendimento'){ $h=$h.Replace('{{'+$k.ToUpper()+'}}',$c.$k) }
$t=Join-Path $env:TEMP ('guia_'+[guid]::NewGuid().ToString('N')); New-Item -ItemType Directory $t | Out-Null
[IO.File]::WriteAllText("$t\guia.html",$h,(New-Object Text.UTF8Encoding $false))
$uri=([Uri]"$t\guia.html").AbsoluteUri
$p=Start-Process "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" -PassThru -ArgumentList "--headless","--disable-gpu","--no-first-run","--user-data-dir=`"$t\perfil`"","--no-pdf-header-footer","--generate-pdf-document-outline","--print-to-pdf=`"$t\guia.pdf`"",$uri
[void]$p.WaitForExit(45000); for($i=0;$i -lt 20 -and -not (Test-Path "$t\guia.pdf");$i++){Start-Sleep -Milliseconds 500}
Start-Sleep 1; Copy-Item "$t\guia.pdf" "$(Split-Path $aqui)\guia-rapido.pdf" -Force; Remove-Item $t -Recurse -Force -ea 0
"gerado: guia-rapido.pdf"
