# Fecha no GitHub as issues concluidas nesta entrega, com comentario de evidencia.
# Execute DEPOIS de publicar o commit e as tags (git push + scripts/publicar-tags.ps1).
# Uso: powershell -ExecutionPolicy Bypass -File scripts/fechar-issues.ps1

$ErrorActionPreference = "Stop"
$repo = "alvaroXisto/Trabalho-Eng-Software---Book-Rats"

$issues = @(
  @{ Numero = 49; Evidencia = "docs/visao-geral.md" },
  @{ Numero = 18; Evidencia = "docs/backlog-produto.md e GitHub Project" },
  @{ Numero = 19; Evidencia = "react/ (estrutura React + Vite + Tailwind)" },
  @{ Numero = 20; Evidencia = "backend/src/app.js e backend/src/routes/health.routes.js" },
  @{ Numero = 21; Evidencia = "docs/requisitos/HUs/hus.md e PDFs das HUs" },
  @{ Numero = 22; Evidencia = "docs/requisitos/requisitos.md" },
  @{ Numero = 23; Evidencia = "react/src/pages/Cadastro.jsx" },
  @{ Numero = 24; Evidencia = "backend/src/routes/usuarios.routes.js" },
  @{ Numero = 50; Evidencia = "docs/modelagem/modelagem.md e docs/modelagem/imagens/" },
  @{ Numero = 25; Evidencia = "backend/src/domain/Usuario.js e backend/test/Usuario.test.js" },
  @{ Numero = 51; Evidencia = "docs/projeto/decisoes-de-projeto.md" },
  @{ Numero = 26; Evidencia = "backend/src/domain/ e backend/src/middlewares/errorHandler.js" },
  @{ Numero = 27; Evidencia = "backend/src/repositories/usuarios.repository.js" },
  @{ Numero = 52; Evidencia = "docs/arquitetura/arquitetura.md" },
  @{ Numero = 28; Evidencia = "react/src/services/authService.js" },
  @{ Numero = 29; Evidencia = "backend/.env.example e react/.env.example" },
  @{ Numero = 30; Evidencia = "docs/testes/plano-de-testes.md" },
  @{ Numero = 31; Evidencia = "backend/test/ (39 verificacoes)" },
  @{ Numero = 32; Evidencia = "backend/src/security/senha.js e testes CT-04/CT-07" },
  @{ Numero = 33; Evidencia = "backend/src/domain/validators/usuario.validator.js e CT-08" },
  @{ Numero = 34; Evidencia = "backend/src/domain/validators/usuario.validator.js e CT-09/CT-24" },
  @{ Numero = 35; Evidencia = "backend/src/domain/validators/usuario.validator.js e CT-10/CT-11" },
  @{ Numero = 36; Evidencia = "backend/src/domain/validators/usuario.validator.js e CT-12/CT-13" },
  @{ Numero = 38; Evidencia = "react/src/pages/Login.jsx e react/src/routes/AppRoutes.jsx" },
  @{ Numero = 39; Evidencia = "react/src/pages/Cadastro.jsx (mensagem de sucesso)" },
  @{ Numero = 37; Evidencia = ".github/workflows/ci.yml" },
  @{ Numero = 53; Evidencia = "docs/testes/evidencias-testes.md, docs/uso-de-ia.md e rubrica/autoavaliacao-entregas.md" }
)

foreach ($item in $issues) {
  $numero = $item.Numero
  $corpo = "Entregue e verificado nesta consolidacao. Evidencia: $($item.Evidencia). Documentacao: docs/sprints/."
  Write-Host "Comentando e fechando #$numero..."
  gh issue comment $numero --repo $repo --body $corpo
  gh issue close $numero --repo $repo
}

Write-Host "Issues concluidas fechadas. Verifique o GitHub Project para atualizar os estados."
