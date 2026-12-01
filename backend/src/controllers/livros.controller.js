import { livrosService } from '../services/livros.service.js'

export async function listarLivros(req, res, next) {
  try {
    const livros = livrosService.listar({
      q: req.query.q,
      genero: req.query.genero,
    })
    return res.status(200).json(livros)
  } catch (erro) {
    return next(erro)
  }
}
