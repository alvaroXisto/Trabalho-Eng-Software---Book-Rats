# BookRats API

API HTTP do BookRats — aplicação de incentivo à leitura. Construída com Node.js 20+, Express 4 e JavaScript ESM.

## Requisitos

- Node.js 20 ou superior
- npm

## Como executar

```bash
cd backend
cp .env.example .env      # Windows: copy .env.example .env
npm install
npm run dev
```

O servidor inicia na porta definida em `.env` (padrão `3000`).

## Variáveis de ambiente

| Variável | Padrão | Descrição |
|---|---|---|
| `PORT` | `3000` | Porta HTTP |
| `NODE_ENV` | `development` | Ambiente de execução |
| `CORS_ORIGIN` | `http://localhost:5173` | Origens permitidas (separadas por vírgula) ou `*` |

## Endpoints

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| GET | `/api/health` | Verifica se o serviço está no ar | 200 `{ "status": "ok" }` |
| POST | `/api/usuarios` | Cadastra usuário (HU-01) | 201 com dados públicos |
| POST | `/api/usuarios/login` | Autentica usuário (HU-00) | 200 com dados públicos |

### POST /api/usuarios

**Requisição:**

```json
{
  "nome": "Maike",
  "sobrenome": "Rosa",
  "email": "maike@exemplo.com",
  "senha": "Senha@123",
  "confirmarSenha": "Senha@123"
}
```

**Resposta — sucesso (201):**

```json
{
  "id": 1,
  "nome": "Maike",
  "sobrenome": "Rosa",
  "email": "maike@exemplo.com",
  "status": "nao_validado"
}
```

**Resposta — e-mail já cadastrado (409):**

```json
{
  "code": "EMAIL_JA_CADASTRADO",
  "message": "Já existe um usuário com o e-mail informado."
}
```

### POST /api/usuarios/login

**Requisição:**

```json
{
  "email": "maike@exemplo.com",
  "senha": "Senha@123"
}
```

**Resposta — sucesso (200):** dados públicos do usuário (sem hash de senha).

**Resposta — credenciais inválidas (401):**

```json
{
  "code": "CREDENCIAIS_INVALIDAS",
  "message": "E-mail ou senha inválidos."
}
```

## Códigos de erro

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
| `JSON_INVALIDO` | 400 | Corpo da requisição malformado |
| `ROTA_NAO_ENCONTRADA` | 404 | Rota inexistente |
| `ERRO_INTERNO` | 500 | Falha inesperada |

## Segurança

- Senhas são armazenadas como hash `scrypt` com salt aleatório de 16 bytes, no formato `scrypt$salt$hash`.
- O hash nunca é retornado pela API.
- A verificação usa `timingSafeEqual`.
- O login retorna mensagem genérica, sem indicar se o e-mail existe.

## Testes

```bash
npm test
```

Suíte com 39 verificações (`node:test`), cobrindo validador, entidade, hash, serviço, controller e integração HTTP. Situação em 23/11/2026: 39 aprovadas, 0 falhas.

## Estrutura

```text
backend/
├── src/
│   ├── config/env.js             # variáveis de ambiente
│   ├── controllers/              # tradução HTTP
│   ├── domain/                   # entidade, validador e ErroDeDominio
│   ├── middlewares/              # tratamento central de erros
│   ├── repositories/             # contrato + implementação em memória
│   ├── routes/                   # endpoints
│   ├── security/                 # hash de senha (scrypt)
│   ├── services/                 # casos de uso
│   ├── app.js                    # configuração do Express
│   └── server.js                 # ponto de entrada
├── test/                         # testes automatizados
├── .env.example
└── package.json
```

## Limitações

- Persistência em memória: os dados são perdidos ao reiniciar o servidor (BR-36).
- Login sem token/JWT: a API apenas valida credenciais.
- Sem verificação de e-mail e sem rate limiting.

Documentação completa: [`docs/arquitetura/arquitetura.md`](../docs/arquitetura/arquitetura.md) e [`docs/padroes/padroes-de-projeto.md`](../docs/padroes/padroes-de-projeto.md).
