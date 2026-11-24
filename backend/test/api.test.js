import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { app } from '../src/app.js'

let servidor
let baseUrl

before(async () => {
  servidor = app.listen(0)
  await once(servidor, 'listening')
  const { port } = servidor.address()
  baseUrl = `http://127.0.0.1:${port}`
})

after(() => {
  servidor.close()
})

async function enviarJson(caminho, corpo) {
  return fetch(`${baseUrl}${caminho}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo),
  })
}

const corpoValido = (email) => ({
  nome: 'Integração',
  sobrenome: 'Teste',
  email,
  senha: 'Senha@123',
  confirmarSenha: 'Senha@123',
})

test('CT-20: GET /api/health responde 200 com status ok', async () => {
  const resposta = await fetch(`${baseUrl}/api/health`)

  assert.equal(resposta.status, 200)
  assert.deepEqual(await resposta.json(), { status: 'ok' })
})

test('CT-21: POST /api/usuarios responde 201 e status nao_validado', async () => {
  const resposta = await enviarJson(
    '/api/usuarios',
    corpoValido(`api-${Date.now()}@exemplo.com`),
  )
  const corpo = await resposta.json()

  assert.equal(resposta.status, 201)
  assert.equal(corpo.status, 'nao_validado')
  assert.equal(corpo.senhaHash, undefined)
})

test('CT-22: POST /api/usuarios responde 409 para e-mail repetido', async () => {
  const email = `api-dup-${Date.now()}@exemplo.com`

  await enviarJson('/api/usuarios', corpoValido(email))
  const resposta = await enviarJson('/api/usuarios', corpoValido(email))
  const corpo = await resposta.json()

  assert.equal(resposta.status, 409)
  assert.equal(corpo.code, 'EMAIL_JA_CADASTRADO')
})

test('CT-23: POST /api/usuarios responde 400 para e-mail inválido', async () => {
  const resposta = await enviarJson('/api/usuarios', {
    ...corpoValido(`api-invalido-${Date.now()}@exemplo.com`),
    email: 'invalido',
  })
  const corpo = await resposta.json()

  assert.equal(resposta.status, 400)
  assert.equal(corpo.code, 'EMAIL_INVALIDO')
})

test('CT-24: POST /api/usuarios responde 400 DADOS_INVALIDOS para e-mail não textual', async () => {
  const resposta = await enviarJson('/api/usuarios', {
    ...corpoValido(`api-numero-${Date.now()}@exemplo.com`),
    email: 123,
  })
  const corpo = await resposta.json()

  assert.equal(resposta.status, 400)
  assert.equal(corpo.code, 'DADOS_INVALIDOS')
})

test('CT-25: POST /api/usuarios responde 400 para senha sem caractere especial', async () => {
  const resposta = await enviarJson('/api/usuarios', {
    ...corpoValido(`api-senha-${Date.now()}@exemplo.com`),
    senha: 'Senha123',
    confirmarSenha: 'Senha123',
  })
  const corpo = await resposta.json()

  assert.equal(resposta.status, 400)
  assert.equal(corpo.code, 'SENHA_INVALIDA')
})

test('CT-26: POST /api/usuarios responde 400 para JSON inválido', async () => {
  const resposta = await fetch(`${baseUrl}/api/usuarios`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{ json quebrado',
  })
  const corpo = await resposta.json()

  assert.equal(resposta.status, 400)
  assert.equal(corpo.code, 'JSON_INVALIDO')
})

test('CT-27: POST /api/usuarios/login responde 200 com credenciais corretas', async () => {
  const email = `api-login-${Date.now()}@exemplo.com`

  await enviarJson('/api/usuarios', corpoValido(email))
  const resposta = await enviarJson('/api/usuarios/login', {
    email,
    senha: 'Senha@123',
  })
  const corpo = await resposta.json()

  assert.equal(resposta.status, 200)
  assert.equal(corpo.email, email)
})

test('CT-28: POST /api/usuarios/login responde 401 com senha incorreta', async () => {
  const email = `api-login-erro-${Date.now()}@exemplo.com`

  await enviarJson('/api/usuarios', corpoValido(email))
  const resposta = await enviarJson('/api/usuarios/login', {
    email,
    senha: 'Errada@123',
  })
  const corpo = await resposta.json()

  assert.equal(resposta.status, 401)
  assert.equal(corpo.code, 'CREDENCIAIS_INVALIDAS')
})

test('CT-29: rota desconhecida responde 404 padronizado', async () => {
  const resposta = await fetch(`${baseUrl}/api/inexistente`)
  const corpo = await resposta.json()

  assert.equal(resposta.status, 404)
  assert.equal(corpo.code, 'ROTA_NAO_ENCONTRADA')
})
