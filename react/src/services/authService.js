const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
).replace(/\/+$/, '')

const TIMEOUT_MS = 10000

function criarErro(code, message, status) {
  const erro = new Error(message)
  erro.code = code
  erro.status = status
  return erro
}

async function requisitar(caminho, opcoes = {}) {
  const controlador = new AbortController()
  const timeout = setTimeout(() => controlador.abort(), TIMEOUT_MS)

  let resposta

  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      headers: { 'Content-Type': 'application/json' },
      signal: controlador.signal,
      ...opcoes,
    })
  } catch {
    throw criarErro(
      'ERRO_DE_REDE',
      'Não foi possível conectar à API. Verifique se o backend está em execução.',
    )
  } finally {
    clearTimeout(timeout)
  }

  const corpo = await resposta.json().catch(() => ({}))

  if (!resposta.ok) {
    throw criarErro(
      corpo.code || 'ERRO_API',
      corpo.message || 'Não foi possível concluir a operação.',
      resposta.status,
    )
  }

  return corpo
}

/**
 * Cadastra um usuário (HU-01 / RF-01) na API do BookRats.
 * Substitui o mock em localStorage pela integração real (issue #28 / BR-15).
 */
export function cadastrarUsuario({ nome, sobrenome, email, senha, confirmarSenha }) {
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
