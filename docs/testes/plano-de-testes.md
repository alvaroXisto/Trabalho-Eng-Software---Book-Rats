# Plano de testes — BookRats

> Sprint 7. Issue: [#30 — BR-17 Elaborar o plano de testes com matriz de rastreabilidade](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/30).
> Execução consolidada em `docs/testes/evidencias-testes.md`. Última atualização: 30/11/2026.

## 1. Escopo

### 1.1 Em escopo

- Fluxo de **cadastro de usuário** (HU-01 / RF-01): validação, unicidade de e-mail, hash de senha e persistência.
- Fluxo de **login** (HU-00 / RF-02): validação de credenciais, mensagens genéricas e resposta 200/401.
- **Validação e consistência de dados** (RF-10): regras de nome, sobrenome, e-mail, senha e confirmação.
- **Catálogo e biblioteca** (HU-02/HU-03): busca, inclusão, mudança de status, remoção e progresso.
- **Registro de leitura** (HU-05): páginas/minutos, atualização de progresso e conclusão automática.
- **Metas** (HU-06): meta anual, progresso e restantes.
- **Feed e postagens** (HU-07/HU-08): criação, listagem e curtidas.
- **API HTTP**: health check, códigos de status, formato de erro e rota inexistente.
- **Interface**: validação local, navegação autenticada, rotas protegidas e build de produção.

### 1.2 Fora de escopo

- Testes de carga e estresse.
- Testes de penetração e análise de vulnerabilidades além do fluxo de senha.
- Testes em dispositivos móveis físicos e navegadores antigos.
- Upload manual de PDF/EPUB, integração com Google Books, cronômetro e reações por emoji (evolução futura).

## 2. Objetivos

1. Verificar se o backend aplica as mesmas regras de aceitação da HU-01, corrigindo os defeitos DEF-01 a DEF-05.
2. Garantir que senhas nunca sejam armazenadas nem retornadas em texto puro.
3. Validar a integração front-end ↔ API e o tratamento de erros (400, 401, 409, 404, 500).
4. Criar uma suíte automatizada executável em CI a cada push/PR.
5. Registrar defeitos e confirmar as correções antes do fechamento da Sprint 8.

## 3. Níveis e tipos de teste

| Nível | O que cobre | Ferramenta |
|---|---|---|
| Unidade | Validador, entidade `Usuario`, hash de senha, controller isolado. | `node:test` + `node:assert/strict` |
| Integração | Serviço + repositório em memória; API Express + serviço + repositório. | `node:test` + `fetch` |
| Sistema (manual) | Fluxo completo no navegador: cadastro, mensagem de sucesso, login, logout. | Navegador + README |
| Estático | Padrões de código do front-end e build de produção. | ESLint + Vite build |

**Tipos:** funcional (fluxos), regressão (DEF-01 a DEF-07), segurança básica (hash e mensagem de login), usabilidade (mensagens por campo e layout responsivo).

## 4. Funcionalidades e riscos prioritários

| Funcionalidade | Risco | Impacto | Prioridade de teste |
|---|---|---|---|
| Cadastro (RF-01) | Regras divergentes entre front e back; e-mail duplicado. | Alto — porta de entrada do produto. | Alta |
| Senha (RNF-02) | Armazenamento inseguro ou vazamento em resposta. | Alto — segurança e confiança. | Alta |
| Login (RF-02) | Autenticação incorreta ou enumeração de usuários. | Alto — acesso indevido. | Alta |
| Validação (RF-10) | Erros 500 para entradas inesperadas. | Médio — experiência e robustez. | Alta |
| Integração front/API (BR-15) | Falha de CORS, URL ou tratamento de erro. | Médio — bloqueia demonstração. | Média |
| Interface (RNF-03) | Mensagens ausentes ou layout quebrado. | Médio — usabilidade. | Média |

## 5. Casos de teste

> **Legenda:** CT = caso de teste. Os casos CT-01 a CT-19 são automatizados no backend; CT-20 a CT-29 são de integração HTTP; CT-30 a CT-51 cobrem biblioteca, leitura, metas e feed. A execução está em `evidencias-testes.md`.

| ID | Requisito | Pré-condição | Passos e dados | Resultado esperado | Nível |
|---|---|---|---|---|---|
| CT-01 | RF-01/RF-10 | Nenhuma | Enviar `{ nome: "  Maike ", sobrenome: " Rosa ", email: " Maike@Exemplo.com ", senha: "Senha@123", confirmarSenha: "Senha@123" }` ao validador. | Dados normalizados (`Maike`, `Rosa`, `maike@exemplo.com`) e senha preservada. | Unidade |
| CT-02 | RF-01 | Nenhuma | Enviar apenas `{ nome, sobrenome }`. | `ErroDeDominio` com código `DADOS_INCOMPLETOS` (400). | Unidade |
| CT-03 | RF-01 | Repositório vazio | Cadastrar usuário válido via serviço. | Retorno com `status: "nao_validado"`, `id` gerado e sem `senhaHash`. | Unidade/integração |
| CT-04 | RNF-02 | Usuário cadastrado | Inspecionar o registro salvo no repositório. | `senhaHash` no formato `scrypt$...` e sem a senha em texto puro. | Integração |
| CT-05 | RN-01 | Usuário `dup@exemplo.com` cadastrado | Cadastrar `DUP@Exemplo.com`. | `ErroDeDominio EMAIL_JA_CADASTRADO` (409). | Integração |
| CT-06 | RF-02 | Nenhuma | Validar `{ email: " USER@Exemplo.com ", senha: "Senha@123" }`. | E-mail normalizado e senha preservada. | Unidade |
| CT-07 | RNF-02 | Nenhuma | Gerar hash de `Senha@123`. | Hash `scrypt` com salt, diferente da senha; verificação correta. | Unidade |
| CT-08 | RF-10 / DEF-02 | Nenhuma | Cadastrar com `nome: "   "`. | `DADOS_INCOMPLETOS` (400). | Unidade |
| CT-09 | RF-10 / DEF-03 | Nenhuma | Cadastrar com `email: 123`. | `DADOS_INVALIDOS` (400), sem erro 500. | Unidade |
| CT-10 | RF-10 / DEF-04 | Nenhuma | Nome (ou sobrenome) com 51 caracteres. | `NOME_INVALIDO` (400). | Unidade |
| CT-11 | RF-10 / DEF-04 | Nenhuma | E-mail `sem-arroba.com`. | `EMAIL_INVALIDO` (400). | Unidade |
| CT-12 | RF-10 / DEF-05 | Nenhuma | Senha `Senha123` (sem especial). | `SENHA_INVALIDA` (400). | Unidade |
| CT-13 | RF-10 / DEF-05 | Nenhuma | `confirmarSenha` diferente de `senha`. | `SENHA_NAO_CONFERE` (400). | Unidade |
| CT-14 | RF-02 | Usuário cadastrado | Autenticar com e-mail em maiúsculas e senha correta. | Usuário público retornado, sem hash. | Integração |
| CT-15 | RF-02 | Usuário cadastrado | Autenticar com senha errada. | `CREDENCIAIS_INVALIDAS` (401). | Integração |
| CT-16 | RN-05 | Nenhum usuário com o e-mail | Autenticar `naoexiste@exemplo.com`. | `CREDENCIAIS_INVALIDAS` com mensagem genérica. | Integração |
| CT-17 | RF-02 | Um usuário cadastrado | Listar usuários pelo serviço. | Lista sem `senhaHash`. | Integração |
| CT-18 | RF-01 | API pronta | Chamar controller com corpo válido. | `201` e `status: "nao_validado"`. | Unidade |
| CT-19 | RF-10 | API pronta | Chamar controller com e-mail inválido. | Erro encaminhado ao `next` (middleware central). | Unidade |
| CT-20 | RNF-07 | API pronta | `GET /api/health`. | `200 { "status": "ok" }`. | Integração HTTP |
| CT-21 | RF-01 | API pronta | `POST /api/usuarios` com corpo válido. | `201`, `status: "nao_validado"`, sem `senhaHash`. | Integração HTTP |
| CT-22 | RN-01 | E-mail já cadastrado | Repetir `POST /api/usuarios`. | `409 EMAIL_JA_CADASTRADO`. | Integração HTTP |
| CT-23 | RF-10 | API pronta | `POST` com e-mail `invalido`. | `400 EMAIL_INVALIDO`. | Integração HTTP |
| CT-24 | RF-10 / DEF-03 | API pronta | `POST` com `email: 123`. | `400 DADOS_INVALIDOS`. | Integração HTTP |
| CT-25 | RF-10 / DEF-05 | API pronta | `POST` com senha sem especial. | `400 SENHA_INVALIDA`. | Integração HTTP |
| CT-26 | RF-10 | API pronta | `POST` com corpo `{ json quebrado`. | `400 JSON_INVALIDO`. | Integração HTTP |
| CT-27 | RF-02 | Usuário cadastrado | `POST /api/usuarios/login` correto. | `200` com dados públicos. | Integração HTTP |
| CT-28 | RF-02 | Usuário cadastrado | `POST /api/usuarios/login` com senha errada. | `401 CREDENCIAIS_INVALIDAS`. | Integração HTTP |
| CT-29 | RNF-07 | API pronta | `GET /api/inexistente`. | `404 ROTA_NAO_ENCONTRADA`. | Integração HTTP |

### 5.1 Casos automatizados do complemento (CT-30 a CT-51)

| Faixa | Requisito | Cobertura | Arquivo |
|---|---|---|---|
| CT-30 a CT-33, CT-37 | RF-04 | Inclusão, duplicidade, livro inexistente, status lido e remoção | `biblioteca.service.test.js` |
| CT-34 a CT-36 | RF-06 | Leitura parcial, conclusão automática e estatísticas | `biblioteca.service.test.js` |
| CT-38 a CT-41 | RF-07 | Meta inexistente, definição, progresso e validação | `metas.service.test.js` |
| CT-42 a CT-45 | RF-08/RF-09 | Criação, validação, curtida e listagem do feed | `feed.service.test.js` |
| CT-46 a CT-51 | RF-03/RF-04/RF-06/RF-07/RF-08/RF-09 | Integração HTTP das novas rotas | `api.dados.test.js` |

### 5.2 Casos manuais complementares

| ID | Requisito | Passos | Resultado esperado |
|---|---|---|---|
| CT-M01 | RNF-03 | Abrir `/cadastro` em 1366×768 e 390×844. | Layout sem rolagem horizontal; imagem oculta em telas pequenas. |
| CT-M02 | RF-01 | Enviar cadastro com campos vazios. | Todos os campos obrigatórios destacados com mensagem. |
| CT-M03 | RF-01 | Cadastrar e-mail já existente pela interface. | Mensagem “Já existe um usuário com o e-mail informado.”. |
| CT-M04 | DEF-07 | Concluir cadastro válido. | Mensagem informa status “não validado” e que o e-mail não é enviado nesta versão. |
| CT-M05 | DEF-06 | Clicar em “Entrar” no Header. | Rota `/login` abre a tela de login. |
| CT-M06 | RF-02 | Logar com credenciais corretas. | Redirecionamento para `/inicio` e Header exibindo “Olá, {nome}”. |
| CT-M07 | RNF-05 | Parar o backend e tentar cadastrar. | Mensagem de erro de conexão, sem quebrar a tela. |
| CT-M08 | RF-03/RF-04 | Buscar “orwell” e adicionar um livro. | Dois resultados e livro na biblioteca. |
| CT-M09 | RF-04/RF-06 | Mudar status e registrar 30 páginas/20 minutos. | Progresso atualizado e sessão contabilizada. |
| CT-M10 | RF-07 | Definir meta de 12 livros. | Percentual e restantes recalculados. |
| CT-M11 | RF-08/RF-09 | Publicar leitura e curtir a postagem. | Post exibido no feed com contagem de curtidas. |
| CT-M12 | RNF-03 | Abrir rotas internas sem sessão. | Redirecionamento para `/login`. |

## 6. Matriz de rastreabilidade requisitos × testes

| Requisito | Casos de teste |
|---|---|
| RF-01 | CT-01, CT-02, CT-03, CT-05, CT-18, CT-21, CT-22, CT-M02, CT-M03 |
| RF-02 | CT-06, CT-14, CT-15, CT-16, CT-17, CT-27, CT-28, CT-M06 |
| RF-03 | CT-46, CT-M08 |
| RF-04 | CT-30 a CT-33, CT-37, CT-47, CT-M08, CT-M09 |
| RF-05 | Não implementado (upload manual). |
| RF-06 | CT-34 a CT-36, CT-48, CT-M09 |
| RF-07 | CT-38 a CT-41, CT-49, CT-M10 |
| RF-08 | CT-42 a CT-45, CT-50, CT-M11 |
| RF-09 | CT-42, CT-50, CT-M11 |
| RF-10 | CT-01, CT-02, CT-08 a CT-13, CT-19, CT-23 a CT-26 |
| RNF-01 | CT-03, CT-14, CT-17, CT-18, CT-19 |
| RNF-02 | CT-04, CT-07, CT-16, CT-28 |
| RNF-03 | CT-M01, CT-M02 |
| RNF-04 | Todos os CT automatizados + CI |
| RNF-05 | CT-M07 + execução documentada no README |
| RNF-06 | Tempos observados nos testes de integração (abaixo de 500 ms) |
| RNF-07 | CT-20, CT-29 |

## 7. Critérios de aprovação/reprovação

**Aprovado se:**

1. `cd backend && npm test` termina com 0 falhas.
2. `cd react && npm run lint` termina sem erros.
3. `cd react && npm run build` conclui com sucesso.
4. Todos os casos CT-01 a CT-51 executam conforme o resultado esperado.
5. Nenhum defeito crítico ou alto permanece aberto (DEF-01 a DEF-07 corrigidos).
6. O pipeline de CI fica verde no push.

**Reprovado se:** qualquer teste automatizado falhar, o build quebrar, houver senha em texto puro ou dado sensível retornado pela API.

## 8. Ambiente e execução

| Item | Versão/configuração |
|---|---|
| Node.js | 24.19.0 (compatível com 20+) |
| npm | 11.17.0 |
| Sistema | Windows 11 (execução local) |
| Backend | `backend/`, porta 3000, `node --test` |
| Frontend | `react/`, Vite 8, React 19 |
| Navegador | Chromium/Edge atualizado |

```bash
# Testes automatizados
cd backend
npm ci
npm test

# Verificação estática e build do front
cd ../react
npm ci
npm run lint
npm run build
```

## 9. Cronograma de execução

| Sprint | Atividade | Data |
|---|---|---|
| Sprint 7 | Elaboração do plano, primeiros testes e identificação de DEF-01 a DEF-07 | 16/11/2026 |
| Sprint 7 | Correção dos defeitos e ampliação da suíte | 16 a 22/11/2026 |
| Sprint 8 | Execução final, consolidação de evidências e CI | 23/11/2026 |

## 10. Gestão de defeitos

Todo defeito identificado deve ser registrado como Issue com etiqueta `defeito`, prioridade e critério de aceitação, conforme os itens DEF-01 a DEF-07 (#32 a #36, #38, #39). A correção deve referenciar a Issue e incluir teste que reproduza o cenário. O fechamento ocorre somente após a suíte ficar verde.
