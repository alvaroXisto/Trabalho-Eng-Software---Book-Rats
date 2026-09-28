import { Router } from 'express'
import { cadastrarUsuario } from '../controllers/usuarios.controller.js'

export const usuariosRouter = Router()

usuariosRouter.post('/', cadastrarUsuario)