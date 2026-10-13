import { AppError } from '../domain/AppError.js'

/**
 * Middleware central de tratamento de erros.
 * Traduz erros de domínio (AppError) e falhas de parsing do corpo da requisição
 * em respostas HTTP padronizadas, removendo essa responsabilidade dos controllers.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      code: err.code,
      message: err.message,
    })
  }

  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      code: 'JSON_INVALIDO',
      message: 'O corpo da requisição não é um JSON válido.',
    })
  }

  console.error('Erro não tratado:', err)
  return res.status(500).json({
    code: 'ERRO_INTERNO',
    message: 'Erro inesperado ao processar a requisição.',
  })
}
