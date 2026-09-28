import { Route, Routes } from 'react-router-dom'
import Cadastro from '../pages/Cadastro.jsx'
import Home from '../pages/Home.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cadastro" element={<Cadastro />} />
    </Routes>
  )
}
