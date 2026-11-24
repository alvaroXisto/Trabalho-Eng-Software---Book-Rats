# Sprint 08

## 1. Identificação

- **Número:** 8
- **Período:** 17/11/2026 a 23/11/2026
- **Data limite:** 23/11/2026
- **Tag da entrega:** `sprint-08` (criada na publicação do repositório)
- **Link da tag:** https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tags
- **Link do GitHub Project:** https://github.com/users/alvaroXisto/projects/2/views/1
- **Link da aplicação publicada:** não publicada; execução local documentada no README.

## 2. Objetivo específico da sprint

Consolidar a aplicação e a documentação, executar a validação final, configurar integração contínua e preparar uma versão estável e demonstrável, com evidências de testes, uso de IA e autoavaliação.

## 3. Diferença em relação à sprint anterior

- **O que é novo nesta sprint:** `docs/testes/evidencias-testes.md`, `docs/uso-de-ia.md`, `rubrica/autoavaliacao-entregas.md`, workflow de CI, README final, documentação das 8 sprints e atualização dos artefatos anteriores para refletir a versão implementada.
- **O que foi apenas atualizado:** requisitos (situação final), backlog (situação de cada item), arquitetura (limitações), padrões (resultados), modelo (vínculo com código).
- **Por que as alterações foram necessárias:** fechamento técnico da disciplina e preparação da entrega final de 30/11.

## 4. Sprint Backlog

| Issue | Item | Responsável | Critério de aceitação | Estado |
|---|---|---|---|---|
| [#53](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/53) | BR-24 Consolidar evidências de testes, uso de IA e autoavaliação | Reginaldo / Maike | `evidencias-testes.md`, `uso-de-ia.md` e rubrica preenchidos | Concluído |
| [#37](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/37) | BR-25 Configurar CI (GitHub Actions) | Maike | Workflow executa `npm test` no backend e lint/build no front | Concluído |

### Itens de fechamento (verificação final)

| Issue | Item | Responsável | Critério | Estado |
|---|---|---|---|---|
| [#30](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/30) a [#39](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/39) | Revisão de plano, testes e defeitos | Equipe | Todos os critérios atendidos e suíte verde | Concluído |
| [#18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/18) a [#52](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/52) | Revisão dos artefatos das sprints 1 a 6 | Equipe | Documentação coerente com o código | Concluído |
| [#54](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/54) | BR-37 Slides e vídeo | Equipe | PDF em `docs/apresentacao/` e link no README | Slides entregues; vídeo cancelado por decisão do grupo |

## 5. Artefato central da disciplina

- **Arquivo:** [`docs/testes/evidencias-testes.md`](../testes/evidencias-testes.md)
- **Conteúdo produzido:** resumo dos testes executados (39/39), saída de `npm test`, lint e build, análise dos 7 defeitos e correções, situação final dos requisitos, limitações, trabalhos futuros e síntese das 8 sprints.
- **Relação com o conteúdo da disciplina:** validação final, análise de resultados, confronto requisitos × implementação e fechamento técnico.

## 6. Artefatos anteriores atualizados

| Arquivo | Alteração | Motivo | Commit |
|---|---|---|---|
| `README.md` | Descrição final, tecnologias, instruções, links, limitações e tags | Consolidar a entrega | Commit desta entrega |
| `docs/requisitos/requisitos.md` | Situação final de cada RF/RNF | Refletir a versão implementada | Commit desta entrega |
| `docs/backlog-produto.md` | Situação de cada item | Fechamento do Product Backlog | Commit desta entrega |
| `docs/arquitetura/arquitetura.md` | Limitações e implantação atualizadas | Coerência com o código | Commit desta entrega |
| `docs/modelagem/modelagem.md` | Vínculo com o código e fontes Mermaid | Rastreabilidade | Commit desta entrega |
| `docs/padroes/padroes-de-projeto.md` | Resultados dos testes | Evidência do padrão | Commit desta entrega |
| `docs/visao-geral.md` | Histórico e escopo consolidado | Coerência com a entrega | Commit desta entrega |
| `docs/uso-de-ia.md` | Criação | Exigência do regulamento | Commit desta entrega |
| `rubrica/autoavaliacao-entregas.md` | Criação | Exigência do regulamento | Commit desta entrega |

## 7. Incremento da aplicação web

- **Funcionalidades ou estruturas criadas:** versão estável do fluxo de cadastro e login; pipeline de CI; tratamento de erro de rede; sessão de interface no Header.
- **Como executar:** ver README — backend (`npm run dev`) e frontend (`npm run dev`); testes com `cd backend && npm test`.
- **Requisitos relacionados:** RF-01, RF-02, RF-10, RNF-04, RNF-05, RNF-07.
- **Evidência:** [`backend/test`](../../backend/test), [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml), [`docs/testes/evidencias-testes.md`](../testes/evidencias-testes.md).

## 8. Rastreabilidade

| Item | Issue/Requisito | Artefato ou código | Commit/Teste/Evidência |
|---|---|---|---|
| Evidências de testes | BR-24 / RNF-04 | `docs/testes/evidencias-testes.md` | Saída de `npm test` (39/39) |
| Uso de IA | BR-24 | `docs/uso-de-ia.md` | Documento |
| Autoavaliação | BR-24 | `rubrica/autoavaliacao-entregas.md` | Documento |
| CI | BR-25 / RNF-04 | `.github/workflows/ci.yml` | Aba Actions |
| Documentação das sprints | — | `docs/sprints/sprint-01.md` a `sprint-08.md` | Índices das entregas |
| Estabilidade | RF-01, RF-02 | `backend/`, `react/` | 39 testes + build |

## 9. Evidências de colaboração

| Integrante | Issues/atividades | Commits ou PRs relevantes |
|---|---|---|
| Álvaro Xisto | Revisão geral dos artefatos e da visão | Commits de documentação |
| Eduardo Cintra | Revisão final do front, build e mensagens | Commits do front |
| Maike Rosa | BR-24, BR-25; CI, evidências e consolidação técnica | Commits desta entrega |
| Reginaldo Fernandes | Backlog, milestones e revisão dos critérios de fechamento | Issues e Project |
| Alexandre Borges Filho | Revisão final dos documentos e execução manual dos casos | Atividade registrada em reunião |

## 10. Reuniões e acompanhamento

| Data | Participantes | Decisões | Encaminhamentos |
|---|---|---|---|
| 18/11/2026 | Equipe | Fechar a suíte com todos os defeitos corrigidos e configurar CI. | Maike implementa CI; equipe revisa docs. |
| 22/11/2026 | Equipe | Considerar a versão estável para a Sprint 8; produzir slides e definir que o vídeo não será entregue. | Publicar tags e enviar links no UFLA Virtual. |

## 11. Revisão do incremento

- **O que foi concluído:** 39 testes verdes, lint/build sem erros, CI configurado, documentação completa, 7 defeitos corrigidos.
- **O que não foi concluído:** funcionalidades de produto do backlog futuro; deploy público; vídeo (cancelado por decisão do grupo).
- **Demonstração realizada:** cadastro e login ponta a ponta; execução da suíte e build.
- **Feedback recebido:** documentação e código estão coerentes; próximos passos são slides, deploy e publicação das tags.
- **Ajustes necessários:** publicar a tag `versao-final` até 30/11 e registrar a decisão de não produzir o vídeo.

## 12. Dificuldades e riscos

- Prazo curto para consolidar toda a documentação e corrigir os defeitos.
- Dependência de deploy público para o link da aplicação (não obrigatório se a execução local estiver documentada).
- Necessidade de revisão humana dos textos gerados com apoio de IA.

## 13. Pendências para a próxima entrega (30/11)

- Slides em PDF produzidos (`docs/apresentacao/BookRats-slides.pdf`).
- Decisão registrada: o vídeo não será produzido.
- Publicar a tag `versao-final` e enviar os links no UFLA Virtual.
- Se possível, publicar a aplicação e atualizar o link.

## 14. Checklist da entrega

- [x] Artefato central presente
- [x] Backlog e quadro atualizados
- [x] Incremento executável ou demonstrável
- [x] Links para Issues e commits
- [x] Evidências de todos os integrantes
- [x] Documentação anterior atualizada
- [x] Tag criada (`sprint-08`, na publicação)
- [ ] Link permanente enviado no UFLA Virtual
