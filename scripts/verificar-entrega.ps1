# Executa a verificação completa da entrega do BookRats.
# Uso: powershell -ExecutionPolicy Bypass -File scripts/verificar-entrega.ps1

$ErrorActionPreference = "Stop"
$raiz = Split-Path -Parent $PSScriptRoot

Write-Host "=== Backend: instalando dependencias ==="
Push-Location (Join-Path $raiz "backend")
npm ci
if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Falha no npm ci do backend." }

Write-Host "=== Backend: executando testes ==="
npm test
if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Falha nos testes do backend." }
Pop-Location

Write-Host "=== API: verificacao funcional ==="
node (Join-Path $raiz "scripts/verificar-api.mjs")
if ($LASTEXITCODE -ne 0) { throw "Falha na verificacao funcional da API." }

Write-Host "=== Frontend: instalando dependencias ==="
Push-Location (Join-Path $raiz "react")
npm ci
if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Falha no npm ci do frontend." }

Write-Host "=== Frontend: lint ==="
npm run lint
if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Falha no lint do frontend." }

Write-Host "=== Frontend: build ==="
npm run build
if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Falha no build do frontend." }
Pop-Location

Write-Host ""
Write-Host "Verificacao concluida: testes, lint e build sem erros."
