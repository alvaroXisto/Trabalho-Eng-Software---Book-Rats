import test from 'node:test'
import assert from 'node:assert/strict'
import { Usuario } from '../src/domain/Usuario.js'
import { AppError } from '../src/domain/AppError.js'

test('normaliza nome, sobrenome e e-mail (trim e minúsculas)', () => {
  const usuario = Usuario.criar({
    nome: '  Maike ',
    sobrenome: ' Rosa ',
    email: 'Maike@Exemplo.com ',
  })

  assert.equal(usuario.nome, 'Maike')
  assert.equal(usuario.sobrenome, 'Rosa')
  assert.equal(usuario.email, 'maike@exemplo.com')
  assert.equal(usuario.status, 'nao_validado')
})

test('rejeita dados incompletos com AppError DADOS_INCOMPLETOS', () => {
  assert.throws(
    () => Usuario.criar({ nome: 'Maike', email: 'maike@exemplo.com' }),
    (erro) =>
      erro instanceof AppError &&
      erro.code === 'DADOS_INCOMPLETOS' &&
      erro.statusCode === 400,
  )
})

test('rejeita e-mail inválido com AppError EMAIL_INVALIDO', () => {
  assert.throws(
    () => Usuario.criar({ nome: 'Maike', sobrenome: 'Rosa', email: 'invalido' }),
    (erro) => erro instanceof AppError && erro.code === 'EMAIL_INVALIDO',
  )
})
