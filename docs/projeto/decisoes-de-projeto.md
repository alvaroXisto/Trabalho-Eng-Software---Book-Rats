# Decisões de projeto — BookRats

> Sprint 4. Issue: [#51 — BR-11 Registrar decisões de projeto e decomposição em módulos](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/51).
> Documento atualizado nas sprints 5, 6 e 8. Formato inspirado em ADR (Architecture Decision Record): contexto, alternativas, decisão, justificativa e consequências.

## 1. Decomposição da solução

| Módulo/pasta | Responsabilidade | Depende de |
|---|---|---|
| `react/src/pages` | Telas (Home, Cadastro, Login) e composição de componentes. | `components`, `services` |
| `react/src/components` | Componentes reutilizáveis de interface (Header, Hero, AuthLayout, FormField). | React, Tailwind |
| `react/src/services` | Comunicação com a API e sessão de interface. | API HTTP |
| `react/src/routes` | Definição das rotas do SPA. | `pages` |
| `backend/src/routes` | Exposição dos endpoints HTTP. | `controllers` |
| `backend/src/controllers` | Tradução HTTP ↔ serviço; sem regra de negócio. | `services` |
| `backend/src/services` | Casos de uso (cadastro, login, listagem). | domínio, repositórios, segurança |
| `backend/src/domain` | Entidade `Usuario`, validador e erros de domínio. | nada de HTTP/infra |
| `backend/src/repositories` | Contrato e implementação de persistência. | domínio |
| `backend/src/security` | Hash e verificação de senha (`scrypt`). | `node:crypto` |
| `backend/src/middlewares` | Tratamento central de erros. | domínio |
| `backend/src/config` | Leitura de variáveis de ambiente. | `dotenv` |
| `backend/test` | Testes automatizados (unidade, integração, API). | `node:test` |

## 2. ADR-01 — Node.js + Express no backend

**Contexto:** a equipe precisava de uma API HTTP simples, com baixo custo de configuração e familiaridade dos integrantes.

**Alternativas:** (a) Node.js + Express; (b) NestJS; (c) Java Spring Boot; (d) Python FastAPI.

**Decisão:** Node.js 20+ com Express 4, JavaScript ESM.

**Justificativa:** mesma linguagem do front-end (JavaScript), curva de aprendizado menor, ecossistema maduro e suficiente para o escopo. NestJS adicionaria complexidade de decorators e injeção de dependência nativa, desnecessária para o MVP.

**Consequências:** positivas: produtividade e integração com o front; negativas: ausência de tipagem estática e de estrutura imposta, exigindo disciplina de camadas (ver ADR-03).

## 3. ADR-02 — React + Vite + Tailwind no front-end

**Contexto:** a aplicação é uma SPA com telas de autenticação e, futuramente, feed, biblioteca e metas.

**Alternativas:** (a) React + Vite + Tailwind; (b) Next.js; (c) Vue; (d) HTML/CSS/JS puro.

**Decisão:** React 19 com Vite 8 e Tailwind CSS 4.

**Justificativa:** Vite oferece build e recarga rápidos; React tem ecossistema e familiaridade; Tailwind acelera a implementação do layout responsivo e mantém a paleta centralizada em `@theme` (`react/src/index.css`). Next.js traria SSR não necessário para o MVP.

**Consequências:** positivas: desenvolvimento rápido e build leve; negativas: dependência de JavaScript no cliente e necessidade de configurar CORS/API (resolvida na Sprint 6).

## 4. ADR-03 — Arquitetura em camadas no backend

**Contexto:** o esqueleto inicial concentrava validação e resposta HTTP no controller e mantinha os dados em um array dentro do service. Isso dificultava testes e mudanças.

**Alternativas:** (a) manter tudo em `app.js`; (b) MVC tradicional; (c) camadas `routes → controllers → services → domain/repositories`; (d) Clean Architecture completa.

**Decisão:** camadas com dependências apontando para o domínio: rotas → controllers → services → domínio/repositórios. O domínio não conhece HTTP.

**Justificativa:** separação de interesses e testabilidade sem o custo de uma Clean Architecture completa. O controller fica “magro” e o serviço expressa casos de uso.

**Consequências:** positivas: testes unitários do serviço sem HTTP, troca de persistência facilitada; negativas: mais arquivos e necessidade de mapear erros (resolvida pelo ADR-04).

**Evidência da refatoração:** commits [529880e](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/529880e) e [855db10](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/855db10) (branch `feature/backend-camadas`), incorporados a esta entrega.

## 5. ADR-04 — Erro de domínio + middleware central de erros

**Contexto:** cada controller repetia `try/catch` e traduzia códigos de erro para status HTTP, gerando duplicação e risco de respostas inconsistentes.

**Alternativas:** (a) `try/catch` em cada controller; (b) retornar objetos de erro; (c) exceção de domínio (`ErroDeDominio`) + middleware central; (d) biblioteca externa de validação/erros.

**Decisão:** `ErroDeDominio` com `code`, `message` e `statusCode`, capturado por `errorHandler` em `backend/src/middlewares/errorHandler.js`.

**Justificativa:** mantém o domínio independente de HTTP, padroniza o formato `{ code, message }` e permite tratar também JSON inválido e erros inesperados em um único lugar.

**Consequências:** positivas: consistência e menos duplicação; negativas: erros precisam ser lançados com códigos claros e testados (coberto por CT-19 e CT-26).

## 6. ADR-05 — Validador dedicado às regras do cadastro

**Contexto:** as regras da HU-01 (nome/sobrenome até 50, e-mail válido, senha com especial, confirmação) estavam apenas no front-end; o backend aceitava dados inválidos (DEF-01 a DEF-05).

**Alternativas:** (a) validar no controller; (b) validar no service; (c) módulo validador no domínio; (d) biblioteca externa (Zod/Joi).

**Decisão:** `backend/src/domain/validators/usuario.validator.js`, com funções `validarCadastroUsuario` e `validarLoginUsuario`.

**Justificativa:** regras reutilizáveis, testáveis isoladamente e independentes de HTTP. Evita dependência extra em um escopo pequeno.

**Consequências:** positivas: 15 testes de validação e correção dos defeitos; negativas: manutenção manual das mensagens em português.

## 7. ADR-06 — Repository para persistência de usuários

**Contexto:** o serviço de usuários guardava um array `const usuarios = []` e fazia busca/inserção diretamente, acoplando regra de negócio ao armazenamento.

**Alternativas:** (a) manter array no service; (b) DAO; (c) Active Record; (d) Repository com injeção de dependência.

**Decisão:** interface `UsuariosRepository` + `InMemoryUsuariosRepository`, injetada na fábrica `criarServicoUsuarios`.

**Justificativa:** permite trocar memória por banco (BR-36) sem alterar o serviço e possibilita dublês de teste. Detalhamento em `docs/padroes/padroes-de-projeto.md`.

**Consequências:** positivas: testabilidade e baixo acoplamento; negativas: uma camada adicional e a necessidade de manter o contrato.

## 8. ADR-07 — Hash de senha com scrypt

**Contexto:** o backend ignorava a senha (DEF-01), o que impedia um login real e expunha risco caso a senha fosse armazenada em texto puro.

**Alternativas:** (a) armazenar texto puro; (b) MD5/SHA-1; (c) bcrypt; (d) `scrypt` nativo do Node.

**Decisão:** `scrypt` com salt aleatório de 16 bytes e comparação em tempo constante (`timingSafeEqual`), em `backend/src/security/senha.js`.

**Justificativa:** `scrypt` é nativo, resistente a hardware dedicado e adequado ao volume do MVP; evita dependência externa. O formato `scrypt$salt$hash` permite evolução futura.

**Consequências:** positivas: senhas nunca armazenadas em texto puro; negativas: custo de CPU por cadastro/login (medido abaixo de 500 ms em ambiente local) e ausência de política de rotação de hash.

## 9. ADR-08 — Front-end consumindo a API real

**Contexto:** o cadastro usava `localStorage` como mock, o que impedia demonstrar a integração completa e mantinha dados apenas no navegador.

**Alternativas:** (a) manter mock; (b) integrar diretamente com `fetch`; (c) adotar axios/react-query.

**Decisão:** `fetch` nativo em `react/src/services/authService.js`, com `VITE_API_URL`, timeout de 10 s e tratamento de erros por código.

**Justificativa:** elimina dependência extra e demonstra o fluxo ponta a ponta. O serviço mantém a assinatura usada pelas telas, reduzindo impacto da troca.

**Consequências:** positivas: integração real e tratamento de erro de rede; negativas: o front exige o backend em execução (documentado no README).

## 10. Análise de coesão e acoplamento

| Componente | Coesão | Acoplamento | Avaliação |
|---|---|---|---|
| `domain/Usuario.js` | Alta — representa apenas o usuário. | Baixo — não importa HTTP nem banco. | Adequado. |
| `domain/validators/usuario.validator.js` | Alta — somente regras de validação. | Baixo — depende só de `ErroDeDominio`. | Adequado; poderia ser dividido se crescer. |
| `services/usuarios.service.js` | Alta — casos de uso de usuário. | Médio — depende de repositório, validador e hash via contratos/fábrica. | Adequado; injeção reduz acoplamento. |
| `controllers/usuarios.controller.js` | Alta — tradução HTTP. | Baixo/médio — depende do serviço. | Adequado. |
| `middlewares/errorHandler.js` | Alta — tradução de erros. | Baixo — depende de `ErroDeDominio`. | Adequado. |
| `repositories/usuarios.repository.js` | Alta — persistência. | Baixo — depende da entidade. | Adequado; implementação em memória é temporária. |
| `react/src/services/authService.js` | Alta — comunicação com a API. | Médio — depende do contrato HTTP. | Adequado. |

## 11. Melhoria/refatoração identificada e realizada

**Antes (esqueleto da Sprint 2):**

- `backend/src/services/usuarios.service.js` concentrava array, validação, unicidade de e-mail e resposta.
- `backend/src/controllers/usuarios.controller.js` validava campos e montava erros HTTP.
- Não havia entidade, repositório, hash de senha nem tratamento central.

**Depois (esta entrega):**

- Validação movida para `usuario.validator.js` (ADR-05).
- Erros padronizados em `ErroDeDominio` + `errorHandler` (ADR-04).
- Persistência atrás de `UsuariosRepository` (ADR-06).
- Senha protegida com `scrypt` (ADR-07).
- Service sem conhecimento de HTTP; controller sem regra de negócio (ADR-03).

**Por que a alteração foi necessária:** os defeitos DEF-01 a DEF-05 (issues #32 a #36) mostravam que o backend não aplicava as regras da HU-01; a refatoração era pré-requisito para corrigi-los com testabilidade.

**Evidências:** arquivos citados, testes `backend/test/usuario.validator.test.js`, `backend/test/senha.test.js`, `backend/test/usuarios.service.test.js` e commits [529880e](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/529880e) / [855db10](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/855db10).
