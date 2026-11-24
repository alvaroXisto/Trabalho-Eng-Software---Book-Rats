# Sprint 01 — Problema, visão do produto e organização inicial

## 1. Identificacao
- Numero: 1
- Periodo: 10/08/2026 a 24/08/2026
- Data limite: 24/08/2026
- Entrega efetiva: 23/11/2026 (em atraso, autorizada pelo professor, sujeita a penalização)
- Tag da entrega: `sprint-01`
- Link da tag: https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tree/sprint-01
- Link do GitHub Project: https://github.com/users/alvaroXisto/projects/2/views/1
- Link da aplicacao publicada, quando houver: não há aplicação publicada; execução local conforme o README

## 2. Objetivo especifico da sprint
Definir o problema (dificuldade de manter constância de leitura), o público e a visão do BookRats, organizar o GitHub Project com Product Backlog inicial e entregar a estrutura executável inicial de frontend e backend.

## 3. Diferenca em relacao a sprint anterior
- O que e novo nesta sprint: `docs/visao-geral.md` (no caminho exigido), `docs/backlog-produto.md`, modelos de Issue em `.github/ISSUE_TEMPLATE/`, estrutura do frontend (`react/`) e do backend (`backend/`).
- O que foi apenas atualizado: `docs/visao-geral.md`; `README.md`
- Por que as alteracoes foram necessarias: Adequação à estrutura padronizada do regulamento; Instruções de instalação exigidas na Sprint 1

## 4. Sprint Backlog
| Issue | Item | Responsavel | Criterio de aceitacao | Estado |
|------|------|-------------|-----------------------|--------|
| BR-01 ([#49](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49)) | Definir problema, público e visão do produto | @alvaroXisto | docs/visao-geral.md traz problema, público, proposta de valor, objetivos, escopo e diferenciais | Concluído |
| BR-02 ([#18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/18)) | Configurar GitHub Project, rótulos e backlog inicial | @alvaroXisto | Project com estados visíveis e ao menos 10 itens descritos e priorizados | Concluído |
| BR-03 ([#19](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/19)) | Criar estrutura inicial do frontend (React, Vite, Tailwind) | @duds-gif | `npm install && npm run dev` em react/ serve a aplicação sem erros | Concluído |
| BR-04 ([#20](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/20)) | Criar estrutura inicial do backend (Node, Express) com rota de saúde | @oMaike | GET /api/health responde 200 com { status: 'ok' } | Concluído |

## 5. Artefato central da disciplina
- Arquivo: [`docs/visao-geral.md`](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/blob/sprint-01/docs/visao-geral.md)
- Conteudo produzido: Problema delimitado com evidências (média de 3,96 livros por pessoa no Brasil e 53% sem hábito de leitura), stakeholders, proposta de valor, objetivos, escopo, restrições e diferenciais.
- Relacao com o conteudo da disciplina: Processos e requisitos: o problema e o público antecedem a especificação.

## 6. Artefatos anteriores atualizados
| Arquivo | Alteracao | Motivo | Commit |
|---------|-----------|--------|--------|
| `docs/visao-geral.md` | Movido de `Visão Geral.md` (raiz) para o caminho do Apêndice A, conteúdo mantido | Adequação à estrutura padronizada do regulamento | commits da tag [sprint-01](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tree/sprint-01) |
| `README.md` | Seções de documentação, equivalência de pastas e instruções de execução | Instruções de instalação exigidas na Sprint 1 | commits da tag [sprint-01](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tree/sprint-01) |

## 7. Incremento da aplicacao web
- Funcionalidades ou estruturas criadas: Frontend React com Home e tela de Cadastro (`react/`); backend Express com rota `GET /api/health` (`backend/`). A pasta `src/` do Apêndice A é substituída por `react/src` e `backend/src` (equivalência declarada no README).
- Como executar: Backend: `cd backend && cp .env.example .env && npm install && npm run dev` (http://localhost:3000/api/health). Frontend: `cd react && npm install && npm run dev` (http://localhost:5173).
- Requisitos relacionados: RNF-05
- Evidencia visual ou link: Tag `sprint-01`; `react/package.json`, `backend/package.json`; README.

## 8. Rastreabilidade
| Item | Issue/Requisito | Artefato ou codigo | Commit/Teste/Evidencia |
|------|------------------|--------------------|------------------------|
| Visão do produto | BR-01 ([#49](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49)) | docs/visao-geral.md | Tag sprint-01 |
| Backlog inicial | BR-02 ([#18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/18)) | docs/backlog-produto.md | Tag sprint-01; GitHub Project |
| Estrutura do frontend | BR-03 ([#19](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/19)) | react/ | Tag sprint-01 |
| Estrutura do backend | BR-04 ([#20](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/20)) / RNF-05 | backend/src/routes/health.routes.js | Tag sprint-01 |

## 9. Evidencias de colaboracao
| Integrante | Issues/atividades | Commits ou PRs relevantes |
|------------|-------------------|---------------------------|
| Álvaro de Souza Xisto (@alvaroXisto) | BR-01 ([#49](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49)), BR-02 ([#18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/18)) | [19b29ab](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/19b29ab) (upload de 23/09); [7015dd6](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/7015dd6) (link do Project no README) |
| Eduardo Cintra Costa (@duds-gif) | BR-03 ([#19](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/19)) | [ae6b0a3](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/ae6b0a3) (Header e Hero do front-end); [e1cc79e](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/e1cc79e) (tela inicial) |
| Maike Gabriel Rosa (@oMaike) | BR-04 ([#20](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/20)) | [e315d5b](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/e315d5b) (esqueleto do backend com health check) |

## 10. Reunioes e acompanhamento
| Data | Participantes | Decisoes | Encaminhamentos |
|------|---------------|----------|-----------------|
| 23/11/2026 | Reginaldo e o professor (conversa com autorização do prazo) | Entrega das sprints pendentes aceita em atraso, com penalização, até 23/11/2026 às 24h | Fechar as sprints 1 a 8 com tags nesta data |

## 11. Revisao do incremento
- O que foi concluido: Visão, backlog inicial (mais de dez itens) e estruturas iniciais de frontend e backend.
- O que nao foi concluido: Nada pendente do escopo da sprint.
- Demonstracao realizada: Não houve demonstração formal registrada.
- Feedback recebido: nenhum feedback registrado.
- Ajustes necessarios: ver seção 13

## 12. Dificuldades e riscos
- Parte dos integrantes deixou de participar durante o semestre; as entregas pendentes foram concluídas por dois integrantes em 23/11/2026, com autorização do professor para entrega em atraso.
- Como o trabalho foi fechado em uma única data, o histórico de commits e a data das tags refletem essa data real; os períodos da seção 1 são os previstos no cronograma.
- Parte do conteúdo foi redigida com apoio de IA e revisada pelo grupo (ver `docs/uso-de-ia.md`, presente a partir da tag sprint-08).

## 13. Pendencias para a proxima sprint
- Requisitos formais e primeiro fluxo prioritário (Sprint 2).

## 14. Checklist da entrega
- [x] Artefato central presente
- [ ] Backlog e quadro atualizados (conferir o GitHub Project)
- [x] Incremento executavel ou demonstravel
- [x] Links para Issues e commits (Issues por identificador BR-xx; commits pela tag)
- [ ] Evidencias de todos os integrantes (preencher a seção 9)
- [x] Documentacao anterior atualizada
- [ ] Tag criada e publicada (`git push origin sprint-01`)
- [ ] Link permanente enviado no UFLA Virtual
