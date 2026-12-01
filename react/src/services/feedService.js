import { requisitar } from './api.js'

export function listarFeed(usuarioId) {
  return requisitar(`/feed?usuarioId=${usuarioId}`)
}

export function criarPost(usuarioId, livroId, texto) {
  return requisitar('/feed', {
    method: 'POST',
    body: JSON.stringify({ usuarioId, livroId, texto }),
  })
}

export function alternarCurtida(postId, usuarioId) {
  return requisitar(`/feed/${postId}/curtidas`, {
    method: 'POST',
    body: JSON.stringify({ usuarioId }),
  })
}
