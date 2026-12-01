import { feedService } from '../services/feed.service.js'

export async function listarFeed(req, res, next) {
  try {
    const posts = await feedService.listar(req.query.usuarioId)
    return res.status(200).json(posts)
  } catch (erro) {
    return next(erro)
  }
}

export async function criarPost(req, res, next) {
  try {
    const post = await feedService.criar(req.body?.usuarioId, req.body)
    return res.status(201).json(post)
  } catch (erro) {
    return next(erro)
  }
}

export async function curtirPost(req, res, next) {
  try {
    const resultado = await feedService.alternarCurtida(
      req.body?.usuarioId,
      req.params.postId,
    )
    return res.status(200).json(resultado)
  } catch (erro) {
    return next(erro)
  }
}
