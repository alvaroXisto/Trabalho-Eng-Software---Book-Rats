# Arquitetura do sistema — BookRats

> Sprint 6. Issue: [#52 — BR-14 Documentar arquitetura (contexto, contêineres, implantação)](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/52).
> Atualizado na Sprint 8 para refletir a versão implementada. Diagramas em Mermaid renderizados pelo GitHub.

## 1. Visão geral

O BookRats é uma **aplicação web** organizada em dois contêineres principais:

1. **SPA (Single Page Application)** em React, responsável pela interface e pelas validações de formulário.
2. **API HTTP** em Node.js/Express, responsável por regras de negócio, validação autoritativa, hash de senha e persistência.

O estilo arquitetural predominante é **cliente-servidor em camadas**, com separação de interesses entre interface, aplicação, domínio e infraestrutura. É uma arquitetura monolítica modular — adequada ao tamanho da equipe e ao prazo —, mas com fronteiras que permitem evoluir para banco de dados real e novos módulos sem reescrever o núcleo.

## 2. Diagrama de contexto

**Finalidade:** mostrar o sistema, seus usuários e sistemas externos.

```mermaid
flowchart LR
  Visitante[Visitante]
  Usuario[Usuário autenticado]
  Sistema[["BookRats<br/>(aplicação web)"]]
  GoogleBooks[["Google Books API<br/>(evolução futura)"]]
  GitHub[["GitHub<br/>repositório, Project e Actions"]]

  Visitante -->|acessa cadastro e login| Sistema
  Usuario -->|gerencia leitura e perfil| Sistema
  Sistema -.->|consulta livros - planejado| GoogleBooks
  Sistema -.->|versionamento e CI| GitHub
```

**Observações:** no MVP, a busca de livros (HU-02) usa um catálogo local de 22 obras; a integração com Google Books permanece como evolução futura. O GitHub é usado como repositório, backlog (Project) e execução de CI.

## 3. Diagrama de contêineres

**Finalidade:** mostrar as partes executáveis e a comunicação entre elas.

```mermaid
flowchart TB
  subgraph Navegador[Navegador do usuário]
    SPA["SPA React 19 + Vite 8 + Tailwind 4<br/>react/"]
    Sessao["sessionStorage<br/>(estado de interface)"]
    SPA --- Sessao
  end

  subgraph Servidor[Servidor de aplicação]
    API["API Node.js 20+ / Express 4<br/>backend/"]
    Memoria[("Repositórios em memória<br/>usuários, biblioteca, metas e feed")]
    API --> Memoria
  end

  subgraph CI[Integração contínua]
    Actions["GitHub Actions<br/>.github/workflows/ci.yml"]
  end

  SPA -->|"HTTP/JSON<br/>/api/usuarios<br/>/api/livros<br/>/api/usuarios/:id/biblioteca<br/>/api/usuarios/:id/metas<br/>/api/feed"| API
  Actions -.->|"npm ci + npm test + lint + build"| API
  Actions -.->|"lint + build"| SPA
```

**Responsabilidades e interfaces:**

| Contêiner | Responsabilidade | Interfaces |
|---|---|---|
| SPA React | Renderizar telas, validar campos, chamar a API, manter sessão de interface. | HTTP/JSON para a API; `sessionStorage` no navegador. |
| API Express | Expor endpoints, validar dados, aplicar regras, proteger senha e responder JSON. | HTTP/JSON; contrato de repositório para persistência. |
| Repositório em memória | Armazenar usuários durante a execução. | Contrato `UsuariosRepository`. |
| GitHub Actions | Executar testes, lint e build. | Push/PR no GitHub. |

## 4. Diagrama de componentes da API

**Finalidade:** detalhar as camadas internas do backend.

```mermaid
flowchart LR
  Cliente[Cliente HTTP / SPA]

  subgraph API[backend/src]
    Rotas["routes/usuarios.routes.js<br/>routes/health.routes.js"]
    Controller["controllers/usuarios.controller.js"]
    Servico["services/usuarios.service.js<br/>(fábrica + casos de uso)"]
    Validador["domain/validators/usuario.validator.js"]
    Entidade["domain/Usuario.js"]
    Erro["domain/ErroDeDominio.js"]
    Repositorio["repositories/usuarios.repository.js"]
    Senha["security/senha.js"]
    Middleware["middlewares/errorHandler.js"]
    Config["config/env.js"]
  end

  Cliente --> Rotas
  Rotas --> Controller
  Controller --> Servico
  Servico --> Validador
  Validador --> Erro
  Servico --> Entidade
  Servico --> Repositorio
  Servico --> Senha
  Controller -.->|next(erro)| Middleware
  Config --> Rotas
```

**Regras de dependência:**

- `routes` conhece `controllers`; não contém regra de negócio.
- `controllers` traduzem HTTP e delegam ao serviço; não validam regras de domínio.
- `services` orquestram casos de uso e dependem de contratos (`UsuariosRepository`) e módulos de domínio/segurança.
- `domain` não importa Express, banco ou variáveis de ambiente.
- `middlewares/errorHandler` é o único ponto que traduz `ErroDeDominio` em status HTTP.
- `config/env.js` é o único ponto de leitura de `process.env`.

## 5. Justificativa das tecnologias e do estilo

| Tecnologia/decisão | Por que foi escolhida | Alternativas descartadas |
|---|---|---|
| React + Vite | Componentização, recarga rápida, build leve e familiaridade da equipe. | Next.js (SSR desnecessário), Vue (menos familiaridade). |
| Tailwind CSS | Layout responsivo rápido e paleta centralizada em `@theme`. | CSS puro (mais lento), bibliotecas de componentes (peso). |
| Node.js + Express | Mesma linguagem do front, baixo custo e ecossistema. | Spring Boot/FastAPI (troca de linguagem), NestJS (complexidade). |
| JavaScript ESM | Simplicidade e suporte nativo no Node 20+. | TypeScript (não adotado por prazo). |
| `node:test` + `node:assert` | Sem dependências extras; suficiente para unidade e integração. | Jest/Vitest (dependências adicionais). |
| `scrypt` nativo | Hash resistente e sem dependência externa. | bcrypt (dependência nativa), texto puro (inaceitável). |
| Repositório em memória | Permite entregar o fluxo completo sem infraestrutura de banco. | Banco real (fora do prazo; BR-36). |
| Camadas + Repository | Baixo acoplamento e testabilidade. | Monolito em `app.js` (difícil de manter). |

## 6. Relação entre requisitos não funcionais e decisões arquiteturais

| RNF | Decisão arquitetural correspondente | Evidência |
|---|---|---|
| RNF-01 Manutenibilidade | Camadas + domínio isolado de HTTP; controller magro. | `backend/src/{routes,controllers,services,domain}` |
| RNF-02 Segurança | Hash `scrypt` com salt; resposta pública sem `senhaHash`; erro genérico no login. | `security/senha.js`, `domain/Usuario.js`, testes CT-04/07/16 |
| RNF-03 Usabilidade | SPA com validação por campo e mensagens; layout responsivo. | `react/src/pages`, `components/FormField.jsx` |
| RNF-04 Testabilidade | Serviço testável por injeção; 39 verificações; CI. | `backend/test`, `.github/workflows/ci.yml` |
| RNF-05 Portabilidade | `config/env.js`, `.env.example`, `VITE_API_URL`. | `backend/.env.example`, `react/.env.example` |
| RNF-06 Desempenho | `scrypt` com parâmetros padrão; operações locais abaixo de 500 ms. | Testes de serviço/API |
| RNF-07 Disponibilidade | `GET /api/health` + log de erros inesperados. | `routes/health.routes.js`, `middlewares/errorHandler.js` |

## 7. Visão de implantação e execução

### 7.1 Ambiente local (documentado e testado)

```mermaid
flowchart LR
  Dev[Desenvolvedor] -->|npm run dev| Vite[Vite dev server<br/>http://localhost:5173]
  Dev -->|npm run dev| Node[API Express<br/>http://localhost:3000]
  Vite -->|fetch VITE_API_URL| Node
  Node -->|CORS_ORIGIN| Vite
```

**Passos:**

```bash
# Terminal 1 — API
cd backend
cp .env.example .env
npm install
npm run dev

# Terminal 2 — SPA
cd react
cp .env.example .env
npm install
npm run dev
```

Acesse `http://localhost:5173`. A API responde em `http://localhost:3000` e o CORS aceita a origem do Vite.

### 7.2 Implantação em produção (prevista)

| Parte | Opção sugerida | Observação |
|---|---|---|
| SPA | Vercel, Netlify ou GitHub Pages | Requer `VITE_API_URL` apontando para a API pública. |
| API | Render, Railway, Fly.io ou VPS | Requer `PORT`, `CORS_ORIGIN` e, futuramente, banco de dados. |
| Banco | PostgreSQL | Substituir `InMemoryUsuariosRepository` por uma implementação do mesmo contrato (BR-36). |

> **Situação atual:** a aplicação não está publicada; a execução local está documentada no README. O link de publicação será adicionado na entrega final, se houver deploy.

## 8. CI/CD

O workflow `.github/workflows/ci.yml` executa:

1. **Backend:** `npm ci` e `npm test` (61 verificações).
2. **Frontend:** `npm ci`, `npm run lint` e `npm run build`.

Gatilhos: `push` e `pull_request` para `main`. Não há deploy automatizado nesta versão.

## 9. Limitações arquiteturais conhecidas

- **Persistência volátil:** reiniciar a API apaga usuários, biblioteca, metas e feed (repositórios em memória).
- **Ausência de autenticação stateless:** o login valida credenciais, mas não emite token/JWT; a “sessão” do front é apenas estado de interface em `sessionStorage`.
- **Sem verificação de e-mail:** o status `nao_validado` não bloqueia o login no MVP.
- **Sem rate limiting:** não há proteção contra força bruta nesta versão (trabalho futuro).
- **Refinamentos de produto pendentes:** busca externa, upload manual, cronômetro, metas por tempo/páginas/porcentagem, ofensiva e reações por emoji. Busca local, biblioteca, registro de leitura, meta anual, feed e postagens estão implementados.
- **Sem observabilidade estruturada:** logs apenas no console.

## 10. Rastreabilidade para diretórios reais

| Elemento do diagrama | Diretório/arquivo |
|---|---|
| SPA React | [`react/src`](../../react/src) |
| Rotas do SPA | [`react/src/routes/AppRoutes.jsx`](../../react/src/routes/AppRoutes.jsx) |
| Serviços de API | [`react/src/services`](../../react/src/services) |
| Catálogo local | [`backend/src/data/livros.catalogo.js`](../../backend/src/data/livros.catalogo.js) |
| API Express | [`backend/src/app.js`](../../backend/src/app.js) |
| Rotas | [`backend/src/routes`](../../backend/src/routes) |
| Controllers | [`backend/src/controllers`](../../backend/src/controllers) |
| Services | [`backend/src/services`](../../backend/src/services) |
| Domínio | [`backend/src/domain`](../../backend/src/domain) |
| Repositórios | [`backend/src/repositories`](../../backend/src/repositories) |
| Segurança | [`backend/src/security`](../../backend/src/security) |
| Middlewares | [`backend/src/middlewares`](../../backend/src/middlewares) |
| Configuração | [`backend/src/config/env.js`](../../backend/src/config/env.js) |
| Testes | [`backend/test`](../../backend/test) |
| CI | [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) |
