import { requisitar } from './api.js'

export function listarBiblioteca(usuarioId) {
  return requisitar(`/usuarios/${usuarioId}/biblioteca`)
}

export function adicionarLivro(usuarioId, livroId, status = 'quero_ler') {
  return requisitar(`/usuarios/${usuarioId}/biblioteca`, {
    method: 'POST',
    body: JSON.stringify({ livroId, status }),
  })
}

export function atualizarItem(usuarioId, itemId, dados) {
  return requisitar(`/usuarios/${usuarioId}/biblioteca/${itemId}`, {
    method: 'PATCH',
    body: JSON.stringify(dados),
  })
}

export function removerItem(usuarioId, itemId) {
  return requisitar(`/usuarios/${usuarioId}/biblioteca/${itemId}`, {
    method: 'DELETE',
  })
}

export function registrarLeitura(usuarioId, itemId, dados) {
  return requisitar(`/usuarios/${usuarioId}/biblioteca/${itemId}/leituras`, {
    method: 'POST',
    body: JSON.stringify(dados),
  })
}

export function obterEstatisticas(usuarioId) {
  return requisitar(`/usuarios/${usuarioId}/estatisticas`)
}
