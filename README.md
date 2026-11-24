# Trabalho-Eng-Software---Book-Rats

## 1. Identificação do projeto

| Campo | Informação |
|---|---|
| Nome do projeto | `BookRats` |
| Problema escolhido | `Aplicativo de Incentivo a Leitura` |
| Turma/semestre | Engenharia de Software — 2026/2 |
| Professor | Prof. Johnatan Oliveira |
| Link do GitHub Project | `https://github.com/users/alvaroXisto/projects/2/views/1` |
| Link da aplicação publicada | Não publicada (execução local, ver seção 4) |
| Link do vídeo final | `[PREENCHER NA ENTREGA FINAL]` |

### Integrantes

| Nome completo | Usuário no GitHub | Responsabilidade principal | Outras contribuições |
|---|---|---|---|
| `Álvaro de Souza XIsto` | `@alvaroXisto` | `Requistos` | `[PREENCHER]` |
| `Eduardo Cintra Costa` | `@duds-gif` | `Front End` | `[PREENCHER]` |
| `Maike Gabriel Rosa` | `@oMaike` | `Back End` | `[PREENCHER]` |
| `Reginaldo Oliveira Fernandes` | `@Reginald2022` | `Back End` | `Front end` |
| `Alexandre de Castro Nunes Borges Filho` | `@aleks-ufla` | `Back End` | `Front end` |

## 2. Resumo da solução

**Problema:** `Como a leitura é um hábito não difundido e incentivado, a aplicação BookRats tem o objetivo de unir amigos e pessoas em geral que gostam e querem desenvolver o hábito de leitura a compartilharem suas leituras, o quanto leram, quais suas metas e pontos interessantes do que está sendo lido.`

**Solução proposta:** `Uma aplicação em que os usuários, organizados em grupos fechados, fazem postagens, que incluem foto, descrição, livro que está sendo lido, o quanto foi lido (número de páginas, porcentagem no Kindle) e comentários. Cada post será contabilizado. A pessoa com mais check-ins na semana, mês e ano será anunciada a vencedora de cada período.`

**Público principal:** `Pessoas de diversas faixas etárias que querem desenvolver seu hábito de leitura`

**Funcionalidades prioritárias:**
- `Compartilhar postagens`
- `Responder a postagens de outros usuários`
- `Sistema de recompensa`

## 3. Documentação

| Documento | Caminho |
|---|---|
| Visão geral | [docs/visao-geral.md](docs/visao-geral.md) |
| Backlog do produto | [docs/backlog-produto.md](docs/backlog-produto.md) |
| Requisitos | [docs/requisitos/requisitos.md](docs/requisitos/requisitos.md) |
| Sprints | [docs/sprints/](docs/sprints/) |

## 4. Estrutura do repositório e como executar

**Equivalências ao Apêndice A do regulamento:** `src/` corresponde a `react/src/` (frontend) e `backend/src/` (API); `tests/` corresponde a `backend/test/`; `public/` corresponde a `react/public/`.

**Requisito:** Node.js 20 ou superior.

**Backend:** `cd backend && cp .env.example .env && npm install && npm run dev` (http://localhost:3000/api/health).

**Frontend:** `cd react && npm install && npm run dev` (http://localhost:5173).
