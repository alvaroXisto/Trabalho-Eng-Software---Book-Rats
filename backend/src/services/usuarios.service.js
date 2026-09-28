const usuarios = []

export async function criarUsuario({ nome, sobrenome, email }) {
  const emailNormalizado = email.trim().toLowerCase()
  const jaCadastrado = usuarios.some(
    (u) => u.email.toLowerCase() === emailNormalizado,
  )

  if (jaCadastrado) {
    const erro = new Error('Já existe um usuário com o e-mail informado.')
    erro.code = 'EMAIL_JA_CADASTRADO'
    throw erro
  }

  const usuario = {
    id: usuarios.length + 1,
    nome: nome.trim(),
    sobrenome: sobrenome.trim(),
    email: emailNormalizado,
    status: 'nao_validado',
  }

  usuarios.push(usuario)
  return { status: usuario.status }
}