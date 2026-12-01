# Índice das histórias de usuário — BookRats

> Fontes originais em PDF nesta pasta. Este arquivo consolida a leitura feita pelo grupo e o vínculo com requisitos e issues.
> Issue de origem: [#21 — BR-05 Redigir histórias de usuário HU 00 a HU 08](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/21).
> Última atualização: 30/11/2026.

| HU | Título | RF | Issue de implementação | Situação no MVP |
|---|---|---|---|---|
| HU-00 | Login | RF-02 | [#40](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/40) | Implementado (sem token) |
| HU-01 | Cadastrar usuário | RF-01 | [#23](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/23), [#24](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/24) | Implementado |
| HU-02 | Buscar livro | RF-03 | [#41](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/41) | Implementado (catálogo local) |
| HU-03 | Biblioteca | RF-04 | [#42](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/42) | Implementado |
| HU-04 | Cadastrar livro manualmente | RF-05 | [#43](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/43) | Não implementado |
| HU-05 | Leitura (cronômetro) | RF-06 | [#44](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/44) | Implementado parcialmente (registro manual) |
| HU-06 | Metas | RF-07 | [#45](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/45) | Implementado parcialmente (meta anual) |
| HU-07 | Feed | RF-08 | [#46](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/46) | Implementado parcialmente (curtidas) |
| HU-08 | Postagem | RF-09 | [#47](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/47) | Implementado |

---

## HU-00 — Login (`HU 00 - Login.pdf`)

**História:** Como usuário do sistema, quero fazer login, para que eu possa acessar a plataforma.

**Critérios principais:**
- Formulário com E-mail (obrigatório, formato válido e único) e Senha (obrigatório, ao menos um caractere especial).
- Ações “Login” (acessa a plataforma) e “Criar usuário” (vai para a HU-01).
- Sucesso: com e-mail e senha corretos, o usuário tem acesso ao sistema.
- Erro de validação: acesso não liberado, campos destacados e mensagem de erro.

**Observação do grupo:** o critério “senha com caractere especial” foi aplicado no cadastro (HU-01) e a validação de login verifica apenas preenchimento e formato de e-mail, evitando revelar regra de senha a atacantes.

## HU-01 — Cadastrar usuário (`HU 01 - Cadastrar Usuário.pdf`)

**História:** Como usuário do sistema, quero cadastrar meu usuário, para que eu possa acessar a plataforma.

**Critérios principais:**
- Campos: Nome (texto, obrigatório, até 50), Sobrenome (texto, obrigatório, até 50), E-mail (obrigatório), Senha (obrigatória, com caractere especial) e Confirmar Senha (obrigatória, idêntica à senha).
- Ações “Criar nova conta” e “Voltar” (tela de login).
- Erro de validação: conta não criada, campos destacados e mensagem.
- Erro de e-mail já cadastrado: conta não criada e mensagem avisando a existência do e-mail.

**Observação do grupo:** o caso de sucesso do PDF original contém um trecho copiado da HU-02 (“realiza a busca... exibe resultados”). O grupo interpretou o critério correto como “conta criada com status `nao_validado`”, coerente com a tela de sucesso implementada.

## HU-02 — Buscar livro (`HU 02 - Buscar Livro.pdf`)

**História:** Como usuário do sistema, quero buscar livros, para que eu possa adicioná-los à minha biblioteca.

**Critérios principais:**
- Filtros opcionais: Nome do Livro (até 255), Autor (até 255), Gênero (até 50) e Editora (até 50).
- Ações “Buscar” e “Voltar” (tela inicial).
- Resultado: capa e nome do livro em formato de botão.
- Regra de negócio: consumir API de livros (ex.: Google Books) e preencher capa, páginas, autor e ano.

## HU-03 — Biblioteca (`HU 03 - Biblioteca.pdf`)

**História:** Como usuário do sistema, quero organizar minha biblioteca, para que eu possa gerir meus livros.

**Critérios principais:**
- Ação “Adicionar” livro encontrado na busca.
- Seções “Lidos”, “Lendo” e “Quero ler” (zero ou mais livros cada).
- Ações por livro: marcar como lido, mover para “Quero ler”, excluir e voltar.
- Regra: ao abrir um livro pela primeira vez, ele vai automaticamente para “Lendo”.

## HU-04 — Cadastrar livro manualmente (`HU 04 - Cadastrar Livro.pdf`)

**História:** Como usuário do sistema, quero cadastrar livros manualmente, para que eu possa ler livros que não foram encontrados.

**Critérios principais:**
- Campos: Livro (arquivo obrigatório, tipos `.pdf` e `.epub`) e Autor (até 255 caracteres).
- Ações “Adicionar” e “Voltar”.
- O PDF usa o título “Biblioteca” por engano; o grupo trata o documento como HU-04 (cadastro manual).

## HU-05 — Leitura (`HU 05 - Leitura.pdf`)

**História:** Como usuário do sistema, quero cronometrar o tempo de leitura e registrar as páginas, para que eu possa ter o controle de tempo.

**Critérios principais:**
- Cronômetro com iniciar, pausar e encerrar.
- Página inicial (até 5 caracteres): padrão 1 na primeira leitura; nas demais, herda a página final anterior.
- Página final (até 5 caracteres) e comentários (até 1000 caracteres).
- Ações “Publicar” (encerra e publica no grupo) e “Voltar”.

## HU-06 — Metas (`HU 06 - Metas.pdf`)

**História:** Como usuário do sistema, quero definir metas, para que eu possa me motivar e guiar minha leitura.

**Critérios principais:**
- Tela de metas com gráficos de metas e de ofensiva (dias seguidos de leitura).
- Formulário com Métrica (Tempo, Páginas ou Porcentagem), valor correspondente e Período.
- Ações “Adicionar metas”, “Definir meta” e “Voltar”.

## HU-07 — Feed (`HU 07 - Feed.pdf`)

**História:** Como usuário do sistema, quero ver um feed, para que eu possa ver as postagens dos meus amigos.

**Critérios principais:**
- Cada postagem exibe usuário, capa, livro, tempo lido, páginas avançadas e comentário (até 1000 caracteres).
- Ação “Reagir” com emoji e “Voltar”.

## HU-08 — Postagem (`HU 08 - Postagem.pdf`)

**História:** Como usuário do sistema, quero fazer uma postagem, para que eu possa compartilhar minha leitura com meus amigos.

**Critérios principais:**
- Livro obrigatório, restrito à biblioteca do usuário (exibe capa, nome e autor).
- Tempo lido e páginas avançadas obrigatórios.
- Legenda opcional (até 255 caracteres).
- Ações “Postar” e “Voltar” (feed).
