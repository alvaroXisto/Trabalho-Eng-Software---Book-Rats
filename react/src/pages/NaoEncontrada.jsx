import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'

export default function NaoEncontrada() {
  return (
    <div className="flex min-h-svh flex-col bg-sage">
      <Header />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-6xl font-bold text-steel">404</p>
        <h1 className="text-2xl font-bold text-charcoal">
          Página não encontrada
        </h1>
        <p className="text-sm text-charcoal/70">
          O endereço informado não existe ou foi movido.
        </p>
        <Link
          to="/"
          className="rounded-full bg-steel px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-charcoal"
        >
          Voltar para o início
        </Link>
      </main>
    </div>
  )
}
