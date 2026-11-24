/**
 * Entidade de domínio que representa um usuário do BookRats (issue #25 / BR-10).
 * A entidade não conhece HTTP e nunca expõe o hash da senha em respostas.
 */
export class Usuario {
  constructor({
    id = null,
    nome,
    sobrenome,
    email,
    senhaHash,
    status = 'nao_validado',
  }) {
    this.id = id
    this.nome = nome
    this.sobrenome = sobrenome
    this.email = email
    this.senhaHash = senhaHash
    this.status = status
  }

  static criar({ nome, sobrenome, email, senhaHash, status = 'nao_validado' }) {
    return new Usuario({ nome, sobrenome, email, senhaHash, status })
  }

  /**
   * Representação segura para trafegar na API (sem senhaHash).
   */
  paraRespostaPublica() {
    return {
      id: this.id,
      nome: this.nome,
      sobrenome: this.sobrenome,
      email: this.email,
      status: this.status,
    }
  }
}
