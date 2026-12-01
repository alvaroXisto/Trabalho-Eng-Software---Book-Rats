import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Alerta from '../components/Alerta.jsx'
import { encerrarSessao, obterSessao } from '../services/sessionService.js'
import { obterEstatisticas } from '../services/bibliotecaService.js'
import { formatarData } from '../utils/formato.js'

export default function Perfil() {
  const navigate = useNavigate()
  const usuario = obterSessao()
  const usuarioId = usuario?.id
  const [estatisticas, setEstatisticas] = useState(null)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    let ativo = true

    obterEstatisticas(usuarioId)
      .then((dados) => {
        if (ativo) {
          setEstatisticas(dados)
        }
      })
      .catch((error) => {
        if (ativo) {
          setErro(error.message)
        }
      })

    return () => {
      ativo = false
    }
  }, [usuarioId])

  function sair() {
    encerrarSessao()
    navigate('/')
  }

  const iniciais = `${usuario?.nome?.[0] ?? ''}${usuario?.sobrenome?.[0] ?? ''}`

  return (
    <div>
      <PageHeader
        titulo="Meu perfil"
        descricao="Seus dados de conta e um resumo da sua jornada de leitura."
      />

      {erro && (
        <div className="mb-4">
          <Alerta>{erro}</Alerta>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5 lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-charcoal text-2xl font-bold text-sage">
              {iniciais || '?'}
            </div>
            <h2 className="mt-3 text-lg font-semibold text-charcoal">
              {usuario?.nome} {usuario?.sobrenome}
            </h2>
            <p className="text-sm text-charcoal/70">{usuario?.email}</p>
            <span className="mt-2 rounded-full bg-sage px-3 py-1 text-xs font-semibold text-charcoal">
              {usuario?.status === 'nao_validado'
                ? 'E-mail não validado'
                : usuario?.status}
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <Link
              to="/metas"
              className="rounded-full bg-steel px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-charcoal"
            >
              Ver minhas metas
            </Link>
            <button
              type="button"
              onClick={sair}
              className="rounded-full border border-erro/30 px-4 py-2 text-sm font-semibold text-erro transition-colors hover:bg-red-50"
            >
              Sair da conta
            </button>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5 lg:col-span-2">
          <h2 className="text-lg font-semibold text-charcoal">
            Resumo da leitura
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-sage/50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                Na biblioteca
              </p>
              <p className="text-2xl font-bold text-charcoal">
                {estatisticas?.totalLivros ?? 0}
              </p>
            </div>
            <div className="rounded-xl bg-sage/50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                Lendo
              </p>
              <p className="text-2xl font-bold text-charcoal">
                {estatisticas?.lendo ?? 0}
              </p>
            </div>
            <div className="rounded-xl bg-sage/50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                Lidos
              </p>
              <p className="text-2xl font-bold text-charcoal">
                {estatisticas?.lidos ?? 0}
              </p>
            </div>
            <div className="rounded-xl bg-sage/50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                Páginas
              </p>
              <p className="text-2xl font-bold text-charcoal">
                {estatisticas?.paginasLidas ?? 0}
              </p>
            </div>
            <div className="rounded-xl bg-sage/50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                Minutos
              </p>
              <p className="text-2xl font-bold text-charcoal">
                {estatisticas?.minutosLidos ?? 0}
              </p>
            </div>
            <div className="rounded-xl bg-sage/50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                Sessões
              </p>
              <p className="text-2xl font-bold text-charcoal">
                {estatisticas?.sessoes ?? 0}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs text-charcoal/50">
            Última leitura:{' '}
            {estatisticas?.ultimaLeituraEm
              ? formatarData(estatisticas.ultimaLeituraEm)
              : 'nenhuma registrada'}
            . Sessão de interface sem token, conforme limitação do MVP.
          </p>
        </section>
      </div>
    </div>
  )
}
