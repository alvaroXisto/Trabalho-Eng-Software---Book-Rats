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
│   ├── config/                   # acesso às variáveis de ambiente
│   ├── domain/                   # entidades e erros de negócio
│   ├── middlewares/              # tratamento central de erros
│   ├── routes/                   # definição das rotas HTTP
│   ├── controllers/              # tradução HTTP -> serviço
│   └── services/                 # casos de uso
├── test/                         # testes automatizados (node --test)
├── .env.example
├── .gitignore
└── package.json
```

## Arquitetura em camadas

A API segue uma separação de responsabilidades em que cada camada depende
apenas da camada de domínio:

| Camada | Responsabilidade |
|---|---|
| `routes` | Mapeia método + caminho para um controller |
| `controllers` | Traduz a requisição HTTP e delega ao serviço (controller enxuto) |
| `services` | Casos de uso e coordenação das regras |
| `domain` | Entidades (`Usuario`) e erros de negócio (`AppError`) |
| `middlewares` | Tratamento centralizado de erros |

Erros de negócio são sinalizados pela camada de domínio com `AppError`
(código + status HTTP) e convertidos em respostas padronizadas
(`{ code, message }`) pelo middleware `errorHandler`.

Os dados do usuário são mantidos em memória (`src/services/usuarios.service.js`).
A persistência em banco de dados será implementada em uma sprint futura,
mantendo o contrato da API.

## Testes

```bash
cd backend
npm test
```

Executa a suíte com o runner nativo do Node (`node --test`).