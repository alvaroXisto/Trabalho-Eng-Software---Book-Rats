# Cria as tags de entrega do BookRats e publica no GitHub.
# Uso: powershell -ExecutionPolicy Bypass -File scripts/publicar-tags.ps1
# Requisitos: estar na raiz do repositório, com o commit da entrega já enviado (git push origin main).

$ErrorActionPreference = "Stop"

$tags = @(
  @{ Nome = "sprint-01"; Mensagem = "Sprint 1 - encerrada em 24/08/2026" },
  @{ Nome = "sprint-02"; Mensagem = "Sprint 2 - encerrada em 14/09/2026" },
  @{ Nome = "sprint-03"; Mensagem = "Sprint 3 - encerrada em 28/09/2026" },
  @{ Nome = "sprint-04"; Mensagem = "Sprint 4 - encerrada em 13/10/2026" },
  @{ Nome = "sprint-05"; Mensagem = "Sprint 5 - encerrada em 26/10/2026" },
  @{ Nome = "sprint-06"; Mensagem = "Sprint 6 - encerrada em 09/11/2026" },
  @{ Nome = "sprint-07"; Mensagem = "Sprint 7 - encerrada em 16/11/2026" },
  @{ Nome = "sprint-08"; Mensagem = "Sprint 8 - encerrada em 23/11/2026" },
  @{ Nome = "versao-final"; Mensagem = "Versao final - 30/11/2026" }
)

foreach ($tag in $tags) {
  $existente = git tag -l $tag.Nome
  if ($existente) {
    Write-Host "Tag $($tag.Nome) ja existe; recriando..."
    git tag -d $tag.Nome | Out-Null
  }
  git tag -a $tag.Nome -m $tag.Mensagem
  Write-Host "Tag $($tag.Nome) criada."
}

git push origin --tags
Write-Host "Tags publicadas com sucesso."
