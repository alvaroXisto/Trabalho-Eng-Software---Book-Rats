import test from 'node:test'
import assert from 'node:assert/strict'
import {
  autenticarUsuario,
  cadastrarUsuario,
} from '../src/controllers/usuarios.controller.js'
import { ErroDeDominio } from '../src/domain/ErroDeDominio.js'

function criarRespostaFalsa() {
  return {
    statusCode: null,
    corpo: null,
    status(codigo) {
      this.statusCode = codigo
      return this
    },
    json(corpo) {
      this.corpo = corpo
      return this
    },
  }
}

test('CT-18: controller responde 201 ao cadastrar usuário', async () => {
  const req = {
    body: {
      nome: 'Controller',
      sobrenome: 'Teste',
      email: `controller-${Date.now()}@exemplo.com`,
      senha: 'Senha@123',
      confirmarSenha: 'Senha@123',
    },
  }
  const res = criarRespostaFalsa()
  let erroEncaminhado = null

  await cadastrarUsuario(req, res, (erro) => {
    erroEncaminhado = erro
  })

  assert.equal(erroEncaminhado, null)
  assert.equal(res.statusCode, 201)
  assert.equal(res.corpo.status, 'nao_validado')
})

test('CT-19: controller encaminha erro de domínio para o middleware central', async () => {
  const req = {
    body: {
      nome: 'Controller',
      sobrenome: 'Teste',
      email: 'invalido',
      senha: 'Senha@123',
      confirmarSenha: 'Senha@123',
    },
  }
  const res = criarRespostaFalsa()
  let erroEncaminhado = null

  await cadastrarUsuario(req, res, (erro) => {
    erroEncaminhado = erro
  })

  assert.equal(res.statusCode, null)
  assert.ok(erroEncaminhado instanceof ErroDeDominio)
  assert.equal(erroEncaminhado.code, 'EMAIL_INVALIDO')
})

test('controller de login responde 200 com credenciais válidas', async () => {
  const email = `login-controller-${Date.now()}@exemplo.com`

  const cadastroRes = criarRespostaFalsa()
  await cadastrarUsuario(
    {
      body: {
        nome: 'Login',
        sobrenome: 'Teste',
        email,
        senha: 'Senha@123',
        confirmarSenha: 'Senha@123',
      },
    },
    cadastroRes,
    () => {},
  )

  const res = criarRespostaFalsa()
  await autenticarUsuario(
    { body: { email, senha: 'Senha@123' } },
    res,
    () => {},
  )

  assert.equal(res.statusCode, 200)
  assert.equal(res.corpo.email, email)
})
