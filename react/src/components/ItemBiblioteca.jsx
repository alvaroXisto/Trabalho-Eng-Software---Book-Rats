import { useState } from 'react'
import CapaLivro from './CapaLivro.jsx'
import ProgressoLeitura from './ProgressoLeitura.jsx'
import { formatarData } from '../utils/formato.js'

const STATUS = [
  { valor: 'quero_ler', rotulo: 'Quero ler' },
  { valor: 'lendo', rotulo: 'Lendo' },
  { valor: 'lido', rotulo: 'Lido' },
]

export default function ItemBiblioteca({
  item,
  onStatus,
  onRegistrar,
  onRemover,
  atualizando,
}) {
  const [abrirRegistro, setAbrirRegistro] = useState(false)
  const [paginas, setPaginas] = useState('')
  const [minutos, setMinutos] = useState('')
  const [mensagem, setMensagem] = useState(null)
  const [erro, setErro] = useState(null)

  async function registrar(event) {
    event.preventDefault()
    setErro(null)
    setMensagem(null)

    const quantidadePaginas = Number(paginas)

    if (!Number.isInteger(quantidadePaginas) || quantidadePaginas <= 0) {
      setErro('Informe uma quantidade de páginas maior que zero.')
      return
    }

    const quantidadeMinutos =
      minutos === '' ? 0 : Number(minutos)

    if (!Number.isInteger(quantidadeMinutos) || quantidadeMinutos < 0) {
      setErro('Os minutos devem ser um número maior ou igual a zero.')
      return
    }

    try {
      const resultado = await onRegistrar(item.id, {
        paginas: quantidadePaginas,
        minutos: quantidadeMinutos,
      })
      setMensagem(
        `Leitura registrada: +${resultado.sessao.paginas} páginas.`,
      )
      setPaginas('')
      setMinutos('')
      setAbrirRegistro(false)
    } catch (error) {
      setErro(error.message)
    }
  }

  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-charcoal/5">
      <div className="flex gap-4">
        <CapaLivro livro={item.livro} compacto className="h-32 w-24" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div>
            <h3 className="truncate text-base font-semibold text-charcoal">
              {item.livro.titulo}
            </h3>
            <p className="text-sm text-charcoal/70">{item.livro.autor}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={item.status}
              onChange={(event) => onStatus(item.id, event.target.value)}
              disabled={atualizando}
              className="rounded-full border border-charcoal/15 bg-white px-3 py-1 text-xs font-semibold text-charcoal outline-none focus:border-steel"
            >
              {STATUS.map((status) => (
                <option key={status.valor} value={status.valor}>
                  {status.rotulo}
                </option>
              ))}
            </select>
            <span className="text-xs text-charcoal/60">
              {item.paginaAtual}/{item.totalPaginas} páginas
            </span>
            {item.concluidoEm && (
              <span className="text-xs text-charcoal/60">
                concluído em {formatarData(item.concluidoEm)}
              </span>
            )}
          </div>

          <ProgressoLeitura valor={item.progresso} />
          <p className="text-xs font-medium text-charcoal/60">
            {item.progresso}% concluído
          </p>

          {mensagem && (
            <p className="text-xs font-medium text-green-800">{mensagem}</p>
          )}
          {erro && <p className="text-xs font-medium text-erro">{erro}</p>}

          <div className="mt-1 flex flex-wrap gap-2">
            {item.status !== 'lido' && (
              <button
                type="button"
                onClick={() => setAbrirRegistro((aberto) => !aberto)}
                className="rounded-full bg-steel px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-charcoal"
              >
                {abrirRegistro ? 'Cancelar' : 'Registrar leitura'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onRemover(item.id)}
              className="rounded-full border border-erro/30 px-4 py-1.5 text-xs font-semibold text-erro transition-colors hover:bg-red-50"
            >
              Remover
            </button>
          </div>

          {abrirRegistro && (
            <form onSubmit={registrar} className="mt-2 flex flex-wrap items-end gap-2">
              <label className="flex flex-col gap-1 text-xs font-medium text-charcoal">
                Páginas
                <input
                  type="number"
                  min="1"
                  max={item.totalPaginas - item.paginaAtual}
                  value={paginas}
                  onChange={(event) => setPaginas(event.target.value)}
                  className="w-24 rounded-md border border-charcoal/15 px-2 py-1 text-sm outline-none focus:border-steel"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-charcoal">
                Minutos
                <input
                  type="number"
                  min="0"
                  value={minutos}
                  onChange={(event) => setMinutos(event.target.value)}
                  className="w-24 rounded-md border border-charcoal/15 px-2 py-1 text-sm outline-none focus:border-steel"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-charcoal px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-steel"
              >
                Salvar
              </button>
            </form>
          )}
        </div>
      </div>
    </article>
  )
}
