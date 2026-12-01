export default function CapaLivro({ livro, className = '', compacto = false }) {
  const cor1 = livro?.cor1 || '#3d3c3b'
  const cor2 = livro?.cor2 || '#487aa1'

  if (compacto) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-lg shadow-sm ${className}`}
        style={{ background: `linear-gradient(135deg, ${cor1}, ${cor2})` }}
        aria-label={livro?.titulo}
      >
        <div className="absolute inset-y-0 left-1.5 w-px bg-white/30" />
      </div>
    )
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-xl p-4 text-white shadow-md ${className}`}
      style={{ background: `linear-gradient(135deg, ${cor1}, ${cor2})` }}
    >
      <div className="absolute inset-y-0 left-2 w-px bg-white/30" />
      <span className="relative self-start rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide">
        {livro?.genero || 'Livro'}
      </span>
      <div className="relative">
        <p className="text-base font-bold leading-tight drop-shadow-sm">
          {livro?.titulo}
        </p>
        <p className="mt-1 text-xs text-white/85">{livro?.autor}</p>
      </div>
    </div>
  )
}
