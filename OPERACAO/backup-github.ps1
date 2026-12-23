# Cópia de segurança no GitHub privado (D-025). Quem roda é o humano, no PowerShell dele.
# A Diretoria não envia nada ao GitHub: o envio é bloqueado para ela e depende de decisão humana.
# Uso: powershell -ExecutionPolicy Bypass -File OPERACAO\backup-github.ps1 -Usuario <seu-usuario-do-github>
# Antes da 1ª vez: criar no github.com dois repositórios PRIVADOS e vazios: valorum-operacao e valorum-app.
param([Parameter(Mandatory = $true)][string]$Usuario)

$git = 'C:\Program Files\Git\cmd\git.exe'
$repos = @(
  @{ Pasta = 'C:\Users\User\Downloads\agency-agents-pt-BR-main\agency-agents-pt-BR-main'; Nome = 'valorum-operacao' },
  @{ Pasta = 'C:\Users\User\Documents\VALORUM\valorum-app'; Nome = 'valorum-app' }
)

foreach ($r in $repos) {
  $url = "https://github.com/$Usuario/$($r.Nome).git"
  Write-Host "`n== $($r.Nome) ($($r.Pasta))"
  $remotos = & $git -C $r.Pasta remote
  if ($remotos -notcontains 'origin') {
    & $git -C $r.Pasta remote add origin $url
    Write-Host "Destino configurado: $url"
  } else {
    $atual = & $git -C $r.Pasta remote get-url origin
    if ($atual -ne $url) { Write-Host "AVISO: o destino atual é $atual (diferente de $url). Nada foi enviado deste repositório."; continue }
  }
  # Todas as branches e etiquetas. Arquivos fora do git (o docx dos Termos, os vídeos) não vão.
  & $git -C $r.Pasta push origin --all
  & $git -C $r.Pasta push origin --tags
}
Write-Host "`nPronto. Confira em https://github.com/$Usuario?tab=repositories (os dois devem aparecer como Private)."
