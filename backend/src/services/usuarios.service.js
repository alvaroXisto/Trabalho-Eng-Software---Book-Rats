import { AppError } from '../domain/AppError.js'
import { Usuario } from '../domain/Usuario.js'

const usuarios = []
let proximoId = 1

/**
 * Caso de uso: cadastrar usuário (HU-01).
 * Cria a entidade a partir dos dados de entrada e garante a unicidade do e-mail.
 */
export async function criarUsuario(dados) {
  const usuario = Usuario.criar(dados)

  const jaCadastrado = usuarios.some((u) => u.email === usuario.email)

  if (jaCadastrado) {
    throw new AppError(
      'EMAIL_JA_CADASTRADO',
      'Já existe um usuário com o e-mail informado.',
      409,
    )
  }

  usuario.id = proximoId
  proximoId += 1
  usuarios.push(usuario)

  return { status: usuario.status }
}
