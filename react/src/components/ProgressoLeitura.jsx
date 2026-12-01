export default function ProgressoLeitura({ valor = 0, className = '' }) {
  const percentual = Math.min(100, Math.max(0, Number(valor) || 0))

  return (
    <div
      className={`h-2 w-full overflow-hidden rounded-full bg-charcoal/10 ${className}`}
      role="progressbar"
      aria-valuenow={percentual}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-steel transition-all"
        style={{ width: `${percentual}%` }}
      />
    </div>
  )
}
