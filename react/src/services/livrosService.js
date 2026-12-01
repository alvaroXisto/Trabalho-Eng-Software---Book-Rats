import { requisitar } from './api.js'

export function listarLivros(termo = '') {
  const busca = termo.trim()

  return requisitar(
    busca ? `/livros?q=${encodeURIComponent(busca)}` : '/livros',
  )
}
