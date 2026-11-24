import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const scrypt = promisify(scryptCallback)
const TAMANHO_CHAVE = 64
const ALGORITMO = 'scrypt'

/**
 * Gera o hash da senha com scrypt e salt aleatório (issue #32 / DEF-01).
 * Formato armazenado: `scrypt$<salt-hex>$<hash-hex>`.
 */
export async function gerarHashSenha(senha) {
  const salt = randomBytes(16).toString('hex')
  const hashDerivado = await scrypt(senha, salt, TAMANHO_CHAVE)

  return `${ALGORITMO}$${salt}$${hashDerivado.toString('hex')}`
}

/**
 * Verifica uma senha em texto puro contra o hash armazenado.
 * Usa comparação de tempo constante para evitar vazamento por timing.
 */
export async function verificarSenha(senha, hashArmazenado) {
  if (typeof hashArmazenado !== 'string') {
    return false
  }

  const [algoritmo, salt, hashHexadecimal] = hashArmazenado.split('$')

  if (algoritmo !== ALGORITMO || !salt || !hashHexadecimal) {
    return false
  }

  const hashEsperado = Buffer.from(hashHexadecimal, 'hex')

  if (hashEsperado.length === 0) {
    return false
  }

  const hashInformado = await scrypt(senha, salt, hashEsperado.length)

  return (
    hashEsperado.length === hashInformado.length &&
    timingSafeEqual(hashEsperado, hashInformado)
  )
}
