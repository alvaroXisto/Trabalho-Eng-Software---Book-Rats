import { ErroDeDominio } from '../domain/ErroDeDominio.js'
import { usuariosRepository as repositorioPadrao } from '../repositories/usuarios.repository.js'

/**
 * Valida o identificador recebido pela rota e garante que o usuário exista.
 * Centraliza a checagem usada por biblioteca, metas e feed.
 */
export async function exigirUsuario(
  usuarioId,
  repositorio = repositorioPadrao,
) {
  const id = Number(usuarioId)

  if (!Number.isInteger(id) || id <= 0) {
    throw new ErroDeDominio(
      'USUARIO_INVALIDO',
      'O identificador do usuário é inválido.',
      400,
    )
  }

  const usuario = await repositorio.buscarPorId(id)

  if (!usuario) {
    throw new ErroDeDominio(
      'USUARIO_NAO_ENCONTRADO',
      'Usuário não encontrado.',
      404,
    )
  }

  return usuario
}
