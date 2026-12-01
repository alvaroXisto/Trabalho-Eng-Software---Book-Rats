import { ErroDeDominio } from '../domain/ErroDeDominio.js'
import { bibliotecaRepository } from '../repositories/biblioteca.repository.js'
import { metasRepository as repositorioPadrao } from '../repositories/metas.repository.js'
import { usuariosRepository } from '../repositories/usuarios.repository.js'
import { exigirUsuario } from './usuarios.helper.js'

const ANO_MINIMO = 2000
const ANO_MAXIMO = 2100
const META_MAXIMA = 1000

function validarAno(valor) {
  const ano = Number(valor)

  if (!Number.isInteger(ano) || ano < ANO_MINIMO || ano > ANO_MAXIMO) {
    throw new ErroDeDominio(
      'ANO_INVALIDO',
      `O ano deve estar entre ${ANO_MINIMO} e ${ANO_MAXIMO}.`,
      400,
    )
  }

  return ano
}

export function criarServicoMetas({
  repositorio = repositorioPadrao,
  biblioteca = bibliotecaRepository,
  usuarios = usuariosRepository,
} = {}) {
  async function obter(usuarioId, ano = new Date().getFullYear()) {
    await exigirUsuario(usuarioId, usuarios)
    const anoValidado = validarAno(ano)
    const meta = await repositorio.buscar(Number(usuarioId), anoValidado)
    const itens = await biblioteca.listarPorUsuario(Number(usuarioId))

    const livrosLidos = itens.filter(
      (item) =>
        item.status === 'lido' &&
        item.concluidoEm &&
        new Date(item.concluidoEm).getFullYear() === anoValidado,
    ).length

    const quantidadeLivros = meta?.quantidadeLivros ?? 0
    const progresso =
      quantidadeLivros > 0
        ? Math.min(100, Math.round((livrosLidos / quantidadeLivros) * 100))
        : 0

    return {
      ano: anoValidado,
      quantidadeLivros,
      livrosLidos,
      restantes: Math.max(0, quantidadeLivros - livrosLidos),
      progresso,
      metaDefinida: Boolean(meta),
    }
  }

  async function definir(usuarioId, dados) {
    await exigirUsuario(usuarioId, usuarios)

    if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
      throw new ErroDeDominio(
        'DADOS_INVALIDOS',
        'O corpo da requisição deve ser um objeto JSON.',
        400,
      )
    }

    const ano = validarAno(dados.ano ?? new Date().getFullYear())
    const quantidadeLivros = Number(dados.quantidadeLivros)

    if (
      !Number.isInteger(quantidadeLivros) ||
      quantidadeLivros <= 0 ||
      quantidadeLivros > META_MAXIMA
    ) {
      throw new ErroDeDominio(
        'META_INVALIDA',
        `A meta deve ser um número entre 1 e ${META_MAXIMA}.`,
        400,
      )
    }

    await repositorio.salvar({
      usuarioId: Number(usuarioId),
      ano,
      quantidadeLivros,
    })

    return obter(usuarioId, ano)
  }

  return { obter, definir }
}

export const metasService = criarServicoMetas()
