import test from 'node:test'
import assert from 'node:assert/strict'
import { InMemoryUsuariosRepository } from '../src/repositories/usuarios.repository.js'
import { InMemoryFeedRepository } from '../src/repositories/feed.repository.js'
import { criarServicoUsuarios } from '../src/services/usuarios.service.js'
import { criarServicoFeed } from '../src/services/feed.service.js'

async function criarCenario() {
  const usuarios = new InMemoryUsuariosRepository()
  const feed = new InMemoryFeedRepository()
  const servicoUsuarios = criarServicoUsuarios({ repositorio: usuarios })
  const servicoFeed = criarServicoFeed({ repositorio: feed, usuarios })

  const autor = await servicoUsuarios.cadastrar({
    nome: 'Autor',
    sobrenome: 'Teste',
    email: 'autor@exemplo.com',
    senha: 'Senha@123',
    confirmarSenha: 'Senha@123',
  })

  const leitor = await servicoUsuarios.cadastrar({
    nome: 'Leitor',
    sobrenome: 'Teste',
    email: 'leitor-feed@exemplo.com',
    senha: 'Senha@123',
    confirmarSenha: 'Senha@123',
  })

  return { autor, leitor, servicoFeed }
}

test('CT-42: cria publicação no feed', async () => {
  const { autor, servicoFeed } = await criarCenario()

  const post = await servicoFeed.criar(autor.id, {
    livroId: 'dom-casmurro',
    texto: 'Começando Dom Casmurro hoje!',
  })

  assert.equal(post.texto, 'Começando Dom Casmurro hoje!')
  assert.equal(post.autor.nome, 'Autor')
  assert.equal(post.livro.titulo, 'Dom Casmurro')
  assert.equal(post.curtidas, 0)
})

test('CT-43: rejeita publicação sem texto', async () => {
  const { autor, servicoFeed } = await criarCenario()

  await assert.rejects(
    servicoFeed.criar(autor.id, { livroId: 'duna', texto: '   ' }),
    (erro) => erro.code === 'TEXTO_OBRIGATORIO',
  )
})

test('CT-44: alterna curtida de um usuário', async () => {
  const { autor, leitor, servicoFeed } = await criarCenario()
  const post = await servicoFeed.criar(autor.id, {
    livroId: 'duna',
    texto: 'Duna é incrível.',
  })

  const curtido = await servicoFeed.alternarCurtida(leitor.id, post.id)
  const descurtido = await servicoFeed.alternarCurtida(leitor.id, post.id)

  assert.equal(curtido.curtidas, 1)
  assert.equal(curtido.curtidoPorMim, true)
  assert.equal(descurtido.curtidas, 0)
  assert.equal(descurtido.curtidoPorMim, false)
})

test('CT-45: lista feed com indicação de curtida do usuário', async () => {
  const { autor, leitor, servicoFeed } = await criarCenario()
  const post = await servicoFeed.criar(autor.id, {
    livroId: 'o-hobbit',
    texto: 'Uma aventura inesquecível.',
  })
  await servicoFeed.alternarCurtida(leitor.id, post.id)

  const posts = await servicoFeed.listar(leitor.id)

  assert.equal(posts.length, 1)
  assert.equal(posts[0].curtidas, 1)
  assert.equal(posts[0].curtidoPorMim, true)
})
