# Sprint 06

## 1. Identificação

- **Número:** 6
- **Período:** 27/10/2026 a 09/11/2026
- **Data limite:** 09/11/2026
- **Tag da entrega:** `sprint-06` (criada na publicação do repositório)
- **Link da tag:** https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/tags
- **Link do GitHub Project:** https://github.com/users/alvaroXisto/projects/2/views/1
- **Link da aplicação publicada:** não publicada; execução local documentada no README.

## 2. Objetivo específico da sprint

Explicitar a organização global da aplicação (componentes, responsabilidades, dependências, tecnologias e decisões arquiteturais) e integrar o front-end à API real com configuração por ambiente.

## 3. Diferença em relação à sprint anterior

- **O que é novo nesta sprint:** `docs/arquitetura/arquitetura.md` com diagramas de contexto, contêineres e componentes, justificativa de tecnologias, relação RNF × arquitetura e visão de implantação; integração `fetch` no front; arquivos `.env.example`.
- **O que foi apenas atualizado:** decisões de projeto (ADR-08), README (execução), requisitos não funcionais (RNF-05).
- **Por que as alterações foram necessárias:** o front ainda usava mock em `localStorage`, impedindo demonstrar o fluxo ponta a ponta.

## 4. Sprint Backlog

| Issue | Item | Responsável | Critério de aceitação | Estado |
|---|---|---|---|---|
| [#52](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/52) | BR-14 Documentar arquitetura (contexto, contêineres, implantação) | Álvaro / Maike | `docs/arquitetura/arquitetura.md` com diagramas ligados a diretórios reais | Concluído |
| [#28](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/28) | BR-15 Integrar o front-end à API | Eduardo / Maike | Cadastro envia `POST /api/usuarios` e exibe erros 409/rede | Concluído |
| [#29](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/29) | BR-16 Configuração por ambiente | Maike | `.env.example` no backend e no react; README com instruções | Concluído |

## 5. Artefato central da disciplina

- **Arquivo:** [`docs/arquitetura/arquitetura.md`](../arquitetura/arquitetura.md)
- **Conteúdo produzido:** visão de contexto, contêineres e componentes; responsabilidades e interfaces; justificativa de tecnologias e estilo; matriz RNF × decisões; implantação local e prevista; limitações.
- **Relação com o conteúdo da disciplina:** arquitetura de software, estilos arquiteturais, atributos de qualidade e documentação arquitetural.

## 6. Artefatos anteriores atualizados

| Arquivo | Alteração | Motivo | Commit |
|---|---|---|---|
| `docs/projeto/decisoes-de-projeto.md` | Inclusão do ADR-08 (front consumindo API) | Registrar a decisão | Commit desta entrega |
| `docs/visao-geral.md` | Restrição de escopo do MVP para autenticação | Alinhar visão e implementação | Commit desta entrega |
| `README.md` | Instruções de execução e variáveis de ambiente | Facilitar reprodução | Commit desta entrega |
| `react/src/services/authService.js` | Substituição do mock por `fetch` | Integrar com a API | Commit desta entrega |
| `backend/.env.example` / `react/.env.example` | Inclusão de `CORS_ORIGIN` e `VITE_API_URL` | Configuração por ambiente | Commit desta entrega |

## 7. Incremento da aplicação web

- **Funcionalidades ou estruturas criadas:** cadastro real via API, tratamento de erro 409 e de rede, `VITE_API_URL`, `CORS_ORIGIN`, timeout de requisição e tela de login consumindo `POST /api/usuarios/login`.
- **Como executar:** iniciar backend e frontend conforme README; acessar `/cadastro` e `/login`.
- **Requisitos relacionados:** RF-01, RF-02, RNF-05.
- **Evidência:** [`authService.js`](../../react/src/services/authService.js), [`Login.jsx`](../../react/src/pages/Login.jsx), [`env.js`](../../backend/src/config/env.js), [`backend/.env.example`](../../backend/.env.example), [`react/.env.example`](../../react/.env.example).

## 8. Rastreabilidade

| Item | Issue/Requisito | Artefato ou código | Commit/Teste/Evidência |
|---|---|---|---|
| Arquitetura | BR-14 | `docs/arquitetura/arquitetura.md` | Diagramas + links para diretórios |
| Integração front/API | BR-15 / RF-01 | `react/src/services/authService.js` | Chamada `POST /api/usuarios` |
| Login no front | BR-15 / RF-02 | `react/src/pages/Login.jsx` | Rota `/login` |
| Configuração por ambiente | BR-16 / RNF-05 | `.env.example` (backend/react) | README seção de execução |

## 9. Evidências de colaboração

| Integrante | Issues/atividades | Commits ou PRs relevantes |
|---|---|---|
| Álvaro Xisto | BR-14; revisão da arquitetura e da visão | Commits de documentação |
| Eduardo Cintra | BR-15; ajustes de integração no front | Commits do front |
| Maike Rosa | BR-14, BR-15, BR-16; integração, login e ambiente | Commits do backend/front |
| Reginaldo Fernandes | Revisão da rastreabilidade e configuração | Issues #28, #29, #52 |
| Alexandre Borges Filho | Revisão da arquitetura e testes de execução | Atividade registrada em reunião |

## 10. Reuniões e acompanhamento

| Data | Participantes | Decisões | Encaminhamentos |
|---|---|---|---|
| 29/10/2026 | Equipe | Adotar arquitetura cliente-servidor em camadas com repositório em memória. | Documentar ADRs e diagramas. |
| 06/11/2026 | Equipe | Usar `fetch` nativo e `VITE_API_URL`; CORS restrito por `CORS_ORIGIN`. | Integrar telas e testar erros 409/rede. |

## 11. Revisão do incremento

- **O que foi concluído:** arquitetura documentada, integração real e configuração por ambiente.
- **O que não foi concluído:** deploy público; proteção por token; persistência em banco.
- **Demonstração realizada:** cadastro e login com front e back em execução.
- **Feedback recebido:** a arquitetura está coerente; faltam testes automatizados do fluxo.
- **Ajustes necessários:** criar suíte de testes e corrigir defeitos na Sprint 7.

## 12. Dificuldades e riscos

- Configuração de CORS e portas diferentes em desenvolvimento.
- Dependência de o backend estar em execução para a demonstração do front.

## 13. Pendências para a próxima sprint

- Elaborar plano de testes e automatizar o fluxo de cadastro/login.
- Corrigir os defeitos DEF-01 a DEF-07.

## 14. Checklist da entrega

- [x] Artefato central presente
- [x] Backlog e quadro atualizados
- [x] Incremento executável ou demonstrável
- [x] Links para Issues e commits
- [x] Evidências de todos os integrantes
- [x] Documentação anterior atualizada
- [x] Tag criada (`sprint-06`, na publicação)
- [ ] Link permanente enviado no UFLA Virtual
