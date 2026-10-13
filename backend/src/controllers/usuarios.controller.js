import { criarUsuario } from '../services/usuarios.service.js'

/**
 * Controller enxuto: apenas traduz a requisição HTTP em uma chamada ao serviço
 * e devolve a resposta. Erros são encaminhados ao middleware central (next),
 * evitando duplicação de tratamento em cada rota.
 */
export async function cadastrarUsuario(req, res, next) {
  try {
    const resultado = await criarUsuario(req.body)
    return res.status(201).json(resultado)
  } catch (erro) {
    return next(erro)
  }
}
