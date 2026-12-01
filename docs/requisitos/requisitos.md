# Requisitos da aplicação — BookRats

> Última atualização: 23/11/2026 (Sprint 8). Documento originado na Sprint 2 e refinado nas sprints 3, 6, 7 e 8.
> Issues relacionadas: [#21](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21) (HUs), [#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22) (RF/RNF/RN).

## 1. Método de levantamento

Por ser uma aplicação inspirada em outra já existente (redes de leitura e aplicativos de hábito), os requisitos foram levantados por meio de observação, conversas com usuários da plataforma de referência e sugestões de funcionalidades. O detalhamento de cada história está nos arquivos `docs/requisitos/HUs/*.pdf` e no índice `docs/requisitos/HUs/hus.md`.

## 2. Atores e perfis

| Ator/perfil | Objetivo no sistema | Permissões ou limitações principais |
|---|---|---|
| Visitante | Conhecer a proposta e criar uma conta. | Acessar a página inicial, tela de cadastro e tela de login. |
| Usuário | Utilizar a plataforma e acompanhar a própria leitura. | Acessar a plataforma por meio de login; gerenciar sua biblioteca, leituras, metas e postagens; excluir suas próprias postagens. |
| Administrador (futuro) | Moderar conteúdo e acompanhar métricas gerais. | Acesso administrativo não implementado nesta versão. |

## 3. Requisitos funcionais

| ID | Nome | Descrição verificável | Prioridade | História/Issue | Situação final |
|---|---|---|---|---|---|
| RF-01 | Cadastro de usuário | O sistema deve permitir que o visitante crie uma conta informando nome e sobrenome (até 50 caracteres), e-mail válido e único, senha com pelo menos um caractere especial e confirmação idêntica; a conta é criada com status `nao_validado`. | Alta | HU-01 / [#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23), [#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24) | Implementado |
| RF-02 | Login de usuário | O sistema deve permitir que o usuário autentique-se com e-mail e senha cadastrados; credenciais inválidas não liberam acesso e recebem mensagem genérica. | Alta | HU-00 / [#40](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/40) | Implementado no MVP (sem token/JWT) |
| RF-03 | Buscar livros | O sistema deve permitir busca por nome, autor, gênero e editora, exibindo capa, total de páginas, autor e ano. | Média | HU-02 / [#41](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/41) | Implementado no MVP com catálogo local de 22 livros (sem Google Books) |
| RF-04 | Organizar biblioteca | O sistema deve permitir adicionar livros à biblioteca e movê-los entre “Quero ler”, “Lendo” e “Lidos”, além de excluí-los. | Alta | HU-03 / [#42](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/42) | Implementado |
| RF-05 | Cadastro manual de livro | O sistema deve permitir cadastrar manualmente um livro com arquivo `.pdf` ou `.epub` e autor de até 255 caracteres. | Baixa | HU-04 / [#43](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/43) | Não implementado (evolução futura) |
| RF-06 | Registrar leitura | O sistema deve permitir registrar páginas lidas e tempo dedicado, atualizando o progresso do livro. | Alta | HU-05 / [#44](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/44) | Implementado no MVP com registro manual de páginas/minutos (sem cronômetro) |
| RF-07 | Definir metas | O sistema deve permitir definir uma meta anual de livros e acompanhar o progresso. | Média | HU-06 / [#45](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/45) | Implementado no MVP (meta anual de livros; sem metas por tempo/páginas/porcentagem nem ofensiva) |
| RF-08 | Visualizar feed | O sistema deve listar postagens com autor, livro e comentário, permitindo curtir. | Média | HU-07 / [#46](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/46) | Implementado no MVP com curtidas (sem reações por emoji nem grupos fechados) |
| RF-09 | Publicar postagem | O sistema deve permitir publicar uma leitura escolhendo livro da biblioteca e escrevendo uma legenda de até 280 caracteres. | Alta | HU-08 / [#47](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/47) | Implementado no MVP |
| RF-10 | Validação e consistência dos dados | O sistema deve validar no backend todas as regras do cadastro, retornando 400/409 com código e mensagem, e nunca retornar o hash da senha. | Alta | [#31](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/31) a [#36](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/36) | Implementado |

## 4. Requisitos não funcionais

| ID | Categoria | Descrição verificável | Como será avaliado | Issue |
|---|---|---|---|---|
| RNF-01 | Manutenibilidade | O backend deve ser organizado em camadas (rotas, controllers, services, domínio e repositórios); controllers não contêm regra de negócio e o domínio não conhece HTTP. | Revisão de código e testes de unidade/integração. | [#26](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/26) |
| RNF-02 | Segurança | Senhas devem ser armazenadas com hash `scrypt` e salt aleatório; o hash nunca pode ser retornado pela API; login inválido retorna 401 com mensagem genérica. | Testes CT-04, CT-07, CT-16, CT-28 e revisão de código. | [#32](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/32) |
| RNF-03 | Usabilidade | Formulários devem destacar cada campo inválido com mensagem específica; telas de autenticação devem funcionar em desktop e mobile sem rolagem horizontal. | Teste manual, ESLint e build de produção. | [#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23) |
| RNF-04 | Testabilidade | A suíte automatizada do backend deve conter pelo menos 30 verificações do fluxo de cadastro/login e ser executada em CI a cada push/PR, sem falhas. | `npm test` no backend e workflow `.github/workflows/ci.yml`. | [#30](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/30), [#31](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/31), [#37](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/37) |
| RNF-05 | Portabilidade e configuração | Backend e frontend devem ser configuráveis por variáveis de ambiente (`PORT`, `CORS_ORIGIN`, `VITE_API_URL`) e executar localmente em Node.js 20+ e navegador moderno. | Instruções do README executadas em ambiente limpo. | [#29](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/29) |
| RNF-06 | Desempenho | Em ambiente local, as operações de cadastro e login devem responder em até 500 ms (incluindo o custo do `scrypt`). | Medição nos testes de integração e execução manual. | [#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24) |
| RNF-07 | Disponibilidade e observabilidade | O endpoint `GET /api/health` deve responder 200 com `{ "status": "ok" }`; erros inesperados devem ser registrados no console do servidor. | Teste CT-20 e verificação manual. | [#20](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/20) |

## 5. Regras de negócio

| ID | Regra | Origem/justificativa | Requisitos afetados |
|---|---|---|---|
| RN-01 | O e-mail é único no sistema e comparado sem diferenciar maiúsculas de minúsculas. | Evitar duplicidade de contas (HU-01). | RF-01, RF-10 |
| RN-02 | A senha deve conter pelo menos um caractere especial. | Critério de aceitação da HU-00/HU-01. | RF-01, RF-10 |
| RN-03 | Nome e sobrenome devem ter entre 1 e 50 caracteres após remoção de espaços nas extremidades. | Critério de aceitação da HU-01; DEF-02/DEF-04. | RF-01, RF-10 |
| RN-04 | Toda conta é criada com status `nao_validado`. | Fluxo de verificação previsto na HU-01. | RF-01 |
| RN-05 | O login não deve revelar se o e-mail existe; a mensagem é sempre “E-mail ou senha inválidos.” | Reduzir enumeração de usuários. | RF-02, RNF-02 |
| RN-06 | A página inicial de uma nova leitura deve ser 1 na primeira sessão ou a página final da última leitura do mesmo livro. | Critério de aceitação da HU-05. | RF-06 |
| RN-07 | Uma postagem só pode usar livro da biblioteca do usuário, com tempo lido e páginas avançadas; legenda limitada a 255 caracteres. | Critérios da HU-08. | RF-09 |
| RN-08 | As metas devem ser classificadas por métrica (tempo, páginas ou porcentagem) e por período (semanal, mensal ou anual). | Critérios da HU-06. | RF-07 |

## 6. Histórias de usuário e critérios de aceitação

> Os PDFs originais estão em `docs/requisitos/HUs/`; o índice consolidado está em `docs/requisitos/HUs/hus.md`.

### US-00 — Login

Como **usuário**, quero **fazer login**, para **acessar a plataforma**.

**Requisitos relacionados:** RF-02, RNF-02, RN-05. **Issue:** [#40](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/40). **Situação:** implementado no MVP.

**Critérios de aceitação:**
1. Dado que estou na tela de login, quando a página carrega, então vejo os campos E-mail (obrigatório, formato válido) e Senha (obrigatório), além das ações “Entrar” e “Criar usuário”.
2. Dado que informei e-mail e senha corretos, quando envio o formulário, então tenho acesso à plataforma.
3. Dado que há campos vazios ou inválidos, quando envio o formulário, então o acesso não é liberado e os campos com erro são destacados com mensagem.
4. Dado que as credenciais não conferem, quando envio o formulário, então recebo “E-mail ou senha inválidos.” sem indicação de qual campo está errado.

### US-01 — Cadastrar usuário

Como **visitante**, quero **cadastrar meu usuário**, para **acessar a plataforma**.

**Requisitos relacionados:** RF-01, RF-10, RNF-02, RNF-03, RN-01 a RN-04. **Issues:** [#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23), [#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24). **Situação:** implementado.

**Critérios de aceitação:**
1. Dado que estou na tela de cadastro, então vejo os campos Nome, Sobrenome, E-mail, Senha e Confirmar Senha, todos obrigatórios, e as ações “Criar nova conta” e “Voltar”.
2. Dado que preenchi nome/sobrenome com mais de 50 caracteres, e-mail inválido, senha sem caractere especial ou confirmação diferente, quando envio, então a conta não é criada e cada campo inválido é destacado.
3. Dado que todos os campos estão válidos, quando envio, então a conta é criada com status `nao_validado` e vejo uma mensagem coerente sobre a validação.
4. Dado que o e-mail informado já existe, quando envio, então a conta não é criada e vejo “Já existe um usuário com o e-mail informado.”.

### US-02 — Buscar livro

Como **usuário**, quero **buscar livros**, para **adicioná-los à minha biblioteca**.

**Requisitos relacionados:** RF-03. **Issue:** [#41](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/41). **Situação:** implementado no MVP (catálogo local com busca por título, autor, gênero e sinopse).

**Critérios de aceitação:**
1. Dado que estou na tela de busca, então vejo filtros (nome do livro, autor, gênero, editora) e as ações “Buscar” e “Voltar”.
2. Dado que preenchi a busca ou ao menos um filtro, quando pesquiso, então vejo os resultados com capa e nome do livro, preenchidos a partir da API externa.

### US-03 — Organizar biblioteca

Como **usuário**, quero **organizar minha biblioteca**, para **gerir meus livros**.

**Requisitos relacionados:** RF-04. **Issue:** [#42](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/42). **Situação:** implementado.

**Critérios de aceitação:**
1. Dado que encontrei um livro na busca, quando escolho “Adicionar”, então ele passa a integrar minha biblioteca.
2. Dado que seleciono um livro da biblioteca, então posso marcá-lo como lido, movê-lo para “Quero ler” ou excluí-lo.
3. Dado que abro um livro pela primeira vez, então ele aparece automaticamente na seção “Lendo”.

### US-04 — Cadastrar livro manualmente

Como **usuário**, quero **cadastrar livros manualmente**, para **ler livros não encontrados na busca**.

**Requisitos relacionados:** RF-05. **Issue:** [#43](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/43). **Situação:** não implementado; evolução futura.

**Critérios de aceitação:**
1. Dado que estou na biblioteca, quando escolho adicionar manualmente, então vejo os campos Livro (arquivo obrigatório, `.pdf` ou `.epub`) e Autor (até 255 caracteres).
2. Dado que envio um tipo de arquivo não permitido, então o sistema impede o cadastro.

### US-05 — Registrar leitura

Como **usuário**, quero **cronometrar o tempo de leitura e registrar as páginas**, para **ter controle do meu tempo**.

**Requisitos relacionados:** RF-06, RN-06. **Issue:** [#44](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/44). **Situação:** implementado parcialmente (registro manual de páginas/minutos; sem cronômetro).

**Critérios de aceitação:**
1. Dado que vou iniciar uma leitura, então vejo cronômetro (iniciar/pausar/encerrar), página inicial (até 5 caracteres), página final (até 5 caracteres) e comentários (até 1000 caracteres).
2. Dado que é a primeira leitura, então a página inicial padrão é 1, podendo ser alterada; caso contrário, herda a página final da última leitura.
3. Dado que encerro a leitura, quando escolho “Publicar”, então a sessão é publicada no grupo.

### US-06 — Metas

Como **usuário**, quero **definir metas**, para **me motivar e guiar minha leitura**.

**Requisitos relacionados:** RF-07, RN-08. **Issue:** [#45](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/45). **Situação:** implementado parcialmente (meta anual de livros; sem metas por tempo/páginas/porcentagem nem ofensiva).

**Critérios de aceitação:**
1. Dado que estou na tela de metas, então vejo gráficos de metas e de ofensiva (dias seguidos de leitura).
2. Dado que escolho “Adicionar metas”, então informo métrica (Tempo, Páginas ou Porcentagem), valor correspondente e período.

### US-07 — Feed

Como **usuário**, quero **ver um feed**, para **acompanhar as postagens dos meus amigos**.

**Requisitos relacionados:** RF-08. **Issue:** [#46](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/46). **Situação:** implementado parcialmente (feed com curtidas; sem emoji nem grupos fechados).

**Critérios de aceitação:**
1. Dado que estou no feed, então vejo as postagens com usuário, capa, livro, tempo lido, páginas avançadas e comentário.
2. Dado que seleciono “Reagir”, então posso reagir com emoji à postagem.

### US-08 — Postagem

Como **usuário**, quero **fazer uma postagem**, para **compartilhar minha leitura com meus amigos**.

**Requisitos relacionados:** RF-09, RN-07. **Issue:** [#47](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/47). **Situação:** implementado no MVP (livro da biblioteca + legenda de até 280 caracteres).

**Critérios de aceitação:**
1. Dado que estou na tela de leitura e escolho “Postar”, então vejo os campos Livro (da minha biblioteca, exibindo capa, nome e autor), Tempo lido, Páginas avançadas e Legenda (até 255 caracteres).
2. Dado que confirmo a postagem, então ela é publicada e passa a aparecer no feed.

## 7. Fora do escopo

| Item | Motivo | Possível trabalho futuro |
|---|---|---|
| Feed público e curtidas entre desconhecidos | Escopo inicial prioriza grupos fechados. | Evoluir privacidade e moderação. |
| Leitor de PDF/EPUB integrado | Complexidade alta e não essencial ao MVP. | Integração com bibliotecas de renderização. |
| Ranking em tempo real e notificações push | Depende de infraestrutura de tempo real. | WebSocket + serviço de notificações. |
| Aplicativo móvel nativo | A solução é uma aplicação web responsiva. | PWA ou app React Native. |
| Painel administrativo | Não há requisito de moderação nesta versão. | Perfil de administrador e auditoria. |

## 8. Histórico de alterações

| Sprint | Requisito alterado | Alteração | Motivo | Issue/commit |
|---|---|---|---|---|
| Sprint 2 | RF-01 a RF-09 | Criação da especificação e vínculo com HUs | Refinamento do backlog | [#22](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/22) |
| Sprint 3 | RF-01 | Detalhamento do modelo de dados do usuário | Modelagem do domínio | [#50](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/50) |
| Sprint 6 | RF-02 | Inclusão do login no MVP | Necessidade de demonstrar fluxo completo | [#28](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/28) |
| Sprint 7 | RF-10 | Inclusão de requisito transversal de validação | Defeitos DEF-01 a DEF-07 identificados nos testes | [#31](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/31) |
| Sprint 8 | RF-01, RF-02, RF-10 | Situação final atualizada para “implementado” | Validação final | [#53](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/53) |
