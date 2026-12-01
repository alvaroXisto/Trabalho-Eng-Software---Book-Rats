import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import ProgressoLeitura from '../components/ProgressoLeitura.jsx'
import CapaLivro from '../components/CapaLivro.jsx'
import Alerta from '../components/Alerta.jsx'
import { obterSessao } from '../services/sessionService.js'
import { listarBiblioteca, obterEstatisticas } from '../services/bibliotecaService.js'
import { obterMeta } from '../services/metasService.js'
import { listarFeed } from '../services/feedService.js'
import { tempoRelativo } from '../utils/formato.js'

function CartaoEstatistica({ rotulo, valor, detalhe }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-charcoal/5">
      <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
        {rotulo}
      </p>
      <p className="mt-1 text-2xl font-bold text-charcoal">{valor}</p>
      {detalhe && <p className="text-xs text-charcoal/60">{detalhe}</p>}
    </div>
  )
}

export default function Inicio() {
  const usuario = obterSessao()
  const usuarioId = usuario?.id
  const [estatisticas, setEstatisticas] = useState(null)
  const [biblioteca, setBiblioteca] = useState([])
  const [meta, setMeta] = useState(null)
  const [feed, setFeed] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    let ativo = true

    async function carregar() {
      setCarregando(true)
      setErro(null)

      try {
        const [dadosEstatisticas, dadosBiblioteca, dadosMeta, dadosFeed] =
          await Promise.all([
            obterEstatisticas(usuarioId),
            listarBiblioteca(usuarioId),
            obterMeta(usuarioId),
            listarFeed(usuarioId),
          ])

        if (ativo) {
          setEstatisticas(dadosEstatisticas)
          setBiblioteca(dadosBiblioteca)
          setMeta(dadosMeta)
          setFeed(dadosFeed)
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
  }, [usuarioId])

  const lendo = biblioteca.filter((item) => item.status === 'lendo')
  const paginas = estatisticas?.paginasLidas ?? 0
  const minutos = estatisticas?.minutosLidos ?? 0

  return (
    <div>
      <PageHeader
        titulo={`Olá, ${usuario?.nome || 'leitor'}!`}
        descricao="Este é o seu painel de leitura. Continue de onde parou ou descubra um novo livro."
      >
        <Link
          to="/explorar"
          className="rounded-full bg-steel px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-charcoal"
        >
          Explorar catálogo
        </Link>
      </PageHeader>

      {erro && <Alerta>{erro}</Alerta>}

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <CartaoEstatistica
          rotulo="Livros lidos"
          valor={estatisticas?.lidos ?? 0}
          detalhe={`${estatisticas?.totalLivros ?? 0} na biblioteca`}
        />
        <CartaoEstatistica
          rotulo="Páginas lidas"
          valor={paginas}
          detalhe={`${minutos} minutos registrados`}
        />
        <CartaoEstatistica
          rotulo="Lendo agora"
          valor={lendo.length}
          detalhe={
            estatisticas?.queroLer
              ? `${estatisticas.queroLer} na fila`
              : 'Nenhum livro na fila'
          }
        />
        <CartaoEstatistica
          rotulo="Meta anual"
          valor={meta?.metaDefinida ? `${meta.progresso}%` : '—'}
          detalhe={
            meta?.metaDefinida
              ? `${meta.livrosLidos}/${meta.quantidadeLivros} livros`
              : 'Defina sua meta'
          }
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-charcoal">
              Continuar lendo
            </h2>
            <Link
              to="/biblioteca"
              className="text-sm font-semibold text-steel hover:text-charcoal"
            >
              Ver biblioteca
            </Link>
          </div>

          {lendo.length === 0 ? (
            <p className="text-sm text-charcoal/70">
              Você ainda não iniciou nenhum livro.{' '}
              <Link to="/explorar" className="font-semibold text-steel">
                Encontre um para começar.
              </Link>
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {lendo.slice(0, 3).map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <CapaLivro livro={item.livro} compacto className="h-16 w-12" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-charcoal">
                      {item.livro.titulo}
                    </p>
                    <p className="mb-1 text-xs text-charcoal/60">
                      {item.paginaAtual}/{item.totalPaginas} páginas
                    </p>
                    <ProgressoLeitura valor={item.progresso} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-charcoal/5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-charcoal">
              Últimas do feed
            </h2>
            <Link
              to="/feed"
              className="text-sm font-semibold text-steel hover:text-charcoal"
            >
              Ver feed
            </Link>
          </div>

          {feed.length === 0 ? (
            <p className="text-sm text-charcoal/70">
              Nenhuma publicação ainda. Compartilhe sua leitura no feed.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {feed.slice(0, 3).map((post) => (
                <li key={post.id} className="rounded-xl bg-sage/40 p-3">
                  <p className="text-xs font-semibold text-charcoal">
                    {post.autor?.nome} · {tempoRelativo(post.criadoEm)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-charcoal/80">
                    {post.texto}
                  </p>
                  <p className="mt-1 text-xs text-charcoal/60">
                    {post.livro.titulo}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-6 rounded-2xl bg-charcoal p-5 text-sage shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-sky">
              Sua meta de leitura
            </h2>
            <p className="text-sm text-sage/80">
              {meta?.metaDefinida
                ? `${meta.livrosLidos} de ${meta.quantidadeLivros} livros em ${meta.ano}.`
                : 'Defina uma meta anual para acompanhar seu progresso.'}
            </p>
          </div>
          <Link
            to="/metas"
            className="rounded-full bg-sky px-5 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-sage"
          >
            {meta?.metaDefinida ? 'Ajustar meta' : 'Criar meta'}
          </Link>
        </div>
        {meta?.metaDefinida && (
          <div className="mt-3">
            <ProgressoLeitura valor={meta.progresso} className="bg-sage/20" />
          </div>
        )}
      </section>

      {carregando && (
        <p className="mt-4 text-sm text-charcoal/60">Carregando painel...</p>
      )}
    </div>
  )
}
