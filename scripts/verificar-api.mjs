/**
 * Verificação ponta a ponta da API do BookRats.
 * Sobe uma instância isolada do app em porta aleatória, executa o fluxo
 * principal e encerra. Uso: `node scripts/verificar-api.mjs`.
 */
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { app } from '../backend/src/app.js'

const servidor = app.listen(0)
await once(servidor, 'listening')
const { port } = servidor.address()
const base = `http://127.0.0.1:${port}/api`

async function req(caminho, metodo = 'GET', corpo) {
  const resposta = await fetch(`${base}${caminho}`, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  })
  const json = await resposta.json().catch(() => ({}))
  return { status: resposta.status, json }
}

let verificacoes = 0
function ok(descricao, condicao, detalhe = '') {
  verificacoes += 1
  assert.ok(condicao, `${descricao}${detalhe ? ` — ${detalhe}` : ''}`)
  console.log(`OK  ${descricao}`)
}

try {
  const health = await req('/health')
  ok('GET /api/health', health.status === 200 && health.json.status === 'ok')

  const livros = await req('/livros')
  ok('GET /api/livros retorna catálogo', livros.status === 200 && livros.json.length === 22)

  const busca = await req('/livros?q=orwell')
  ok('GET /api/livros?q=orwell', busca.status === 200 && busca.json.length === 2)

  const email = `verificacao.${Date.now()}@exemplo.com`
  const cadastro = await req('/usuarios', 'POST', {
    nome: 'Verificação',
    sobrenome: 'Automática',
    email,
    senha: 'Senha@123',
    confirmarSenha: 'Senha@123',
  })
  ok('POST /api/usuarios', cadastro.status === 201 && cadastro.json.id > 0)
  const usuarioId = cadastro.json.id

  const duplicado = await req('/usuarios', 'POST', {
    nome: 'Verificação',
    sobrenome: 'Automática',
    email,
    senha: 'Senha@123',
    confirmarSenha: 'Senha@123',
  })
  ok('E-mail duplicado retorna 409', duplicado.status === 409)

  const login = await req('/usuarios/login', 'POST', { email, senha: 'Senha@123' })
  ok('POST /api/usuarios/login', login.status === 200 && login.json.id === usuarioId)

  const senhaErrada = await req('/usuarios/login', 'POST', { email, senha: 'Errada@123' })
  ok('Senha errada retorna 401', senhaErrada.status === 401)

  const item = await req(`/usuarios/${usuarioId}/biblioteca`, 'POST', {
    livroId: 'dom-casmurro',
  })
  ok('POST biblioteca adiciona livro', item.status === 201 && item.json.status === 'quero_ler')

  const itemDuplicado = await req(`/usuarios/${usuarioId}/biblioteca`, 'POST', {
    livroId: 'dom-casmurro',
  })
  ok('Livro duplicado retorna 409', itemDuplicado.status === 409)

  const lista = await req(`/usuarios/${usuarioId}/biblioteca`)
  ok('GET biblioteca lista o item', lista.status === 200 && lista.json.length === 1)

  const statusInvalido = await req(`/usuarios/${usuarioId}/biblioteca/${item.json.id}`, 'PATCH', {
    status: 'inexistente',
  })
  ok('Status inválido retorna 400', statusInvalido.status === 400)

  const leitura = await req(`/usuarios/${usuarioId}/biblioteca/${item.json.id}/leituras`, 'POST', {
    paginas: 40,
    minutos: 30,
  })
  ok('POST leitura atualiza progresso', leitura.status === 201 && leitura.json.item.paginaAtual === 40)

  const meta = await req(`/usuarios/${usuarioId}/metas`, 'PUT', {
    ano: new Date().getFullYear(),
    quantidadeLivros: 12,
  })
  ok('PUT metas define meta anual', meta.status === 200 && meta.json.quantidadeLivros === 12)

  const post = await req('/feed', 'POST', {
    usuarioId,
    livroId: 'dom-casmurro',
    texto: 'Verificação automática do feed.',
  })
  ok('POST /api/feed publica', post.status === 201 && post.json.id > 0)

  const curtida = await req(`/feed/${post.json.id}/curtidas`, 'POST', { usuarioId })
  ok('POST curtida alterna', curtida.status === 200 && curtida.json.curtidas === 1)

  const feed = await req(`/feed?usuarioId=${usuarioId}`)
  ok('GET /api/feed lista com curtida', feed.status === 200 && feed.json[0].curtidoPorMim === true)

  const estatisticas = await req(`/usuarios/${usuarioId}/estatisticas`)
  ok(
    'GET estatísticas',
    estatisticas.status === 200 &&
      estatisticas.json.paginasLidas === 40 &&
      estatisticas.json.lendo === 1,
  )

  const metaConsulta = await req(
    `/usuarios/${usuarioId}/metas?ano=${new Date().getFullYear()}`,
  )
  ok(
    'GET metas consulta meta',
    metaConsulta.status === 200 && metaConsulta.json.quantidadeLivros === 12,
  )

  const remocao = await req(
    `/usuarios/${usuarioId}/biblioteca/${item.json.id}`,
    'DELETE',
  )
  ok('DELETE biblioteca remove item', remocao.status === 200 && remocao.json.removido === true)

  const usuarioInexistente = await req('/usuarios/999999/biblioteca')
  ok('Usuário inexistente retorna 404', usuarioInexistente.status === 404)

  const rotaInexistente = await req('/inexistente')
  ok('Rota inexistente retorna 404', rotaInexistente.status === 404)

  console.log(`\n${verificacoes} verificações da API concluídas com sucesso.`)
} finally {
  servidor.close()
}
