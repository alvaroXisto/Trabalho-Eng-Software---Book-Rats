import { Link } from 'react-router-dom'
import iconeHome from '../assets/home-icon.png'

export default function Header() {
  return (
    <header className="bg-charcoal">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-lg font-bold tracking-tight text-sage">
          <img
          src={iconeHome}
            alt="Book Rats"
            className="h-15 w-15"
          />
        </Link>
        <nav className="flex items-center gap-2">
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
        </nav>
      </div>
    </header>
  )
}
