# Product Backlog — BookRats

## 1. Identificação

| Campo | Informação |
|---|---|
| GitHub Project | https://github.com/users/alvaroXisto/projects/2/views/1 |
| Repositório | https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats |
| Última atualização | 23/11/2026 (Sprint 8) |
| Responsável pela manutenção | Reginaldo Oliveira Fernandes (@Reginald2022), com revisão do grupo |

## 2. Forma de priorização

O grupo adotou uma adaptação simples do **MoSCoW** combinada com dependências técnicas e valor para o usuário:

1. **Must have (prioridade alta):** itens sem os quais o MVP não demonstra o fluxo principal (cadastro, login, requisitos, arquitetura, testes e correções críticas).
2. **Should have (prioridade média):** itens que ampliam a experiência, mas podem entrar após o MVP (feed, metas, busca externa).
3. **Could have (prioridade baixa):** itens de conforto ou alto custo (upload de PDF/EPUB, app nativo).
4. **Won't have (fora do escopo atual):** itens descartados para esta entrega.

Critérios de desempate: (a) dependência entre itens; (b) risco técnico; (c) valor percebido pelo usuário; (d) esforço estimado em relação ao prazo da sprint.

## 3. Estados utilizados no quadro

| Estado | Significado |
|---|---|
| **A fazer** | Item priorizado, ainda sem trabalho iniciado. |
| **Em andamento** | Item em desenvolvimento por um ou mais integrantes. |
| **Em revisão** | Item implementado, aguardando revisão de outro integrante ou validação de teste. |
| **Concluído** | Item aceito conforme critério de aceitação, com evidência no repositório. |

> O **GitHub Project** é o backlog operacional. Este arquivo é o ponto de entrada estável para avaliação e deve ser mantido coerente com o quadro.

## 4. Itens priorizados

### 4.1 Sprint 1 — Problema, visão e organização inicial

| ID | Issue | Item | Prioridade | Situação nesta entrega |
|---|---|---|---|---|
| BR-01 | [#49](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49) | Definir problema, público e visão do produto | Alta | Entregue — `docs/visao-geral.md` |
| BR-02 | [#18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/18) | Configurar GitHub Project, rótulos e backlog inicial | Alta | Entregue — Project + este arquivo |
| BR-03 | [#19](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/19) | Criar estrutura inicial do frontend (React, Vite, Tailwind) | Alta | Entregue — `react/` |
| BR-04 | [#20](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/20) | Criar estrutura inicial do backend (Node, Express) com rota de saúde | Alta | Entregue — `backend/src/app.js` |

### 4.2 Sprint 2 — Requisitos e escopo validável

| ID | Issue | Item | Prioridade | Situação nesta entrega |
|---|---|---|---|---|
| BR-05 | [#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21) | Redigir histórias de usuário HU-00 a HU-08 | Alta | Entregue — `docs/requisitos/HUs/` |
| BR-06 | [#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22) | Especificar RF, RNF, RN e critérios de aceitação | Alta | Entregue — `docs/requisitos/requisitos.md` |
| BR-07 | [#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23) | HU-01: tela de cadastro com validações | Alta | Entregue — `react/src/pages/Cadastro.jsx` |
| BR-08 | [#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24) | HU-01: endpoint `POST /api/usuarios` com e-mail único | Alta | Entregue — `backend/src/routes/usuarios.routes.js` |

### 4.3 Sprint 3 — Modelagem e rastreabilidade

| ID | Issue | Item | Prioridade | Situação nesta entrega |
|---|---|---|---|---|
| BR-09 | [#50](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/50) | Modelar o sistema (casos de uso, domínio, sequência, estados) | Alta | Entregue — `docs/modelagem/` |
| BR-10 | [#25](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/25) | Implementar a entidade `Usuario` conforme o modelo de domínio | Alta | Entregue — `backend/src/domain/Usuario.js` |

### 4.4 Sprint 4 — Princípios de projeto

| ID | Issue | Item | Prioridade | Situação nesta entrega |
|---|---|---|---|---|
| BR-11 | [#51](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/51) | Registrar decisões de projeto e decomposição em módulos | Alta | Entregue — `docs/projeto/decisoes-de-projeto.md` |
| BR-12 | [#26](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/26) | Refatorar validação e erros: validator e `ErroDeDominio` | Alta | Entregue — `backend/src/domain/` |

### 4.5 Sprint 5 — Padrões de projeto

| ID | Issue | Item | Prioridade | Situação nesta entrega |
|---|---|---|---|---|
| BR-13 | [#27](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/27) | Aplicar o padrão Repository ao cadastro de usuário | Alta | Entregue — `backend/src/repositories/` |

### 4.6 Sprint 6 — Arquitetura

| ID | Issue | Item | Prioridade | Situação nesta entrega |
|---|---|---|---|---|
| BR-14 | [#52](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/52) | Documentar arquitetura (contexto, contêineres, implantação) | Alta | Entregue — `docs/arquitetura/arquitetura.md` |
| BR-15 | [#28](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/28) | Integrar o front-end à API (substituir mock de `localStorage`) | Alta | Entregue — `react/src/services/authService.js` |
| BR-16 | [#29](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/29) | Configuração por ambiente (`.env`, `CORS_ORIGIN`, `VITE_API_URL`) | Média | Entregue — `.env.example` (backend e react) |

### 4.7 Sprint 7 — Estratégia de testes e primeira execução

| ID | Issue | Item | Prioridade | Situação nesta entrega |
|---|---|---|---|---|
| BR-17 | [#30](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/30) | Elaborar plano de testes com matriz de rastreabilidade | Alta | Entregue — `docs/testes/plano-de-testes.md` |
| BR-18 | [#31](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/31) | Automatizar testes do fluxo de cadastro e login | Alta | Entregue — `backend/test/` (61 verificações no total) |
| BR-19 | [#32](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/32) | DEF-01: backend ignorava a senha informada | Alta | Corrigido — hash `scrypt` |
| BR-20 | [#33](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/33) | DEF-02: nome/sobrenome só com espaços era aceito | Média | Corrigido — validador |
| BR-21 | [#34](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/34) | DEF-03: e-mail não textual causava erro 500 | Média | Corrigido — `DADOS_INVALIDOS` (400) |
| BR-22 | [#35](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/35) | DEF-04: backend não validava 50 caracteres nem formato de e-mail | Média | Corrigido — validador |
| BR-23 | [#36](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/36) | DEF-05: backend não validava especial nem confirmação de senha | Alta | Corrigido — validador |
| BR-26 | [#38](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/38) | DEF-06: link `/login` não levava a nenhuma página | Média | Corrigido — `react/src/pages/Login.jsx` |
| BR-27 | [#39](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/39) | DEF-07: mensagem de sucesso prometia e-mail não enviado | Média | Corrigido — texto coerente |

### 4.8 Sprint 8 — Validação final e fechamento

| ID | Issue | Item | Prioridade | Situação nesta entrega |
|---|---|---|---|---|
| BR-24 | [#53](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/53) | Consolidar evidências de testes, uso de IA e autoavaliação | Alta | Entregue — `docs/testes/evidencias-testes.md`, `docs/uso-de-ia.md`, `rubrica/` |
| BR-25 | [#37](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/37) | Configurar CI (GitHub Actions) para executar os testes | Média | Entregue — `.github/workflows/ci.yml` |

### 4.9 Backlog de evolução (implementado no MVP ou pendente)

| ID | Issue | Item | Prioridade | Situação |
|---|---|---|---|---|
| BR-28 | [#40](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/40) | HU-00: login de usuário (backend + sessão real) | Alta | MVP entregue; token/JWT pendente |
| BR-29 | [#41](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/41) | HU-02: buscar livros (catálogo local) | Média | Entregue no MVP — API externa fica como evolução |
| BR-30 | [#42](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/42) | HU-03: organizar biblioteca | Alta | Entregue |
| BR-31 | [#43](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/43) | HU-04: cadastrar livro manualmente (.pdf, .epub) | Baixa | Não implementado |
| BR-32 | [#44](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/44) | HU-05: registrar páginas e minutos de leitura | Alta | Entregue no MVP — cronômetro fica como evolução |
| BR-33 | [#45](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/45) | HU-06: definir e visualizar meta anual | Média | Entregue no MVP — ofensiva fica como evolução |
| BR-34 | [#46](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/46) | HU-07: feed de postagens com curtidas | Média | Entregue no MVP — emojis ficam como evolução |
| BR-35 | [#47](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/47) | HU-08: publicar postagem de leitura | Alta | Entregue |
| BR-36 | [#48](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/48) | Persistência em banco de dados | Alta | A fazer |
| BR-37 | [#54](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/54) | Slides em PDF e vídeo de até 10 minutos | Alta | Slides entregues; vídeo será gravado manualmente pela equipe (roteiro pronto) |
| — | [#6](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/6), [#8](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/8), [#9](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/9), [#11](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/11) | HUs antigas (anotações, estatísticas, ofensiva, interações) | Média | A consolidar no backlog futuro |

## 5. Síntese da sprint corrente (Sprint 8)

Itens priorizados: **BR-24** (consolidação de evidências, uso de IA e autoavaliação) e **BR-25** (CI). Ambos estão concluídos. Na complementação final, foram entregues BR-29, BR-30, BR-32, BR-33, BR-34 e BR-35 em versão MVP. Permanecem como evolução BR-31 (upload manual), BR-36 (persistência em banco) e os refinamentos de API externa, cronômetro, ofensiva e emojis. Os slides (BR-37) foram produzidos e o vídeo de até 10 minutos está previsto no roteiro de entrega.
