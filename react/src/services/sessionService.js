const CHAVE_SESSAO = 'bookrats:sessao'

/**
 * Sessão de interface do MVP.
 * Guarda apenas os dados públicos do usuário para exibir o estado logado.
 * Não substitui um mecanismo real de autenticação por token (trabalho futuro).
 */
export function salvarSessao(usuario) {
  try {
    sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(usuario))
  } catch {
    // sessionStorage indisponível — a aplicação segue sem persistir a sessão
  }
}

export function obterSessao() {
  try {
    const bruto = sessionStorage.getItem(CHAVE_SESSAO)
    return bruto ? JSON.parse(bruto) : null
  } catch {
    return null
  }
}

export function encerrarSessao() {
  try {
    sessionStorage.removeItem(CHAVE_SESSAO)
  } catch {
    // ignore
  }
}
