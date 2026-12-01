import { ErroDeDominio } from '../domain/ErroDeDominio.js'
import { catalogoLivros } from '../data/livros.catalogo.js'

function normalizar(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function criarServicoLivros({ catalogo = catalogoLivros } = {}) {
  function listar({ q = '', genero = '' } = {}) {
    const termo = normalizar(q).trim()
    const generoNormalizado = normalizar(genero).trim()

    return catalogo.filter((livro) => {
      const combinaGenero =
        !generoNormalizado ||
        normalizar(livro.genero) === generoNormalizado

      if (!combinaGenero) {
        return false
      }

      if (!termo) {
        return true
      }

      const texto = normalizar(
        `${livro.titulo} ${livro.autor} ${livro.genero} ${livro.sinopse}`,
      )

      return texto.includes(termo)
    })
  }

  function buscarPorId(livroId) {
    const livro = catalogo.find((item) => item.id === livroId)

    if (!livro) {
      throw new ErroDeDominio(
        'LIVRO_NAO_ENCONTRADO',
        'Livro não encontrado no catálogo.',
        404,
      )
    }

    return livro
  }

  function listarGeneros() {
    return [...new Set(catalogo.map((livro) => livro.genero))].sort()
  }

  return { listar, buscarPorId, listarGeneros }
}

export const livrosService = criarServicoLivros()
