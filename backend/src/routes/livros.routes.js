import { Router } from 'express'
import { listarLivros } from '../controllers/livros.controller.js'

export const livrosRouter = Router()

livrosRouter.get('/', listarLivros)
