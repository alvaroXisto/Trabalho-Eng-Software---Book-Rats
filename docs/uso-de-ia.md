# Uso de ferramentas de Inteligência Artificial — BookRats

> Sprint 8. Issue: [#53 — BR-24 Consolidar evidências de testes, uso de IA e autoavaliação](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/53).
> Documento exigido pelo regulamento da disciplina (seção 9.9) e pelo item 12.1 da entrega final.

## 1. Declaração do grupo

O grupo utilizou ferramentas de IA como **apoio** à produção de rascunhos, à organização do backlog, à refatoração de código e à geração de testes. Nenhum artefato foi submetido sem leitura, revisão e validação humana. As decisões de escopo, a implementação final, a execução dos testes e a responsabilidade pelo conteúdo são do grupo.

## 2. Ferramentas utilizadas

| Ferramenta | Integrante(s) | Finalidade | Artefatos apoiados |
|---|---|---|---|
| Claude (assistente em chat) | Reginaldo | Planejamento do backlog, redação dos itens BR-01 a BR-37 e critérios de aceitação. | Issues e milestones do GitHub Project; estrutura das sprints. |
| opencode (assistente de código) | Maike | Refatoração do backend, criação de validador, repositório, hash de senha, testes, documentação técnica e revisão de coerência. | `backend/src/domain`, `backend/src/repositories`, `backend/src/security`, `backend/test`, `docs/` e `README.md`. |
| ESLint / Vite (ferramentas automáticas, não generativas) | Equipe | Verificação estática e build. | Front-end. |

> Não foram usadas ferramentas de IA para gerar respostas de prova, substituir a participação em reuniões ou produzir evidências falsas. Dados de usuários reais não foram inseridos em ferramentas de IA.

## 3. Forma de uso por tipo de artefato

| Artefato | Como a IA foi usada | Revisão humana aplicada |
|---|---|---|
| Backlog e Issues (BR-01 a BR-37) | Sugestão de estrutura, priorização e critérios de aceitação. | Reginaldo revisou títulos, prioridades, milestones e labels; itens foram ajustados ao escopo real. |
| Requisitos e HUs | Rascunho de RF/RNF/RN e consolidação das HUs em texto. | Álvaro/equipe conferiram contra os PDFs das HUs e o escopo aprovado. |
| Modelagem | Sugestão de diagramas Mermaid e descrição textual. | Equipe validou entidades, relações e vínculo com o código. |
| Decisões de projeto e padrões | Estrutura ADR e análise de coesão/acoplamento. | Maike e Álvaro revisaram decisões e evidências; alternativas foram discutidas. |
| Arquitetura | Rascunho dos diagramas C4-ish e justificativas. | Equipe verificou correspondência com diretórios e arquivos reais. |
| Código do backend | Sugestão de refatoração em camadas, validador, repositório e hash. | Maike revisou cada arquivo, executou testes, ajustou mensagens e contratos. |
| Testes automatizados | Geração de casos e estrutura `node:test`. | Maike executou a suíte, corrigiu falhas e validou os 39 resultados. |
| Documentação das sprints | Rascunho no template do regulamento. | Equipe revisou datas, responsáveis, links e evidências. |
| Uso de IA (este documento) | Rascunho e organização. | Equipe revisou e assumiu o conteúdo. |

## 4. O que foi validado tecnicamente

- **Código:** todos os arquivos passaram por execução real (`npm test`, `npm run lint`, `npm run build`).
- **Comportamento:** o fluxo de cadastro e login foi exercitado por 61 verificações automatizadas (61/61) em 30/11/2026, incluindo biblioteca, leitura, metas e feed.
- **Documentação:** links relativos e caminhos de arquivos foram conferidos; Issues e commits citados existem no repositório.
- **Coerência:** requisitos, modelos, arquitetura, padrões e testes apontam para os mesmos arquivos e decisões.

## 5. Limitações e cuidados

1. **Alucinação:** textos gerados por IA podem conter imprecisões; por isso, cada afirmação técnica foi confrontada com o código e com os PDFs de requisitos.
2. **Autoria:** a IA não é autora do trabalho; o grupo assume integralmente a responsabilidade pelo conteúdo e pela defesa na apresentação.
3. **Dados sensíveis:** nenhuma credencial real, dado pessoal de terceiros ou informação privada foi enviada a ferramentas de IA.
4. **Código de terceiros:** as sugestões foram adaptadas ao projeto; não houve cópia integral de repositórios externos.
5. **Transparência:** este documento registra as ferramentas e as finalidades, conforme exigido pelo regulamento.

## 6. Histórico de revisão

| Data | Responsável | Ação |
|---|---|---|
| 23/11/2026 | Maike / Reginaldo | Consolidação do registro de uso de IA e revisão dos artefatos apoiados. |
| 30/11/2026 | Equipe | Revisão final, tag `versao-final`, slides atualizados e telas de produto concluídas. O vídeo será gravado manualmente pela equipe. |
