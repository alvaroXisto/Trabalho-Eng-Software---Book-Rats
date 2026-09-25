import { criarUsuario } from '../services/usuarios.service.js'

export async function cadastrarUsuario(req, res) {
  const { nome, sobrenome, email } = req.body ?? {}

  if (!nome || !sobrenome || !email) {
    return res.status(400).json({
      code: 'DADOS_INCOMPLETOS',
      message: 'Nome, sobrenome e e-mail são obrigatórios.',
    })
  }

  try {
    const usuario = await criarUsuario({ nome, sobrenome, email })
    return res.status(201).json(usuario)
  } catch (err) {
    if (err.code === 'EMAIL_JA_CADASTRADO') {
      return res.status(409).json({
        code: err.code,
        message: err.message,
      })
    }
    return res.status(500).json({
      code: 'ERRO_INTERNO',
      message: 'Erro inesperado ao processar a requisição.',
    })
  }
}