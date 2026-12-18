import {perfil, habilidades, proyectos, contacto} from './data'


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
          <ul className="navbar-nav ms-auto gap-3">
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



function Hero() {
  return (
    <section id="sobre-mi" className="py-5 bg-body-tertiary">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-12 col-md-7">
            <p className="text-uppercase text-primary fw-semibold mb-2">
              Desarrollador web
            </p>

            <h1 className="display-3 fw-bold">
              Hola, soy {perfil.nombre}.
            </h1>

            <p className="lead text-secondary">
              Desarrollo aplicaciones web y me apasiona crear
              soluciones mediante la programación y la tecnología.
            </p>
          </div>

          <div className="col-12 col-md-5 text-center mt-4 mt-md-0">
            <img
              src="./fotoperfil.jpeg"
              alt="Foto de perfil"
              className="img-fluid rounded-circle"
              width="350"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
 

function Skills() {
  return (
    <section id="habilidades" className="py-5">
      <div className="container">
        <h2 className="fw-bold mb-4">Mis habilidades</h2>

        <div className="row">
          {habilidades.map((habilidad) => (
            <div className="col-12 col-md-6 mb-4" key={habilidad.nombre}>
              <div className="d-flex justify-content-between mb-2">
                <span>{habilidad.nombre}</span>
                  <div className='d-flex gap-4'>
                    <span>{habilidad.nivel}%</span>
                    <span>{habilidad.etiqueta}</span>
                  </div>
              </div>

              <div
                className="progress"
                role="progressbar"
                aria-label={habilidad.nombre}
                aria-valuenow={habilidad.nivel}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div
                  className="progress-bar"
                  style={{ width: `${habilidad.nivel}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


function App() {
  return (
    <>
    <Navbar />
    <main className="container">
    <Hero />
    <Skills />
    </main>
    </>
  )
}

export default App
