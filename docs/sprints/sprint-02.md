# Sprint 02 — Requisitos e escopo validável da solução

## 1. Identificacao
- Numero: 2
- Periodo: 25/08/2026 a 14/09/2026
- Data limite: 14/09/2026
- Entrega efetiva: 23/11/2026 (em atraso, autorizada pelo professor, sujeita a penalização)
- Tag da entrega: `sprint-02`
- Link da tag: https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tree/sprint-02
- Link do GitHub Project: https://github.com/users/alvaroXisto/projects/2/views/1
- Link da aplicacao publicada, quando houver: não há aplicação publicada; execução local conforme o README

## 2. Objetivo especifico da sprint
Transformar a visão em requisitos funcionais e não funcionais verificáveis, com histórias, critérios de aceitação e escopo explícito, e disponibilizar o primeiro fluxo prioritário (cadastro de usuário).

## 3. Diferenca em relacao a sprint anterior
- O que e novo nesta sprint: `docs/requisitos/requisitos.md` (RF-01 a RF-09, RNF-01 a RNF-07, RN-01 a RN-07, histórias, critérios de aceitação, fora do escopo); fluxo de cadastro (tela e endpoint).
- O que foi apenas atualizado: `docs/visao-geral.md`; `docs/backlog-produto.md`; `README.md`
- Por que as alteracoes foram necessarias: A visão inicial excluía o feed, mas o README e as HUs 07 e 08 o preveem; Refinamento do backlog; Escopo documentado

## 4. Sprint Backlog
| Issue | Item | Responsavel | Criterio de aceitacao | Estado |
|------|------|-------------|-----------------------|--------|
| BR-05 ([#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21)) | Redigir histórias de usuário HU 00 a HU 08 | @alvaroXisto | Cada HU em docs/requisitos/HUs com descrição e critérios de aceitação | Concluído |
| BR-06 ([#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22)) | Especificar RF, RNF, RN e critérios de aceitação em requisitos.md | @Reginald2022 | Requisitos com IDs, medida de verificação, histórias e fora de escopo | Concluído |
| BR-07 ([#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23)) | HU-01: tela de cadastro de usuário com validações | @duds-gif | Formulário valida e-mail, nome e sobrenome (até 50), senha com especial e confirmação | Concluído |
| BR-08 ([#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24)) | HU-01: endpoint POST /api/usuarios com e-mail único | @oMaike | 201 com status nao_validado; 409 para e-mail repetido | Concluído |

## 5. Artefato central da disciplina
- Arquivo: [`docs/requisitos/requisitos.md`](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/blob/sprint-02/docs/requisitos/requisitos.md)
- Conteudo produzido: Requisitos identificados, com condição verificável, vinculados às HUs, com critérios de aceitação para US-01 e escopo explícito.
- Relacao com o conteudo da disciplina: Requisitos: da visão ao comportamento esperado do sistema.

## 6. Artefatos anteriores atualizados
| Arquivo | Alteracao | Motivo | Commit |
|---------|-----------|--------|--------|
| `docs/visao-geral.md` | Feed restrito a grupos fechados passa a fazer parte do escopo; perfil Administrador removido do MVP | A visão inicial excluía o feed, mas o README e as HUs 07 e 08 o preveem | commits da tag [sprint-02](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tree/sprint-02) |
| `docs/backlog-produto.md` | Itens da sprint e requisitos relacionados | Refinamento do backlog | commits da tag [sprint-02](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tree/sprint-02) |
| `README.md` | Link para o documento de requisitos | Escopo documentado | commits da tag [sprint-02](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tree/sprint-02) |

## 7. Incremento da aplicacao web
- Funcionalidades ou estruturas criadas: Tela de cadastro com validações (`react/src/pages/Cadastro.jsx`, com mock em localStorage) e endpoint `POST /api/usuarios` (`backend/src`) com e-mail único. Nesta sprint a tela ainda não chama a API; a integração é o item BR-15 ([#28](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/28)).
- Como executar: Backend: `cd backend && cp .env.example .env && npm install && npm run dev` (http://localhost:3000/api/health). Frontend: `cd react && npm install && npm run dev` (http://localhost:5173).
- Requisitos relacionados: RF-01, RN-01 a RN-04
- Evidencia visual ou link: Tag `sprint-02`; `react/src/pages/Cadastro.jsx`; `backend/src/controllers/usuarios.controller.js`; `backend/test/usuarios.service.test.js`.

## 8. Rastreabilidade
| Item | Issue/Requisito | Artefato ou codigo | Commit/Teste/Evidencia |
|------|------------------|--------------------|------------------------|
| Requisitos | BR-06 ([#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22)) | docs/requisitos/requisitos.md | Tag sprint-02 |
| Histórias de usuário | BR-05 ([#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21)) | docs/requisitos/HUs/ | Tag sprint-02 |
| Tela de cadastro | BR-07 ([#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23)) / RF-01 | react/src/pages/Cadastro.jsx | Tag sprint-02 |
| API de cadastro | BR-08 ([#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24)) / RF-01 | backend/src/controllers/usuarios.controller.js | backend/test/usuarios.service.test.js |

## 9. Evidencias de colaboracao
| Integrante | Issues/atividades | Commits ou PRs relevantes |
|------------|-------------------|---------------------------|
| Álvaro de Souza Xisto (@alvaroXisto) | BR-05 ([#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21)) | [18bc306](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/18bc306) (hus.md); [f4cd938](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/f4cd938) (HU 00 Login); [da7f2da](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/da7f2da) (HU 05 Leitura) |
| Eduardo Cintra Costa (@duds-gif) | BR-07 ([#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23)) | [29471a5](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/29471a5) (front-end da HU-01); [c53c268](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/c53c268) (layout do cadastro) |
| Maike Gabriel Rosa (@oMaike) | BR-08 ([#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24)) | [e315d5b](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/e315d5b) (inclui a rota de cadastro de usuário, HU-01) |
| Reginaldo Oliveira Fernandes (@Reginald2022) | BR-06 ([#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22)) | commit `docs(sprint-02)` da tag |

## 10. Reunioes e acompanhamento
| Data | Participantes | Decisoes | Encaminhamentos |
|------|---------------|----------|-----------------|
| 23/11/2026 | Reginaldo e o professor (conversa com autorização do prazo) | Entrega das sprints pendentes aceita em atraso, com penalização, até 23/11/2026 às 24h | Fechar as sprints 1 a 8 com tags nesta data |

## 11. Revisao do incremento
- O que foi concluido: Requisitos completos e fluxo de cadastro (tela e API, ainda separados).
- O que nao foi concluido: Integração entre a tela e a API; validação completa no servidor.
- Demonstracao realizada: Não houve demonstração formal registrada.
- Feedback recebido: nenhum feedback registrado.
- Ajustes necessarios: ver seção 13

## 12. Dificuldades e riscos
- Parte dos integrantes deixou de participar durante o semestre; as entregas pendentes foram concluídas por dois integrantes em 23/11/2026, com autorização do professor para entrega em atraso.
- Como o trabalho foi fechado em uma única data, o histórico de commits e a data das tags refletem essa data real; os períodos da seção 1 são os previstos no cronograma.
- Parte do conteúdo foi redigida com apoio de IA e revisada pelo grupo (ver `docs/uso-de-ia.md`, presente a partir da tag sprint-08).

## 13. Pendencias para a proxima sprint
- Modelagem (Sprint 3).

## 14. Checklist da entrega
- [x] Artefato central presente
- [ ] Backlog e quadro atualizados (conferir o GitHub Project)
- [x] Incremento executavel ou demonstravel
- [x] Links para Issues e commits (Issues por identificador BR-xx; commits pela tag)
- [ ] Evidencias de todos os integrantes (preencher a seção 9)
- [x] Documentacao anterior atualizada
- [ ] Tag criada e publicada (`git push origin sprint-02`)
- [ ] Link permanente enviado no UFLA Virtual
