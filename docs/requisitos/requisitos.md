# Requisitos — BookRats

## 1. Método de levantamento

Por ser uma aplicação inspirada em outra já existente, os requisitos foram levantados por observação, conversas com usuários da outra plataforma e sugestões de funcionalidades. As nove histórias de usuário (HU 00 a HU 08) estão em [`HUs/`](HUs/) com seus critérios de aceitação originais; este documento as organiza em requisitos verificáveis.

## 2. Atores e perfis

| Ator/perfil | Objetivo no sistema | Permissões ou limitações principais |
|---|---|---|
| Usuário (leitor) | Registrar leituras, organizar a biblioteca, acompanhar metas e compartilhar com amigos | Acessa por login; cria e exclui as próprias postagens; vê apenas o feed do seu grupo |
| API de livros externa (ex.: Google Books) | Fornecer capa, total de páginas, autor e ano na busca (HU-02) | Sistema externo, somente leitura |

## 3. Requisitos funcionais

| ID | Nome | Descrição verificável | Prioridade | História | Issue |
|---|---|---|---|---|---|
| RF-01 | Cadastro de usuário | O sistema deve permitir criar conta com e-mail, nome, sobrenome, senha e confirmação, e retornar o status `nao_validado` | Alta | HU-01 | BR-07 ([#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23)), BR-08 ([#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24)) |
| RF-02 | Login | O sistema deve liberar o acesso somente quando e-mail e senha estiverem corretos e destacar os campos inválidos | Alta | HU-00 | BR-28 ([#40](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/40)) |
| RF-03 | Buscar livros | O sistema deve buscar livros por nome, autor, gênero e editora em uma API externa e listar capa e nome | Média | HU-02 | BR-29 ([#41](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/41)) |
| RF-04 | Organizar biblioteca | O sistema deve permitir adicionar livros à biblioteca e movê-los entre Quero ler, Lendo e Lidos, ou excluí-los | Alta | HU-03 | BR-30 ([#42](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/42)) |
| RF-05 | Cadastrar livro manualmente | O sistema deve aceitar arquivo .pdf ou .epub e autor opcional (até 255 caracteres) | Baixa | HU-04 | BR-31 ([#43](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/43)) |
| RF-06 | Registrar leitura | O sistema deve cronometrar a leitura (iniciar, pausar, encerrar) e registrar página inicial, página final e comentário (até 1000 caracteres) | Alta | HU-05 | BR-32 ([#44](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/44)) |
| RF-07 | Metas e ofensiva | O sistema deve permitir definir meta por tempo, páginas ou porcentagem e exibir o progresso e os dias seguidos de leitura | Média | HU-06 | BR-33 ([#45](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/45)) |
| RF-08 | Feed | O sistema deve exibir as postagens do grupo com usuário, capa, livro, tempo lido, páginas e reações | Média | HU-07 | BR-34 ([#46](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/46)) |
| RF-09 | Postagem | O sistema deve permitir publicar leitura com livro da biblioteca, tempo, páginas e legenda de até 255 caracteres | Alta | HU-08 | BR-35 ([#47](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/47)) |

## 4. Requisitos não funcionais

| ID | Categoria | Descrição verificável | Como será avaliado |
|---|---|---|---|
| RNF-01 | Usabilidade | O cadastro deve ter no máximo 5 campos e indicar o erro junto ao campo correspondente, na mesma tela | Inspeção da tela e de `react/src/pages/Cadastro.jsx` |
| RNF-02 | Segurança | A senha deve ser armazenada somente como hash com salt e nunca retornar em respostas da API | Teste automatizado e inspeção do código |
| RNF-03 | Desempenho | O cadastro (POST /api/usuarios) deve responder em até 1 segundo em ambiente local | Medição com cliente HTTP |
| RNF-04 | Manutenibilidade | O backend deve manter separação em camadas e cobertura de linhas de pelo menos 80% | `npm test` com relatório de cobertura |
| RNF-05 | Portabilidade e execução | Cada contêiner deve subir com `npm install` e `npm run dev` em Node 20 ou superior | Execução seguindo o README |
| RNF-06 | Compatibilidade | A SPA deve funcionar nas versões atuais de Chrome e Firefox | Teste manual |
| RNF-07 | Confiabilidade | Toda falha de validação ou de negócio deve retornar JSON com `code` e `message` (400, 409 ou 500) | Teste automatizado |

## 5. Regras de negócio

| ID | Regra | Origem | Requisitos afetados |
|---|---|---|---|
| RN-01 | O e-mail é único no sistema, sem diferenciar maiúsculas de minúsculas | HU-01 | RF-01 |
| RN-02 | Todo usuário recém-cadastrado tem status `nao_validado` | HU-01 | RF-01 |
| RN-03 | A senha deve conter pelo menos um caractere especial e a confirmação deve ser idêntica | HU-00, HU-01 | RF-01 |
| RN-04 | Nome e sobrenome têm no máximo 50 caracteres e não podem ser vazios | HU-01 | RF-01 |
| RN-05 | Na leitura, a página inicial padrão é 1 na primeira leitura e a página final da última leitura nas seguintes | HU-05 | RF-06 |
| RN-06 | Ao abrir um livro, ele passa automaticamente para a seção Lendo | HU-03 | RF-04 |
| RN-07 | Cada página ou minuto lido em um dia soma um dia na ofensiva | HU-06 | RF-07 |

## 6. Histórias de usuário

| História | Texto resumido | Requisitos | Arquivo |
|---|---|---|---|
| US-00 | Como usuário, quero fazer login para acessar a plataforma | RF-02 | [HU 00](HUs/HU%2000%20-%20Login.pdf) |
| US-01 | Como usuário, quero me cadastrar para acessar a plataforma | RF-01 | [HU 01](HUs/HU%2001%20-%20Cadastrar%20Usu%C3%A1rio.pdf) |
| US-02 | Como usuário, quero buscar livros para adicioná-los à biblioteca | RF-03 | [HU 02](HUs/HU%2002%20-%20Buscar%20Livro.pdf) |
| US-03 | Como usuário, quero organizar minha biblioteca | RF-04 | [HU 03](HUs/HU%2003%20-%20Biblioteca.pdf) |
| US-04 | Como usuário, quero cadastrar livros manualmente | RF-05 | [HU 04](HUs/HU%2004%20-%20Cadastrar%20Livro.pdf) |
| US-05 | Como usuário, quero cronometrar a leitura e registrar páginas | RF-06 | [HU 05](HUs/HU%2005%20-%20Leitura.pdf) |
| US-06 | Como usuário, quero definir metas | RF-07 | [HU 06](HUs/HU%2006%20-%20Metas.pdf) |
| US-07 | Como usuário, quero ver um feed | RF-08 | [HU 07](HUs/HU%2007%20-%20Feed.pdf) |
| US-08 | Como usuário, quero fazer uma postagem | RF-09 | [HU 08](HUs/HU%2008%20-%20Postagem.pdf) |

### Critérios de aceitação das funcionalidades prioritárias

**US-01 — Cadastrar usuário (RF-01)**

- CA-01.1: dado o formulário preenchido corretamente e e-mail inédito, quando o usuário envia, então a API responde 201 com `{ "status": "nao_validado" }` e a tela mostra a confirmação.
- CA-01.2: dado um e-mail já cadastrado (mesmo com letras maiúsculas), então a API responde 409 `EMAIL_JA_CADASTRADO` e a tela mostra a mensagem de erro.
- CA-01.3: dado campo obrigatório ausente ou inválido, então a conta não é criada e os campos com erro são destacados com mensagem.
- CA-01.4: dado nome ou sobrenome com mais de 50 caracteres, senha sem caractere especial ou confirmação diferente da senha, então o cadastro é rejeitado.
- CA-01.5: a resposta de sucesso nunca contém senha nem hash.

Verificação nesta sprint: o fluxo existente é exercitado manualmente e pelo teste `backend/test/usuarios.service.test.js`. O plano de testes formal é produzido na Sprint 7.

**US-00 — Login (RF-02):** critérios de aceitação na [HU 00](HUs/HU%2000%20-%20Login.pdf); a implementação está no backlog (BR-28 ([#40](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/40))).

## 7. Fora do escopo desta entrega

- Perfil Administrador e painel de moderação.
- Envio real de e-mail de verificação e a transição de `nao_validado` para `ativo`.
- Persistência em banco de dados (BR-36 ([#48](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/48))).
- Sistema de recompensa e ranking semanal, mensal e anual citados no README (não há história de usuário definida).
- E-reader integrado para ler livros dentro do app.

## 8. Histórico de versões

| Versão | Sprint | Mudança |
|---|---|---|
| 1.0 | 2 | Documento criado com RF, RNF, RN, histórias, critérios de aceitação e escopo |
