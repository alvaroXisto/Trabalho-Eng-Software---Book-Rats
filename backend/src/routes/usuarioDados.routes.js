import { Router } from 'express'
import {
  adicionarLivro,
  atualizarItem,
  definirMeta,
  listarBiblioteca,
  obterEstatisticas,
  obterMeta,
  registrarLeitura,
  removerItem,
} from '../controllers/usuarioDados.controller.js'

export const usuarioDadosRouter = Router({ mergeParams: true })

usuarioDadosRouter.get('/biblioteca', listarBiblioteca)
usuarioDadosRouter.post('/biblioteca', adicionarLivro)
usuarioDadosRouter.patch('/biblioteca/:itemId', atualizarItem)
usuarioDadosRouter.delete('/biblioteca/:itemId', removerItem)
usuarioDadosRouter.post('/biblioteca/:itemId/leituras', registrarLeitura)
usuarioDadosRouter.get('/estatisticas', obterEstatisticas)
usuarioDadosRouter.get('/metas', obterMeta)
usuarioDadosRouter.put('/metas', definirMeta)
