# Instala Claude Code y la configuracion guardada en tu repositorio privado de GitHub, en Windows.
#   $env:MODO='todo'; irm https://raw.githubusercontent.com/eyvercv/claude-skills/main/instalar/instalar.ps1 | iex
# Modos: basico (configuracion), completo (y herramientas), todo (y Obsidian con la memoria). Detalle en instalar.sh.
$modo = if ($env:MODO) { $env:MODO } else { 'basico' }
if ($modo -notin 'basico', 'completo', 'todo') { Write-Host "Modo desconocido: $modo. Usa basico, completo o todo."; return }
$base = if ($env:CLAUDE_INSTALAR_URL) { $env:CLAUDE_INSTALAR_URL } else { 'https://raw.githubusercontent.com/eyvercv/claude-skills/main/instalar' }

function Update-Ruta {
  $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User') + ";$HOME\.local\bin"
}
function Test-Programa($nombre) { [bool](Get-Command $nombre -ErrorAction SilentlyContinue | Where-Object { $_.Source -notlike '*WindowsApps*' }) }
function Install-Programa($nombre, $id, $existe) {
  if ($existe -or (Test-Programa $nombre)) { return }
  if (-not (Get-Command winget -ErrorAction SilentlyContinue)) { Write-Host "Falta winget: instala $id a mano."; return }
  Write-Host "Instalando $id..."
  winget install -e --id $id --silent --accept-package-agreements --accept-source-agreements | Out-Null
  Update-Ruta
}

Write-Host "`n== Programas basicos"
Install-Programa git Git.Git
Install-Programa gh GitHub.cli
if (-not (Test-Programa claude)) { Write-Host 'Instalando Claude Code...'; Invoke-RestMethod https://claude.ai/install.ps1 | Invoke-Expression; Update-Ruta }
if ($modo -ne 'basico') {
  Install-Programa node OpenJS.NodeJS.LTS
  Install-Programa python Python.Python.3.13
  Install-Programa ffmpeg Gyan.FFmpeg
  $chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ }
  Install-Programa chrome Google.Chrome ([bool]$chrome)
}
if ($modo -eq 'todo') { Install-Programa obsidian Obsidian.Obsidian (Test-Path "$env:LOCALAPPDATA\Programs\Obsidian\Obsidian.exe") }

$bash = "$env:ProgramFiles\Git\bin\bash.exe"
if (-not (Test-Path $bash)) { Write-Host 'Falta Git Bash; instala Git y vuelve a ejecutar esta linea.'; return }
gh auth status *> $null
if ($LASTEXITCODE -ne 0) { Write-Host 'Inicia sesion en GitHub con la cuenta duena de la configuracion:'; gh auth login -h github.com -p https -w }

$guion = Join-Path $env:TEMP 'instalar-claude.sh'
[IO.File]::WriteAllText($guion, (Invoke-RestMethod "$base/instalar.sh"), (New-Object Text.UTF8Encoding $false))
& $bash $guion $modo
Remove-Item $guion -ErrorAction SilentlyContinue
