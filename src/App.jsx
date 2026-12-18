import {perfil, habilidades, proyectos, contacto} from './data'
import './App.css'


function Navbar() {
  return (
    <header className="sticky-top bg-body-tertiary border-bottom">
      <nav className="container navbar navbar-expand-lg" aria-label="Navegación principal">

        <a className="navbar-brand fw-bold" href="#inicio">
          {perfil.nombre}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir o cerrar el menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#inicio">Inicio</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#sobre-mi">Sobre mí</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#habilidades">Habilidades</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#proyectos">Proyectos</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contacto">Contacto</a>
            </li>
          </ul>
        </div>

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
