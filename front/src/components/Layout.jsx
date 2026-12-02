import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <header className="topo">
        <div className="container topo-conteudo">
          <strong>🍽️ Restaurante</strong>
          <nav>
            <NavLink to="/cardapio">Cardápio</NavLink>
            <NavLink to="/categorias">Categorias</NavLink>
            <NavLink to="/pratos">Pratos</NavLink>
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}