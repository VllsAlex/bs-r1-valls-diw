import {perfil, habilidades, proyectos, contacto} from './data'

function Navbar()
 {
  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Navegación principal">
        <a className="brand" href="#inicio">
          {perfil.nombre}
        </a>

      </nav>
    </header>
  )
 }



function App() {
  return (
    <>
    <Navbar />
    <main className="container">

    </main>
    </>
  )
}

export default App
