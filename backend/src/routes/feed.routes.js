import { Router } from 'express'
import {
  criarPost,
  curtirPost,
  listarFeed,
} from '../controllers/feed.controller.js'

export const feedRouter = Router()

feedRouter.get('/', listarFeed)
feedRouter.post('/', criarPost)
feedRouter.post('/:postId/curtidas', curtirPost)
