import test from 'node:test'
import assert from 'node:assert/strict'
import { gerarHashSenha, verificarSenha } from '../src/security/senha.js'

test('CT-07: gera hash scrypt sem armazenar a senha em texto puro (DEF-01)', async () => {
  const senha = 'Senha@123'
  const hash = await gerarHashSenha(senha)

  assert.match(hash, /^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/)
  assert.notEqual(hash, senha)
  assert.equal(hash.includes(senha), false)
})

test('verifica corretamente a senha informada', async () => {
  const hash = await gerarHashSenha('Senha@123')

  assert.equal(await verificarSenha('Senha@123', hash), true)
})

test('rejeita senha incorreta', async () => {
  const hash = await gerarHashSenha('Senha@123')

  assert.equal(await verificarSenha('Outra@123', hash), false)
})

test('gera hashes diferentes para a mesma senha (salt aleatório)', async () => {
  const primeiro = await gerarHashSenha('Senha@123')
  const segundo = await gerarHashSenha('Senha@123')

  assert.notEqual(primeiro, segundo)
})

test('rejeita hash armazenado em formato inválido', async () => {
  assert.equal(await verificarSenha('Senha@123', 'texto-puro'), false)
  assert.equal(await verificarSenha('Senha@123', null), false)
})
