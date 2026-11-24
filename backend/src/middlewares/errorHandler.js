import { ErroDeDominio } from '../domain/ErroDeDominio.js'

/**
 * Middleware central de tratamento de erros.
 * Traduz erros de domínio (ErroDeDominio) e falhas de parsing do corpo da
 * requisição em respostas HTTP padronizadas.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err instanceof ErroDeDominio) {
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
