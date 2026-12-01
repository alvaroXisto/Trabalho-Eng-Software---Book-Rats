/**
 * Popula a API local com uma conta e dados de demonstração.
 * Uso: com o backend em execução, rode `node scripts/seed-demo.mjs`.
 * O script é idempotente para os dados principais.
 */
const API = 'http://localhost:3000/api'

const demo = {
  nome: 'Demo',
  sobrenome: 'BookRats',
  email: 'demo.bookrats@exemplo.com',
  senha: 'Senha@123',
  confirmarSenha: 'Senha@123',
}

async function req(caminho, opcoes = {}) {
  const resposta = await fetch(`${API}${caminho}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes,
  })
  const corpo = await resposta.json().catch(() => ({}))
  return { status: resposta.status, corpo }
}

async function main() {
  let usuario = await req('/usuarios', {
    method: 'POST',
    body: JSON.stringify(demo),
  })

  if (usuario.status === 409) {
    usuario = await req('/usuarios/login', {
      method: 'POST',
      body: JSON.stringify({ email: demo.email, senha: demo.senha }),
    })
  }

  if (!usuario.corpo.id) {
    throw new Error(`Não foi possível obter o usuário demo: ${JSON.stringify(usuario)}`)
  }

  const usuarioId = usuario.corpo.id
  console.log(`Usuário demo: id=${usuarioId}, e-mail=${demo.email}`)

  for (const livroId of ['dom-casmurro', 'duna', '1984']) {
    const resultado = await req(`/usuarios/${usuarioId}/biblioteca`, {
      method: 'POST',
      body: JSON.stringify({ livroId }),
    })
    if (![201, 409].includes(resultado.status)) {
      throw new Error(`Falha ao adicionar ${livroId}: ${JSON.stringify(resultado)}`)
    }
  }

  const biblioteca = await req(`/usuarios/${usuarioId}/biblioteca`)
  const itens = biblioteca.corpo
  const dom = itens.find((item) => item.livroId === 'dom-casmurro')
  const duna = itens.find((item) => item.livroId === 'duna')
  const mil = itens.find((item) => item.livroId === '1984')

  if (dom && dom.paginaAtual === 0) {
    await req(`/usuarios/${usuarioId}/biblioteca/${dom.id}/leituras`, {
      method: 'POST',
      body: JSON.stringify({ paginas: 40, minutos: 30 }),
    })
  }

  if (duna && duna.status !== 'lido') {
    await req(`/usuarios/${usuarioId}/biblioteca/${duna.id}/leituras`, {
      method: 'POST',
      body: JSON.stringify({ paginas: duna.totalPaginas, minutos: 300 }),
    })
  }

  if (mil && mil.status !== 'lido') {
    await req(`/usuarios/${usuarioId}/biblioteca/${mil.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'lido' }),
    })
  }

  await req(`/usuarios/${usuarioId}/metas`, {
    method: 'PUT',
    body: JSON.stringify({ quantidadeLivros: 12 }),
  })

  const feed = await req(`/feed?usuarioId=${usuarioId}`)
  const texto = 'Começando Dom Casmurro hoje. Capitu já está dando o que falar!'
  const jaPublicado = feed.corpo.some(
    (post) => post.autor?.id === usuarioId && post.texto === texto,
  )

  if (!jaPublicado) {
    const post = await req('/feed', {
      method: 'POST',
      body: JSON.stringify({
        usuarioId,
        livroId: 'dom-casmurro',
        texto,
      }),
    })

    if (post.corpo.id) {
      await req(`/feed/${post.corpo.id}/curtidas`, {
        method: 'POST',
        body: JSON.stringify({ usuarioId }),
      })
    }
  }

  console.log('Dados de demonstração prontos.')
  console.log(`Acesse http://localhost:5173/login e use ${demo.email} / ${demo.senha}`)
}

main().catch((erro) => {
  console.error(erro)
  process.exitCode = 1
})
