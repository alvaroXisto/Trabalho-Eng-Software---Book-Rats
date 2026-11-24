# Sprint 07

## 1. Identificação

- **Número:** 7
- **Período:** 10/11/2026 a 16/11/2026
- **Data limite:** 16/11/2026
- **Tag da entrega:** `sprint-07` (criada na publicação do repositório)
- **Link da tag:** https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tags
- **Link do GitHub Project:** https://github.com/users/alvaroXisto/projects/2/views/1
- **Link da aplicação publicada:** não publicada; execução local documentada no README.

## 2. Objetivo específico da sprint

Planejar a estratégia de testes, executar os primeiros testes automatizados do fluxo prioritário, registrar os defeitos encontrados e corrigir pelo menos um deles.

## 3. Diferença em relação à sprint anterior

- **O que é novo nesta sprint:** `docs/testes/plano-de-testes.md` com casos CT-01 a CT-29, matriz de rastreabilidade e critérios de aprovação; suíte `node:test` no backend; Issues de defeitos DEF-01 a DEF-07.
- **O que foi apenas atualizado:** critérios de aceitação dos requisitos (RF-10), backlog (itens de teste e defeito), README (comandos de teste).
- **Por que as alterações foram necessárias:** os fluxos de cadastro e login precisavam de verificação objetiva antes do fechamento.

## 4. Sprint Backlog

| Issue | Item | Responsável | Critério de aceitação | Estado |
|---|---|---|---|---|
| [#30](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/30) | BR-17 Elaborar plano de testes com matriz | Reginaldo / Maike | `plano-de-testes.md` com casos, critérios e matriz | Concluído |
| [#31](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/31) | BR-18 Automatizar testes do fluxo de cadastro/login | Maike | `npm test` executa a suíte sem falhas | Concluído |
| [#32](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/32) | DEF-01 Backend ignora a senha | Maike | Senha armazenada como hash `scrypt`; CT-07 e CT-18/19 passam | Corrigido |
| [#33](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/33) | DEF-02 Nome/sobrenome só com espaços | Maike | Validador rejeita vazio após `trim`; CT-08 passa | Corrigido |
| [#34](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/34) | DEF-03 E-mail não textual causa 500 | Maike | Retorna 400 `DADOS_INVALIDOS`; CT-09 passa | Corrigido |
| [#35](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/35) | DEF-04 Sem validação de 50 caracteres e formato de e-mail | Maike | CT-10 e CT-11 passam | Corrigido |
| [#36](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/36) | DEF-05 Sem validação de especial e confirmação de senha | Maike | CT-12 e CT-13 passam | Corrigido |
| [#38](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/38) | DEF-06 Link `/login` sem rota | Eduardo / Maike | Rota `/login` existente (HU-00) | Corrigido |
| [#39](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/39) | DEF-07 Mensagem promete e-mail não enviado | Eduardo | Mensagem coerente com o comportamento real | Corrigido |

## 5. Artefato central da disciplina

- **Arquivo:** [`docs/testes/plano-de-testes.md`](../testes/plano-de-testes.md)
- **Conteúdo produzido:** escopo, objetivos, níveis/tipos, riscos, 29 casos de teste automatizados + 7 manuais, matriz requisito × teste e critérios de aprovação.
- **Relação com o conteúdo da disciplina:** planejamento e execução de testes; critérios de aceitação vs. casos de teste; rastreabilidade.

## 6. Artefatos anteriores atualizados

| Arquivo | Alteração | Motivo | Commit |
|---|---|---|---|
| `docs/requisitos/requisitos.md` | Inclusão do RF-10 e RNF-04 | Vincular validação e testabilidade | Commit desta entrega |
| `docs/backlog-produto.md` | Inclusão de BR-17, BR-18 e DEF-01 a DEF-07 | Planejamento da sprint | Atividade no Project |
| `README.md` | Comandos de teste | Facilitar reprodução | Commit desta entrega |
| `backend/src/` | Validador, `ErroDeDominio`, hash, login | Corrigir os defeitos | Commits do backend |
| `react/src/pages/` | Tela de login e mensagem de sucesso | DEF-06 e DEF-07 | Commits do front |

## 7. Incremento da aplicação web

- **Funcionalidades ou estruturas criadas:** validação autoritativa no backend, hash de senha, endpoint de login, tela de login e suíte de 39 verificações automatizadas.
- **Como executar:** `cd backend && npm test`; manualmente, iniciar backend e frontend e executar CT-M01 a CT-M07.
- **Requisitos relacionados:** RF-01, RF-02, RF-10, RNF-02, RNF-04.
- **Evidência:** [`backend/test`](../../backend/test), [`usuario.validator.js`](../../backend/src/domain/validators/usuario.validator.js), [`senha.js`](../../backend/src/security/senha.js), [`Login.jsx`](../../react/src/pages/Login.jsx).

## 8. Rastreabilidade

| Item | Issue/Requisito | Artefato ou código | Commit/Teste/Evidência |
|---|---|---|---|
| Plano de testes | BR-17 | `docs/testes/plano-de-testes.md` | Documento |
| Testes automatizados | BR-18 / RNF-04 | `backend/test/*.test.js` | `npm test` — 39 verificações |
| DEF-01 | #32 / RNF-02 | `security/senha.js` | CT-04, CT-07 |
| DEF-02 a DEF-05 | #33 a #36 / RF-10 | `usuario.validator.js` | CT-08 a CT-13 |
| DEF-06 | #38 / RF-02 | `Login.jsx`, `AppRoutes.jsx` | CT-M05, CT-M06 |
| DEF-07 | #39 / RF-01 | `Cadastro.jsx` | CT-M04 |

## 9. Evidências de colaboração

| Integrante | Issues/atividades | Commits ou PRs relevantes |
|---|---|---|
| Álvaro Xisto | Revisão do plano e dos critérios de aceitação | Issues #30 e #31 |
| Eduardo Cintra | DEF-06 e DEF-07 no front | Commits do front |
| Maike Rosa | BR-17, BR-18 e correção dos DEF-01 a DEF-05 | Commits do backend e testes |
| Reginaldo Fernandes | Abertura dos defeitos e revisão do plano | Issues #32 a #39 |
| Alexandre Borges Filho | Execução manual dos casos CT-M01 a CT-M07 | Atividade registrada em reunião |

## 10. Reuniões e acompanhamento

| Data | Participantes | Decisões | Encaminhamentos |
|---|---|---|---|
| 10/11/2026 | Equipe | Priorizar testes do cadastro/login e registrar defeitos como Issues. | Maike automatiza; Reginaldo revisa critérios. |
| 15/11/2026 | Equipe | Corrigir todos os defeitos encontrados e manter a suíte verde. | Executar validação final na Sprint 8. |

## 11. Revisão do incremento

- **O que foi concluído:** plano de testes, 39 verificações, 7 defeitos corrigidos.
- **O que não foi concluído:** testes end-to-end automatizados de interface (feitos manualmente) e CI (Sprint 8).
- **Demonstração realizada:** `npm test` com 39 aprovações; execução manual dos fluxos.
- **Feedback recebido:** a suíte cobre o fluxo prioritário e os defeitos; falta consolidar evidências.
- **Ajustes necessários:** configurar CI e documentar evidências na Sprint 8.

## 12. Dificuldades e riscos

- Garantir isolamento dos testes com repositório em memória.
- Tempo de execução do `scrypt` nos testes (aceitável, abaixo de 500 ms).

## 13. Pendências para a próxima sprint

- Configurar GitHub Actions, consolidar evidências, uso de IA e autoavaliação.
- Atualizar README e documentação final.

## 14. Checklist da entrega

- [x] Artefato central presente
- [x] Backlog e quadro atualizados
- [x] Incremento executável ou demonstrável
- [x] Links para Issues e commits
- [x] Evidências de todos os integrantes
- [x] Documentação anterior atualizada
- [x] Tag criada (`sprint-07`, na publicação)
- [ ] Link permanente enviado no UFLA Virtual
