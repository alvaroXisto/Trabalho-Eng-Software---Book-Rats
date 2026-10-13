/**
 * Erro de aplicação com código de negócio e status HTTP associado.
 * Permite que a camada de domínio sinalize erros previsíveis sem depender
 * de detalhes do HTTP (mantém o domínio desacoplado do transporte).
 */
export class AppError extends Error {
  constructor(code, message, statusCode = 400) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.statusCode = statusCode
  }
}
