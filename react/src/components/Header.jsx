import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import iconeHome from '../assets/home-icon.png'
import { encerrarSessao, obterSessao } from '../services/sessionService.js'

const LINKS = [
  { para: '/inicio', rotulo: 'Início' },
  { para: '/explorar', rotulo: 'Explorar' },
  { para: '/biblioteca', rotulo: 'Biblioteca' },
  { para: '/feed', rotulo: 'Feed' },
  { para: '/metas', rotulo: 'Metas' },
]

function classeLink({ isActive }) {
  return `rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
    isActive
      ? 'bg-sage/15 text-sky'
      : 'text-sage hover:bg-sage/10 hover:text-sky'
  }`
}

export default function Header() {
  const navigate = useNavigate()
  const [sessao, setSessao] = useState(() => obterSessao())

  function sair() {
    encerrarSessao()
    setSessao(null)
    navigate('/')
  }

  return (
    <header className="bg-charcoal">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 md:px-6">
        <Link to={sessao ? '/inicio' : '/'} className="shrink-0">
          <img src={iconeHome} alt="Book Rats" className="h-12 w-12 md:h-14 md:w-14" />
        </Link>

        {sessao ? (
          <>
            <nav className="order-3 flex w-full flex-wrap items-center gap-1 md:order-2 md:w-auto">
              {LINKS.map((link) => (
                <NavLink key={link.para} to={link.para} className={classeLink}>
                  {link.rotulo}
                </NavLink>
              ))}
            </nav>
            <div className="order-2 flex items-center gap-1 md:order-3">
              <Link
                to="/perfil"
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-sage transition-colors hover:text-sky"
              >
                {sessao.nome}
              </Link>
              <button
                type="button"
                onClick={sair}
                className="rounded-full border border-sage/25 px-3 py-1.5 text-sm font-semibold text-sage transition-colors hover:border-sky hover:text-sky"
              >
                Sair
              </button>
            </div>
          </>
        ) : (
          <nav className="flex items-center gap-2">
            <Link
              to="/cadastro"
              className="px-3 py-2 text-base font-bold text-sage transition-colors hover:text-sky"
            >
              Criar conta
            </Link>
            <Link
              to="/login"
              className="rounded-full border border-sage/25 px-3 py-2 text-base font-bold text-sage transition-colors hover:border-sky hover:text-sky"
            >
              Entrar
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
