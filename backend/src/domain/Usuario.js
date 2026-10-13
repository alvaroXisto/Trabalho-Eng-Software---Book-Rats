import { AppError } from './AppError.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Entidade de domínio que representa um usuário do BookRats.
 * Concentra as regras de criação, normalização e validação dos dados,
 * mantendo a responsabilidade única (SRP) e a coesão do domínio.
 */
export class Usuario {
  constructor({ id = null, nome, sobrenome, email, status = 'nao_validado' }) {
    this.id = id
    this.nome = nome
    this.sobrenome = sobrenome
    this.email = email
    this.status = status
  }

  /**
   * Fábrica que valida e normaliza os dados de entrada antes de criar o usuário.
   * Lança AppError com código de negócio em caso de dados inválidos.
   */
  static criar({ nome, sobrenome, email } = {}) {
    const nomeLimpo = String(nome ?? '').trim()
    const sobrenomeLimpo = String(sobrenome ?? '').trim()
    const emailLimpo = String(email ?? '').trim().toLowerCase()

    if (!nomeLimpo || !sobrenomeLimpo || !emailLimpo) {
      throw new AppError(
        'DADOS_INCOMPLETOS',
        'Nome, sobrenome e e-mail são obrigatórios.',
        400,
      )
    }

    if (!EMAIL_REGEX.test(emailLimpo)) {
      throw new AppError(
        'EMAIL_INVALIDO',
        'O e-mail informado não é válido.',
        400,
      )
    }

    return new Usuario({
      nome: nomeLimpo,
      sobrenome: sobrenomeLimpo,
      email: emailLimpo,
    })
  }
}
