export default function Alerta({ tipo = 'erro', children }) {
  const estilos =
    tipo === 'sucesso'
      ? 'border-green-800/20 bg-green-50 text-green-900'
      : 'border-erro/20 bg-red-50 text-erro'

  return (
    <p className={`rounded-lg border px-3 py-2 text-sm font-medium ${estilos}`}>
      {children}
    </p>
  )
}
