# Sprint 04

## 1. Identificação

- **Número:** 4
- **Período:** 29/09/2026 a 13/10/2026
- **Data limite:** 13/10/2026
- **Tag da entrega:** `sprint-04` (criada na publicação do repositório)
- **Link da tag:** https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tags
- **Link do GitHub Project:** https://github.com/users/alvaroXisto/projects/2/views/1
- **Link da aplicação publicada:** não publicada; execução local documentada no README.

## 2. Objetivo específico da sprint

Organizar internamente a solução aplicando princípios de responsabilidade, modularidade, coesão, baixo acoplamento e separação de interesses, com pelo menos uma refatoração justificada.

## 3. Diferença em relação à sprint anterior

- **O que é novo nesta sprint:** `docs/projeto/decisoes-de-projeto.md` com 8 decisões (ADR), análise de coesão/acoplamento e registro da refatoração; backend reorganizado em `domain`, `config` e `middlewares`; erros padronizados.
- **O que foi apenas atualizado:** modelos (entidade `Usuario`), requisitos (RNF-01 e RNF-02), backlog (tarefas técnicas).
- **Por que as alterações foram necessárias:** o esqueleto inicial concentrava validação e persistência no serviço/controller, dificultando testes e correções.

## 4. Sprint Backlog

| Issue | Item | Responsável | Critério de aceitação | Estado |
|---|---|---|---|---|
| [#51](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/51) | BR-11 Registrar decisões de projeto e decomposição em módulos | Álvaro / Maike | Ao menos 3 decisões no formato contexto, alternativas, decisão, justificativa e consequências | Concluído |
| [#26](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/26) | BR-12 Refatorar validação e erros: validator e `ErroDeDominio` | Maike | Controller sem validação; service sem conhecimento de HTTP; testes passando | Concluído |

## 5. Artefato central da disciplina

- **Arquivo:** [`docs/projeto/decisoes-de-projeto.md`](../projeto/decisoes-de-projeto.md)
- **Conteúdo produzido:** 8 decisões de projeto, decomposição em módulos, análise de coesão e acoplamento, melhoria identificada e evidências antes/depois.
- **Relação com o conteúdo da disciplina:** princípios de projeto (SRP, separação de interesses, modularidade, baixo acoplamento) e documentação de decisões.

## 6. Artefatos anteriores atualizados

| Arquivo | Alteração | Motivo | Commit |
|---|---|---|---|
| `docs/modelagem/modelagem.md` | Inclusão da entidade `Usuario` e da sequência de cadastro | Refletir o código | Commit desta entrega |
| `docs/requisitos/requisitos.md` | RNF-01 e RNF-02 detalhados | Vincular princípios a requisitos | Commit desta entrega |
| `backend/src/` | Criação de `domain/`, `config/` e `middlewares/` | Aplicar a refatoração decidida | [21737f1](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/21737f1), [7de579a](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/7de579a) |
| `backend/test/` | Testes da entidade e do serviço refatorado | Garantir comportamento | [21737f1](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/commit/21737f1) |

## 7. Incremento da aplicação web

- **Funcionalidades ou estruturas criadas:** camada de domínio (`Usuario`, `AppError`/`ErroDeDominio`), tratamento central de erros, configuração por ambiente e service desacoplado de HTTP.
- **Como executar:** `cd backend && npm test` e `npm run dev`.
- **Requisitos relacionados:** RNF-01, RNF-02, RF-10.
- **Evidência:** [`backend/src/domain`](../../backend/src/domain), [`backend/src/middlewares/errorHandler.js`](../../backend/src/middlewares/errorHandler.js), [`backend/src/config/env.js`](../../backend/src/config/env.js), commits `21737f1`/`7de579a` na branch `feature/backend-camadas`.

## 8. Rastreabilidade

| Item | Issue/Requisito | Artefato ou código | Commit/Teste/Evidência |
|---|---|---|---|
| Decisões de projeto | BR-11 | `docs/projeto/decisoes-de-projeto.md` | ADR-01 a ADR-08 |
| Refatoração em camadas | BR-12 / RNF-01 | `backend/src/domain`, `services`, `controllers` | `21737f1`, `7de579a` |
| Erros padronizados | BR-12 / RNF-02 | `ErroDeDominio.js`, `errorHandler.js` | Testes CT-19 e CT-26 |
| Configuração por ambiente | RNF-05 | `config/env.js` | `.env.example` |

## 9. Evidências de colaboração

| Integrante | Issues/atividades | Commits ou PRs relevantes |
|---|---|---|
| Álvaro Xisto | BR-11; revisão das decisões e modelos | Commits de documentação |
| Eduardo Cintra | Revisão do impacto da refatoração no front | PR #12 (HU-01) |
| Maike Rosa | BR-11, BR-12; refatoração em camadas e erros | `21737f1`, `7de579a` |
| Reginaldo Fernandes | Revisão dos critérios e rastreabilidade das decisões | Issues #26 e #51 |
| Alexandre Borges Filho | Revisão da decomposição em módulos | Atividade registrada em reunião |

## 10. Reuniões e acompanhamento

| Data | Participantes | Decisões | Encaminhamentos |
|---|---|---|---|
| 01/10/2026 | Equipe | Extrair validação e erros do controller; criar middleware central. | Maike refatora; Álvaro documenta decisões. |
| 11/10/2026 | Equipe | Adotar `ErroDeDominio` com código e status HTTP; manter controller magro. | Atualizar testes e modelos. |

## 11. Revisão do incremento

- **O que foi concluído:** refatoração em camadas e decisões documentadas.
- **O que não foi concluído:** padrão Repository (Sprint 5) e integração real do front (Sprint 6).
- **Demonstração realizada:** execução dos testes após a refatoração.
- **Feedback recebido:** o repositório de usuários ainda estava acoplado ao service.
- **Ajustes necessários:** aplicar Repository na Sprint 5.

## 12. Dificuldades e riscos

- Preservar o contrato da API durante a refatoração.
- Evitar over-engineering diante do prazo.

## 13. Pendências para a próxima sprint

- Aplicar o padrão Repository e documentá-lo.

## 14. Checklist da entrega

- [x] Artefato central presente
- [x] Backlog e quadro atualizados
- [x] Incremento executável ou demonstrável
- [x] Links para Issues e commits
- [x] Evidências de todos os integrantes
- [x] Documentação anterior atualizada
- [x] Tag criada (`sprint-04`, na publicação)
- [ ] Link permanente enviado no UFLA Virtual
