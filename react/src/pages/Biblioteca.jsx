import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import ItemBiblioteca from '../components/ItemBiblioteca.jsx'
import EstadoVazio from '../components/EstadoVazio.jsx'
import Alerta from '../components/Alerta.jsx'
import { obterSessao } from '../services/sessionService.js'
import {
  atualizarItem,
  listarBiblioteca,
  registrarLeitura,
  removerItem,
} from '../services/bibliotecaService.js'

const FILTROS = [
  { valor: 'todos', rotulo: 'Todos' },
  { valor: 'quero_ler', rotulo: 'Quero ler' },
  { valor: 'lendo', rotulo: 'Lendo' },
  { valor: 'lido', rotulo: 'Lidos' },
]

export default function Biblioteca() {
  const usuario = obterSessao()
  const usuarioId = usuario?.id
  const [itens, setItens] = useState([])
  const [filtro, setFiltro] = useState('todos')
  const [carregando, setCarregando] = useState(true)
  const [atualizandoId, setAtualizandoId] = useState(null)
  const [erro, setErro] = useState(null)
  const [mensagem, setMensagem] = useState(null)

  useEffect(() => {
    let ativo = true

    async function carregar() {
      setCarregando(true)
      setErro(null)

      try {
        const dados = await listarBiblioteca(usuarioId)
        if (ativo) {
          setItens(dados)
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

  function substituirItem(atualizado) {
    setItens((atuais) =>
      atuais.map((item) => (item.id === atualizado.id ? atualizado : item)),
    )
  }

  async function alterarStatus(itemId, status) {
    setAtualizandoId(itemId)
    setErro(null)
    setMensagem(null)

    try {
      const atualizado = await atualizarItem(usuarioId, itemId, { status })
      substituirItem(atualizado)
      setMensagem('Status atualizado.')
    } catch (error) {
      setErro(error.message)
    } finally {
      setAtualizandoId(null)
    }
  }

  async function registrar(itemId, dados) {
    setAtualizandoId(itemId)
    setErro(null)
    setMensagem(null)

    try {
      const resultado = await registrarLeitura(usuarioId, itemId, dados)
      substituirItem(resultado.item)
      setMensagem(
        `Leitura registrada: +${resultado.sessao.paginas} páginas e ${resultado.sessao.minutos} minutos.`,
      )
      return resultado
    } catch (error) {
      setErro(error.message)
      throw error
    } finally {
      setAtualizandoId(null)
    }
  }

  async function remover(itemId) {
    const confirmou = window.confirm(
      'Tem certeza de que deseja remover este livro da biblioteca?',
    )

    if (!confirmou) {
      return
    }

    setAtualizandoId(itemId)
    setErro(null)
    setMensagem(null)

    try {
      await removerItem(usuarioId, itemId)
      setItens((atuais) => atuais.filter((item) => item.id !== itemId))
      setMensagem('Livro removido da biblioteca.')
    } catch (error) {
      setErro(error.message)
    } finally {
      setAtualizandoId(null)
    }
  }

  const contagens = {
    todos: itens.length,
    quero_ler: itens.filter((item) => item.status === 'quero_ler').length,
    lendo: itens.filter((item) => item.status === 'lendo').length,
    lido: itens.filter((item) => item.status === 'lido').length,
  }

  const filtrados =
    filtro === 'todos'
      ? itens
      : itens.filter((item) => item.status === filtro)

  return (
    <div>
      <PageHeader
        titulo="Minha biblioteca"
        descricao="Organize seus livros, atualize o progresso e registre cada sessão de leitura."
      >
        <Link
          to="/explorar"
          className="rounded-full bg-steel px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-charcoal"
        >
          Adicionar livro
        </Link>
      </PageHeader>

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

      <div className="mb-4 flex flex-wrap gap-2">
        {FILTROS.map((opcao) => (
          <button
            key={opcao.valor}
            type="button"
            onClick={() => setFiltro(opcao.valor)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              filtro === opcao.valor
                ? 'bg-charcoal text-sage'
                : 'bg-white text-charcoal/70 ring-1 ring-charcoal/10 hover:text-charcoal'
            }`}
          >
            {opcao.rotulo} ({contagens[opcao.valor]})
          </button>
        ))}
      </div>

      {carregando ? (
        <p className="text-sm text-charcoal/60">Carregando biblioteca...</p>
      ) : itens.length === 0 ? (
        <EstadoVazio
          titulo="Sua biblioteca está vazia"
          descricao="Explore o catálogo e adicione os livros que você quer ler, está lendo ou já concluiu."
          acaoPara="/explorar"
          acaoRotulo="Explorar catálogo"
        />
      ) : filtrados.length === 0 ? (
        <EstadoVazio
          titulo="Nenhum livro neste filtro"
          descricao="Escolha outro status ou adicione novos livros à biblioteca."
        />
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          {filtrados.map((item) => (
            <ItemBiblioteca
              key={item.id}
              item={item}
              atualizando={atualizandoId === item.id}
              onStatus={alterarStatus}
              onRegistrar={registrar}
              onRemover={remover}
            />
          ))}
        </div>
      )}
    </div>
  )
}
