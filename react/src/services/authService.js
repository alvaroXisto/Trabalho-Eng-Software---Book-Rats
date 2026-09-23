const STORAGE_KEY = 'bookrats:mockUsers'
const ARTIFICIAL_DELAY_MS = 500

function readUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeUsers(users) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
  } catch {
    // localStorage indisponível (ex.: modo privado) — segue sem persistir
  }
}

/**
 * Simula a API de cadastro de usuário (HU-01) enquanto o backend não existe.
 * Substituir por uma chamada real (fetch/axios) quando a API estiver disponível;
 * a assinatura (parâmetros e formato da resposta/erro) deve se manter compatível.
 */
export function cadastrarUsuario({ nome, sobrenome, email }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = readUsers()
      const emailJaCadastrado = users.some(
        (user) => user.email.toLowerCase() === email.toLowerCase(),
      )

      if (emailJaCadastrado) {
        reject({
          code: 'EMAIL_JA_CADASTRADO',
          message: 'Já existe um usuário com o e-mail informado.',
        })
        return
      }

      users.push({ nome, sobrenome, email, status: 'nao_validado' })
      writeUsers(users)
      resolve({ status: 'nao_validado' })
    }, ARTIFICIAL_DELAY_MS)
  })
}
