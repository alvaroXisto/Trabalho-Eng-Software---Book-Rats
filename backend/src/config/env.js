import 'dotenv/config'

/**
 * Ponto único de acesso às variáveis de ambiente.
 * Evita que outras camadas dependam diretamente de `process.env`,
 * reduzindo o acoplamento com o ambiente de execução.
 */
export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
}
