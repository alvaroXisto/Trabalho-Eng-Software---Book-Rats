import { Link } from 'react-router-dom'

export default function EstadoVazio({
  titulo,
  descricao,
  acaoPara,
  acaoRotulo,
  children,
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-charcoal/20 bg-white/60 px-6 py-12 text-center">
      <h2 className="text-lg font-semibold text-charcoal">{titulo}</h2>
      {descricao && (
        <p className="max-w-md text-sm text-charcoal/70">{descricao}</p>
      )}
      {acaoPara && acaoRotulo && (
        <Link
          to={acaoPara}
          className="mt-1 rounded-full bg-steel px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-charcoal"
        >
          {acaoRotulo}
        </Link>
      )}
      {children}
    </div>
  )
}
