import { Navigate, Outlet } from 'react-router-dom'
import { obterSessao } from '../services/sessionService.js'

/**
 * Protege as rotas internas. A sessão é apenas de interface (sem token),
 * conforme limitação documentada do MVP.
 */
export default function RotaProtegida() {
  const sessao = obterSessao()

  if (!sessao) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
