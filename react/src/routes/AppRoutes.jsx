import { Route, Routes } from 'react-router-dom'
import Cadastro from '../pages/Cadastro.jsx'
import Home from '../pages/Home.jsx'
import Login from '../pages/Login.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}
