import test from 'node:test'
import assert from 'node:assert/strict'
import { criarUsuario } from '../src/services/usuarios.service.js'

test('cadastra usuário com sucesso e retorna status nao_validado', async () => {
  const resultado = await criarUsuario({
    nome: 'Maike',
    sobrenome: 'Rosa',
    email: 'maike@exemplo.com',
  })
  assert.deepEqual(resultado, { status: 'nao_validado' })
})

test('rejeita e-mail já cadastrado (case insensitive)', async () => {
  await criarUsuario({
    nome: 'Maike',
    sobrenome: 'Rosa',
    email: 'dup@exemplo.com',
  })
  await assert.rejects(
    criarUsuario({ nome: 'Outro', sobrenome: 'User', email: 'DUP@exemplo.com' }),
    (err) => err.code === 'EMAIL_JA_CADASTRADO',
  )
})