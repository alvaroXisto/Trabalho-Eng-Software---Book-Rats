import { Link } from 'react-router-dom'
import fundoInicial from '../assets/livroopacoinicial.avif'

export default function Hero() {
  return (
    <section className="relative isolate flex flex-1 items-center bg-charcoal">
      <img
        src={fundoInicial}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-charcoal/80" />
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center">

        <h1 className="text-4xl font-bold tracking-tight text-sage sm:text-5xl">
          Transforme sua leitura em <span className="text-sky">hábito</span>
        </h1>

        <p className="mx-auto max-w-xl text-lg text-sage/85">
          Registre os livros que está lendo, acompanhe o progresso todos os dias, desafie os amigos e conquiste metas de leitura — sem perder o fio da história.
        </p>

        <Link
          to="/cadastro"
          className="mt-0 inline-block rounded-full bg-steel px-8 py-3 text-base font-semibold text-white shadow-lg shadow-steel/30 transition-colors hover:bg-sky hover:text-charcoal"
        >
          Criar conta 
        </Link>
        <p className="mt-4 rounded-2xl bg-charcoal px-6 py-4 text-sm text-sage ring-1 ring-sage/20">
          No Brasil, a média é de apenas{' '}
          <strong className="text-sky">3,96 livros por ano</strong> por
          pessoa. Vamos mudar isso juntos.
        </p>
      </div>
    </section>
  )
}