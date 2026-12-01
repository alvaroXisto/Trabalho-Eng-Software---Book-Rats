# Evidências de testes — BookRats

> Sprint 8. Issue: [#53 — BR-24 Consolidar evidências de testes, uso de IA e autoavaliação](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/53).
> Execuções de referência: **23/11/2026** (autenticação) e **30/11/2026** (biblioteca, leitura, metas e feed), ambiente local (Windows 11, Node.js 24.19.0, npm 11.17.0).

## 1. Resumo da execução

| Métrica | Resultado |
|---|---|
| Arquivos de teste | 10 |
| Verificações automatizadas | **61** |
| Aprovadas | **61** |
| Reprovadas | **0** |
| Canceladas/puladas | 0 |
| Duração total | ~5,24 s |
| Lint do front-end | Sem erros |
| Build de produção do front-end | Concluído com sucesso |
| Defeitos corrigidos | 7 (DEF-01 a DEF-07) |
| Defeitos críticos abertos | 0 |

### 1.1 Distribuição por arquivo

| Arquivo | Foco | Verificações | Situação |
|---|---|---|---|
| `backend/test/usuario.validator.test.js` | Regras de cadastro e login (RF-01, RF-02, RF-10) | 12 | ✅ |
| `backend/test/Usuario.test.js` | Entidade `Usuario` e resposta pública | 2 | ✅ |
| `backend/test/senha.test.js` | Hash e verificação `scrypt` | 5 | ✅ |
| `backend/test/usuarios.service.test.js` | Casos de uso e repositório injetado | 7 | ✅ |
| `backend/test/usuarios.controller.test.js` | Tradução HTTP e propagação de erros | 3 | ✅ |
| `backend/test/api.test.js` | Integração HTTP ponta a ponta | 10 | ✅ |
| `backend/test/biblioteca.service.test.js` | Biblioteca, progresso e estatísticas (RF-04, RF-06) | 8 | ✅ |
| `backend/test/metas.service.test.js` | Meta anual e progresso (RF-07) | 4 | ✅ |
| `backend/test/feed.service.test.js` | Postagens e curtidas (RF-08, RF-09) | 4 | ✅ |
| `backend/test/api.dados.test.js` | Integração HTTP das novas rotas | 6 | ✅ |

## 2. Comandos e saída

### 2.1 Backend — execução histórica de 23/11 (39 testes)

```text
> bookrats-backend@0.1.0 test
> node --test

✔ cria usuário com status inicial nao_validado (1.8246ms)
✔ resposta pública não expõe o hash da senha (1.6484ms)
✔ CT-20: GET /api/health responde 200 com status ok (78.6877ms)
✔ CT-21: POST /api/usuarios responde 201 e status nao_validado (111.6006ms)
✔ CT-22: POST /api/usuarios responde 409 para e-mail repetido (76.3453ms)
✔ CT-23: POST /api/usuarios responde 400 para e-mail inválido (6.4672ms)
✔ CT-24: POST /api/usuarios responde 400 DADOS_INVALIDOS para e-mail não textual (5.0661ms)
✔ CT-25: POST /api/usuarios responde 400 para senha sem caractere especial (4.6070ms)
✔ CT-26: POST /api/usuarios responde 400 para JSON inválido (6.6137ms)
✔ CT-27: POST /api/usuarios/login responde 200 com credenciais corretas (154.2980ms)
✔ CT-28: POST /api/usuarios/login responde 401 com senha incorreta (152.8015ms)
✔ CT-29: rota desconhecida responde 404 padronizado (6.2051ms)
✔ CT-07: gera hash scrypt sem armazenar a senha em texto puro (DEF-01) (83.3298ms)
✔ verifica corretamente a senha informada (147.4638ms)
✔ rejeita senha incorreta (136.7860ms)
✔ gera hashes diferentes para a mesma senha (salt aleatório) (123.6474ms)
✔ rejeita hash armazenado em formato inválido (0.6866ms)
✔ CT-01: valida e normaliza dados de cadastro (7.0996ms)
✔ CT-02: rejeita campos ausentes com DADOS_INCOMPLETOS (1.2109ms)
✔ CT-08: rejeita nome composto apenas por espaços (DEF-02) (0.6348ms)
✔ CT-10: rejeita nome com mais de 50 caracteres (DEF-04) (0.4987ms)
✔ CT-10b: rejeita sobrenome com mais de 50 caracteres (0.7678ms)
✔ CT-11: rejeita e-mail em formato inválido (DEF-04) (0.6418ms)
✔ CT-09: rejeita e-mail que não é texto com DADOS_INVALIDOS (DEF-03) (0.4750ms)
✔ CT-12: rejeita senha sem caractere especial (DEF-05) (0.6180ms)
✔ CT-13: rejeita confirmação de senha diferente (DEF-05) (0.8331ms)
✔ valida credenciais de login e normaliza o e-mail (3.2838ms)
✔ rejeita login sem senha (0.7738ms)
✔ rejeita login com e-mail inválido (0.8371ms)
✔ CT-18: controller responde 201 ao cadastrar usuário (70.3001ms)
✔ CT-19: controller encaminha erro de domínio para o middleware central (1.2976ms)
✔ controller de login responde 200 com credenciais válidas (154.9081ms)
✔ CT-03: cadastra usuário com sucesso e retorna status nao_validado (65.8794ms)
✔ CT-04: persiste a senha como hash scrypt, nunca em texto puro (79.6812ms)
✔ CT-05: rejeita e-mail já cadastrado (case insensitive) (72.4179ms)
✔ CT-14: autentica usuário com credenciais corretas (126.6152ms)
✔ CT-15: rejeita senha incorreta com CREDENCIAIS_INVALIDAS (127.2128ms)
✔ CT-16: não revela se o e-mail existe ao rejeitar login (0.6248ms)
✔ CT-17: lista usuários sem expor hashes de senha (66.6253ms)

ℹ tests 39
ℹ suites 0
ℹ pass 39
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1379.1491
```

**Tempos de cadastro/login:** as operações com `scrypt` ficaram entre ~65 ms e ~155 ms, abaixo do limite de 500 ms definido em RNF-06.

### 2.1.1 Complemento de 30/11 — 61 testes

```text
> bookrats-backend@0.1.0 test
> node --test

✔ CT-30: adiciona livro na biblioteca com status inicial
✔ CT-31: impede adicionar o mesmo livro duas vezes
✔ CT-32: rejeita livro inexistente
✔ CT-33: atualiza status para lido e conclui o livro
✔ CT-34: registra leitura parcial e move para lendo
✔ CT-35: conclui automaticamente ao atingir o total de páginas
✔ CT-36: calcula estatísticas da biblioteca
✔ CT-37: remove livro da biblioteca
✔ CT-38: retorna meta anual não definida
✔ CT-39: define e atualiza a meta anual
✔ CT-40: progresso da meta considera livros concluídos no ano
✔ CT-41: rejeita meta inválida
✔ CT-42: cria publicação no feed
✔ CT-43: rejeita publicação sem texto
✔ CT-44: alterna curtida de um usuário
✔ CT-45: lista feed com indicação de curtida do usuário
✔ CT-46: GET /api/livros retorna catálogo e aceita busca
✔ CT-47: adiciona e lista livro na biblioteca
✔ CT-48: registra leitura e devolve estatísticas
✔ CT-49: define e consulta meta anual
✔ CT-50: cria postagem e curte no feed
✔ CT-51: usuário inexistente retorna 404

ℹ tests 61
ℹ pass 61
ℹ fail 0
ℹ duration_ms 5239.164
```

### 2.2 Front-end — `npm run lint`

```text
> react@0.0.0 lint
> eslint .
```

Sem erros.

### 2.3 Front-end — `npm run build`

```text
> react@0.0.0 build
> vite build

vite v8.3.0 building client environment for production...
✓ 59 modules transformed.
dist/index.html                                0.47 kB │ gzip:   0.30 kB
dist/assets/home-icon-d70aq2dF.png            35.21 kB
dist/assets/livroopacoinicial-spQw_Dst.avif   60.16 kB
dist/assets/livrocriarconta-DrNmbEPQ.avif     69.86 kB
dist/assets/index-qE1G-lOR.css                26.35 kB │ gzip:   5.50 kB
dist/assets/index-C42v48A1.js                305.04 kB │ gzip:  92.58 kB
✓ built in 707ms
```

### 2.4 CI

O workflow [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) executa os mesmos comandos em `push`/`pull_request`; as execuções ficam registradas na aba **Actions**.

## 3. Defeitos encontrados e correções

| ID | Issue | Descrição | Causa raiz | Correção | Evidência |
|---|---|---|---|---|---|
| DEF-01 | [#32](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/32) | Backend ignorava a senha informada no cadastro. | O contrato do endpoint não incluía senha; nenhum hash era gerado. | Senha obrigatória, validada e armazenada como `scrypt$salt$hash` (`backend/src/security/senha.js`). | CT-04, CT-07 |
| DEF-02 | [#33](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/33) | Nome/sobrenome só com espaços era aceito. | Uso de `trim` sem verificação de string vazia. | `exigirTexto` rejeita vazio após `trim`. | CT-08 |
| DEF-03 | [#34](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/34) | E-mail não textual causava erro 500. | `email.trim()` em valor não-string. | Validação de tipo com `DADOS_INVALIDOS` (400). | CT-09, CT-24 |
| DEF-04 | [#35](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/35) | Backend não validava limite de 50 caracteres nem formato de e-mail. | Regras existiam apenas no front. | Validador de domínio com `NOME_INVALIDO` e `EMAIL_INVALIDO`. | CT-10, CT-11, CT-23 |
| DEF-05 | [#36](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/36) | Backend não validava caractere especial nem confirmação de senha. | Sem validação de senha no servidor. | `SENHA_INVALIDA` e `SENHA_NAO_CONFERE`. | CT-12, CT-13, CT-25 |
| DEF-06 | [#38](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/38) | Link `/login` da tela inicial não levava a nenhuma página. | Rota não registrada no SPA. | `/login` adicionada em `AppRoutes.jsx`; tela `Login.jsx` criada. | CT-M05, CT-M06 |
| DEF-07 | [#39](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/39) | Tela de sucesso prometia e-mail de verificação não enviado. | Texto copiado do fluxo ideal, sem implementação de e-mail. | Mensagem informa status `nao_validado` e que o e-mail não é enviado nesta versão. | CT-M04 |

**Situação:** todos os defeitos corrigidos e cobertos por teste automatizado ou verificação manual documentada. Nenhum defeito crítico permanece aberto.

## 4. Requisitos: situação final

| Requisito | Situação | Justificativa/evidência |
|---|---|---|
| RF-01 Cadastro | ✅ Atendido | Endpoint + tela + validações; CT-01 a CT-05, CT-18, CT-21, CT-22. |
| RF-02 Login | 🟡 Parcial | Credenciais validadas (CT-14 a CT-16, CT-27, CT-28), mas sem token/JWT ou sessão segura. |
| RF-03 Buscar livro | ✅ Atendido no MVP | Catálogo local com busca (`GET /api/livros?q=`); CT-46. |
| RF-04 Biblioteca | ✅ Atendido | Adicionar, listar, mover e remover; CT-30 a CT-33, CT-37, CT-47. |
| RF-05 Cadastro manual | ❌ Não atendido | Upload de PDF/EPUB permanece como evolução (BR-31). |
| RF-06 Leitura | 🟡 Parcial | Registro de páginas/minutos e conclusão automática; CT-34, CT-35, CT-48. Sem cronômetro. |
| RF-07 Metas | 🟡 Parcial | Meta anual de livros e progresso; CT-38 a CT-40, CT-49. Sem metas por tempo/páginas/porcentagem. |
| RF-08 Feed | 🟡 Parcial | Feed com autor, livro e curtidas; CT-42 a CT-45, CT-50. Sem emojis. |
| RF-09 Postagem | ✅ Atendido no MVP | Publicação com livro da biblioteca e legenda de até 280 caracteres; CT-42, CT-50. |
| RF-10 Validação | ✅ Atendido | Validador + erros padronizados; CT-01, CT-02, CT-08 a CT-13, CT-19, CT-23 a CT-26. |
| RNF-01 Manutenibilidade | ✅ Atendido | Camadas e domínio isolado; revisão + testes. |
| RNF-02 Segurança de senha | ✅ Atendido | `scrypt` + salt + `timingSafeEqual`; CT-04, CT-07, CT-16, CT-28. |
| RNF-03 Usabilidade | 🟡 Parcial | Validação por campo, layout responsivo e capturas reais em `docs/apresentacao/imagens/`; falta teste com usuários externos. |
| RNF-04 Testabilidade | ✅ Atendido | 61 verificações + CI configurado. |
| RNF-05 Portabilidade | ✅ Atendido | `.env.example` nos dois projetos e README. |
| RNF-06 Desempenho | ✅ Atendido (local) | Operações entre 65 ms e 155 ms. |
| RNF-07 Disponibilidade | ✅ Atendido | `GET /api/health` e tratamento de erros. |

**Resumo (requisitos funcionais):** 5 atendidos (RF-01, RF-03, RF-04, RF-09 e RF-10), 4 parciais (RF-02, RF-06, RF-07 e RF-08) e 1 não atendido (RF-05, upload manual). Nos RNFs, RNF-01, RNF-02 e RNF-04 a RNF-07 estão atendidos; RNF-03 é parcial. Nenhum requisito obrigatório da entrega atual ficou sem evidência.

## 5. Limitações conhecidas e trabalhos futuros

1. **Persistência em memória:** usuários, biblioteca, metas e feed são perdidos ao reiniciar a API. Próximo passo: implementar repositórios de banco (BR-36 / [#48](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/48)).
2. **Sessão sem token:** o login valida credenciais, mas não emite JWT. O `sessionStorage` guarda apenas dados de interface. Próximo passo: JWT + refresh token e proteção de rotas.
3. **Sem verificação de e-mail:** o status `nao_validado` não bloqueia o login e nenhum e-mail é enviado.
4. **Sem rate limiting:** o endpoint de login não possui proteção contra força bruta.
5. **Refinamentos de produto:** busca externa (Google Books), upload manual, cronômetro, metas por tempo/páginas/porcentagem, ofensiva e reações por emoji permanecem como evolução.
6. **Sem deploy público:** execução local documentada; o link da aplicação será incluído se houver publicação até 30/11.
7. **Slides e vídeo:** slides em `docs/apresentacao/BookRats-slides.pdf` e vídeo de até 10 minutos com documentação e demonstração, conforme `docs/apresentacao/roteiro-video.md` (BR-37 / [#54](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/54)).

## 6. Síntese da evolução das oito sprints

| Sprint | Artefato central | Incremento verificável | Situação |
|---|---|---|---|
| 1 | Visão do produto e backlog inicial | Estrutura React/Vite/Tailwind + esqueleto Express | ✅ |
| 2 | Requisitos e HUs | Tela de cadastro + `POST /api/usuarios` | ✅ |
| 3 | Modelagem | Entidade de domínio e contrato de dados | ✅ |
| 4 | Decisões de projeto | Refatoração em camadas e tratamento de erros | ✅ |
| 5 | Padrões de projeto | Repository + injeção de dependência | ✅ |
| 6 | Arquitetura | Integração front/API e configuração por ambiente | ✅ |
| 7 | Plano de testes | Suíte automatizada + correção de 7 defeitos | ✅ |
| 8 | Evidências e fechamento | CI, 39 testes verdes, documentação consolidada | ✅ |
| Final | Funcionalidades completas | Biblioteca, leitura, metas, feed e 61 testes verdes | ✅ |

## 7. Reprodutibilidade

```bash
git checkout <tag-da-entrega>
cd backend && npm ci && npm test
cd ../react && npm ci && npm run lint && npm run build
```

> Para a demonstração manual: iniciar backend (`npm run dev` em `backend/`) e frontend (`npm run dev` em `react/`), acessar `http://localhost:5173`, criar uma conta e entrar com as mesmas credenciais.
