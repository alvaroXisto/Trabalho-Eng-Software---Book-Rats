import test from 'node:test'
import assert from 'node:assert/strict'
import {
  validarCadastroUsuario,
  validarLoginUsuario,
} from '../src/domain/validators/usuario.validator.js'

const dadosValidos = () => ({
  nome: '  Maike ',
  sobrenome: ' Rosa ',
  email: ' Maike@Exemplo.com ',
  senha: 'Senha@123',
  confirmarSenha: 'Senha@123',
})

test('CT-01: valida e normaliza dados de cadastro', () => {
  const resultado = validarCadastroUsuario(dadosValidos())

  assert.deepEqual(resultado, {
    nome: 'Maike',
    sobrenome: 'Rosa',
    email: 'maike@exemplo.com',
    senha: 'Senha@123',
  })
})

test('CT-02: rejeita campos ausentes com DADOS_INCOMPLETOS', () => {
  assert.throws(
    () => validarCadastroUsuario({ nome: 'Maike', sobrenome: 'Rosa' }),
    (erro) => erro.code === 'DADOS_INCOMPLETOS' && erro.statusCode === 400,
  )
})

test('CT-08: rejeita nome composto apenas por espaços (DEF-02)', () => {
  assert.throws(
    () => validarCadastroUsuario({ ...dadosValidos(), nome: '   ' }),
    (erro) => erro.code === 'DADOS_INCOMPLETOS',
  )
})

test('CT-10: rejeita nome com mais de 50 caracteres (DEF-04)', () => {
  assert.throws(
    () => validarCadastroUsuario({ ...dadosValidos(), nome: 'a'.repeat(51) }),
    (erro) => erro.code === 'NOME_INVALIDO',
  )
})

test('CT-10b: rejeita sobrenome com mais de 50 caracteres', () => {
  assert.throws(
    () =>
      validarCadastroUsuario({
        ...dadosValidos(),
        sobrenome: 'b'.repeat(51),
      }),
    (erro) => erro.code === 'NOME_INVALIDO',
  )
})

test('CT-11: rejeita e-mail em formato inválido (DEF-04)', () => {
  assert.throws(
    () =>
      validarCadastroUsuario({ ...dadosValidos(), email: 'sem-arroba.com' }),
    (erro) => erro.code === 'EMAIL_INVALIDO',
  )
})

test('CT-09: rejeita e-mail que não é texto com DADOS_INVALIDOS (DEF-03)', () => {
  assert.throws(
    () => validarCadastroUsuario({ ...dadosValidos(), email: 123 }),
    (erro) => erro.code === 'DADOS_INVALIDOS',
  )
})

test('CT-12: rejeita senha sem caractere especial (DEF-05)', () => {
  assert.throws(
    () =>
      validarCadastroUsuario({
        ...dadosValidos(),
        senha: 'Senha123',
        confirmarSenha: 'Senha123',
      }),
    (erro) => erro.code === 'SENHA_INVALIDA',
  )
})

test('CT-13: rejeita confirmação de senha diferente (DEF-05)', () => {
  assert.throws(
    () =>
      validarCadastroUsuario({
        ...dadosValidos(),
        confirmarSenha: 'Outra@123',
      }),
    (erro) => erro.code === 'SENHA_NAO_CONFERE',
  )
})

test('valida credenciais de login e normaliza o e-mail', () => {
  const resultado = validarLoginUsuario({
    email: ' USER@Exemplo.com ',
    senha: 'Senha@123',
  })

  assert.deepEqual(resultado, {
    email: 'user@exemplo.com',
    senha: 'Senha@123',
  })
})

test('rejeita login sem senha', () => {
  assert.throws(
    () => validarLoginUsuario({ email: 'user@exemplo.com' }),
    (erro) => erro.code === 'DADOS_INCOMPLETOS',
  )
})

test('rejeita login com e-mail inválido', () => {
  assert.throws(
    () => validarLoginUsuario({ email: 'invalido', senha: 'Senha@123' }),
    (erro) => erro.code === 'EMAIL_INVALIDO',
  )
})
