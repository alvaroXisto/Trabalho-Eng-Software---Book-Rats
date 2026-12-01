import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import EstadoVazio from '../components/EstadoVazio.jsx'
import Alerta from '../components/Alerta.jsx'
import { obterSessao } from '../services/sessionService.js'
import { listarBiblioteca } from '../services/bibliotecaService.js'
import {
  alternarCurtida,
  criarPost,
  listarFeed,
} from '../services/feedService.js'
import { tempoRelativo } from '../utils/formato.js'

export default function Feed() {
  const usuario = obterSessao()
  const usuarioId = usuario?.id
  const [posts, setPosts] = useState([])
  const [biblioteca, setBiblioteca] = useState([])
  const [livroId, setLivroId] = useState('')
  const [texto, setTexto] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [publicando, setPublicando] = useState(false)
  const [curtindoId, setCurtindoId] = useState(null)
  const [erro, setErro] = useState(null)
  const [mensagem, setMensagem] = useState(null)

  useEffect(() => {
    let ativo = true

    async function carregar() {
      setCarregando(true)
      setErro(null)

      try {
        const [dadosFeed, dadosBiblioteca] = await Promise.all([
          listarFeed(usuarioId),
          listarBiblioteca(usuarioId),
        ])

        if (ativo) {
          setPosts(dadosFeed)
          setBiblioteca(dadosBiblioteca)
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

  async function publicar(event) {
    event.preventDefault()
    setErro(null)
    setMensagem(null)

    if (!livroId) {
      setErro('Escolha um livro da sua biblioteca.')
      return
    }

    if (!texto.trim()) {
      setErro('Escreva um comentário para publicar.')
      return
    }

    setPublicando(true)

    try {
      const post = await criarPost(usuarioId, livroId, texto)
      setPosts((atuais) => [post, ...atuais])
      setTexto('')
      setLivroId('')
      setMensagem('Publicação criada!')
    } catch (error) {
      setErro(error.message)
    } finally {
      setPublicando(false)
    }
  }

  async function curtir(postId) {
    setCurtindoId(postId)

    try {
      const resultado = await alternarCurtida(postId, usuarioId)
      setPosts((atuais) =>
        atuais.map((post) =>
          post.id === postId
            ? {
                ...post,
                curtidas: resultado.curtidas,
                curtidoPorMim: resultado.curtidoPorMim,
              }
            : post,
        ),
      )
    } catch (error) {
      setErro(error.message)
    } finally {
      setCurtindoId(null)
    }
  }

  return (
    <div>
      <PageHeader
        titulo="Feed da comunidade"
        descricao="Compartilhe o que está lendo e acompanhe as leituras de outros leitores."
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

      <form
        onSubmit={publicar}
        className="mb-6 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-charcoal/5"
      >
        <h2 className="mb-2 text-lg font-semibold text-charcoal">
          Compartilhar leitura
        </h2>

        {biblioteca.length === 0 ? (
          <p className="text-sm text-charcoal/70">
            Adicione um livro à sua biblioteca para publicar no feed.{' '}
            <Link to="/explorar" className="font-semibold text-steel">
              Explorar catálogo
            </Link>
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            <select
              value={livroId}
              onChange={(event) => setLivroId(event.target.value)}
              className="rounded-lg border border-charcoal/15 bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-steel"
            >
              <option value="">Selecione um livro da sua biblioteca</option>
              {biblioteca.map((item) => (
                <option key={item.id} value={item.livroId}>
                  {item.livro.titulo} — {item.livro.autor}
                </option>
              ))}
            </select>
            <textarea
              value={texto}
              onChange={(event) => setTexto(event.target.value)}
              maxLength={280}
              rows={3}
              placeholder="O que você está achando da leitura?"
              className="resize-none rounded-lg border border-charcoal/15 bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-steel"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-charcoal/50">
                {texto.length}/280
              </span>
              <button
                type="submit"
                disabled={publicando}
                className="rounded-full bg-steel px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60"
              >
                {publicando ? 'Publicando...' : 'Publicar'}
              </button>
            </div>
          </div>
        )}
      </form>

      {carregando ? (
        <p className="text-sm text-charcoal/60">Carregando feed...</p>
      ) : posts.length === 0 ? (
        <EstadoVazio
          titulo="O feed está vazio"
          descricao="Seja o primeiro a compartilhar uma leitura com a comunidade."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-charcoal/5"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-charcoal text-sm font-bold text-sage">
                  {post.autor?.nome?.[0] || '?'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-charcoal">
                    {post.autor?.nome} {post.autor?.sobrenome}
                    <span className="ml-2 font-normal text-charcoal/50">
                      {tempoRelativo(post.criadoEm)}
                    </span>
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm text-charcoal/85">
                    {post.texto}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 rounded-full bg-sage/50 px-3 py-1">
                      <span
                        className="h-8 w-6 rounded shadow-sm"
                        style={{
                          background: `linear-gradient(135deg, ${post.livro.cor1}, ${post.livro.cor2})`,
                        }}
                      />
                      <span className="text-xs font-semibold text-charcoal">
                        {post.livro.titulo}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => curtir(post.id)}
                      disabled={curtindoId === post.id}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-60 ${
                        post.curtidoPorMim
                          ? 'bg-steel text-white'
                          : 'bg-charcoal/5 text-charcoal/70 hover:bg-charcoal/10'
                      }`}
                    >
                      {post.curtidoPorMim ? 'Curtido' : 'Curtir'} ·{' '}
                      {post.curtidas}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
