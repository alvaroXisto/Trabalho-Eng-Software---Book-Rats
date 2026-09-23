import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="flex flex-1 items-center bg-cream-light">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center">

        <h1 className="text-4xl font-bold tracking-tight text-dark sm:text-5xl">
          Transforme sua leitura em <span className="text-flame">hábito</span>
        </h1>

        <p className="mx-auto max-w-xl text-lg text-dark/70">
          Registre os livros que está lendo, acompanhe o progresso todos os dias, desafie os amigos e conquiste metas de leitura — sem perder o fio da história.
        </p>

        <Link
          to="/cadastro"
          className="mt-0 inline-block rounded-full bg-flame px-8 py-3 text-base font-semibold text-cream shadow-lg shadow-flame/30 transition-colors hover:bg-orange"
        >
          Criar conta 
        </Link>
        <p className="mt-4 rounded-2xl bg-dark px-6 py-4 text-sm text-cream">
          No Brasil, a média é de apenas{' '}
          <strong className="text-flame">3,96 livros por ano</strong> por
          pessoa. Vamos mudar isso juntos.
        </p>
      </div>
    </section>
  )
}