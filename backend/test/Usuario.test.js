import test from 'node:test'
import assert from 'node:assert/strict'
import { Usuario } from '../src/domain/Usuario.js'

test('cria usuário com status inicial nao_validado', () => {
  const usuario = Usuario.criar({
    nome: 'Maike',
    sobrenome: 'Rosa',
    email: 'maike@exemplo.com',
    senhaHash: 'scrypt$salt$hash',
  })

  assert.equal(usuario.status, 'nao_validado')
  assert.equal(usuario.nome, 'Maike')
})

test('resposta pública não expõe o hash da senha', () => {
  const usuario = Usuario.criar({
    nome: 'Maike',
    sobrenome: 'Rosa',
    email: 'maike@exemplo.com',
    senhaHash: 'scrypt$salt$hash',
  })

  const resposta = usuario.paraRespostaPublica()

  assert.equal(resposta.senhaHash, undefined)
  assert.deepEqual(Object.keys(resposta).sort(), [
    'email',
    'id',
    'nome',
    'sobrenome',
    'status',
  ])
})
