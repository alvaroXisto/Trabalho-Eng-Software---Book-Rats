# BookRats — Trabalho Final de Engenharia de Software

Aplicação web de incentivo à leitura que transforma o hábito de ler em um acompanhamento gamificado: registro de progresso, metas, ofensiva de leitura, biblioteca pessoal e feed de postagens em grupos fechados.

## 1. Identificação do projeto

| Campo | Informação |
|---|---|
| Nome do projeto | **BookRats** |
| Problema escolhido | Aplicativo de incentivo à leitura |
| Turma/semestre | GCC188 — Engenharia de Software — 2026/2 (UFLA) |
| Professor | Prof. Johnatan Oliveira |
| Repositório | https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats |
| GitHub Project (backlog) | https://github.com/users/alvaroXisto/projects/2/views/1 |
| Aplicação publicada | Não publicada — execução local documentada na seção 6 |
| Vídeo final | Até 10 minutos, com documentação e demonstração do sistema — gravação manual da equipe (roteiro em [`roteiro-video.md`](docs/apresentacao/roteiro-video.md)) |
| Slides | [`docs/apresentacao/BookRats-slides.pdf`](docs/apresentacao/BookRats-slides.pdf) (roteiro em [`roteiro-apresentacao.md`](docs/apresentacao/roteiro-apresentacao.md)) |

### Integrantes

| Nome completo | Usuário no GitHub | Responsabilidade principal | Outras contribuições |
|---|---|---|---|
| Álvaro de Souza Xisto | [@alvaroXisto](https://github.com/alvaroXisto) | Requisitos | Visão do produto, HUs, modelagem, arquitetura, documentação |
| Eduardo Cintra Costa | [@duds-gif](https://github.com/duds-gif) | Front-end | Tela de cadastro, paleta, componentes, integração |
| Maike Gabriel Rosa | [@oMaike](https://github.com/oMaike) | Back-end | API Express, domínio/validação, Repository, `scrypt`, 61 testes, CI e documentação técnica |
| Reginaldo Oliveira Fernandes | [@Reginald2022](https://github.com/Reginald2022) | Back-end | GitHub Project, backlog BR-01 a BR-37, milestones, critérios de aceitação |
| Alexandre de Castro Nunes Borges Filho | [@aleks-ufla](https://github.com/aleks-ufla) | Back-end | Apoio ao front-end, revisão de artefatos e validação |

### Outras contribuições (detalhamento)

| Integrante | Outras contribuições |
|---|---|
| **Maike Gabriel Rosa** | Refatoração do backend em camadas (`domain`, `repositories`, `services`, `middlewares`); criação do validador de cadastro/login e de `ErroDeDominio`; aplicação do padrão Repository com injeção de dependência; hash de senha com `scrypt`; endpoint de login; catálogo de livros, biblioteca, leituras, metas e feed; suíte com 61 testes automatizados; configuração de CI (GitHub Actions); documentação de arquitetura, padrões, decisões, testes e consolidação das 8 sprints. |
| Álvaro de Souza Xisto | Levantamento e documentação de requisitos, HUs, visão do produto, modelagem, arquitetura e revisão geral dos artefatos. |
| Eduardo Cintra Costa | Implementação das telas de cadastro e login, componentes reutilizáveis, paleta de cores e integração com a API. |
| Reginaldo Oliveira Fernandes | Criação e manutenção do GitHub Project, backlog BR-01 a BR-37, milestones das 8 sprints, labels e critérios de aceitação. |
| Alexandre de Castro Nunes Borges Filho | Apoio ao front-end, revisão dos artefatos e validação dos critérios de aceitação. |

## 2. Resumo da solução

**Problema:** a leitura é um hábito pouco difundido e incentivado. Leitores perdem o controle de páginas lidas, do ritmo e das metas, usando planilhas ou anotações que não engajam.

**Solução:** o BookRats permite que usuários, organizados em grupos fechados, registrem sessões de leitura (tempo e páginas), acompanhem metas e compartilhem postagens com foto/capa, livro, comentário e progresso. Cada check-in é contabilizado, permitindo rankings semanais, mensais e anuais.

**Público principal:** pessoas de diversas faixas etárias que querem desenvolver ou manter o hábito de leitura.

**Funcionalidades prioritárias:** compartilhar postagens, reagir a postagens e sistema de metas/recompensas.

**Estado atual (MVP):** cadastro, login, catálogo de livros com busca, biblioteca pessoal (Quero ler / Lendo / Lido), registro de leitura com páginas e minutos, metas anuais, feed de postagens e curtidas funcionando ponta a ponta. O backend usa validações centralizadas, senha protegida por `scrypt` e suíte de 61 testes. Persistência em banco, upload manual de PDF/EPUB, cronômetro e reações com emoji permanecem como evolução futura.

## 3. Tecnologias

| Camada | Tecnologias |
|---|---|
| Front-end | React 19, Vite 8, Tailwind CSS 4, React Router 7 |
| Back-end | Node.js 20+, Express 4, JavaScript ESM |
| Segurança | `node:crypto` (`scrypt`, salt, `timingSafeEqual`) |
| Testes | `node:test`, `node:assert/strict`, `fetch` nativo |
| Qualidade | ESLint (front), Vite build, GitHub Actions |
| Documentação | Markdown + Mermaid (diagramas versionados) |

## 4. Estrutura do repositório

O projeto é um **monorepo** com front-end e back-end separados. A estrutura equivalente à exigida no Apêndice A é:

```text
/
├── README.md
├── backend/                  # API (equivalente a src/ do back-end)
│   ├── src/
│   │   ├── config/           # variáveis de ambiente
│   │   ├── controllers/      # tradução HTTP
│   │   ├── domain/           # entidade, validador e erros
│   │   ├── middlewares/      # tratamento central de erros
│   │   ├── repositories/     # contrato e implementação em memória
│   │   ├── routes/           # endpoints
│   │   ├── security/         # hash de senha
│   │   ├── services/         # casos de uso
│   │   ├── app.js
│   │   └── server.js
│   ├── test/                 # testes automatizados
│   └── package.json
├── react/                    # SPA (equivalente a src/ + public/ do front-end)
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
├── docs/
│   ├── visao-geral.md
│   ├── backlog-produto.md
│   ├── uso-de-ia.md
│   ├── requisitos/
│   │   ├── requisitos.md
│   │   └── HUs/               # PDFs originais + índice hus.md
│   ├── modelagem/
│   │   ├── modelagem.md
│   │   └── imagens/           # fontes Mermaid (.mmd)
│   ├── projeto/decisoes-de-projeto.md
│   ├── padroes/padroes-de-projeto.md
│   ├── arquitetura/arquitetura.md
│   ├── testes/
│   │   ├── plano-de-testes.md
│   │   └── evidencias-testes.md
│   ├── sprints/sprint-01.md … sprint-08.md
│   ├── evidencias/evidencias.md
│   └── apresentacao/roteiro-apresentacao.md
├── rubrica/autoavaliacao-entregas.md
└── .github/
    ├── ISSUE_TEMPLATE/
    └── workflows/ci.yml
```

**Justificativa da equivalência:** o regulamento permite estrutura equivalente com indicação clara no README. Como o projeto possui duas aplicações (SPA e API), cada uma mantém seu próprio `src` e seu próprio `package.json`; a pasta `test/` fica dentro do backend, que concentra a lógica testável.

## 5. Documentação

| Artefato | Link |
|---|---|
| Visão geral do produto | [docs/visao-geral.md](docs/visao-geral.md) |
| Product Backlog | [docs/backlog-produto.md](docs/backlog-produto.md) |
| Requisitos (RF/RNF/RN/US) | [docs/requisitos/requisitos.md](docs/requisitos/requisitos.md) |
| Histórias de usuário (índice) | [docs/requisitos/HUs/hus.md](docs/requisitos/HUs/hus.md) |
| Modelagem | [docs/modelagem/modelagem.md](docs/modelagem/modelagem.md) |
| Decisões de projeto | [docs/projeto/decisoes-de-projeto.md](docs/projeto/decisoes-de-projeto.md) |
| Padrões de projeto | [docs/padroes/padroes-de-projeto.md](docs/padroes/padroes-de-projeto.md) |
| Arquitetura | [docs/arquitetura/arquitetura.md](docs/arquitetura/arquitetura.md) |
| Plano de testes | [docs/testes/plano-de-testes.md](docs/testes/plano-de-testes.md) |
| Evidências de testes | [docs/testes/evidencias-testes.md](docs/testes/evidencias-testes.md) |
| Uso de IA | [docs/uso-de-ia.md](docs/uso-de-ia.md) |
| Autoavaliação | [rubrica/autoavaliacao-entregas.md](rubrica/autoavaliacao-entregas.md) |
| Roteiro da apresentação | [docs/apresentacao/roteiro-apresentacao.md](docs/apresentacao/roteiro-apresentacao.md) |
| Roteiro do vídeo (até 10 min) | [docs/apresentacao/roteiro-video.md](docs/apresentacao/roteiro-video.md) |

### Sprints

| Sprint | Arquivo | Foco |
|---|---|---|
| 1 | [sprint-01.md](docs/sprints/sprint-01.md) | Problema, visão, Scrum e estrutura inicial |
| 2 | [sprint-02.md](docs/sprints/sprint-02.md) | Requisitos e primeiro fluxo (cadastro) |
| 3 | [sprint-03.md](docs/sprints/sprint-03.md) | Modelagem e rastreabilidade |
| 4 | [sprint-04.md](docs/sprints/sprint-04.md) | Princípios de projeto e refatoração |
| 5 | [sprint-05.md](docs/sprints/sprint-05.md) | Padrão Repository |
| 6 | [sprint-06.md](docs/sprints/sprint-06.md) | Arquitetura e integração front/API |
| 7 | [sprint-07.md](docs/sprints/sprint-07.md) | Testes e correção de defeitos |
| 8 | [sprint-08.md](docs/sprints/sprint-08.md) | Consolidação, evidências e CI |

## 6. Como executar

### Pré-requisitos

- Node.js **20 ou superior** (testado com 24.19.0)
- npm 10 ou superior (testado com 11.17.0)

### 6.1 Back-end (API)

```bash
cd backend
cp .env.example .env      # no Windows: copy .env.example .env
npm install
npm run dev
```

A API inicia em `http://localhost:3000`.

Variáveis (`.env`):

| Variável | Padrão | Descrição |
|---|---|---|
| `PORT` | `3000` | Porta da API |
| `NODE_ENV` | `development` | Ambiente |
| `CORS_ORIGIN` | `http://localhost:5173` | Origem(ns) permitida(s), separadas por vírgula, ou `*` |

### 6.2 Front-end (SPA)

```bash
cd react
cp .env.example .env      # no Windows: copy .env.example .env
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Variável (`.env`):

| Variável | Padrão | Descrição |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3000/api` | URL base da API (sem barra final) |

### 6.3 Fluxo de demonstração

0. Opcional: com o backend em execução, rode `node scripts/seed-demo.mjs` para criar a conta `demo.bookrats@exemplo.com` / `Senha@123` e dados de exemplo.
1. Abra `http://localhost:5173`.
2. Clique em **Criar conta** e preencha nome, sobrenome, e-mail, senha com caractere especial e confirmação.
3. Veja a mensagem de conta criada com status **não validado**; clique em **Fazer login**.
4. Autentique com o mesmo e-mail e senha; o sistema abre o painel `/inicio`.
5. Em **Explorar**, busque por título/autor e adicione livros à biblioteca.
6. Em **Biblioteca**, altere o status e registre páginas/minutos lidos; o progresso é atualizado automaticamente.
7. Em **Feed**, publique uma leitura e curta postagens; em **Metas**, defina a meta anual e acompanhe o progresso.
8. Em **Perfil**, veja o resumo e encerre a sessão.

## 7. API

| Método | Rota | Descrição | Sucesso | Erros principais |
|---|---|---|---|---|
| GET | `/api/health` | Verifica o serviço | 200 `{ "status": "ok" }` | — |
| POST | `/api/usuarios` | Cadastra usuário (HU-01) | 201 com dados públicos | 400 validação; 409 e-mail duplicado |
| POST | `/api/usuarios/login` | Autentica usuário (HU-00) | 200 com dados públicos | 400 validação; 401 credenciais |
| GET | `/api/livros?q=&genero=` | Busca no catálogo local (HU-02) | 200 lista de livros | — |
| GET | `/api/usuarios/:id/biblioteca` | Lista a biblioteca do usuário (HU-03) | 200 lista de itens | 404 usuário |
| POST | `/api/usuarios/:id/biblioteca` | Adiciona livro (`livroId`, `status`) | 201 item | 404 livro; 409 duplicado |
| PATCH | `/api/usuarios/:id/biblioteca/:itemId` | Atualiza status/página | 200 item | 400/404 |
| DELETE | `/api/usuarios/:id/biblioteca/:itemId` | Remove livro | 200 `{ removido: true }` | 404 |
| POST | `/api/usuarios/:id/biblioteca/:itemId/leituras` | Registra páginas/minutos (HU-05) | 201 item + sessão | 400/404 |
| GET | `/api/usuarios/:id/estatisticas` | Totais de leitura | 200 estatísticas | 404 usuário |
| GET | `/api/usuarios/:id/metas?ano=` | Consulta meta anual (HU-06) | 200 meta | 400/404 |
| PUT | `/api/usuarios/:id/metas` | Define meta (`ano`, `quantidadeLivros`) | 200 meta | 400/404 |
| GET | `/api/feed?usuarioId=` | Lista postagens (HU-07) | 200 posts | — |
| POST | `/api/feed` | Publica leitura (`usuarioId`, `livroId`, `texto`) | 201 post | 400/404 |
| POST | `/api/feed/:postId/curtidas` | Alterna curtida (`usuarioId`) | 200 contagem | 404 |

### Exemplo de cadastro

```bash
curl -X POST http://localhost:3000/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Maike",
    "sobrenome": "Rosa",
    "email": "maike@exemplo.com",
    "senha": "Senha@123",
    "confirmarSenha": "Senha@123"
  }'
```

**201 Created**

```json
{
  "id": 1,
  "nome": "Maike",
  "sobrenome": "Rosa",
  "email": "maike@exemplo.com",
  "status": "nao_validado"
}
```

**409 Conflict**

```json
{
  "code": "EMAIL_JA_CADASTRADO",
  "message": "Já existe um usuário com o e-mail informado."
}
```

### Códigos de erro

| Código | Status | Quando ocorre |
|---|---|---|
| `DADOS_INCOMPLETOS` | 400 | Campo obrigatório ausente/vazio |
| `DADOS_INVALIDOS` | 400 | Tipo incorreto (ex.: e-mail numérico) |
| `NOME_INVALIDO` | 400 | Nome/sobrenome acima de 50 caracteres |
| `EMAIL_INVALIDO` | 400 | Formato de e-mail inválido |
| `SENHA_INVALIDA` | 400 | Senha sem caractere especial |
| `SENHA_NAO_CONFERE` | 400 | Confirmação diferente da senha |
| `EMAIL_JA_CADASTRADO` | 409 | E-mail já existe |
| `CREDENCIAIS_INVALIDAS` | 401 | E-mail ou senha incorretos |
| `USUARIO_INVALIDO` | 400 | Identificador de usuário inválido |
| `USUARIO_NAO_ENCONTRADO` | 404 | Usuário inexistente |
| `LIVRO_OBRIGATORIO` | 400 | Livro não informado |
| `TEXTO_OBRIGATORIO` | 400 | Comentário vazio no feed |
| `TEXTO_LONGO` | 400 | Comentário acima de 280 caracteres |
| `PAGINA_INVALIDA` | 400 | Página fora do intervalo do livro |
| `LIVRO_JA_CONCLUIDO` | 400 | Tentativa de registrar leitura em livro concluído |
| `ANO_INVALIDO` | 400 | Ano da meta fora do intervalo permitido |
| `LIVRO_NAO_ENCONTRADO` | 404 | Livro fora do catálogo |
| `LIVRO_JA_NA_BIBLIOTECA` | 409 | Livro repetido na biblioteca |
| `ITEM_NAO_ENCONTRADO` | 404 | Item fora da biblioteca do usuário |
| `STATUS_INVALIDO` | 400 | Status diferente de `quero_ler`, `lendo` ou `lido` |
| `LEITURA_INVALIDA` | 400 | Páginas/minutos inválidos |
| `META_INVALIDA` | 400 | Meta fora do intervalo 1–1000 |
| `POST_NAO_ENCONTRADO` | 404 | Publicação inexistente |
| `JSON_INVALIDO` | 400 | Corpo malformado |
| `ROTA_NAO_ENCONTRADA` | 404 | Rota inexistente |
| `ERRO_INTERNO` | 500 | Falha inesperada |

## 8. Testes e qualidade

```bash
# Backend — 61 verificações
cd backend
npm ci
npm test

# Frontend — lint e build
cd ../react
npm ci
npm run lint
npm run build
```

**Situação em 30/11/2026:** 61 testes aprovados, 0 falhas; lint sem erros; build concluído. Detalhes em [docs/testes/evidencias-testes.md](docs/testes/evidencias-testes.md).

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) executa esses comandos em `push` e `pull_request` para `main`.

Verificação funcional rápida da API (sobe uma instância isolada, testa as rotas principais e encerra):

```bash
node scripts/verificar-api.mjs
```

O script `node scripts/seed-demo.mjs` popula a conta e os dados de demonstração quando o backend está em execução.

## 9. Scrum e organização do trabalho

- **Product Backlog:** GitHub Project + [docs/backlog-produto.md](docs/backlog-produto.md), com itens BR-01 a BR-37, prioridades e milestones das 8 sprints.
- **Sprint Backlog:** seção 4 de cada arquivo em `docs/sprints/`.
- **Estados:** A fazer, Em andamento, Em revisão e Concluído.
- **Rituais:** reuniões de planejamento e revisão registradas na seção 10 de cada sprint.
- **Rastreabilidade:** cada sprint contém tabela item → Issue/requisito → artefato/código → evidência.

## 10. Uso de Inteligência Artificial

O grupo utilizou IA como apoio à redação, refatoração e testes, com revisão humana e validação por execução. O registro completo (ferramentas, finalidades, artefatos e cuidados) está em [docs/uso-de-ia.md](docs/uso-de-ia.md).

## 11. Limitações conhecidas e pendências

1. **Persistência em memória:** usuários, biblioteca, metas e feed são perdidos ao reiniciar a API (BR-36).
2. **Sessão sem token:** o login valida credenciais, mas não emite JWT; a sessão do front é apenas estado de interface.
3. **Sem verificação de e-mail:** o status `nao_validado` não bloqueia o login e nenhum e-mail é enviado.
4. **Sem rate limiting** no login.
5. **Busca em catálogo local:** a busca usa um catálogo de 22 livros, sem integração externa com Google Books; o cadastro manual de PDF/EPUB não foi implementado.
6. **Registro de leitura simplificado:** informa páginas e minutos manualmente, sem cronômetro iniciar/pausar/encerrar.
7. **Feed com curtidas:** reações por emoji e grupos fechados ainda não foram implementados.
8. **Sem deploy público:** execução local documentada.
9. **Slides e vídeo:** slides em PDF e vídeo de até 10 minutos com documentação e demonstração.

## 12. Publicação, tags e entrega final

### 12.1 Enviar o código

```bash
git add .
git commit -m "Consolida documentação e incrementos das sprints 1 a 8"
git push origin main
```

### 12.2 Criar e publicar as tags

As tags devem apontar para o commit de encerramento de cada sprint. Como as entregas anteriores foram consolidadas no mesmo commit desta publicação, o grupo deve criar as tags retroativamente **após** o push, registrando a data de cada entrega no título da tag anotada:

```bash
git tag -a sprint-01 -m "Sprint 1 - encerrada em 24/08/2026"
git tag -a sprint-02 -m "Sprint 2 - encerrada em 14/09/2026"
git tag -a sprint-03 -m "Sprint 3 - encerrada em 28/09/2026"
git tag -a sprint-04 -m "Sprint 4 - encerrada em 13/10/2026"
git tag -a sprint-05 -m "Sprint 5 - encerrada em 26/10/2026"
git tag -a sprint-06 -m "Sprint 6 - encerrada em 09/11/2026"
git tag -a sprint-07 -m "Sprint 7 - encerrada em 16/11/2026"
git tag -a sprint-08 -m "Sprint 8 - encerrada em 23/11/2026"
git tag -a versao-final -m "Versao final - 30/11/2026"
git push origin --tags
```

> Script auxiliar: [`scripts/publicar-tags.ps1`](scripts/publicar-tags.ps1) (Windows/PowerShell).

### 12.3 Enviar no UFLA Virtual

Para cada sprint: link permanente da tag (`https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/releases/tag/sprint-0X`), link do arquivo `docs/sprints/sprint-0X.md` na tag e, quando houver, link da aplicação.

### 12.4 Entrega final (30/11/2026)

- [x] Slides em PDF em `docs/apresentacao/BookRats-slides.pdf`.
- [x] Roteiro de demonstração em `docs/apresentacao/roteiro-apresentacao.md`.
- [x] Roteiro do vídeo em `docs/apresentacao/roteiro-video.md`.
- [ ] Vídeo de até 10 minutos com documentação e demonstração — gravação manual da equipe (o projeto gera os slides em PDF, não o vídeo).
- [x] Tag `versao-final` publicada.
- [ ] Links enviados no UFLA Virtual.

### 12.5 Fechar as issues concluídas

Depois do push, execute o script para comentar e fechar as issues implementadas (com evidência):

```powershell
powershell -ExecutionPolicy Bypass -File scripts/fechar-issues.ps1
```

## 13. Histórico de entregas

| Sprint | Data | Entrega | Situação |
|---|---|---|---|
| 1 | 24/08/2026 | Visão, backlog e estrutura inicial | Concluída |
| 2 | 14/09/2026 | Requisitos e cadastro | Concluída |
| 3 | 28/09/2026 | Modelagem | Concluída |
| 4 | 13/10/2026 | Decisões e refatoração | Concluída |
| 5 | 26/10/2026 | Padrão Repository | Concluída |
| 6 | 09/11/2026 | Arquitetura e integração | Concluída |
| 7 | 16/11/2026 | Testes e defeitos | Concluída |
| 8 | 23/11/2026 | Consolidação, CI e evidências | Concluída |
| Final | 30/11/2026 | Funcionalidades completas, slides, roteiro, vídeo de até 10 min e tag `versao-final` | Em finalização |
