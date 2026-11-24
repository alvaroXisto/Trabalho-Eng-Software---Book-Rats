# Evidências do projeto — BookRats

Este diretório centraliza as evidências complementares do projeto.

## Evidências principais

| Evidência | Onde encontrar |
|---|---|
| Execução da suíte de testes (39/39) | [`../testes/evidencias-testes.md`](../testes/evidencias-testes.md) |
| Plano e matriz de testes | [`../testes/plano-de-testes.md`](../testes/plano-de-testes.md) |
| Código dos testes | [`../../backend/test`](../../backend/test) |
| Configuração de CI | [`../../.github/workflows/ci.yml`](../../.github/workflows/ci.yml) |
| Diagramas e fontes Mermaid | [`../modelagem`](../modelagem) |
| Rastreabilidade das sprints | [`../sprints`](../sprints) |
| Backlog e milestones | [GitHub Project](https://github.com/users/alvaroXisto/projects/2/views/1) |

## Evidências de execução manual

Para reproduzir a demonstração:

```bash
# Terminal 1 — API
cd backend && npm install && npm run dev

# Terminal 2 — SPA
cd react && npm install && npm run dev
```

Fluxo: acessar `http://localhost:5173` → **Criar conta** → preencher dados válidos → ver mensagem de status “não validado” → **Entrar** com as mesmas credenciais → ver “Olá, {nome}” no Header.

## Observação

Capturas de tela e gravações podem ser adicionadas nesta pasta pela equipe. As evidências textuais (saída de comandos, links para código e testes) já estão versionadas e são verificáveis no repositório, conforme o princípio de evidência verificável do regulamento.
