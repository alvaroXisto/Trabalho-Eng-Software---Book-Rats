import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import ProgressoLeitura from '../components/ProgressoLeitura.jsx'
import Alerta from '../components/Alerta.jsx'
import { obterSessao } from '../services/sessionService.js'
import { definirMeta, obterMeta } from '../services/metasService.js'
import { obterEstatisticas } from '../services/bibliotecaService.js'

export default function Metas() {
  const usuario = obterSessao()
  const usuarioId = usuario?.id
  const ano = new Date().getFullYear()
  const [meta, setMeta] = useState(null)
  const [estatisticas, setEstatisticas] = useState(null)
  const [quantidade, setQuantidade] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState(null)
  const [mensagem, setMensagem] = useState(null)

  useEffect(() => {
    let ativo = true

    async function carregar() {
      setCarregando(true)
      setErro(null)

      try {
        const [dadosMeta, dadosEstatisticas] = await Promise.all([
          obterMeta(usuarioId, ano),
          obterEstatisticas(usuarioId),
        ])

        if (ativo) {
          setMeta(dadosMeta)
          setEstatisticas(dadosEstatisticas)
          setQuantidade(
            dadosMeta.metaDefinida ? String(dadosMeta.quantidadeLivros) : '',
          )
        }
      } catch (error) {
        if (ativo) {
          setErro(error.message)
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregar()

    return () => {
      ativo = false
    }
  }, [usuarioId, ano])

  async function salvar(event) {
    event.preventDefault()
    setErro(null)
    setMensagem(null)

    const valor = Number(quantidade)

    if (!Number.isInteger(valor) || valor <= 0 || valor > 1000) {
      setErro('A meta deve ser um número inteiro entre 1 e 1000.')
      return
    }

    setSalvando(true)

    try {
      const atualizada = await definirMeta(usuarioId, valor, ano)
      setMeta(atualizada)
      setMensagem('Meta atualizada com sucesso.')
    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div>
      <PageHeader
        titulo="Metas de leitura"
        descricao="Defina quantos livros você quer ler neste ano e acompanhe o progresso."
      />

      {mensagem && (
        <div className="mb-4">
          <Alerta tipo="sucesso">{mensagem}</Alerta>
        </div>
      )}
      {erro && (
        <div className="mb-4">
          <Alerta>{erro}</Alerta>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5">
          <h2 className="text-lg font-semibold text-charcoal">
            Meta de {ano}
          </h2>

          {carregando ? (
            <p className="mt-2 text-sm text-charcoal/60">Carregando meta...</p>
          ) : (
            <>
              <p className="mt-1 text-sm text-charcoal/70">
                {meta?.metaDefinida
                  ? `${meta.livrosLidos} de ${meta.quantidadeLivros} livros concluídos.`
                  : 'Você ainda não definiu uma meta para este ano.'}
              </p>

              <div className="mt-4">
                <div className="mb-1 flex items-end justify-between">
                  <span className="text-3xl font-bold text-charcoal">
                    {meta?.progresso ?? 0}%
                  </span>
                  <span className="text-sm text-charcoal/60">
                    {meta?.restantes ?? 0} restantes
                  </span>
                </div>
                <ProgressoLeitura valor={meta?.progresso ?? 0} />
              </div>
            </>
          )}

          <form onSubmit={salvar} className="mt-5 flex flex-wrap items-end gap-2">
            <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
              Livros no ano
              <input
                type="number"
                min="1"
                max="1000"
                value={quantidade}
                onChange={(event) => setQuantidade(event.target.value)}
                placeholder="Ex.: 12"
                className="w-32 rounded-lg border border-charcoal/15 bg-white px-3 py-2 text-sm outline-none focus:border-steel"
              />
            </label>
            <button
              type="submit"
              disabled={salvando}
              className="rounded-full bg-steel px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60"
            >
              {salvando ? 'Salvando...' : 'Salvar meta'}
            </button>
          </form>
        </section>

        <section className="rounded-2xl bg-charcoal p-5 text-sage shadow-sm">
          <h2 className="text-lg font-semibold text-sky">Seus números</h2>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-xs uppercase tracking-wide text-sage/60">
                Livros lidos
              </dt>
              <dd className="text-2xl font-bold">
                {estatisticas?.lidos ?? 0}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-sage/60">
                Páginas lidas
              </dt>
              <dd className="text-2xl font-bold">
                {estatisticas?.paginasLidas ?? 0}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-sage/60">
                Minutos lidos
              </dt>
              <dd className="text-2xl font-bold">
                {estatisticas?.minutosLidos ?? 0}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-sage/60">
                Sessões
              </dt>
              <dd className="text-2xl font-bold">
                {estatisticas?.sessoes ?? 0}
              </dd>
            </div>
          </dl>

          {estatisticas?.generosLidos?.length > 0 && (
            <div className="mt-5">
              <h3 className="text-xs uppercase tracking-wide text-sage/60">
                Gêneros concluídos
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {estatisticas.generosLidos.map((genero) => (
                  <li
                    key={genero.genero}
                    className="rounded-full bg-sage/10 px-3 py-1 text-xs font-semibold text-sage"
                  >
                    {genero.genero} ({genero.quantidade})
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
