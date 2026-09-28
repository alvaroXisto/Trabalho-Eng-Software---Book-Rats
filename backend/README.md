# BookRats API

Backend do BookRats — aplicação de incentivo à leitura. Serviço HTTP construído com Node.js, Express e JavaScript (ESM).

## Pré-requisitos

- Node.js 20 ou superior
- npm

## Como executar

```bash
cd backend
npm install
npm run dev
```

O servidor inicia na porta definida em `.env` (padrão `3000`).

Para usar um arquivo de variáveis de ambiente:

```bash
cp .env.example .env
```

## Endpoints

| Método | Rota                | Descrição                                        |
|--------|---------------------|--------------------------------------------------|
| GET    | `/api/health`       | Verifica se o serviço está no ar                 |
| POST   | `/api/usuarios`     | Cadastra um usuário (HU-01)                      |

### POST /api/usuarios

**Requisição:**

```json
{
  "nome": "Maike",
  "sobrenome": "Rosa",
  "email": "maike@exemplo.com"
}
```

**Resposta — sucesso (201):**

```json
{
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

## Estrutura

```text
backend/
├── src/
│   ├── server.js                 # ponto de entrada
│   ├── app.js                    # configuração do Express
│   ├── routes/                   # definição das rotas HTTP
│   ├── controllers/              # tratamento das requisições
│   └── services/                 # regras de negócio
├── .env.example
├── .gitignore
└── package.json
```

Em `src/services/usuarios.service.js` o usuário cadastrado é mantido em memória. A persistência em banco de dados será implementada em uma sprint futura, mantendo o contrato da API.