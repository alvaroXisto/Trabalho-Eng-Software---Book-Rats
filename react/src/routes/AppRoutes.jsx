import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/AppLayout.jsx'
import RotaProtegida from '../components/RotaProtegida.jsx'
import Biblioteca from '../pages/Biblioteca.jsx'
import Cadastro from '../pages/Cadastro.jsx'
import Explorar from '../pages/Explorar.jsx'
import Feed from '../pages/Feed.jsx'
import Home from '../pages/Home.jsx'
import Inicio from '../pages/Inicio.jsx'
import Login from '../pages/Login.jsx'
import Metas from '../pages/Metas.jsx'
import NaoEncontrada from '../pages/NaoEncontrada.jsx'
import Perfil from '../pages/Perfil.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/login" element={<Login />} />

      <Route element={<RotaProtegida />}>
        <Route element={<AppLayout />}>
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/explorar" element={<Explorar />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/metas" element={<Metas />} />
          <Route path="/perfil" element={<Perfil />} />
        </Route>
      </Route>

      <Route path="*" element={<NaoEncontrada />} />
    </Routes>
  )
}
