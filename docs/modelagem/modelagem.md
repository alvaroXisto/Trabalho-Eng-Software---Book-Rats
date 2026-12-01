# Modelagem do sistema — BookRats

> Sprint 3. Issue: [#50 — BR-09 Modelar o sistema](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/50).
> Atualizado na Sprint 8 para refletir o que foi implementado. Fontes Mermaid e imagens renderizadas em `docs/modelagem/imagens/`.
> Os diagramas abaixo são renderizados automaticamente pelo GitHub.

## 1. Objetivo e método

A modelagem representa o domínio e os fluxos do BookRats a partir dos requisitos da Sprint 2. Foram produzidos:

- **Modelo comportamental:** casos de uso, sequência de cadastro, estados do usuário e do livro, atividade de leitura.
- **Modelo estrutural:** modelo de domínio (classes conceituais e relacionamentos).

As decisões de modelagem priorizaram o **fluxo de autenticação** (implementado no MVP) e deixaram preparada a estrutura para as funcionalidades do backlog (biblioteca, leitura, metas, feed).

## 2. Modelo de casos de uso

**Finalidade:** mostrar os atores e as funcionalidades percebidas por eles, delimitando o escopo do MVP e do backlog.

```mermaid
flowchart LR
  Visitante((Visitante))
  Usuario((Usuário))
  Admin((Administrador))

  subgraph BookRats[BookRats]
    UC0[Fazer login]
    UC1[Cadastrar usuário]
    UC2[Buscar livro]
    UC3[Organizar biblioteca]
    UC4[Cadastrar livro manualmente]
    UC5[Registrar leitura]
    UC6[Definir e visualizar metas]
    UC7[Visualizar feed]
    UC8[Publicar postagem]
    UC9[Moderar conteúdo]
  end

  Visitante --> UC0
  Visitante --> UC1
  Usuario --> UC0
  Usuario --> UC2
  Usuario --> UC3
  Usuario --> UC4
  Usuario --> UC5
  Usuario --> UC6
  Usuario --> UC7
  Usuario --> UC8
  Admin -.-> UC9

  UC2 -.->|include| UC3
  UC5 -.->|include| UC8
  UC8 -.->|include| UC3
```

**Leitura do modelo:** visitante acessa login e cadastro; o usuário autenticado acessa as funcionalidades de leitura e social. As relações `include` indicam dependências: buscar livro leva a adicionar à biblioteca; registrar leitura pode gerar uma postagem; publicar postagem exige um livro da biblioteca. A moderação é um ator futuro (fora do MVP).

## 3. Modelo de domínio (estrutural)

**Finalidade:** representar as entidades conceituais, seus atributos principais e os relacionamentos que sustentam as regras de negócio.

```mermaid
classDiagram
  class Usuario {
    +int id
    +string nome
    +string sobrenome
    +string email
    +string senhaHash
    +string status
    +criar()
    +paraRespostaPublica()
  }

  class Grupo {
    +int id
    +string nome
  }

  class Livro {
    +int id
    +string titulo
    +string autor
    +string genero
    +string editora
    +int totalPaginas
    +string capaUrl
    +int ano
    +string arquivoUrl
  }

  class ItemBiblioteca {
    +int id
    +string situacao
    +datetime atualizadoEm
  }

  class SessaoLeitura {
    +int id
    +int paginaInicial
    +int paginaFinal
    +int minutosLidos
    +string comentario
    +datetime iniciadaEm
    +datetime encerradaEm
  }

  class Meta {
    +int id
    +string metrica
    +decimal valor
    +string periodo
    +date inicio
    +date fim
  }

  class Postagem {
    +int id
    +string legenda
    +datetime criadaEm
  }

  class Reacao {
    +int id
    +string emoji
    +datetime criadaEm
  }

  Usuario "1" --> "*" ItemBiblioteca : possui
  ItemBiblioteca "*" --> "1" Livro : referencia
  Usuario "1" --> "*" SessaoLeitura : registra
  SessaoLeitura "*" --> "1" Livro : sobre
  Usuario "1" --> "*" Meta : define
  Usuario "1" --> "*" Postagem : publica
  Postagem "*" --> "1" SessaoLeitura : origina-se de
  Postagem "1" --> "*" Reacao : recebe
  Grupo "1" --> "*" Usuario : agrupa
  Grupo "1" --> "*" Postagem : compartilha
```

**Decisões representadas:**
- `ItemBiblioteca` separa a situação do livro (`quero_ler`, `lendo`, `lido`) do cadastro do livro, permitindo que o mesmo livro esteja em bibliotecas diferentes com estados diferentes.
- `SessaoLeitura` guarda o progresso (páginas e tempo) e é a origem da `Postagem`.
- `Meta` é polimórfica por métrica (tempo, páginas, porcentagem), refletindo a HU-06.
- `Reacao` é uma entidade própria (emoji + usuário) para permitir mais de uma reação por postagem.

**Vínculo com o código:** a entidade `Usuario` foi implementada em `backend/src/domain/Usuario.js` com os atributos `id`, `nome`, `sobrenome`, `email`, `senhaHash` e `status`. As demais entidades estão modeladas e previstas no backlog.

## 4. Diagrama de sequência — cadastro de usuário (HU-01)

**Finalidade:** detalhar a interação entre SPA, API e camadas internas, incluindo validação, unicidade de e-mail e hash de senha.

```mermaid
sequenceDiagram
  autonumber
  actor U as Usuário
  participant F as SPA React
  participant C as Controller
  participant S as Serviço de usuários
  participant V as Validador
  participant Rep as Repositório
  participant Sec as Módulo de senha

  U->>F: Preenche o formulário e envia
  F->>F: Validação local (campos, e-mail, senha)
  F->>C: POST /api/usuarios
  C->>S: cadastrar(dados)
  S->>V: validarCadastroUsuario(dados)
  alt Dados inválidos
    V-->>S: ErroDeDominio (400)
    S-->>C: propaga erro
    C-->>F: 400 { code, message }
    F-->>U: Destaca campos e exibe mensagem
  else Dados válidos
    V-->>S: dados normalizados
    S->>Rep: buscarPorEmail(email)
    Rep-->>S: usuário ou null
    alt E-mail já cadastrado
      S-->>C: ErroDeDominio EMAIL_JA_CADASTRADO (409)
      C-->>F: 409 { code, message }
      F-->>U: “Já existe um usuário com o e-mail informado.”
    else E-mail único
      S->>Sec: gerarHashSenha(senha)
      Sec-->>S: hash scrypt + salt
      S->>Rep: salvar(Usuario)
      Rep-->>S: usuário com id
      S-->>C: dados públicos (sem hash)
      C-->>F: 201 { id, nome, status }
      F-->>U: Conta criada com status “não validado”
    end
  end
```

**Rastreabilidade:** RF-01, RF-10, RN-01 a RN-04; arquivos `react/src/pages/Cadastro.jsx`, `backend/src/controllers/usuarios.controller.js`, `backend/src/services/usuarios.service.js`, `backend/src/domain/validators/usuario.validator.js`, `backend/src/repositories/usuarios.repository.js`, `backend/src/security/senha.js`.

## 5. Diagrama de estados — usuário

**Finalidade:** representar o ciclo de vida da conta, incluindo o status inicial e a autenticação do MVP.

```mermaid
stateDiagram-v2
  [*] --> NaoValidado : cadastro criado
  NaoValidado --> Autenticado : login com credenciais válidas
  Autenticado --> NaoValidado : sessão encerrada / logout
  NaoValidado --> Validado : confirmação de e-mail (trabalho futuro)
  Validado --> Autenticado : login com credenciais válidas
  Autenticado --> [*] : conta excluída (futuro)
```

**Observação:** no MVP, o e-mail de verificação não é enviado (DEF-07); por isso o login é permitido a partir de `NaoValidado`. A transição para `Validado` está prevista no backlog futuro.

## 6. Diagrama de estados — livro na biblioteca

**Finalidade:** representar as transições da HU-03 e a regra de que um livro aberto passa automaticamente para “Lendo”.

```mermaid
stateDiagram-v2
  [*] --> QueroLer : adiciona à biblioteca
  QueroLer --> Lendo : abre o livro
  Lendo --> Lido : marca como lido
  Lido --> Lendo : reinicia leitura
  Lendo --> QueroLer : move para “Quero ler”
  QueroLer --> [*] : exclui
  Lendo --> [*] : exclui
  Lido --> [*] : exclui
```

## 7. Diagrama de atividade — registrar leitura (HU-05)

**Finalidade:** detalhar o fluxo do cronômetro e a regra de herança da página inicial.

```mermaid
flowchart TD
  A([Início]) --> B[Seleciona livro da biblioteca]
  B --> C{Já houve leitura deste livro?}
  C -->|Sim| D[Página inicial = página final da última sessão]
  C -->|Não| E[Página inicial = 1]
  D --> F[Inicia cronômetro]
  E --> F
  F --> G{Usuário pausa?}
  G -->|Sim| H[Pausa cronômetro]
  H --> F
  G -->|Não| I[Encerra cronômetro]
  I --> J[Informa página final e comentário opcional]
  J --> K[Publicar sessão no grupo]
  K --> L([Fim])
```

## 8. Matriz de rastreabilidade requisitos × modelos

| Requisito | Casos de uso | Domínio | Sequência | Estados | Atividade |
|---|---|---|---|---|---|
| RF-01 Cadastro | UC1 | `Usuario` | Seção 4 | Usuário | — |
| RF-02 Login | UC0 | `Usuario` | — | Usuário | — |
| RF-03 Buscar livro | UC2 | `Livro` | — | — | — |
| RF-04 Biblioteca | UC3 | `ItemBiblioteca`, `Livro` | — | Livro | — |
| RF-05 Cadastro manual | UC4 | `Livro` | — | Livro | — |
| RF-06 Leitura | UC5 | `SessaoLeitura` | — | Livro | Seção 7 |
| RF-07 Metas | UC6 | `Meta` | — | — | — |
| RF-08 Feed | UC7 | `Postagem`, `Reacao` | — | — | — |
| RF-09 Postagem | UC8 | `Postagem`, `SessaoLeitura` | — | — | Seção 7 |
| RF-10 Validação | UC1, UC0 | `Usuario` | Seção 4 | Usuário | — |

## 9. Diagramas renderizados e arquivos-fonte

| Diagrama | Imagem | Fonte |
|---|---|---|
| Casos de uso | [`imagens/casos-de-uso.png`](imagens/casos-de-uso.png) | [`imagens/casos-de-uso.mmd`](imagens/casos-de-uso.mmd) |
| Modelo de domínio | [`imagens/modelo-dominio.png`](imagens/modelo-dominio.png) | [`imagens/modelo-dominio.mmd`](imagens/modelo-dominio.mmd) |
| Sequência de cadastro | [`imagens/sequencia-cadastro.png`](imagens/sequencia-cadastro.png) | [`imagens/sequencia-cadastro.mmd`](imagens/sequencia-cadastro.mmd) |
| Estados do usuário | [`imagens/estados-usuario.png`](imagens/estados-usuario.png) | [`imagens/estados-usuario.mmd`](imagens/estados-usuario.mmd) |
| Estados do livro | [`imagens/estados-livro.png`](imagens/estados-livro.png) | [`imagens/estados-livro.mmd`](imagens/estados-livro.mmd) |
| Atividade de leitura | [`imagens/atividade-leitura.png`](imagens/atividade-leitura.png) | [`imagens/atividade-leitura.mmd`](imagens/atividade-leitura.mmd) |

> As imagens PNG estão versionadas no repositório e podem ser abertas diretamente no GitHub. Os arquivos `.mmd` permanecem como fonte editável (Mermaid).

### 9.1 Casos de uso

![Casos de uso](imagens/casos-de-uso.png)

### 9.2 Modelo de domínio

![Modelo de domínio](imagens/modelo-dominio.png)

### 9.3 Sequência de cadastro

![Sequência de cadastro](imagens/sequencia-cadastro.png)

### 9.4 Estados do usuário

![Estados do usuário](imagens/estados-usuario.png)

### 9.5 Estados do livro

![Estados do livro](imagens/estados-livro.png)

### 9.6 Atividade de leitura

![Atividade de leitura](imagens/atividade-leitura.png)
