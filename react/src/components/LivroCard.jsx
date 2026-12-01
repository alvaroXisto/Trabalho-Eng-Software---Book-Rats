import { Link } from 'react-router-dom'
import CapaLivro from './CapaLivro.jsx'

export default function LivroCard({
  livro,
  adicionado,
  onAdicionar,
  carregando,
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-charcoal/5">
      <CapaLivro livro={livro} className="h-44 rounded-none shadow-none" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <h3 className="text-base font-semibold leading-tight text-charcoal">
            {livro.titulo}
          </h3>
          <p className="text-sm text-charcoal/70">{livro.autor}</p>
        </div>
        <p className="text-xs text-charcoal/60">
          {livro.genero} · {livro.ano} · {livro.paginas} páginas
        </p>
        <p className="line-clamp-2 text-sm text-charcoal/70">
          {livro.sinopse}
        </p>
        <div className="mt-auto pt-2">
          {adicionado ? (
            <Link
              to="/biblioteca"
              className="flex w-full items-center justify-center rounded-full bg-sage/70 px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-sage"
            >
              Na biblioteca
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onAdicionar(livro.id)}
              disabled={carregando}
              className="w-full rounded-full bg-steel px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60"
            >
              {carregando ? 'Adicionando...' : 'Adicionar à biblioteca'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
