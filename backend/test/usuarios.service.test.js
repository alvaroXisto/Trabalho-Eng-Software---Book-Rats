import test from 'node:test'
import assert from 'node:assert/strict'
import { criarServicoUsuarios } from '../src/services/usuarios.service.js'
import { InMemoryUsuariosRepository } from '../src/repositories/usuarios.repository.js'

function criarCenario() {
  const repositorio = new InMemoryUsuariosRepository()
  const servico = criarServicoUsuarios({ repositorio })

  return { repositorio, servico }
}

const dadosValidos = (email = 'maike@exemplo.com') => ({
  nome: 'Maike',
  sobrenome: 'Rosa',
  email,
  senha: 'Senha@123',
  confirmarSenha: 'Senha@123',
})

test('CT-03: cadastra usuário com sucesso e retorna status nao_validado', async () => {
  const { servico } = criarCenario()

  const resultado = await servico.cadastrar(dadosValidos())

  assert.equal(resultado.status, 'nao_validado')
  assert.equal(resultado.email, 'maike@exemplo.com')
  assert.equal(resultado.id, 1)
  assert.equal(resultado.senhaHash, undefined)
})

test('CT-04: persiste a senha como hash scrypt, nunca em texto puro', async () => {
  const { repositorio, servico } = criarCenario()

  await servico.cadastrar(dadosValidos())

  const armazenado = await repositorio.buscarPorEmail('maike@exemplo.com')

  assert.ok(armazenado)
  assert.match(armazenado.senhaHash, /^scrypt\$/)
  assert.equal(armazenado.senhaHash.includes('Senha@123'), false)
})

test('CT-05: rejeita e-mail já cadastrado (case insensitive)', async () => {
  const { servico } = criarCenario()

  await servico.cadastrar(dadosValidos('dup@exemplo.com'))

  await assert.rejects(
    servico.cadastrar(dadosValidos('DUP@Exemplo.com')),
    (erro) => erro.code === 'EMAIL_JA_CADASTRADO' && erro.statusCode === 409,
  )
})

test('CT-14: autentica usuário com credenciais corretas', async () => {
  const { servico } = criarCenario()

  await servico.cadastrar(dadosValidos())

  const usuario = await servico.autenticar({
    email: 'MAIKE@exemplo.com',
    senha: 'Senha@123',
  })

  assert.equal(usuario.email, 'maike@exemplo.com')
  assert.equal(usuario.senhaHash, undefined)
})

test('CT-15: rejeita senha incorreta com CREDENCIAIS_INVALIDAS', async () => {
  const { servico } = criarCenario()

  await servico.cadastrar(dadosValidos())

  await assert.rejects(
    servico.autenticar({ email: 'maike@exemplo.com', senha: 'Errada@123' }),
    (erro) => erro.code === 'CREDENCIAIS_INVALIDAS' && erro.statusCode === 401,
  )
})

test('CT-16: não revela se o e-mail existe ao rejeitar login', async () => {
  const { servico } = criarCenario()

  await assert.rejects(
    servico.autenticar({
      email: 'naoexiste@exemplo.com',
      senha: 'Senha@123',
    }),
    (erro) =>
      erro.code === 'CREDENCIAIS_INVALIDAS' &&
      erro.message === 'E-mail ou senha inválidos.',
  )
})

test('CT-17: lista usuários sem expor hashes de senha', async () => {
  const { servico } = criarCenario()

  await servico.cadastrar(dadosValidos())

  const usuarios = await servico.listar()

  assert.equal(usuarios.length, 1)
  assert.equal(usuarios[0].senhaHash, undefined)
})
