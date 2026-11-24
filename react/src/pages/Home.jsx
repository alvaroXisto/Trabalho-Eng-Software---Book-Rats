import { useState } from 'react'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'

export default function Home() {
  // O estado é mantido apenas para forçar a remontagem do Header após o logout.
  const [, setVersao] = useState(0)

  return (
    <>
      <Header onSessaoAlterada={() => setVersao((versao) => versao + 1)} />
      <Hero />
    </>
  )
}
