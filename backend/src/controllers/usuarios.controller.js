import { usuariosService } from '../services/usuarios.service.js'

/**
 * Controller enxuto: traduz a requisição HTTP em uma chamada ao serviço
 * e devolve a resposta. Erros de domínio seguem para o middleware central
 * (issue #26 / BR-12), sem duplicação de tratamento.
 */
export async function cadastrarUsuario(req, res, next) {
  try {
    const usuario = await usuariosService.cadastrar(req.body)
    return res.status(201).json(usuario)
  } catch (erro) {
    return next(erro)
  }
}

export async function autenticarUsuario(req, res, next) {
  try {
    const usuario = await usuariosService.autenticar(req.body)
    return res.status(200).json(usuario)
  } catch (erro) {
    return next(erro)
  }
}
