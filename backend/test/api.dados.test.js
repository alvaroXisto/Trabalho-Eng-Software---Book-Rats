import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { app } from '../src/app.js'

let servidor
let baseUrl
let usuarioId

async function enviarJson(caminho, metodo, corpo) {
  return fetch(`${baseUrl}${caminho}`, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  })
}

before(async () => {
  servidor = app.listen(0)
  await once(servidor, 'listening')
  const { port } = servidor.address()
  baseUrl = `http://127.0.0.1:${port}`

  const resposta = await enviarJson('/api/usuarios', 'POST', {
    nome: 'API',
    sobrenome: 'Dados',
    email: `api-dados-${Date.now()}@exemplo.com`,
    senha: 'Senha@123',
    confirmarSenha: 'Senha@123',
  })
  const corpo = await resposta.json()
  usuarioId = corpo.id
})

after(() => {
  servidor.close()
})

test('CT-46: GET /api/livros retorna catálogo e aceita busca', async () => {
  const todos = await fetch(`${baseUrl}/api/livros`)
  const busca = await fetch(`${baseUrl}/api/livros?q=orwell`)

  assert.equal(todos.status, 200)
  assert.ok((await todos.json()).length >= 20)
  assert.equal((await busca.json()).length, 2)
})

test('CT-47: adiciona e lista livro na biblioteca', async () => {
  const criado = await enviarJson(
    `/api/usuarios/${usuarioId}/biblioteca`,
    'POST',
    { livroId: 'dom-casmurro' },
  )
  const lista = await fetch(`${baseUrl}/api/usuarios/${usuarioId}/biblioteca`)
  const itens = await lista.json()

  assert.equal(criado.status, 201)
  assert.equal(itens.length, 1)
  assert.equal(itens[0].livro.id, 'dom-casmurro')
  assert.equal(itens[0].status, 'quero_ler')
})

test('CT-48: registra leitura e devolve estatísticas', async () => {
  const lista = await fetch(`${baseUrl}/api/usuarios/${usuarioId}/biblioteca`)
  const [item] = await lista.json()

  const leitura = await enviarJson(
    `/api/usuarios/${usuarioId}/biblioteca/${item.id}/leituras`,
    'POST',
    { paginas: 30, minutos: 20 },
  )
  const estatisticas = await fetch(
    `${baseUrl}/api/usuarios/${usuarioId}/estatisticas`,
  )
  const corpo = await estatisticas.json()

  assert.equal(leitura.status, 201)
  assert.equal(corpo.paginasLidas, 30)
  assert.equal(corpo.minutosLidos, 20)
  assert.equal(corpo.lendo, 1)
})

test('CT-49: define e consulta meta anual', async () => {
  const ano = new Date().getFullYear()
  const definida = await enviarJson(
    `/api/usuarios/${usuarioId}/metas`,
    'PUT',
    { ano, quantidadeLivros: 10 },
  )
  const consulta = await fetch(
    `${baseUrl}/api/usuarios/${usuarioId}/metas?ano=${ano}`,
  )
  const corpo = await consulta.json()

  assert.equal(definida.status, 200)
  assert.equal(corpo.quantidadeLivros, 10)
  assert.equal(corpo.metaDefinida, true)
})

test('CT-50: cria postagem e curte no feed', async () => {
  const criado = await enviarJson('/api/feed', 'POST', {
    usuarioId,
    livroId: 'duna',
    texto: 'Publicação de integração.',
  })
  const post = await criado.json()
  const curtida = await enviarJson(
    `/api/feed/${post.id}/curtidas`,
    'POST',
    { usuarioId },
  )
  const corpo = await curtida.json()
  const lista = await fetch(`${baseUrl}/api/feed?usuarioId=${usuarioId}`)
  const posts = await lista.json()

  assert.equal(criado.status, 201)
  assert.equal(post.texto, 'Publicação de integração.')
  assert.equal(corpo.curtidas, 1)
  assert.equal(posts[0].curtidoPorMim, true)
})

test('CT-51: usuário inexistente retorna 404', async () => {
  const resposta = await fetch(`${baseUrl}/api/usuarios/999999/biblioteca`)
  const corpo = await resposta.json()

  assert.equal(resposta.status, 404)
  assert.equal(corpo.code, 'USUARIO_NAO_ENCONTRADO')
})
