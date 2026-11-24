import { Router } from 'express'
import {
  autenticarUsuario,
  cadastrarUsuario,
} from '../controllers/usuarios.controller.js'

export const usuariosRouter = Router()

usuariosRouter.post('/', cadastrarUsuario)
usuariosRouter.post('/login', autenticarUsuario)
