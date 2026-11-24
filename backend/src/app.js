import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import { healthRouter } from './routes/health.routes.js'
import { usuariosRouter } from './routes/usuarios.routes.js'
import { errorHandler } from './middlewares/errorHandler.js'

export const app = express()

app.use(cors({ origin: env.corsOrigin }))
app.use(express.json())

app.use('/api/health', healthRouter)
app.use('/api/usuarios', usuariosRouter)

app.use((_req, res) => {
  res.status(404).json({
    code: 'ROTA_NAO_ENCONTRADA',
    message: 'Rota não encontrada.',
  })
})

app.use(errorHandler)
