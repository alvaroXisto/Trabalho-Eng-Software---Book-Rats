import { ErroDeDominio } from '../domain/ErroDeDominio.js'
import { bibliotecaRepository as repositorioPadrao } from '../repositories/biblioteca.repository.js'
import { usuariosRepository } from '../repositories/usuarios.repository.js'
import { livrosService } from './livros.service.js'
import { exigirUsuario } from './usuarios.helper.js'

const STATUS_VALIDOS = ['quero_ler', 'lendo', 'lido']

const ROTULOS_STATUS = {
  quero_ler: 'Quero ler',
  lendo: 'Lendo',
  lido: 'Lido',
}

function agora() {
  return new Date().toISOString()
}

function validarStatus(status) {
  if (!STATUS_VALIDOS.includes(status)) {
    throw new ErroDeDominio(
      'STATUS_INVALIDO',
      'O status deve ser quero_ler, lendo ou lido.',
      400,
    )
  }

  return status
}

function validarPagina(valor, totalPaginas) {
  const pagina = Number(valor)

  if (!Number.isInteger(pagina) || pagina < 0 || pagina > totalPaginas) {
    throw new ErroDeDominio(
      'PAGINA_INVALIDA',
      `A página deve ser um número entre 0 e ${totalPaginas}.`,
      400,
    )
  }

  return pagina
}

function calcularProgresso(paginaAtual, totalPaginas) {
  if (!totalPaginas) {
    return 0
  }

  return Math.min(100, Math.round((paginaAtual / totalPaginas) * 100))
}

export function criarServicoBiblioteca({
  repositorio = repositorioPadrao,
  usuarios = usuariosRepository,
  livros = livrosService,
} = {}) {
  function decorar(item) {
    const livro = livros.buscarPorId(item.livroId)

    return {
      ...item,
      livro,
      statusLabel: ROTULOS_STATUS[item.status],
      progresso: calcularProgresso(item.paginaAtual, item.totalPaginas),
    }
  }

  async function listar(usuarioId) {
    await exigirUsuario(usuarioId, usuarios)
    const itens = await repositorio.listarPorUsuario(Number(usuarioId))
    return itens.map(decorar)
  }

  async function adicionar(usuarioId, dados) {
    await exigirUsuario(usuarioId, usuarios)

    if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
      throw new ErroDeDominio(
        'DADOS_INVALIDOS',
        'O corpo da requisição deve ser um objeto JSON.',
        400,
      )
    }

    if (typeof dados.livroId !== 'string' || !dados.livroId.trim()) {
      throw new ErroDeDominio(
        'LIVRO_OBRIGATORIO',
        'Informe o livro que deseja adicionar.',
        400,
      )
    }

    const livroId = dados.livroId.trim()
    const livro = livros.buscarPorId(livroId)
    const status = validarStatus(dados.status ?? 'quero_ler')

    const existente = await repositorio.buscarPorUsuarioELivro(
      Number(usuarioId),
      livroId,
    )

    if (existente) {
      throw new ErroDeDominio(
        'LIVRO_JA_NA_BIBLIOTECA',
        'Este livro já está na sua biblioteca.',
        409,
      )
    }

    const agoraIso = agora()
    const item = {
      id: null,
      usuarioId: Number(usuarioId),
      livroId,
      status,
      paginaAtual: status === 'lido' ? livro.paginas : 0,
      totalPaginas: livro.paginas,
      iniciadoEm: status === 'quero_ler' ? null : agoraIso,
      concluidoEm: status === 'lido' ? agoraIso : null,
      criadoEm: agoraIso,
      atualizadoEm: agoraIso,
    }

    const salvo = await repositorio.salvar(item)
    return decorar(salvo)
  }

  async function atualizar(usuarioId, itemId, dados) {
    await exigirUsuario(usuarioId, usuarios)

    if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
      throw new ErroDeDominio(
        'DADOS_INVALIDOS',
        'O corpo da requisição deve ser um objeto JSON.',
        400,
      )
    }

    const item = await repositorio.buscarPorId(Number(itemId))

    if (!item || item.usuarioId !== Number(usuarioId)) {
      throw new ErroDeDominio(
        'ITEM_NAO_ENCONTRADO',
        'Livro não encontrado na sua biblioteca.',
        404,
      )
    }

    const statusInformado =
      dados.status === undefined ? null : validarStatus(dados.status)
    const paginaInformada =
      dados.paginaAtual === undefined
        ? null
        : validarPagina(dados.paginaAtual, item.totalPaginas)

    if (statusInformado === null && paginaInformada === null) {
      throw new ErroDeDominio(
        'DADOS_INCOMPLETOS',
        'Informe o status ou a página atual.',
        400,
      )
    }

    const agoraIso = agora()
    let status = statusInformado ?? item.status
    let paginaAtual =
      paginaInformada === null ? item.paginaAtual : paginaInformada
    let iniciadoEm = item.iniciadoEm
    let concluidoEm = item.concluidoEm

    if (statusInformado === 'lido') {
      paginaAtual = item.totalPaginas
      iniciadoEm = iniciadoEm ?? agoraIso
      concluidoEm = agoraIso
    } else if (statusInformado === 'quero_ler') {
      paginaAtual = 0
      iniciadoEm = null
      concluidoEm = null
    } else if (statusInformado === 'lendo') {
      iniciadoEm = iniciadoEm ?? agoraIso
      concluidoEm = null

      if (paginaAtual >= item.totalPaginas) {
        status = 'lido'
        concluidoEm = agoraIso
      }
    } else if (paginaAtual >= item.totalPaginas) {
      status = 'lido'
      iniciadoEm = iniciadoEm ?? agoraIso
      concluidoEm = agoraIso
    } else if (paginaAtual > 0) {
      status = 'lendo'
      iniciadoEm = iniciadoEm ?? agoraIso
      concluidoEm = null
    }

    const atualizado = await repositorio.salvar({
      ...item,
      status,
      paginaAtual,
      iniciadoEm,
      concluidoEm,
      atualizadoEm: agoraIso,
    })

    return decorar(atualizado)
  }

  async function remover(usuarioId, itemId) {
    await exigirUsuario(usuarioId, usuarios)
    const item = await repositorio.buscarPorId(Number(itemId))

    if (!item || item.usuarioId !== Number(usuarioId)) {
      throw new ErroDeDominio(
        'ITEM_NAO_ENCONTRADO',
        'Livro não encontrado na sua biblioteca.',
        404,
      )
    }

    await repositorio.remover(item.id)
    return { removido: true, id: item.id }
  }

  async function registrarLeitura(usuarioId, itemId, dados) {
    await exigirUsuario(usuarioId, usuarios)
    const item = await repositorio.buscarPorId(Number(itemId))

    if (!item || item.usuarioId !== Number(usuarioId)) {
      throw new ErroDeDominio(
        'ITEM_NAO_ENCONTRADO',
        'Livro não encontrado na sua biblioteca.',
        404,
      )
    }

    if (item.status === 'lido') {
      throw new ErroDeDominio(
        'LIVRO_JA_CONCLUIDO',
        'Este livro já foi concluído.',
        400,
      )
    }

    if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
      throw new ErroDeDominio(
        'DADOS_INVALIDOS',
        'O corpo da requisição deve ser um objeto JSON.',
        400,
      )
    }

    const paginas = Number(dados.paginas)
    const minutos =
      dados.minutos === undefined || dados.minutos === null
        ? 0
        : Number(dados.minutos)

    if (!Number.isInteger(paginas) || paginas <= 0) {
      throw new ErroDeDominio(
        'LEITURA_INVALIDA',
        'Informe uma quantidade de páginas maior que zero.',
        400,
      )
    }

    if (!Number.isInteger(minutos) || minutos < 0) {
      throw new ErroDeDominio(
        'LEITURA_INVALIDA',
        'Os minutos lidos devem ser um número maior ou igual a zero.',
        400,
      )
    }

    const restantes = item.totalPaginas - item.paginaAtual
    const paginasValidas = Math.min(paginas, restantes)
    const agoraIso = agora()
    const paginaFinal = item.paginaAtual + paginasValidas
    const concluido = paginaFinal >= item.totalPaginas

    const itemAtualizado = await repositorio.salvar({
      ...item,
      status: concluido ? 'lido' : 'lendo',
      paginaAtual: paginaFinal,
      iniciadoEm: item.iniciadoEm ?? agoraIso,
      concluidoEm: concluido ? agoraIso : null,
      atualizadoEm: agoraIso,
    })

    const sessao = await repositorio.salvarSessao({
      id: null,
      usuarioId: Number(usuarioId),
      itemId: item.id,
      paginas: paginasValidas,
      minutos,
      paginaFinal,
      criadoEm: agoraIso,
    })

    return { item: decorar(itemAtualizado), sessao }
  }

  async function estatisticas(usuarioId) {
    await exigirUsuario(usuarioId, usuarios)
    const itens = await repositorio.listarPorUsuario(Number(usuarioId))
    const sessoes = await repositorio.listarSessoesPorUsuario(
      Number(usuarioId),
    )

    const lidos = itens.filter((item) => item.status === 'lido')
    const generos = new Map()

    for (const item of lidos) {
      const livro = livros.buscarPorId(item.livroId)
      generos.set(livro.genero, (generos.get(livro.genero) ?? 0) + 1)
    }

    return {
      totalLivros: itens.length,
      queroLer: itens.filter((item) => item.status === 'quero_ler').length,
      lendo: itens.filter((item) => item.status === 'lendo').length,
      lidos: lidos.length,
      paginasLidas: sessoes.reduce((total, sessao) => total + sessao.paginas, 0),
      minutosLidos: sessoes.reduce(
        (total, sessao) => total + sessao.minutos,
        0,
      ),
      sessoes: sessoes.length,
      ultimaLeituraEm: sessoes[0]?.criadoEm ?? null,
      generosLidos: [...generos.entries()]
        .map(([genero, quantidade]) => ({ genero, quantidade }))
        .sort((a, b) => b.quantidade - a.quantidade),
    }
  }

  return {
    listar,
    adicionar,
    atualizar,
    remover,
    registrarLeitura,
    estatisticas,
  }
}

export const bibliotecaService = criarServicoBiblioteca()
