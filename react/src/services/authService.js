import { requisitar } from './api.js'

/**
 * Cadastra um usuário (HU-01 / RF-01).
 */
export function cadastrarUsuario({
  nome,
  sobrenome,
  email,
  senha,
  confirmarSenha,
}) {
  return requisitar('/usuarios', {
    method: 'POST',
    body: JSON.stringify({ nome, sobrenome, email, senha, confirmarSenha }),
  })
}

/**
 * Autentica um usuário (HU-00 / RF-02).
 */
export function autenticarUsuario({ email, senha }) {
  return requisitar('/usuarios/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha }),
  })
}
