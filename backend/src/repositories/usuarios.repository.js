/**
 * Contrato de repositório de usuários (issue #27 / BR-13).
 * O serviço depende apenas desta interface, permitindo trocar a implementação
 * em memória por um banco de dados sem alterar regras de negócio.
 *
 * @typedef {import('../domain/Usuario.js').Usuario} Usuario
 */
export class UsuariosRepository {
  /** @param {string} _email */
  async buscarPorEmail(_email) {
    throw new Error('Método buscarPorEmail não implementado.')
  }

  /** @param {number} _id */
  async buscarPorId(_id) {
    throw new Error('Método buscarPorId não implementado.')
  }

  /** @param {Usuario} _usuario */
  async salvar(_usuario) {
    throw new Error('Método salvar não implementado.')
  }

  async listar() {
    throw new Error('Método listar não implementado.')
  }
}

/**
 * Implementação em memória usada no MVP. Mantém o mesmo contrato do
 * repositório definitivo (issue #48 / BR-36, previsto para o backlog futuro).
 */
export class InMemoryUsuariosRepository extends UsuariosRepository {
  #usuarios = []
  #proximoId = 1

  async buscarPorEmail(email) {
    const emailNormalizado = String(email).trim().toLowerCase()
    return (
      this.#usuarios.find(
        (usuario) => usuario.email === emailNormalizado,
      ) ?? null
    )
  }

  async buscarPorId(id) {
    return this.#usuarios.find((usuario) => usuario.id === id) ?? null
  }

  async salvar(usuario) {
    if (usuario.id === null || usuario.id === undefined) {
      usuario.id = this.#proximoId
      this.#proximoId += 1
    }

    this.#usuarios.push(usuario)
    return usuario
  }

  async listar() {
    return [...this.#usuarios]
  }

  /**
   * Apoia testes automatizados: zera o estado entre cenários.
   */
  async limpar() {
    this.#usuarios = []
    this.#proximoId = 1
  }
}

export const usuariosRepository = new InMemoryUsuariosRepository()
