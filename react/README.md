# BookRats Web

Front-end do BookRats, feito com React 19, Vite 8, Tailwind CSS 4 e React Router 7.

## Como executar

```bash
cd react
cp .env.example .env      # Windows: copy .env.example .env
npm install
npm run dev
```

Acesse `http://localhost:5173`.

> O back-end deve estar em execução em `http://localhost:3000` (ver `backend/README.md`).

## Variáveis de ambiente

| Variável | Padrão | Descrição |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3000/api` | URL base da API (sem barra final) |

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Build de produção em `dist/` |
| `npm run lint` | ESLint |
| `npm run preview` | Pré-visualização do build |

## Telas

| Rota | Tela | Requisito |
|---|---|---|
| `/` | Página inicial com proposta e CTA | — |
| `/cadastro` | Cadastro de usuário (HU-01) | RF-01 |
| `/login` | Login de usuário (HU-00) | RF-02 |

## Estrutura

```text
react/
├── public/
├── src/
│   ├── assets/
│   ├── components/          # Header, Hero, AuthLayout, FormField
│   ├── pages/               # Home, Cadastro, Login
│   ├── routes/              # AppRoutes
│   ├── services/            # authService (API) e sessionService
│   ├── App.jsx
│   ├── index.css            # Tailwind + paleta
│   └── main.jsx
├── .env.example
└── vite.config.js
```

## Integração com a API

O serviço [`src/services/authService.js`](src/services/authService.js) usa `fetch` com `VITE_API_URL`, timeout de 10 segundos e tratamento de erros por código (`EMAIL_JA_CADASTRADO`, `CREDENCIAIS_INVALIDAS`, `ERRO_DE_REDE` etc.).

O `sessionService.js` guarda apenas os dados públicos do usuário em `sessionStorage` para exibir o estado logado. **Não é um mecanismo de autenticação seguro** — token/JWT estão no backlog futuro.

## Qualidade

```bash
npm run lint
npm run build
```

Ambos devem terminar sem erros (verificado em 23/11/2026).
