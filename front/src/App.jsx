import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Cardapio from './pages/Cardapio'
import Categorias from './pages/Categorias'
import Pratos from './pages/Pratos'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/cardapio" replace />} />
        <Route path="/cardapio" element={<Cardapio />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/pratos" element={<Pratos />} />
        <Route path="*" element={<p>Página não encontrada.</p>} />
      </Route>
    </Routes>
  )
}