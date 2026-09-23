import { Link } from 'react-router-dom'
import iconeHome from '../assets/home-icon.png'

export default function Header() {
  return (
    <header className="bg-dark">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-lg font-bold tracking-tight text-cream">
          <img
          src={iconeHome}
            alt="Book Rats"
            className="h-15 w-15"
          />
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            to="/cadastro"
            className="px-4 py-2 text-lg font-bold text-cream transition-colors hover:text-flame"
          >
            Criar conta
          </Link>

          <Link
            to="/login"
            className="px-4 py-2 text-lg font-bold text-cream transition-colors hover:text-flame"
          >
            Entrar
          </Link>
        </nav>
      </div>
    </header>
  )
}
