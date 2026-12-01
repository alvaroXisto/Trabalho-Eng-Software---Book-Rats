# Padrões de projeto aplicados — BookRats

> Sprint 5. Issue: [#27 — BR-13 Aplicar o padrão Repository ao cadastro de usuário](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/27).
> Documento atualizado na Sprint 8 com o código efetivamente implementado.

## 1. Problema concreto observado

No esqueleto da Sprint 2, o caso de uso de cadastro mantinha os usuários em um array privado do próprio serviço:

```js
// backend/src/services/usuarios.service.js (versão anterior)
const usuarios = []

export async function criarUsuario({ nome, sobrenome, email }) {
  const jaCadastrado = usuarios.some(
    (u) => u.email.toLowerCase() === emailNormalizado,
  )
  // ...
  usuarios.push(usuario)
}
```

Consequências observadas:

- O serviço acumulava duas responsabilidades: **regra de negócio** e **armazenamento**.
- Não era possível testar o serviço com um dublê de persistência nem trocar a memória por banco de dados (BR-36) sem alterar o código de negócio.
- Cada teste que precisava de estado limpo dependia do array global, dificultando o isolamento.

## 2. Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Decisão |
|---|---|---|---|
| Não usar padrão (manter array no service) | Menos arquivos; rápido de escrever. | Alto acoplamento, difícil de testar e evoluir. | Descartada. |
| DAO (Data Access Object) | Separa acesso a dados. | Foco em tabelas/registros, não em coleções de domínio; tende a vazar detalhes do banco. | Descartada. |
| Active Record | Entidade sabe se salvar. | Mistura domínio e persistência; piora coesão da entidade. | Descartada. |
| **Repository + injeção de dependência** | Domínio puro; troca de persistência; fácil de dublar em testes. | Uma camada adicional e um contrato a manter. | **Adotada.** |

## 3. Padrão adotado: Repository

**Intenção:** mediar entre o domínio e as camadas de mapeamento de dados, oferecendo uma interface de coleção para os objetos de domínio.

**Participantes:**

| Participante | Arquivo | Papel |
|---|---|---|
| `UsuariosRepository` | `backend/src/repositories/usuarios.repository.js` | Interface/contrato (`buscarPorEmail`, `buscarPorId`, `salvar`, `listar`). |
| `InMemoryUsuariosRepository` | `backend/src/repositories/usuarios.repository.js` | Implementação concreta em memória. |
| `criarServicoUsuarios` | `backend/src/services/usuarios.service.js` | Cliente do repositório; recebe a dependência no construtor/fábrica. |
| `usuariosRepository` | `backend/src/repositories/usuarios.repository.js` | Instância padrão usada pela aplicação. |
| Repositório falso | `backend/test/usuarios.service.test.js` | Dublê criado nos testes para isolar cenários. |

**Diagrama da aplicação do padrão:**

```mermaid
classDiagram
  class UsuariosRepository {
    <<interface>>
    +buscarPorEmail(email)
    +buscarPorId(id)
    +salvar(usuario)
    +listar()
  }

  class InMemoryUsuariosRepository {
    -Usuario[] usuarios
    -int proximoId
    +buscarPorEmail(email)
    +buscarPorId(id)
    +salvar(usuario)
    +listar()
    +limpar()
  }

  class ServicoUsuarios {
    -UsuariosRepository repositorio
    +cadastrar(dados)
    +autenticar(dados)
    +listar()
  }

  class ControllerUsuarios {
    +cadastrarUsuario(req, res, next)
    +autenticarUsuario(req, res, next)
  }

  UsuariosRepository <|.. InMemoryUsuariosRepository
  ServicoUsuarios --> UsuariosRepository : depende do contrato
  ControllerUsuarios --> ServicoUsuarios : chama caso de uso
```

## 4. Aplicação no código

```js
// backend/src/services/usuarios.service.js
export function criarServicoUsuarios({
  repositorio = repositorioPadrao,
} = {}) {
  async function cadastrar(dados) {
    const { nome, sobrenome, email, senha } = validarCadastroUsuario(dados)
    const jaCadastrado = await repositorio.buscarPorEmail(email)
    if (jaCadastrado) {
      throw new ErroDeDominio('EMAIL_JA_CADASTRADO', '...', 409)
    }
    const senhaHash = await gerarHashSenha(senha)
    const usuario = Usuario.criar({ nome, sobrenome, email, senhaHash })
    const salvo = await repositorio.salvar(usuario)
    return salvo.paraRespostaPublica()
  }
  // ...
  return { cadastrar, autenticar, listar }
}
```

```js
// backend/test/usuarios.service.test.js
const repositorio = new InMemoryUsuariosRepository()
const servico = criarServicoUsuarios({ repositorio })
```

**Padrões secundários usados no mesmo fluxo:**

- **Factory Method:** `Usuario.criar(...)` encapsula a criação da entidade.
- **Dependency Injection:** o repositório é injetado na fábrica do serviço.
- **Front Controller/Middleware:** o Express encaminha erros ao `errorHandler` central.

## 5. Benefícios observados

- **Testabilidade:** o serviço é testado sem HTTP e sem estado global; os testes usam `InMemoryUsuariosRepository` e conseguem criar cenários isolados (CT-03 a CT-17).
- **Baixo acoplamento:** o serviço não conhece o mecanismo de persistência; a troca por banco de dados (BR-36) exige apenas uma nova implementação do contrato.
- **Coesão:** o repositório concentra busca/salvamento; o serviço concentra regras de negócio.
- **Consistência:** a interface documenta as operações esperadas e evita acesso direto ao array.

## 6. Custos e limitações

- **Camada adicional:** mais um arquivo e um contrato para manter.
- **Persistência volátil:** a implementação em memória perde os dados ao reiniciar o servidor. É uma limitação aceita no MVP e registrada no backlog (BR-36, issue [#48](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/48)).
- **Sem transações:** a implementação em memória não cobre concorrência nem atomicidade; será responsabilidade do repositório de banco.
- **Contrato simples:** `listar` e `buscarPorId` já existem para uso futuro, mas apenas `buscarPorEmail` e `salvar` são usados pelo fluxo atual.

## 7. Comparação antes × depois

| Aspecto | Antes (array no service) | Depois (Repository) |
|---|---|---|
| Onde os dados vivem | `const usuarios = []` no service | `InMemoryUsuariosRepository` |
| Como testar | Estado global compartilhado | Dependência injetada/isolada |
| Trocar por banco | Reescrever o service | Criar nova classe que implementa o contrato |
| Responsabilidade do service | Negócio + persistência | Apenas negócio |
| Evidência | Commits anteriores à branch `feature/backend-camadas` | `backend/src/repositories/usuarios.repository.js` + testes |

## 8. Testes que evidenciam o padrão

| Teste | O que demonstra |
|---|---|
| CT-03, CT-04 | Cadastro e hash persistidos via repositório injetado. |
| CT-05 | Unicidade de e-mail consultada no repositório. |
| CT-14 a CT-16 | Login usando `buscarPorEmail` e verificação de hash. |
| CT-17 | Listagem sem expor hashes. |
| Teste com `InMemoryUsuariosRepository` | Troca de implementação sem alterar o serviço. |

> Execução: `cd backend && npm test` — 61 verificações, 0 falhas (30/11/2026).
