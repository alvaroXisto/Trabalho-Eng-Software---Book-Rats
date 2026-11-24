# Sprint 01

## 1. Identificação

- **Número:** 1
- **Período:** 10/08/2026 a 24/08/2026
- **Data limite:** 24/08/2026
- **Tag da entrega:** `sprint-01` (criada na publicação do repositório)
- **Link da tag:** https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tags
- **Link do GitHub Project:** https://github.com/users/alvaroXisto/projects/2/views/1
- **Link da aplicação publicada:** não publicada; execução local documentada no README.

## 2. Objetivo específico da sprint

Definir com precisão o problema, o público e a visão inicial do BookRats, além de criar a estrutura mínima de trabalho no GitHub (Project, backlog inicial e esqueleto técnico executável).

## 3. Diferença em relação à sprint anterior

- **O que é novo nesta sprint:** problema delimitado, visão do produto, backlog inicial, GitHub Project, estrutura React/Vite/Tailwind e esqueleto Express.
- **O que foi apenas atualizado:** nada (primeira sprint).
- **Por que as alterações foram necessárias:** iniciar o projeto com escopo claro e ambiente técnico comum a todos os integrantes.

## 4. Sprint Backlog

| Issue | Item | Responsável | Critério de aceitação | Estado |
|---|---|---|---|---|
| [#49](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49) | BR-01 Definir problema, público e visão do produto | Álvaro | `docs/visao-geral.md` com problema, público, proposta, objetivos, escopo e diferenciais | Concluído |
| [#18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/18) | BR-02 Configurar GitHub Project, rótulos e backlog inicial | Álvaro / Reginaldo | Project com estados e ao menos 10 itens priorizados | Concluído |
| [#19](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/19) | BR-03 Estrutura inicial do frontend | Eduardo | `npm install && npm run dev` em `react/` sem erros | Concluído |
| [#20](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/20) | BR-04 Estrutura inicial do backend com rota de saúde | Maike | `GET /api/health` responde 200 com `{ status: "ok" }` | Concluído |

## 5. Artefato central da disciplina

- **Arquivo:** [`docs/visao-geral.md`](../visao-geral.md) e [`docs/backlog-produto.md`](../backlog-produto.md)
- **Conteúdo produzido:** definição do problema (constância de leitura), público, stakeholders, proposta de valor, objetivos, escopo inicial, diferenciais e organização do backlog.
- **Relação com o conteúdo da disciplina:** introdução à Engenharia de Software, processos e levantamento inicial de requisitos; aplicação do Scrum com Product Backlog e GitHub Project.

## 6. Artefatos anteriores atualizados

| Arquivo | Alteração | Motivo | Commit |
|---|---|---|---|
| `README.md` | Identificação do projeto, problema, integrantes e links | Formalizar o projeto no repositório | [22f3155](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/22f3155), [745a85f](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/745a85f) |
| `react/` | Configuração de Vite, Tailwind e estrutura de pastas | Criar o esqueleto do front-end | [7ed8398](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/7ed8398) |
| `backend/` | Esqueleto Node.js + Express com `/api/health` | Criar o esqueleto do back-end | [e315d5b](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/e315d5b) |
| `docs/visao-geral.md` | Criação da visão inicial | Iniciar documentação | [ed281f0](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/ed281f0) |

## 7. Incremento da aplicação web

- **Funcionalidades ou estruturas criadas:** projeto React com Vite e Tailwind; componentes iniciais; API Express com endpoint de saúde.
- **Como executar:** `cd react && npm install && npm run dev` e `cd backend && npm install && npm run dev`.
- **Requisitos relacionados:** RNF-05 (portabilidade), RNF-07 (health check).
- **Evidência:** [`react/src/App.jsx`](../../react/src/App.jsx), [`backend/src/app.js`](../../backend/src/app.js), [`backend/src/routes/health.routes.js`](../../backend/src/routes/health.routes.js).

## 8. Rastreabilidade

| Item | Issue/Requisito | Artefato ou código | Commit/Teste/Evidência |
|---|---|---|---|
| Problema e visão | BR-01 | `docs/visao-geral.md` | [ed281f0](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/ed281f0) |
| Backlog inicial | BR-02 | GitHub Project + `docs/backlog-produto.md` | Project linkado no README |
| Estrutura do front | BR-03 | `react/` | [7ed8398](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/7ed8398) |
| Estrutura do back | BR-04 / RNF-07 | `backend/` + `/api/health` | [e315d5b](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/e315d5b) |

## 9. Evidências de colaboração

| Integrante | Issues/atividades | Commits ou PRs relevantes |
|---|---|---|
| Álvaro Xisto | BR-01, BR-02; README e visão | `22f3155`, `745a85f`, `ed281f0` |
| Eduardo Cintra | BR-03; estrutura e componentes iniciais | `7ed8398` |
| Maike Rosa | BR-04; esqueleto Express | `e315d5b` |
| Reginaldo Fernandes | Criação do GitHub Project, rótulos, milestones e backlog BR-01 a BR-37 | Atividade registrada nas Issues e no Project |
| Alexandre Borges Filho | Participação na definição do problema e revisão dos artefatos | Atividade registrada em reunião |

## 10. Reuniões e acompanhamento

| Data | Participantes | Decisões | Encaminhamentos |
|---|---|---|---|
| 12/08/2026 | Equipe | Adotar Scrum simplificado; usar GitHub Project como backlog oficial. | Álvaro cria Project e visão; Eduardo inicia front; Maike inicia back. |
| 22/08/2026 | Equipe | Confirmar problema “constância de leitura” e nome BookRats. | Finalizar esqueletos e preparar Sprint 2. |

## 11. Revisão do incremento

- **O que foi concluído:** visão do produto, backlog inicial, Project, esqueletos de front e back.
- **O que não foi concluído:** nenhum item obrigatório da Sprint 1.
- **Demonstração realizada:** execução do Vite e resposta do `/api/health`.
- **Feedback recebido:** estrutura precisa evoluir para telas reais e endpoints de negócio.
- **Ajustes necessários:** definir requisitos na Sprint 2.

## 12. Dificuldades e riscos

- Alinhamento inicial de ferramentas (Node, Vite, Tailwind) entre os integrantes.
- Risco de escopo grande para o prazo; mitigado pela priorização do MVP.

## 13. Pendências para a próxima sprint

- Detalhar requisitos funcionais e não funcionais.
- Implementar a HU-01 (cadastro) no front e no back.

## 14. Checklist da entrega

- [x] Artefato central presente
- [x] Backlog e quadro atualizados
- [x] Incremento executável ou demonstrável
- [x] Links para Issues e commits
- [x] Evidências de todos os integrantes
- [x] Documentação anterior atualizada
- [x] Tag criada (`sprint-01`, na publicação)
- [ ] Link permanente enviado no UFLA Virtual
