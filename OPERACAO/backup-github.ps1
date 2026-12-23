# Cópia de segurança no GitHub privado (D-025). Quem roda é o humano, no PowerShell dele.
# A Diretoria não envia nada ao GitHub: o envio é bloqueado para ela e depende de decisão humana.
# Uso: powershell -ExecutionPolicy Bypass -File OPERACAO\backup-github.ps1 -Usuario <seu-usuario-do-github>
# Antes da 1ª vez: criar no github.com dois repositórios PRIVADOS e vazios: valorum-operacao e valorum-app.
param([Parameter(Mandatory = $true)][string]$Usuario)

if ($Usuario -eq 'SEU-USUARIO' -or $Usuario -match '[^A-Za-z0-9-]') {
  Write-Host "Troque SEU-USUARIO pelo seu usuário do GitHub (ex.: -Usuario imoneytrees7-svg). Nada foi feito."; exit 1
}
$git = 'C:\Program Files\Git\cmd\git.exe'
$falhou = $false
$repos = @(
  @{ Pasta = 'C:\Users\User\Downloads\agency-agents-pt-BR-main\agency-agents-pt-BR-main'; Nome = 'valorum-operacao' },
  @{ Pasta = 'C:\Users\User\Documents\VALORUM\valorum-app'; Nome = 'valorum-app' }
)

foreach ($r in $repos) {
  $url = "https://github.com/$Usuario/$($r.Nome).git"
  Write-Host "`n== $($r.Nome) ($($r.Pasta))"
  # Confere se o repositório existe no GitHub antes de configurar qualquer coisa.
  & $git ls-remote $url *> $null
  if ($LASTEXITCODE -ne 0) {
    Write-Host "ERRO: não achei $url. Crie o repositório PRIVADO '$($r.Nome)' no github.com (vazio, sem README) e rode de novo."
    $falhou = $true; continue
  }
  $remotos = & $git -C $r.Pasta remote
  if ($remotos -notcontains 'origin') {
    & $git -C $r.Pasta remote add origin $url
    Write-Host "Destino configurado: $url"
  } else {
    $atual = & $git -C $r.Pasta remote get-url origin
    if ($atual -ne $url) { Write-Host "AVISO: o destino atual é $atual (diferente de $url). Nada foi enviado deste repositório."; $falhou = $true; continue }
  }
  # Todas as branches e etiquetas. Arquivos fora do git (o docx dos Termos, os vídeos) não vão.
  & $git -C $r.Pasta push origin --all
  if ($LASTEXITCODE -ne 0) { $falhou = $true; continue }
  & $git -C $r.Pasta push origin --tags
  if ($LASTEXITCODE -ne 0) { $falhou = $true }
}
if ($falhou) { Write-Host "`nNÃO TERMINOU: veja as mensagens de ERRO/AVISO acima."; exit 1 }
Write-Host "`nPronto. Confira em https://github.com/$Usuario?tab=repositories (os dois devem aparecer como Private)."
