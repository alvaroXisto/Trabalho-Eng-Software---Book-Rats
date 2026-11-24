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
| Vídeo final | Não será entregue (decisão do grupo em 23/11/2026) |
| Slides | [`docs/apresentacao/BookRats-slides.pdf`](docs/apresentacao/BookRats-slides.pdf) (roteiro em [`roteiro-apresentacao.md`](docs/apresentacao/roteiro-apresentacao.md)) |

### Integrantes

| Nome completo | Usuário no GitHub | Responsabilidade principal | Outras contribuições |
|---|---|---|---|
| Álvaro de Souza Xisto | [@alvaroXisto](https://github.com/alvaroXisto) | Requisitos | Visão do produto, HUs, modelagem, arquitetura, documentação |
| Eduardo Cintra Costa | [@duds-gif](https://github.com/duds-gif) | Front-end | Tela de cadastro, paleta, componentes, integração |
| Maike Gabriel Rosa | [@oMaike](https://github.com/oMaike) | Back-end | API Express, domínio/validação, Repository, `scrypt`, 39 testes, CI e documentação técnica |
| Reginaldo Oliveira Fernandes | [@Reginald2022](https://github.com/Reginald2022) | Back-end | GitHub Project, backlog BR-01 a BR-37, milestones, critérios de aceitação |
| Alexandre de Castro Nunes Borges Filho | [@aleks-ufla](https://github.com/aleks-ufla) | Back-end | Apoio ao front-end, revisão de artefatos e validação |

### Outras contribuições (detalhamento)

| Integrante | Outras contribuições |
|---|---|
| **Maike Gabriel Rosa** | Refatoração do backend em camadas (`domain`, `repositories`, `services`, `middlewares`); criação do validador de cadastro/login e de `ErroDeDominio`; aplicação do padrão Repository com injeção de dependência; hash de senha com `scrypt`; endpoint de login; suíte com 39 testes automatizados; configuração de CI (GitHub Actions); documentação de arquitetura, padrões, decisões, testes e consolidação das 8 sprints. |
| Álvaro de Souza Xisto | Levantamento e documentação de requisitos, HUs, visão do produto, modelagem, arquitetura e revisão geral dos artefatos. |
| Eduardo Cintra Costa | Implementação das telas de cadastro e login, componentes reutilizáveis, paleta de cores e integração com a API. |
| Reginaldo Oliveira Fernandes | Criação e manutenção do GitHub Project, backlog BR-01 a BR-37, milestones das 8 sprints, labels e critérios de aceitação. |
| Alexandre de Castro Nunes Borges Filho | Apoio ao front-end, revisão dos artefatos e validação dos critérios de aceitação. |

## 2. Resumo da solução

**Problema:** a leitura é um hábito pouco difundido e incentivado. Leitores perdem o controle de páginas lidas, do ritmo e das metas, usando planilhas ou anotações que não engajam.

**Solução:** o BookRats permite que usuários, organizados em grupos fechados, registrem sessões de leitura (tempo e páginas), acompanhem metas e compartilhem postagens com foto/capa, livro, comentário e progresso. Cada check-in é contabilizado, permitindo rankings semanais, mensais e anuais.

**Público principal:** pessoas de diversas faixas etárias que querem desenvolver ou manter o hábito de leitura.

**Funcionalidades prioritárias:** compartilhar postagens, reagir a postagens e sistema de metas/recompensas.

**Estado atual (MVP):** cadastro e login funcionando ponta a ponta, com validações no front e no back, senha protegida por `scrypt` e suíte de 39 testes. As demais funcionalidades estão modeladas e priorizadas no backlog futuro.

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

1. Abra `http://localhost:5173`.
2. Clique em **Criar conta** e preencha nome, sobrenome, e-mail, senha com caractere especial e confirmação.
3. Veja a mensagem de conta criada com status **não validado**.
4. Clique em **Entrar** e autentique com o mesmo e-mail e senha.
5. O Header passa a exibir “Olá, {nome}” e a opção **Sair**.

## 7. API

| Método | Rota | Descrição | Sucesso | Erros principais |
|---|---|---|---|---|
| GET | `/api/health` | Verifica o serviço | 200 `{ "status": "ok" }` | — |
| POST | `/api/usuarios` | Cadastra usuário (HU-01) | 201 com dados públicos | 400 validação; 409 e-mail duplicado |
| POST | `/api/usuarios/login` | Autentica usuário (HU-00) | 200 com dados públicos | 400 validação; 401 credenciais |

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
| `JSON_INVALIDO` | 400 | Corpo malformado |
| `ROTA_NAO_ENCONTRADA` | 404 | Rota inexistente |
| `ERRO_INTERNO` | 500 | Falha inesperada |

## 8. Testes e qualidade

```bash
# Backend — 39 verificações
cd backend
npm ci
npm test

# Frontend — lint e build
cd ../react
npm ci
npm run lint
npm run build
```

**Situação em 23/11/2026:** 39 testes aprovados, 0 falhas; lint sem erros; build concluído. Detalhes em [docs/testes/evidencias-testes.md](docs/testes/evidencias-testes.md).

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) executa esses comandos em `push` e `pull_request` para `main`.

## 9. Scrum e organização do trabalho

- **Product Backlog:** GitHub Project + [docs/backlog-produto.md](docs/backlog-produto.md), com itens BR-01 a BR-37, prioridades e milestones das 8 sprints.
- **Sprint Backlog:** seção 4 de cada arquivo em `docs/sprints/`.
- **Estados:** A fazer, Em andamento, Em revisão e Concluído.
- **Rituais:** reuniões de planejamento e revisão registradas na seção 10 de cada sprint.
- **Rastreabilidade:** cada sprint contém tabela item → Issue/requisito → artefato/código → evidência.

## 10. Uso de Inteligência Artificial

O grupo utilizou IA como apoio à redação, refatoração e testes, com revisão humana e validação por execução. O registro completo (ferramentas, finalidades, artefatos e cuidados) está em [docs/uso-de-ia.md](docs/uso-de-ia.md).

## 11. Limitações conhecidas e pendências

1. **Persistência em memória:** os usuários são perdidos ao reiniciar a API (BR-36).
2. **Sessão sem token:** o login valida credenciais, mas não emite JWT; a sessão do front é apenas estado de interface.
3. **Sem verificação de e-mail:** o status `nao_validado` não bloqueia o login e nenhum e-mail é enviado.
4. **Sem rate limiting** no login.
5. **Funcionalidades de produto no backlog:** busca (BR-29), biblioteca (BR-30), cadastro manual (BR-31), leitura (BR-32), metas (BR-33), feed (BR-34) e postagem (BR-35).
6. **Sem deploy público:** execução local documentada.
7. **Slides e vídeo:** slides produzidos em PDF; o vídeo não será entregue por decisão do grupo (BR-37).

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
- [ ] Vídeo de 7 a 10 minutos — **não será entregue por decisão do grupo**.
- [ ] Tag `versao-final` publicada.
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
| Final | 30/11/2026 | Slides, roteiro e tag `versao-final` (vídeo não entregue por decisão do grupo) | Pendente |
