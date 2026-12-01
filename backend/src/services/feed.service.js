import { ErroDeDominio } from '../domain/ErroDeDominio.js'
import { feedRepository as repositorioPadrao } from '../repositories/feed.repository.js'
import { usuariosRepository } from '../repositories/usuarios.repository.js'
import { livrosService } from './livros.service.js'
import { exigirUsuario } from './usuarios.helper.js'

const TAMANHO_MAXIMO_TEXTO = 280

export function criarServicoFeed({
  repositorio = repositorioPadrao,
  usuarios = usuariosRepository,
  livros = livrosService,
} = {}) {
  async function decorar(post, usuarioId) {
    const autor = await usuarios.buscarPorId(post.usuarioId)
    const livro = livros.buscarPorId(post.livroId)
    const id = usuarioId === undefined || usuarioId === null
      ? null
      : Number(usuarioId)

    return {
      id: post.id,
      texto: post.texto,
      criadoEm: post.criadoEm,
      autor: autor
        ? {
            id: autor.id,
            nome: autor.nome,
            sobrenome: autor.sobrenome,
          }
        : null,
      livro: {
        id: livro.id,
        titulo: livro.titulo,
        autor: livro.autor,
        cor1: livro.cor1,
        cor2: livro.cor2,
      },
      curtidas: post.curtidas.length,
      curtidoPorMim: id !== null && post.curtidas.includes(id),
    }
  }

  async function listar(usuarioId) {
    const posts = await repositorio.listar()
    return Promise.all(posts.map((post) => decorar(post, usuarioId)))
  }

  async function criar(usuarioId, dados) {
    const usuario = await exigirUsuario(usuarioId, usuarios)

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
        'Escolha um livro para compartilhar.',
        400,
      )
    }

    if (typeof dados.texto !== 'string' || !dados.texto.trim()) {
      throw new ErroDeDominio(
        'TEXTO_OBRIGATORIO',
        'Escreva um comentário para publicar.',
        400,
      )
    }

    const texto = dados.texto.trim()

    if (texto.length > TAMANHO_MAXIMO_TEXTO) {
      throw new ErroDeDominio(
        'TEXTO_LONGO',
        `O comentário deve ter no máximo ${TAMANHO_MAXIMO_TEXTO} caracteres.`,
        400,
      )
    }

    const livro = livros.buscarPorId(dados.livroId.trim())
    const post = await repositorio.salvar({
      id: null,
      usuarioId: usuario.id,
      livroId: livro.id,
      texto,
      criadoEm: new Date().toISOString(),
      curtidas: [],
    })

    return decorar(post, usuario.id)
  }

  async function alternarCurtida(usuarioId, postId) {
    await exigirUsuario(usuarioId, usuarios)
    const post = await repositorio.alternarCurtida(Number(postId), Number(usuarioId))

    if (!post) {
      throw new ErroDeDominio(
        'POST_NAO_ENCONTRADO',
        'Publicação não encontrada.',
        404,
      )
    }

    return {
      id: post.id,
      curtidas: post.curtidas.length,
      curtidoPorMim: post.curtidas.includes(Number(usuarioId)),
    }
  }

  return { listar, criar, alternarCurtida }
}

export const feedService = criarServicoFeed()
