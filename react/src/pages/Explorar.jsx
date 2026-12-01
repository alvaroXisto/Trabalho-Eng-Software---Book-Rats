import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import LivroCard from '../components/LivroCard.jsx'
import EstadoVazio from '../components/EstadoVazio.jsx'
import Alerta from '../components/Alerta.jsx'
import { listarLivros } from '../services/livrosService.js'
import { adicionarLivro, listarBiblioteca } from '../services/bibliotecaService.js'
import { obterSessao } from '../services/sessionService.js'

export default function Explorar() {
  const usuario = obterSessao()
  const usuarioId = usuario?.id
  const [termo, setTermo] = useState('')
  const [livros, setLivros] = useState([])
  const [adicionados, setAdicionados] = useState(new Set())
  const [carregando, setCarregando] = useState(true)
  const [adicionandoId, setAdicionandoId] = useState(null)
  const [erro, setErro] = useState(null)
  const [mensagem, setMensagem] = useState(null)

  useEffect(() => {
    let ativo = true

    listarBiblioteca(usuarioId)
      .then((itens) => {
        if (ativo) {
          setAdicionados(new Set(itens.map((item) => item.livroId)))
        }
      })
      .catch(() => {})

    return () => {
      ativo = false
    }
  }, [usuarioId])

  useEffect(() => {
    let ativo = true
    const timer = setTimeout(
      async () => {
        setCarregando(true)
        setErro(null)

        try {
          const dados = await listarLivros(termo)
          if (ativo) {
            setLivros(dados)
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
      },
      termo ? 300 : 0,
    )

    return () => {
      ativo = false
      clearTimeout(timer)
    }
  }, [termo])

  async function adicionar(livroId) {
    setAdicionandoId(livroId)
    setErro(null)
    setMensagem(null)

    try {
      await adicionarLivro(usuarioId, livroId)
      setAdicionados((atuais) => new Set(atuais).add(livroId))
      setMensagem('Livro adicionado à sua biblioteca com status "Quero ler".')
    } catch (error) {
      if (error.code === 'LIVRO_JA_NA_BIBLIOTECA') {
        setAdicionados((atuais) => new Set(atuais).add(livroId))
        setMensagem('Este livro já estava na sua biblioteca.')
      } else {
        setErro(error.message)
      }
    } finally {
      setAdicionandoId(null)
    }
  }

  return (
    <div>
      <PageHeader
        titulo="Explorar livros"
        descricao="Busque por título, autor ou gênero e monte sua próxima lista de leitura."
      >
        <Link
          to="/biblioteca"
          className="rounded-full border border-charcoal/20 px-5 py-2 text-sm font-semibold text-charcoal transition-colors hover:border-steel hover:text-steel"
        >
          Minha biblioteca
        </Link>
      </PageHeader>

      <div className="mb-4">
        <label htmlFor="busca" className="sr-only">
          Buscar livros
        </label>
        <input
          id="busca"
          type="search"
          value={termo}
          onChange={(event) => setTermo(event.target.value)}
          placeholder="Busque por título, autor ou gênero..."
          className="w-full rounded-full border border-charcoal/15 bg-white px-5 py-3 text-sm text-charcoal shadow-sm outline-none transition-colors focus:border-steel"
        />
      </div>

      {mensagem && (
        <div className="mb-4">
          <Alerta tipo="sucesso">
            {mensagem}{' '}
            <Link to="/biblioteca" className="font-semibold underline">
              Ir para a biblioteca
            </Link>
          </Alerta>
        </div>
      )}
      {erro && (
        <div className="mb-4">
          <Alerta>{erro}</Alerta>
        </div>
      )}

      {carregando ? (
        <p className="text-sm text-charcoal/60">Carregando catálogo...</p>
      ) : livros.length === 0 ? (
        <EstadoVazio
          titulo="Nenhum livro encontrado"
          descricao={`Não encontramos resultados para "${termo}". Tente outro termo.`}
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {livros.map((livro) => (
            <LivroCard
              key={livro.id}
              livro={livro}
              adicionado={adicionados.has(livro.id)}
              onAdicionar={adicionar}
              carregando={adicionandoId === livro.id}
            />
          ))}
        </div>
      )}
    </div>
  )
}
