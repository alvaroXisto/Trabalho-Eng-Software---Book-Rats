import { ErroDeDominio } from '../ErroDeDominio.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CARACTERE_ESPECIAL_REGEX = /[!@#$%^&*(),.?":{}|<>_\-+=[\]/\\;'`~]/
const TAMANHO_MAXIMO_NOME = 50

function exigirTexto(valor, campo) {
  if (valor === undefined || valor === null) {
    throw new ErroDeDominio(
      'DADOS_INCOMPLETOS',
      'Nome, sobrenome, e-mail e senha são obrigatórios.',
      400,
    )
  }

  if (typeof valor !== 'string') {
    throw new ErroDeDominio(
      'DADOS_INVALIDOS',
      `O campo ${campo} deve ser um texto.`,
      400,
    )
  }

  const textoLimpo = valor.trim()

  if (!textoLimpo) {
    throw new ErroDeDominio(
      'DADOS_INCOMPLETOS',
      'Nome, sobrenome, e-mail e senha são obrigatórios.',
      400,
    )
  }

  return textoLimpo
}

function exigirSenha(valor, campo) {
  if (valor === undefined || valor === null || valor === '') {
    throw new ErroDeDominio(
      'DADOS_INCOMPLETOS',
      'Nome, sobrenome, e-mail e senha são obrigatórios.',
      400,
    )
  }

  if (typeof valor !== 'string') {
    throw new ErroDeDominio(
      'DADOS_INVALIDOS',
      `O campo ${campo} deve ser um texto.`,
      400,
    )
  }

  return valor
}

function validarNome(nomeLimpo, campo) {
  if (nomeLimpo.length > TAMANHO_MAXIMO_NOME) {
    throw new ErroDeDominio(
      'NOME_INVALIDO',
      `O campo ${campo} deve ter no máximo ${TAMANHO_MAXIMO_NOME} caracteres.`,
      400,
    )
  }
}

/**
 * Valida e normaliza os dados de cadastro de usuário (HU-01).
 * Aplica todas as regras de aceitação no backend, cobrindo os defeitos
 * DEF-01 a DEF-05 (issues #32 a #36).
 */
export function validarCadastroUsuario(dados) {
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
    throw new ErroDeDominio(
      'DADOS_INVALIDOS',
      'O corpo da requisição deve ser um objeto JSON.',
      400,
    )
  }

  const nome = exigirTexto(dados.nome, 'nome')
  const sobrenome = exigirTexto(dados.sobrenome, 'sobrenome')
  const email = exigirTexto(dados.email, 'e-mail').toLowerCase()
  const senha = exigirSenha(dados.senha, 'senha')
  const confirmarSenha = exigirSenha(dados.confirmarSenha, 'confirmarSenha')

  validarNome(nome, 'nome')
  validarNome(sobrenome, 'sobrenome')

  if (!EMAIL_REGEX.test(email)) {
    throw new ErroDeDominio(
      'EMAIL_INVALIDO',
      'O e-mail informado não é válido.',
      400,
    )
  }

  if (!CARACTERE_ESPECIAL_REGEX.test(senha)) {
    throw new ErroDeDominio(
      'SENHA_INVALIDA',
      'A senha deve conter pelo menos um caractere especial.',
      400,
    )
  }

  if (senha !== confirmarSenha) {
    throw new ErroDeDominio(
      'SENHA_NAO_CONFERE',
      'As senhas não coincidem.',
      400,
    )
  }

  return { nome, sobrenome, email, senha }
}

/**
 * Valida as credenciais de login (HU-00).
 */
export function validarLoginUsuario(dados) {
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
    throw new ErroDeDominio(
      'DADOS_INVALIDOS',
      'O corpo da requisição deve ser um objeto JSON.',
      400,
    )
  }

  const email = exigirTexto(dados.email, 'e-mail').toLowerCase()
  const senha = exigirSenha(dados.senha, 'senha')

  if (!EMAIL_REGEX.test(email)) {
    throw new ErroDeDominio(
      'EMAIL_INVALIDO',
      'O e-mail informado não é válido.',
      400,
    )
  }

  return { email, senha }
}
