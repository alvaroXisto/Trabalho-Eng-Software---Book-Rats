import { bibliotecaService } from '../services/biblioteca.service.js'
import { metasService } from '../services/metas.service.js'

export async function listarBiblioteca(req, res, next) {
  try {
    const itens = await bibliotecaService.listar(req.params.usuarioId)
    return res.status(200).json(itens)
  } catch (erro) {
    return next(erro)
  }
}

export async function adicionarLivro(req, res, next) {
  try {
    const item = await bibliotecaService.adicionar(
      req.params.usuarioId,
      req.body,
    )
    return res.status(201).json(item)
  } catch (erro) {
    return next(erro)
  }
}

export async function atualizarItem(req, res, next) {
  try {
    const item = await bibliotecaService.atualizar(
      req.params.usuarioId,
      req.params.itemId,
      req.body,
    )
    return res.status(200).json(item)
  } catch (erro) {
    return next(erro)
  }
}

export async function removerItem(req, res, next) {
  try {
    const resultado = await bibliotecaService.remover(
      req.params.usuarioId,
      req.params.itemId,
    )
    return res.status(200).json(resultado)
  } catch (erro) {
    return next(erro)
  }
}

export async function registrarLeitura(req, res, next) {
  try {
    const resultado = await bibliotecaService.registrarLeitura(
      req.params.usuarioId,
      req.params.itemId,
      req.body,
    )
    return res.status(201).json(resultado)
  } catch (erro) {
    return next(erro)
  }
}

export async function obterEstatisticas(req, res, next) {
  try {
    const estatisticas = await bibliotecaService.estatisticas(
      req.params.usuarioId,
    )
    return res.status(200).json(estatisticas)
  } catch (erro) {
    return next(erro)
  }
}

export async function obterMeta(req, res, next) {
  try {
    const meta = await metasService.obter(req.params.usuarioId, req.query.ano)
    return res.status(200).json(meta)
  } catch (erro) {
    return next(erro)
  }
}

export async function definirMeta(req, res, next) {
  try {
    const meta = await metasService.definir(req.params.usuarioId, req.body)
    return res.status(200).json(meta)
  } catch (erro) {
    return next(erro)
  }
}
