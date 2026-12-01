import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'

export default function AppLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-sage">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6 md:py-8">
        <Outlet />
      </main>
      <footer className="border-t border-charcoal/10 px-4 py-4 text-center text-xs text-charcoal/60">
        BookRats — projeto acadêmico de Engenharia de Software
      </footer>
    </div>
  )
}
