# Visão geral do produto — BookRats

> **Criado na Sprint 1 e atualizado ao longo do projeto.** Última atualização: 30/11/2026 (complemento final).
> Issue de origem: [#49 — BR-01 Definir problema, público e visão do produto](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49).

## 1. Problema escolhido

**Título:** Dificuldade em manter constância de leitura e rastrear o progresso literário.

**Descrição concreta:**
Leitores ávidos ou pessoas que desejam criar o hábito da leitura sofrem, no contexto diário, por falta de incentivo visual, perda do controle de páginas lidas e ausência de métricas claras sobre seu ritmo. Atualmente usam planilhas soltas ou anotações em papel, que não engajam, resultando em perda de foco e abandono de metas de leitura.

**Evidências ou exemplos do problema:**
- Dificuldade de lembrar em qual página parou ou quanto falta para terminar um capítulo/livro.
- A média de livros lidos por pessoa no Brasil é de apenas **3,96 livros por ano**; além disso, **53% dos brasileiros não possuem o hábito de ler livros** (dado usado na tela inicial da aplicação).

## 2. Público e stakeholders

| Stakeholder | Necessidade/interesse | Como será envolvido ou representado |
|---|---|---|
| Leitor / usuário principal | Acompanhar progresso, registrar leituras, visualizar estatísticas e manter o hábito. | Testes de usabilidade, feedbacks e definição de jornadas de registro diário. |
| Grupo fechado de amigos | Compartilhar leituras, comparar check-ins e se motivar mutuamente. | Regras de feed, postagens e ranking semanal/mensal/anual (backlog futuro). |
| Administrador | Gerenciar catálogo de livros, moderar dados e acompanhar métricas gerais. | Definição de regras de banco de dados e painel de controle básico (backlog futuro). |

## 3. Visão do produto

**Nome da solução:** BookRats (Book Rats).

**Proposta de valor:** Para leitores que buscam constância, o aplicativo transforma o hábito da leitura em um acompanhamento gamificado e baseado em métricas de progresso, garantindo mais disciplina e engajamento.

**Objetivo geral:** Fornecer uma plataforma dinâmica de rastreamento de leitura e estatísticas para incentivar a constância e o hábito diário de ler.

**Objetivos específicos:**
- Permitir o registro rápido do progresso de leitura diário (páginas/tempo).
- Apresentar gráficos e estatísticas visuais de desempenho (ritmo, histórico e metas).
- Criar elementos de gamificação e desafios para engajar o usuário (metas, ofensiva de leitura e ranking do grupo).

## 4. Escopo inicial

### Dentro do escopo

- Cadastro e autenticação de usuário (HU-00 e HU-01).
- Busca em catálogo local de 22 livros (HU-02).
- Gerenciamento da estante pessoal (Quero ler, Lendo, Lidos) — HU-03.
- Registro de páginas lidas e minutos dedicados — HU-05.
- Meta anual de livros com progresso — HU-06.
- Feed de postagens e curtidas — HU-07 e HU-08.
- Perfil com resumo de leitura.

### Fora do escopo (nesta versão)

- Rede social aberta com feed público e grupos fechados.
- E-reader integrado para leitura de livros digitais diretamente no app.
- Aplicativo móvel nativo (a solução é uma aplicação web responsiva).
- Ranking e notificações em tempo real.
- Integração com Google Books, upload manual de PDF/EPUB, cronômetro e reações por emoji.

## 5. Restrições e premissas

| Tipo | Item | Impacto no projeto |
|---|---|---|
| Restrição | Prazo de entrega da disciplina e escopo técnico inicial. | Priorização estrita das funcionalidades essenciais (MVP). |
| Restrição | Equipe de 5 integrantes conciliando a disciplina com outras atividades. | Divisão por frentes (requisitos, front-end, back-end) e sprints semanais. |
| Premissa | O usuário tem interesse em acompanhar dados quantitativos da própria leitura. | O design prioriza gráficos, números e facilidade de inserção de dados. |
| Premissa | O usuário tem acesso a navegador moderno e internet. | Aplicação web responsiva, sem instalação. |

## 6. Diferenciais da solução

Diferente de um CRUD genérico de livros ou de planilhas estáticas, a aplicação foca na “cultura de tracking” (estilo Gym Rats), transformando metas e números em estímulos visuais e métricas de desempenho que estimulam a disciplina do usuário. O caráter social — grupos fechados, feed e ranking de check-ins — reforça o compromisso coletivo com a leitura.

## 7. Funcionalidades prioritárias

1. Compartilhar postagens de leitura (HU-08) — RF-09.
2. Responder/reagir a postagens de outros usuários (HU-07) — RF-08.
3. Sistema de recompensa e metas (HU-06) — RF-07.

## 8. Histórico de mudanças

| Data/sprint | Mudança | Motivo | Issue/decisão relacionada |
|---|---|---|---|
| Sprint 1 (24/08/2026) | Criação da visão inicial | Início do projeto | [#49](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/49) |
| Sprint 2 (14/09/2026) | Detalhamento de escopo e vínculo com RFs/HUs | Refinamento de requisitos | [#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21), [#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22) |
| Sprint 6 (09/11/2026) | Restrição de escopo do MVP para autenticação e cadastro | Prazo e priorização de valor | [#52](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/52) |
| Sprint 8 (23/11/2026) | Consolidação do que foi efetivamente implementado e do que permanece no backlog | Fechamento técnico | [#53](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/53) |
| Complemento (30/11/2026) | Implementação de catálogo, biblioteca, leitura, meta anual, feed, perfil e 61 testes | Completar o MVP para a entrega final | Issues [#41](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/41) a [#47](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/47) |
