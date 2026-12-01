/**
 * Repositório em memória das postagens e curtidas do feed.
 */
export class InMemoryFeedRepository {
  #posts = []
  #proximoId = 1

  async listar() {
    return [...this.#posts].sort((a, b) =>
      b.criadoEm.localeCompare(a.criadoEm),
    )
  }

  async buscarPorId(id) {
    return this.#posts.find((post) => post.id === id) ?? null
  }

  async salvar(post) {
    if (post.id === null || post.id === undefined) {
      post.id = this.#proximoId
      this.#proximoId += 1
    }

    const indice = this.#posts.findIndex((existente) => existente.id === post.id)

    if (indice >= 0) {
      this.#posts[indice] = post
    } else {
      this.#posts.push(post)
    }

    return post
  }

  async alternarCurtida(postId, usuarioId) {
    const post = await this.buscarPorId(postId)

    if (!post) {
      return null
    }

    const curtidas = new Set(post.curtidas)

    if (curtidas.has(usuarioId)) {
      curtidas.delete(usuarioId)
    } else {
      curtidas.add(usuarioId)
    }

    post.curtidas = [...curtidas]
    return post
  }

  async limpar() {
    this.#posts = []
    this.#proximoId = 1
  }
}

export const feedRepository = new InMemoryFeedRepository()
