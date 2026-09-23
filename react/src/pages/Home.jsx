import { Link } from 'react-router-dom'
import heroImg from '../assets/hero.png'

export default function Home() {
  return (
    <section className="mx-auto flex min-h-svh max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
      <img src={heroImg} width="170" height="179" alt="" />
      <div>
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">
          Book Rats
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Transforme o hábito de leitura em progresso visível: registre suas
          leituras e acompanhe sua constância.
        </p>
      </div>
      <Link
        to="/cadastro"
        className="rounded-md bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
      >
        Criar conta
      </Link>
    </section>
  )
}
