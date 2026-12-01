/**
 * Repositório em memória da biblioteca pessoal e das sessões de leitura.
 * Mantém o mesmo contrato que um repositório de banco de dados poderia
 * implementar, sem acoplar os serviços ao armazenamento.
 */
export class InMemoryBibliotecaRepository {
  #itens = []
  #sessoes = []
  #proximoItemId = 1
  #proximaSessaoId = 1

  async listarPorUsuario(usuarioId) {
    return this.#itens
      .filter((item) => item.usuarioId === usuarioId)
      .sort((a, b) => b.atualizadoEm.localeCompare(a.atualizadoEm))
  }

  async buscarPorId(id) {
    return this.#itens.find((item) => item.id === id) ?? null
  }

  async buscarPorUsuarioELivro(usuarioId, livroId) {
    return (
      this.#itens.find(
        (item) => item.usuarioId === usuarioId && item.livroId === livroId,
      ) ?? null
    )
  }

  async salvar(item) {
    if (item.id === null || item.id === undefined) {
      item.id = this.#proximoItemId
      this.#proximoItemId += 1
      this.#itens.push(item)
      return item
    }

    const indice = this.#itens.findIndex((existente) => existente.id === item.id)

    if (indice >= 0) {
      this.#itens[indice] = item
    } else {
      this.#itens.push(item)
    }

    return item
  }

  async remover(id) {
    const indice = this.#itens.findIndex((item) => item.id === id)

    if (indice < 0) {
      return false
    }

    this.#itens.splice(indice, 1)
    this.#sessoes = this.#sessoes.filter((sessao) => sessao.itemId !== id)
    return true
  }

  async salvarSessao(sessao) {
    sessao.id = this.#proximaSessaoId
    this.#proximaSessaoId += 1
    this.#sessoes.push(sessao)
    return sessao
  }

  async listarSessoesPorUsuario(usuarioId) {
    return this.#sessoes
      .filter((sessao) => sessao.usuarioId === usuarioId)
      .sort((a, b) => b.criadoEm.localeCompare(a.criadoEm))
  }

  async listarSessoesPorItem(itemId) {
    return this.#sessoes
      .filter((sessao) => sessao.itemId === itemId)
      .sort((a, b) => b.criadoEm.localeCompare(a.criadoEm))
  }

  async limpar() {
    this.#itens = []
    this.#sessoes = []
    this.#proximoItemId = 1
    this.#proximaSessaoId = 1
  }
}

export const bibliotecaRepository = new InMemoryBibliotecaRepository()
