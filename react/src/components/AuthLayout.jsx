import livroCriarConta from '../assets/livrocriarconta.avif'

// Layout das telas de autenticação (Cadastro e Login):
// imagem ocupando 40% à esquerda e conteúdo nos 60% restantes, sem rolagem.
export default function AuthLayout({ children }) {
  return (
    <section className="flex h-svh overflow-hidden bg-sage">
      <img
        src={livroCriarConta}
        alt=""
        className="hidden h-full w-2/5 object-cover md:block"
      />
      <div className="flex w-full flex-col items-center justify-center px-6 py-4 md:w-3/5">
        {children}
      </div>
    </section>
  )
}
