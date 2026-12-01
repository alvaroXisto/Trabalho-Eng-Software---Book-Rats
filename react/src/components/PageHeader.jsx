export default function PageHeader({ titulo, descricao, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-charcoal md:text-3xl">
          {titulo}
        </h1>
        {descricao && (
          <p className="mt-1 max-w-2xl text-sm text-charcoal/70 md:text-base">
            {descricao}
          </p>
        )}
      </div>
      {children}
    </div>
  )
}
