import test from 'node:test'
import assert from 'node:assert/strict'
import { InMemoryUsuariosRepository } from '../src/repositories/usuarios.repository.js'
import { InMemoryBibliotecaRepository } from '../src/repositories/biblioteca.repository.js'
import { InMemoryMetasRepository } from '../src/repositories/metas.repository.js'
import { criarServicoUsuarios } from '../src/services/usuarios.service.js'
import { criarServicoBiblioteca } from '../src/services/biblioteca.service.js'
import { criarServicoMetas } from '../src/services/metas.service.js'

async function criarCenario() {
  const usuarios = new InMemoryUsuariosRepository()
  const biblioteca = new InMemoryBibliotecaRepository()
  const metas = new InMemoryMetasRepository()
  const servicoUsuarios = criarServicoUsuarios({ repositorio: usuarios })
  const servicoBiblioteca = criarServicoBiblioteca({
    repositorio: biblioteca,
    usuarios,
  })
  const servicoMetas = criarServicoMetas({
    repositorio: metas,
    biblioteca,
    usuarios,
  })

  const usuario = await servicoUsuarios.cadastrar({
    nome: 'Meta',
    sobrenome: 'Teste',
    email: 'meta@exemplo.com',
    senha: 'Senha@123',
    confirmarSenha: 'Senha@123',
  })

  return { usuario, servicoBiblioteca, servicoMetas }
}

test('CT-38: retorna meta anual não definida', async () => {
  const { usuario, servicoMetas } = await criarCenario()
  const ano = new Date().getFullYear()

  const meta = await servicoMetas.obter(usuario.id, ano)

  assert.equal(meta.quantidadeLivros, 0)
  assert.equal(meta.metaDefinida, false)
  assert.equal(meta.progresso, 0)
})

test('CT-39: define e atualiza a meta anual', async () => {
  const { usuario, servicoMetas } = await criarCenario()
  const ano = new Date().getFullYear()

  const meta = await servicoMetas.definir(usuario.id, {
    ano,
    quantidadeLivros: 12,
  })

  assert.equal(meta.quantidadeLivros, 12)
  assert.equal(meta.metaDefinida, true)
  assert.equal(meta.restantes, 12)
})

test('CT-40: progresso da meta considera livros concluídos no ano', async () => {
  const { usuario, servicoBiblioteca, servicoMetas } = await criarCenario()
  const ano = new Date().getFullYear()
  const item = await servicoBiblioteca.adicionar(usuario.id, {
    livroId: '1984',
  })

  await servicoBiblioteca.atualizar(usuario.id, item.id, { status: 'lido' })
  await servicoMetas.definir(usuario.id, { ano, quantidadeLivros: 2 })

  const meta = await servicoMetas.obter(usuario.id, ano)

  assert.equal(meta.livrosLidos, 1)
  assert.equal(meta.restantes, 1)
  assert.equal(meta.progresso, 50)
})

test('CT-41: rejeita meta inválida', async () => {
  const { usuario, servicoMetas } = await criarCenario()

  await assert.rejects(
    servicoMetas.definir(usuario.id, { quantidadeLivros: 0 }),
    (erro) => erro.code === 'META_INVALIDA' && erro.statusCode === 400,
  )
})
