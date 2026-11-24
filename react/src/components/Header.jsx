import { Link, useNavigate } from 'react-router-dom'
import iconeHome from '../assets/home-icon.png'
import { encerrarSessao, obterSessao } from '../services/sessionService.js'

export default function Header({ onSessaoAlterada }) {
  const navigate = useNavigate()
  const sessao = obterSessao()

  function sair() {
    encerrarSessao()
    onSessaoAlterada?.()
    navigate('/')
  }

  return (
    <header className="bg-charcoal">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-lg font-bold tracking-tight text-sage">
          <img src={iconeHome} alt="Book Rats" className="h-15 w-15" />
        </Link>
        <nav className="flex items-center gap-2">
          {sessao ? (
            <>
              <span className="px-4 py-2 text-sm font-semibold text-sky">
                Olá, {sessao.nome}
              </span>
              <button
                type="button"
                onClick={sair}
                className="px-4 py-2 text-lg font-bold text-sage transition-colors hover:text-sky"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link
                to="/cadastro"
                className="px-4 py-2 text-lg font-bold text-sage transition-colors hover:text-sky"
              >
                Criar conta
              </Link>

              <Link
                to="/login"
                className="px-4 py-2 text-lg font-bold text-sage transition-colors hover:text-sky"
              >
                Entrar
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
