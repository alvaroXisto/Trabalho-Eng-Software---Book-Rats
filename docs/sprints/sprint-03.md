# Sprint 03

## 1. Identificação

- **Número:** 3
- **Período:** 15/09/2026 a 28/09/2026
- **Data limite:** 28/09/2026
- **Tag da entrega:** `sprint-03` (criada na publicação do repositório)
- **Link da tag:** https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tags
- **Link do GitHub Project:** https://github.com/users/alvaroXisto/projects/2/views/1
- **Link da aplicação publicada:** não publicada; execução local documentada no README.

## 2. Objetivo específico da sprint

Representar a estrutura e o comportamento da solução por meio de modelos coerentes com os requisitos priorizados, e iniciar a implementação da entidade de domínio.

## 3. Diferença em relação à sprint anterior

- **O que é novo nesta sprint:** `docs/modelagem/modelagem.md` com casos de uso, modelo de domínio, sequência de cadastro, estados do usuário e do livro e atividade de leitura; matriz requisitos × modelos; entidade `Usuario`.
- **O que foi apenas atualizado:** requisitos (detalhamento do modelo de usuário), backlog (tarefas de modelagem e entidade) e visão geral (ajustes de escopo).
- **Por que as alterações foram necessárias:** a Sprint 2 descrevia o comportamento em linguagem natural; a Sprint 3 precisava explicar como o domínio e os fluxos se organizam.

## 4. Sprint Backlog

| Issue | Item | Responsável | Critério de aceitação | Estado |
|---|---|---|---|---|
| [#50](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/50) | BR-09 Modelar o sistema (casos de uso, domínio, sequência, estados) | Álvaro / Reginaldo | `docs/modelagem/modelagem.md` com matriz requisito × modelo | Concluído |
| [#25](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/25) | BR-10 Implementar a entidade `Usuario` conforme o modelo | Maike | Entidade usada pelo serviço, com teste | Concluído |

## 5. Artefato central da disciplina

- **Arquivo:** [`docs/modelagem/modelagem.md`](../modelagem/modelagem.md)
- **Conteúdo produzido:** modelo comportamental (casos de uso, sequência, estados e atividade) e modelo estrutural (classes conceituais), com descrição textual, decisões e matriz de rastreabilidade.
- **Relação com o conteúdo da disciplina:** modelos de requisitos e de projeto; ligação entre especificação e implementação.

## 6. Artefatos anteriores atualizados

| Arquivo | Alteração | Motivo | Commit |
|---|---|---|---|
| `docs/requisitos/requisitos.md` | Detalhamento do modelo de dados do usuário | Coerência com a modelagem | Commit desta entrega |
| `docs/requisitos/HUs/hus.md` | Consolidação das HUs em índice único | Facilitar rastreabilidade | Commit desta entrega |
| `docs/backlog-produto.md` | Inclusão de BR-09 e BR-10 | Planejamento da sprint | Atividade no Project |
| `docs/visao-geral.md` | Ajuste do escopo inicial | Alinhamento com os modelos | Commit desta entrega |

## 7. Incremento da aplicação web

- **Funcionalidades ou estruturas criadas:** contrato de dados do cadastro consolidado e entidade `Usuario` com status `nao_validado`, criada a partir de dados normalizados.
- **Como executar:** `cd backend && npm test` (testes da entidade) e fluxo de cadastro via API.
- **Requisitos relacionados:** RF-01, RF-10, RN-04.
- **Evidência:** [`backend/src/domain/Usuario.js`](../../backend/src/domain/Usuario.js), [`backend/test/Usuario.test.js`](../../backend/test/Usuario.test.js).

## 8. Rastreabilidade

| Item | Issue/Requisito | Artefato ou código | Commit/Teste/Evidência |
|---|---|---|---|
| Casos de uso | BR-09 / RF-01 a RF-09 | `docs/modelagem/modelagem.md` seção 2 | `docs/modelagem/imagens/casos-de-uso.mmd` |
| Modelo de domínio | BR-09 / RF-01 a RF-09 | `modelagem.md` seção 3 | `docs/modelagem/imagens/modelo-dominio.mmd` |
| Sequência de cadastro | BR-09 / RF-01 | `modelagem.md` seção 4 | `docs/modelagem/imagens/sequencia-cadastro.mmd` |
| Entidade `Usuario` | BR-10 / RF-01 | `backend/src/domain/Usuario.js` | `Usuario.test.js` |

## 9. Evidências de colaboração

| Integrante | Issues/atividades | Commits ou PRs relevantes |
|---|---|---|
| Álvaro Xisto | BR-09; casos de uso e domínio | Commits de documentação da sprint |
| Eduardo Cintra | Revisão dos fluxos de cadastro e login nos modelos | PR #12 (HU-01) |
| Maike Rosa | BR-10; entidade `Usuario` | Branch `feature/backend-camadas` |
| Reginaldo Fernandes | BR-09; revisão da matriz requisito × modelo | Issues #25 e #50 |
| Alexandre Borges Filho | Revisão dos modelos e consistência com as HUs | Atividade registrada em reunião |

## 10. Reuniões e acompanhamento

| Data | Participantes | Decisões | Encaminhamentos |
|---|---|---|---|
| 17/09/2026 | Equipe | Modelar primeiro o domínio de usuário e o fluxo de cadastro; demais entidades apenas conceituais. | Álvaro e Reginaldo produzem diagramas. |
| 26/09/2026 | Equipe | Validar que a entidade `Usuario` reflete o modelo e que o cadastro retorna `nao_validado`. | Maike implementa entidade e testes. |

## 11. Revisão do incremento

- **O que foi concluído:** modelos completos e entidade `Usuario` com teste.
- **O que não foi concluído:** implementação das demais entidades (biblioteca, leitura, metas, feed), previstas no backlog.
- **Demonstração realizada:** diagramas renderizados e teste da entidade.
- **Feedback recebido:** modelos precisam apontar para o código real.
- **Ajustes necessários:** adicionar links de rastreabilidade (feito na Sprint 8).

## 12. Dificuldades e riscos

- Escolher o nível de detalhe dos modelos sem extrapolar o escopo do MVP.
- Manter os diagramas sincronizados com o código após refatorações.

## 13. Pendências para a próxima sprint

- Registrar decisões de projeto e refatorar o backend em camadas.

## 14. Checklist da entrega

- [x] Artefato central presente
- [x] Backlog e quadro atualizados
- [x] Incremento executável ou demonstrável
- [x] Links para Issues e commits
- [x] Evidências de todos os integrantes
- [x] Documentação anterior atualizada
- [x] Tag criada (`sprint-03`, na publicação)
- [ ] Link permanente enviado no UFLA Virtual
