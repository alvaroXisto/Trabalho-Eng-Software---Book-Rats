# Sprint 05

## 1. Identificação

- **Número:** 5
- **Período:** 14/10/2026 a 26/10/2026
- **Data limite:** 26/10/2026
- **Tag da entrega:** `sprint-05` (criada na publicação do repositório)
- **Link da tag:** https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tags
- **Link do GitHub Project:** https://github.com/users/alvaroXisto/projects/2/views/1
- **Link da aplicação publicada:** não publicada; execução local documentada no README.

## 2. Objetivo específico da sprint

Identificar um problema recorrente de projeto no código e aplicar um padrão que melhore a solução, demonstrando a aplicação real (não apenas teoria).

## 3. Diferença em relação à sprint anterior

- **O que é novo nesta sprint:** `docs/padroes/padroes-de-projeto.md` com problema, alternativas, padrão adotado, diagrama, participantes e análise de custos; implementação do padrão Repository.
- **O que foi apenas atualizado:** decisões de projeto (ADR-06), testes do serviço (dublê de repositório), modelos (domínio).
- **Por que as alterações foram necessárias:** o serviço de usuários ainda mantinha o array de dados diretamente, impedindo testes isolados e a troca por banco.

## 4. Sprint Backlog

| Issue | Item | Responsável | Critério de aceitação | Estado |
|---|---|---|---|---|
| [#27](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/27) | BR-13 Aplicar o padrão Repository ao cadastro de usuário | Maike | Service depende do contrato de repositório injetado; testes com dublê | Concluído |

## 5. Artefato central da disciplina

- **Arquivo:** [`docs/padroes/padroes-de-projeto.md`](../padroes/padroes-de-projeto.md)
- **Conteúdo produzido:** descrição do problema real, comparação entre não usar padrão, DAO, Active Record e Repository; diagrama de classes; participantes; benefícios, custos e limitações; comparação antes × depois.
- **Relação com o conteúdo da disciplina:** padrões de projeto e princípios de baixo acoplamento.

## 6. Artefatos anteriores atualizados

| Arquivo | Alteração | Motivo | Commit |
|---|---|---|---|
| `docs/projeto/decisoes-de-projeto.md` | Inclusão do ADR-06 (Repository) | Registrar a decisão | Commit desta entrega |
| `backend/src/services/usuarios.service.js` | Remoção do array interno; uso do repositório injetado | Aplicar o padrão | Commit desta entrega |
| `backend/src/repositories/usuarios.repository.js` | Criação da interface e da implementação em memória | Sustentar o padrão | Commit desta entrega |
| `backend/test/usuarios.service.test.js` | Testes com repositório injetado | Garantir isolamento | Commit desta entrega |

## 7. Incremento da aplicação web

- **Funcionalidades ou estruturas criadas:** `UsuariosRepository`, `InMemoryUsuariosRepository`, fábrica `criarServicoUsuarios({ repositorio })` e caso de uso de login usando o mesmo contrato.
- **Como executar:** `cd backend && npm test`.
- **Requisitos relacionados:** RNF-01, RNF-04, RF-01, RF-02.
- **Evidência:** [`usuarios.repository.js`](../../backend/src/repositories/usuarios.repository.js), [`usuarios.service.js`](../../backend/src/services/usuarios.service.js), [`usuarios.service.test.js`](../../backend/test/usuarios.service.test.js).

## 8. Rastreabilidade

| Item | Issue/Requisito | Artefato ou código | Commit/Teste/Evidência |
|---|---|---|---|
| Problema e alternativas | BR-13 | `docs/padroes/padroes-de-projeto.md` seções 1 e 2 | Documento |
| Padrão Repository | BR-13 / RNF-01 | `backend/src/repositories/usuarios.repository.js` | Código + diagrama |
| Injeção de dependência | BR-13 / RNF-04 | `criarServicoUsuarios` | Testes CT-03 a CT-17 |
| Comparação antes/depois | BR-13 | Documento seção 7 | Histórico de commits |

## 9. Evidências de colaboração

| Integrante | Issues/atividades | Commits ou PRs relevantes |
|---|---|---|
| Álvaro Xisto | Revisão do padrão e da documentação | Commits de documentação |
| Eduardo Cintra | Revisão do impacto no contrato da API | PR #12 |
| Maike Rosa | BR-13; implementação do Repository e testes | Commits do backend |
| Reginaldo Fernandes | Revisão dos critérios e da rastreabilidade | Issue #27 |
| Alexandre Borges Filho | Revisão da solução e das limitações | Atividade registrada em reunião |

## 10. Reuniões e acompanhamento

| Data | Participantes | Decisões | Encaminhamentos |
|---|---|---|---|
| 16/10/2026 | Equipe | Adotar Repository em vez de DAO/Active Record. | Maike implementa interface e injeção. |
| 24/10/2026 | Equipe | Manter implementação em memória e registrar banco como backlog futuro. | Documentar custos e limitações. |

## 11. Revisão do incremento

- **O que foi concluído:** padrão Repository aplicado e documentado, com testes isolados.
- **O que não foi concluído:** persistência em banco (BR-36, backlog futuro).
- **Demonstração realizada:** testes do serviço com repositório injetado.
- **Feedback recebido:** o padrão melhorou a testabilidade; a memória continua volátil.
- **Ajustes necessários:** documentar a limitação e prever banco no backlog.

## 12. Dificuldades e riscos

- Equilibrar simplicidade e abstração: uma camada a mais para um MVP pequeno.
- Garantir que os testes não compartilhassem estado global.

## 13. Pendências para a próxima sprint

- Documentar a arquitetura e integrar o front-end à API real.

## 14. Checklist da entrega

- [x] Artefato central presente
- [x] Backlog e quadro atualizados
- [x] Incremento executável ou demonstrável
- [x] Links para Issues e commits
- [x] Evidências de todos os integrantes
- [x] Documentação anterior atualizada
- [x] Tag criada (`sprint-05`, na publicação)
- [ ] Link permanente enviado no UFLA Virtual
