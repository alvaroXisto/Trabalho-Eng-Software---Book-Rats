/**
 * Erro de domínio com código de negócio e status HTTP associado.
 * Permite que as camadas de domínio e de serviço sinalizem falhas previsíveis
 * sem conhecer detalhes do protocolo HTTP (issue #26 / BR-12).
 */
export class ErroDeDominio extends Error {
  constructor(codigo, mensagem, statusHttp = 400) {
    super(mensagem)
    this.name = 'ErroDeDominio'
    this.code = codigo
    this.statusCode = statusHttp
  }
}
