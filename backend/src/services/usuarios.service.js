import { ErroDeDominio } from '../domain/ErroDeDominio.js'
import { Usuario } from '../domain/Usuario.js'
import {
  validarCadastroUsuario,
  validarLoginUsuario,
} from '../domain/validators/usuario.validator.js'
import { usuariosRepository as repositorioPadrao } from '../repositories/usuarios.repository.js'
import { gerarHashSenha, verificarSenha } from '../security/senha.js'

/**
 * Fábrica do serviço de usuários.
 * Recebe o repositório por injeção de dependência (issue #27 / BR-13),
 * permitindo substituí-lo por um dublê de teste ou por um banco real.
 */
export function criarServicoUsuarios({
  repositorio = repositorioPadrao,
} = {}) {
  /**
   * Caso de uso: cadastrar usuário (HU-01 / RF-01).
   * Valida os dados, garante unicidade do e-mail, aplica hash na senha
   * e persiste a entidade. Não conhece HTTP (issue #26 / BR-12).
   */
  async function cadastrar(dados) {
    const { nome, sobrenome, email, senha } = validarCadastroUsuario(dados)

    const jaCadastrado = await repositorio.buscarPorEmail(email)

    if (jaCadastrado) {
      throw new ErroDeDominio(
        'EMAIL_JA_CADASTRADO',
        'Já existe um usuário com o e-mail informado.',
        409,
      )
    }

    const senhaHash = await gerarHashSenha(senha)
    const usuario = Usuario.criar({ nome, sobrenome, email, senhaHash })

    const salvo = await repositorio.salvar(usuario)

    return salvo.paraRespostaPublica()
  }

  /**
   * Caso de uso: autenticar usuário (HU-00 / RF-02).
   * Compara a senha informada com o hash armazenado.
   */
  async function autenticar(dados) {
    const { email, senha } = validarLoginUsuario(dados)
    const usuario = await repositorio.buscarPorEmail(email)
    const senhaValida =
      usuario !== null && (await verificarSenha(senha, usuario.senhaHash))

    if (!senhaValida) {
      throw new ErroDeDominio(
        'CREDENCIAIS_INVALIDAS',
        'E-mail ou senha inválidos.',
        401,
      )
    }

    return usuario.paraRespostaPublica()
  }

  async function listar() {
    const usuarios = await repositorio.listar()
    return usuarios.map((usuario) => usuario.paraRespostaPublica())
  }

  return { cadastrar, autenticar, listar }
}

export const usuariosService = criarServicoUsuarios()
