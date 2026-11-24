# Backlog do produto — BookRats

- **GitHub Project (backlog operacional):** https://github.com/users/alvaroXisto/projects/2/views/1
- **Versão do documento:** sprint 2 (tag `sprint-02`)
- **Última atualização:** 23/11/2026 (entrega em atraso autorizada pelo professor)

## Como o backlog é priorizado

Cada item é uma Issue com título `[BR-xx] ...`. A prioridade (Alta, Média, Baixa) combina três critérios, nesta ordem: (1) dependência técnica de outros itens (por exemplo, login antes do feed); (2) valor para o problema do projeto, que é manter a constância de leitura; (3) esforço estimado.

## Estados do quadro

| Estado | Significado |
|---|---|
| A fazer | Item descrito e priorizado, sem trabalho iniciado |
| Em andamento | Alguém está trabalhando no item |
| Em revisão | Implementado, aguardando revisão ou verificação |
| Concluído | Critério de aceitação atendido e verificado |
| Aberto / Pendente | Defeito ou item não concluído, com justificativa registrada |

## Rótulos

`funcionalidade`, `requisito`, `documentacao`, `testes`, `defeito`, `técnica`, `scrum`, `prioridade-alta`, `prioridade-media`, `prioridade-baixa` e `sprint-1` a `sprint-8`.

## Itens do backlog

| ID | Item | Rótulo | Prioridade | Responsável | Sprint | Requisito | Estado |
|---|---|---|---|---|---|---|---|
| BR-01 ([#49](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49)) | Definir problema, público e visão do produto | documentacao | Alta | @alvaroXisto | 1 | — | Concluído |
| BR-02 ([#18](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/18)) | Configurar GitHub Project, rótulos e backlog inicial | scrum | Alta | @alvaroXisto | 1 | — | Concluído |
| BR-03 ([#19](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/19)) | Criar estrutura inicial do frontend (React, Vite, Tailwind) | técnica | Alta | @duds-gif | 1 | — | Concluído |
| BR-04 ([#20](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/20)) | Criar estrutura inicial do backend (Node, Express) com rota de saúde | técnica | Alta | @oMaike | 1 | RNF-05 | Concluído |
| BR-05 ([#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21)) | Redigir histórias de usuário HU 00 a HU 08 | requisito | Alta | @alvaroXisto | 2 | RF-01 a RF-09 | Concluído |
| BR-06 ([#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22)) | Especificar RF, RNF, RN e critérios de aceitação em requisitos.md | requisito | Alta | @Reginald2022 | 2 | RF-01 a RF-09; RNF-01 a RNF-07 | Concluído |
| BR-07 ([#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23)) | HU-01: tela de cadastro de usuário com validações | funcionalidade | Alta | @duds-gif | 2 | RF-01 | Concluído |
| BR-08 ([#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24)) | HU-01: endpoint POST /api/usuarios com e-mail único | funcionalidade | Alta | @oMaike | 2 | RF-01 | Concluído |
| BR-28 ([#40](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/40)) | HU-00: login de usuário | funcionalidade | Alta | @Reginald2022 | — | RF-02 | A fazer |
| BR-29 ([#41](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/41)) | HU-02: buscar livros em API externa | funcionalidade | Média | @Reginald2022 | — | RF-03 | A fazer |
| BR-30 ([#42](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/42)) | HU-03: organizar biblioteca (Quero ler, Lendo, Lidos) | funcionalidade | Alta | @Reginald2022 | — | RF-04 | A fazer |
| BR-31 ([#43](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/43)) | HU-04: cadastrar livro manualmente (.pdf, .epub) | funcionalidade | Baixa | @Reginald2022 | — | RF-05 | A fazer |
| BR-32 ([#44](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/44)) | HU-05: cronometrar leitura e registrar páginas | funcionalidade | Alta | @Reginald2022 | — | RF-06 | A fazer |
| BR-33 ([#45](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/45)) | HU-06: definir e visualizar metas e ofensiva | funcionalidade | Média | @Reginald2022 | — | RF-07 | A fazer |
| BR-34 ([#46](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/46)) | HU-07: feed de postagens do grupo com reações | funcionalidade | Média | @Reginald2022 | — | RF-08 | A fazer |
| BR-35 ([#47](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/47)) | HU-08: publicar postagem de leitura | funcionalidade | Alta | @Reginald2022 | — | RF-09 | A fazer |
| BR-36 ([#48](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/48)) | Persistência em banco de dados no lugar da memória | técnica | Alta | @Reginald2022 | — | RNF-05 | A fazer |

## Sprint corrente

Itens da sprint 2: BR-05 ([#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21)), BR-06 ([#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22)), BR-07 ([#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23)), BR-08 ([#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24)). Detalhes em [`docs/sprints/sprint-02.md`](sprints/sprint-02.md).

