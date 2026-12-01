import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import { healthRouter } from './routes/health.routes.js'
import { usuariosRouter } from './routes/usuarios.routes.js'
import { livrosRouter } from './routes/livros.routes.js'
import { usuarioDadosRouter } from './routes/usuarioDados.routes.js'
import { feedRouter } from './routes/feed.routes.js'
import { errorHandler } from './middlewares/errorHandler.js'

export const app = express()

app.use(cors({ origin: env.corsOrigin }))
app.use(express.json())

app.use('/api/health', healthRouter)
app.use('/api/usuarios', usuariosRouter)
app.use('/api/usuarios/:usuarioId', usuarioDadosRouter)
app.use('/api/livros', livrosRouter)
app.use('/api/feed', feedRouter)

app.use((_req, res) => {
  res.status(404).json({
    code: 'ROTA_NAO_ENCONTRADA',
    message: 'Rota não encontrada.',
  })
})

app.use(errorHandler)
