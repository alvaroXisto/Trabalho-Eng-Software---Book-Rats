import { requisitar } from './api.js'

export function obterMeta(usuarioId, ano = new Date().getFullYear()) {
  return requisitar(`/usuarios/${usuarioId}/metas?ano=${ano}`)
}

export function definirMeta(usuarioId, quantidadeLivros, ano) {
  return requisitar(`/usuarios/${usuarioId}/metas`, {
    method: 'PUT',
    body: JSON.stringify({
      ano: ano ?? new Date().getFullYear(),
      quantidadeLivros,
    }),
  })
}
