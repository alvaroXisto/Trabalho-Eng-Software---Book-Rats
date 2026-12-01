/**
 * Repositório em memória das metas anuais de leitura.
 */
export class InMemoryMetasRepository {
  #metas = new Map()

  #chave(usuarioId, ano) {
    return `${usuarioId}:${ano}`
  }

  async buscar(usuarioId, ano) {
    return this.#metas.get(this.#chave(usuarioId, ano)) ?? null
  }

  async salvar(meta) {
    this.#metas.set(this.#chave(meta.usuarioId, meta.ano), meta)
    return meta
  }

  async limpar() {
    this.#metas.clear()
  }
}

export const metasRepository = new InMemoryMetasRepository()
