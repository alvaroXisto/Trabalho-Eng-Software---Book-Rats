# Visão geral do produto

> **Criado na Sprint 1 e atualizado sempre que o problema ou escopo mudar.**

## 1. Problema escolhido

**Título:** `Dificuldade em manter constância de leitura e rastrear o progresso literário`

**Descrição concreta:**
`Leitores ávidos ou pessoas que desejam criar o hábito da leitura sofrem, no contexto diário, por falta de incentivo visual, perda do controle de páginas lidas e ausência de métricas claras sobre seu ritmo. 
Atualmente, usam planilhas soltas ou anotações em papel que não engajam, resultando na perda de foco e abandono de metas de leitura.`

**Evidências ou exemplos do problema:**
- `[Dificuldade de lembrar em qual página parou ou quanto tempo falta para terminar um capítulo/livro.]`
- `A média de livros lidos por pessoa no Brasil é de apenas 3,96. Além disso, 53% dos brasileiros não possuem o hábito de ler livros.]`



## 2. Público e stakeholders

| Stakeholder | Necessidade/interesse | Como será envolvido ou representado |
|---|---|---|
| `Leitor / Usuário principal` | `Acompanhar progresso, registrar leituras, visualizar estatísticas e manter o hábito.` | `Testes de usabilidade, feedbacks e definição de jornadas de registro diário.` |
| `Administrador` | `Gerenciar catálogo de livros e moderar dados.` | `Fora do MVP: nenhuma história de usuário o contempla até a Sprint 8.` |

## 3. Visão do produto

**Nome da solução:** `Book Rats`

**Proposta de valor:** `Para leitores que buscam constância, o aplicativo transforma o hábito da leitura em um acompanhamento gamificado e baseado em métricas de progresso, garantindo mais disciplina e engajamento.`

**Objetivo geral:** `Fornecer uma plataforma dinâmica de rastreamento de leitura e estatísticas para incentivar a constância e o hábito diário de ler.`

**Objetivos específicos:**
- `Permitir o registro rápido do progresso de leitura diário (páginas/tempo).`
- `Apresentar gráficos e estatísticas visuais de desempenho (ritmo, histórico e metas).`
- `Criar elementos de gamificação e desafios para engajar o usuário.`

## 4. Escopo inicial

### Dentro do escopo
- `Cadastro e gerenciamento da estante pessoal (lendo, lidos, quero ler).`
- `Registro diário de páginas lidas e tempo dedicado.`

### Fora do escopo
- `Rede social aberta com feed público e perfis públicos. O feed das HUs 07 e 08 é restrito a grupos fechados de amigos e faz parte do produto.`
- `E-reader integrado para leitura de livros digitais diretamente no app.`

## 5. Restrições e premissas

| Tipo | Item | Impacto no projeto |
|---|---|---|
| Restrição | `Prazo de entrega da disciplina/projeto e escopo técnico inicial.` | `Priorização estrita das funcionalidades essenciais (MVP).` |
| Premissa | `O usuário tem interesse em acompanhar dados quantitativos da própria leitura.` | `O design deve priorizar gráficos, números e facilidade de inserção de dados.` |

## 6. Diferenciais da solução

`Diferente de um CRUD genérico de livros ou planilhas estáticas, a aplicação foca na "cultura de tracking" (estilo Gym Rats), transformando metas e números em estímulos visuais e métricas de desempenho que estimulam a disciplina do usuário.`

## 7. Histórico de mudanças

| Data/sprint | Mudança | Motivo | Issue/decisão relacionada |
|---|---|---|---|
| Sprint 1 | Criação da visão inicial | Início do projeto | BR-01 ([#49](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49)) |
| Sprint 2 | Escopo reconciliado: feed restrito a grupos fechados passa a fazer parte do produto; perfil Administrador removido do MVP | A visão inicial excluía o feed, mas o README e as HUs 07 e 08 o preveem; nenhuma HU trata de administração | BR-06 ([#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22)) |
