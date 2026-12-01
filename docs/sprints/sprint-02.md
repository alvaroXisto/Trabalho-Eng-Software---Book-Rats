# Sprint 02

## 1. Identificação

- **Número:** 2
- **Período:** 25/08/2026 a 14/09/2026
- **Data limite:** 14/09/2026
- **Tag da entrega:** `sprint-02` (criada na publicação do repositório)
- **Link da tag:** https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tags
- **Link do GitHub Project:** https://github.com/users/alvaroXisto/projects/2/views/1
- **Link da aplicação publicada:** não publicada; execução local documentada no README.

## 2. Objetivo específico da sprint

Transformar a visão inicial em requisitos claros, priorizados e verificáveis, e implementar o primeiro fluxo vertical da funcionalidade prioritária (cadastro de usuário — HU-01).

## 3. Diferença em relação à sprint anterior

- **O que é novo nesta sprint:** `requisitos.md` com RF/RNF/RN, histórias de usuário HU-00 a HU-08, critérios de aceitação, fora de escopo; tela de cadastro; endpoint `POST /api/usuarios`.
- **O que foi apenas atualizado:** README (escopo), visão geral (detalhamento), backlog (refinamento).
- **Por que as alterações foram necessárias:** a Sprint 1 respondia “qual problema”; a Sprint 2 precisava responder “o que o sistema deve fazer e sob quais condições”.

## 4. Sprint Backlog

| Issue | Item | Responsável | Critério de aceitação | Estado |
|---|---|---|---|---|
| [#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21) | BR-05 Redigir histórias de usuário HU-00 a HU-08 | Álvaro | Cada HU documentada com descrição e critérios | Concluído |
| [#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22) | BR-06 Especificar RF, RNF, RN e critérios | Álvaro / Reginaldo | Requisitos com IDs, verificação, histórias e fora de escopo | Concluído |
| [#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23) | BR-07 HU-01: tela de cadastro com validações | Eduardo / Reginaldo | Formulário valida e-mail, nome/sobrenome (50), senha e confirmação | Concluído |
| [#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24) | BR-08 HU-01: endpoint `POST /api/usuarios` | Maike | 201 com `status: nao_validado`; 409 para e-mail repetido | Concluído |

## 5. Artefato central da disciplina

- **Arquivo:** [`docs/requisitos/requisitos.md`](../requisitos/requisitos.md)
- **Conteúdo produzido:** 10 requisitos funcionais, 7 não funcionais, 8 regras de negócio, 9 histórias de usuário com critérios de aceitação e escopo negativo.
- **Relação com o conteúdo da disciplina:** engenharia de requisitos — elicitação, especificação verificável, priorização e rastreabilidade.

## 6. Artefatos anteriores atualizados

| Arquivo | Alteração | Motivo | Commit |
|---|---|---|---|
| `README.md` | Ajuste de integrantes, links e resumo | Refletir o escopo definido | [3c854be](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/3c854be), [73bbe9c](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/73bbe9c) |
| `docs/visao-geral.md` | Detalhamento de público, escopo e diferenciais | Refinamento após requisitos | [70d62da](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/70d62da) |
| `docs/backlog-produto.md` | Inclusão do backlog BR-01 a BR-37 e prioridades | Organização do trabalho | Atividade no Project / Issues |
| `react/src/pages/Cadastro.jsx` | Tela de cadastro com validações e estados de erro/sucesso | Implementar HU-01 | [f987d18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/f987d18), [d130c9d](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/d130c9d) |
| `backend/src/` | Rota, controller e serviço de cadastro | Implementar HU-01 | [bc298b8](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/bc298b8) |

## 7. Incremento da aplicação web

- **Funcionalidades ou estruturas criadas:** tela `/cadastro` com validação local (nome/sobrenome até 50, e-mail, senha com especial, confirmação) e endpoint `POST /api/usuarios` com e-mail único.
- **Como executar:** backend e frontend conforme README; acessar `/cadastro`.
- **Requisitos relacionados:** RF-01, RF-10, RNF-03, RN-01 a RN-04.
- **Evidência:** [`Cadastro.jsx`](../../react/src/pages/Cadastro.jsx), [`usuarios.controller.js`](../../backend/src/controllers/usuarios.controller.js), [`usuarios.service.js`](../../backend/src/services/usuarios.service.js).

## 8. Rastreabilidade

| Item | Issue/Requisito | Artefato ou código | Commit/Teste/Evidência |
|---|---|---|---|
| HUs | BR-05 / RF-01 a RF-09 | `docs/requisitos/HUs/` | [d035126](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/d035126), [a5cb14c](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/a5cb14c) |
| Requisitos | BR-06 | `docs/requisitos/requisitos.md` | [63f047d](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/63f047d) |
| Tela de cadastro | BR-07 / RF-01 | `react/src/pages/Cadastro.jsx` | [f987d18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/f987d18) |
| Endpoint | BR-08 / RF-01 | `backend/src/routes/usuarios.routes.js` | [bc298b8](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/bc298b8) |

## 9. Evidências de colaboração

| Integrante | Issues/atividades | Commits ou PRs relevantes |
|---|---|---|
| Álvaro Xisto | BR-05, BR-06; HUs e requisitos | `d035126`, `63f047d`, `a5cb14c` |
| Eduardo Cintra | BR-07; tela de cadastro e paleta | `f987d18`, `c7d62d1`, `653e74b`, `d130c9d` |
| Maike Rosa | BR-08; endpoint e serviço | `bc298b8` |
| Reginaldo Fernandes | Apoio na especificação dos RF/RNF e revisão dos critérios | Issues #21 e #22 |
| Alexandre Borges Filho | Revisão dos critérios de aceitação das HUs | Atividade registrada em reunião |

## 10. Reuniões e acompanhamento

| Data | Participantes | Decisões | Encaminhamentos |
|---|---|---|---|
| 26/08/2026 | Equipe | Adotar RF/RNF/RN com IDs e vincular às HUs. | Álvaro e Reginaldo escrevem requisitos. |
| 10/09/2026 | Equipe | Fechar o contrato do `POST /api/usuarios` com status `nao_validado` e 409 para duplicado. | Maike implementa backend; Eduardo integra a tela. |

## 11. Revisão do incremento

- **O que foi concluído:** requisitos completos, HUs, tela e endpoint de cadastro.
- **O que não foi concluído:** integração real do front com a API (feita na Sprint 6); validações do backend (corrigidas na Sprint 7).
- **Demonstração realizada:** cadastro pela interface usando mock e chamada direta ao endpoint.
- **Feedback recebido:** o backend precisava aplicar as mesmas regras do front.
- **Ajustes necessários:** registrar os defeitos DEF-01 a DEF-05 e tratar na Sprint 7.

## 12. Dificuldades e riscos

- Divergência entre validação do front e do back (origem dos defeitos DEF-01 a DEF-05).
- Dúvidas em critérios copiados incorretamente no PDF da HU-01 (interpretados pelo grupo).

## 13. Pendências para a próxima sprint

- Modelar o domínio e o comportamento do sistema.
- Consolidar a entidade `Usuario`.

## 14. Checklist da entrega

- [x] Artefato central presente
- [x] Backlog e quadro atualizados
- [x] Incremento executável ou demonstrável
- [x] Links para Issues e commits
- [x] Evidências de todos os integrantes
- [x] Documentação anterior atualizada
- [x] Tag criada (`sprint-02`, na publicação)
- [ ] Link permanente enviado no UFLA Virtual
