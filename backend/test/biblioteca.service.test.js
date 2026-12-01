import test from 'node:test'
import assert from 'node:assert/strict'
import { InMemoryUsuariosRepository } from '../src/repositories/usuarios.repository.js'
import { InMemoryBibliotecaRepository } from '../src/repositories/biblioteca.repository.js'
import { criarServicoUsuarios } from '../src/services/usuarios.service.js'
import { criarServicoBiblioteca } from '../src/services/biblioteca.service.js'

async function criarCenario() {
  const usuarios = new InMemoryUsuariosRepository()
  const biblioteca = new InMemoryBibliotecaRepository()
  const servicoUsuarios = criarServicoUsuarios({ repositorio: usuarios })
  const servicoBiblioteca = criarServicoBiblioteca({
    repositorio: biblioteca,
    usuarios,
  })

  const usuario = await servicoUsuarios.cadastrar({
    nome: 'Leitor',
    sobrenome: 'Teste',
    email: 'leitor@exemplo.com',
    senha: 'Senha@123',
    confirmarSenha: 'Senha@123',
  })

  return { usuario, servicoBiblioteca }
}

test('CT-30: adiciona livro na biblioteca com status inicial', async () => {
  const { usuario, servicoBiblioteca } = await criarCenario()

  const item = await servicoBiblioteca.adicionar(usuario.id, {
    livroId: 'dom-casmurro',
  })

  assert.equal(item.status, 'quero_ler')
  assert.equal(item.statusLabel, 'Quero ler')
  assert.equal(item.progresso, 0)
  assert.equal(item.livro.titulo, 'Dom Casmurro')
})

test('CT-31: impede adicionar o mesmo livro duas vezes', async () => {
  const { usuario, servicoBiblioteca } = await criarCenario()

  await servicoBiblioteca.adicionar(usuario.id, { livroId: 'duna' })

  await assert.rejects(
    servicoBiblioteca.adicionar(usuario.id, { livroId: 'duna' }),
    (erro) =>
      erro.code === 'LIVRO_JA_NA_BIBLIOTECA' && erro.statusCode === 409,
  )
})

test('CT-32: rejeita livro inexistente', async () => {
  const { usuario, servicoBiblioteca } = await criarCenario()

  await assert.rejects(
    servicoBiblioteca.adicionar(usuario.id, { livroId: 'nao-existe' }),
    (erro) => erro.code === 'LIVRO_NAO_ENCONTRADO' && erro.statusCode === 404,
  )
})

test('CT-33: atualiza status para lido e conclui o livro', async () => {
  const { usuario, servicoBiblioteca } = await criarCenario()
  const item = await servicoBiblioteca.adicionar(usuario.id, {
    livroId: '1984',
  })

  const atualizado = await servicoBiblioteca.atualizar(
    usuario.id,
    item.id,
    { status: 'lido' },
  )

  assert.equal(atualizado.status, 'lido')
  assert.equal(atualizado.paginaAtual, atualizado.totalPaginas)
  assert.equal(atualizado.progresso, 100)
  assert.ok(atualizado.concluidoEm)
})

test('CT-34: registra leitura parcial e move para lendo', async () => {
  const { usuario, servicoBiblioteca } = await criarCenario()
  const item = await servicoBiblioteca.adicionar(usuario.id, {
    livroId: 'o-hobbit',
  })

  const resultado = await servicoBiblioteca.registrarLeitura(
    usuario.id,
    item.id,
    { paginas: 40, minutos: 30 },
  )

  assert.equal(resultado.item.status, 'lendo')
  assert.equal(resultado.item.paginaAtual, 40)
  assert.equal(resultado.sessao.paginas, 40)
  assert.equal(resultado.sessao.minutos, 30)
})

test('CT-35: conclui automaticamente ao atingir o total de páginas', async () => {
  const { usuario, servicoBiblioteca } = await criarCenario()
  const item = await servicoBiblioteca.adicionar(usuario.id, {
    livroId: 'a-hora-da-estrela',
  })

  const resultado = await servicoBiblioteca.registrarLeitura(
    usuario.id,
    item.id,
    { paginas: item.totalPaginas, minutos: 120 },
  )

  assert.equal(resultado.item.status, 'lido')
  assert.equal(resultado.item.paginaAtual, item.totalPaginas)
  assert.equal(resultado.item.progresso, 100)
})

test('CT-36: calcula estatísticas da biblioteca', async () => {
  const { usuario, servicoBiblioteca } = await criarCenario()
  const item = await servicoBiblioteca.adicionar(usuario.id, {
    livroId: 'o-pequeno-principe',
  })
  await servicoBiblioteca.registrarLeitura(usuario.id, item.id, {
    paginas: 50,
    minutos: 25,
  })
  await servicoBiblioteca.adicionar(usuario.id, { livroId: 'sapiens' })

  const estatisticas = await servicoBiblioteca.estatisticas(usuario.id)

  assert.equal(estatisticas.totalLivros, 2)
  assert.equal(estatisticas.lendo, 1)
  assert.equal(estatisticas.queroLer, 1)
  assert.equal(estatisticas.paginasLidas, 50)
  assert.equal(estatisticas.minutosLidos, 25)
})

test('CT-37: remove livro da biblioteca', async () => {
  const { usuario, servicoBiblioteca } = await criarCenario()
  const item = await servicoBiblioteca.adicionar(usuario.id, {
    livroId: 'torto-arado',
  })

  const resultado = await servicoBiblioteca.remover(usuario.id, item.id)
  const itens = await servicoBiblioteca.listar(usuario.id)

  assert.equal(resultado.removido, true)
  assert.equal(itens.length, 0)
})
