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

export async function requisitar(caminho, opcoes = {}) {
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

export { API_URL }
