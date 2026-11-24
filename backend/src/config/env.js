import 'dotenv/config'

/**
 * Ponto único de acesso às variáveis de ambiente.
 * Evita que outras camadas dependam diretamente de `process.env`,
 * reduzindo o acoplamento com o ambiente de execução (issue #29 / BR-16).
 */
function normalizarOrigens(valor) {
  if (!valor) {
    return '*'
  }

  const origens = valor
    .split(',')
    .map((origem) => origem.trim())
    .filter(Boolean)

  return origens.length > 0 ? origens : '*'
}

export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: normalizarOrigens(process.env.CORS_ORIGIN),
}
