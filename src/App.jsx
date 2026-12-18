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

function Projects() {
  return (
    <section id='proyectos' className='py-5 container'>
      <h2 className='fw-bold mb-4'>Mis proyectos</h2>
        <div className='row'>
          {proyectos.map((proyecto) => (
            <div key={proyecto.id} className='col-12 col-md-4'>
              <div className='card h-100 d-flex justify-content-center align-items-center text-center p-4 shadow-sm'>
                <ul className='list-unstyled mb-0 w-100'>

                  <li className='mb-2'> 
                    <h3 className='h5 mb-0'>{proyecto.titulo}</h3>
                  </li>

                  <li className='mb-3'>
                    <p className='text-muted mb-0'>{proyecto.descripcion}</p>
                  </li>

                  <li className='mb-3'>
                    <div className='d-flex flex-wrap justify-content-center gap2'>
                      {proyecto.tecnologias.map((tech) => 
                      <span key={tech}
                      className='badge rounded-pill px-3 py-2 mx-1 my-1'
                      style={{backgroundColor: '#14b8a6', color: '#fff'}}
                      >
                        {tech}
                      </span>
                      )}
                    </div>
                  </li>

                  <li>
                    <small className='text-secondary fw-semibold'>
                      {proyecto.anio}
                    </small>
                  </li>

                </ul>
              </div>
            </div>
          ))}
        </div>

    </section>
  )
}


function Contacto() {
  return (
    <section id="contacto" className="container py-5">
      <h2 className="fw-bold mb-4">Contacto</h2>

      <div className="row g-3 justify-content-start">
        <div className="col-12 col-md-6">
          <div className="border rounded-3 shadow-sm p-3 d-flex align-items-center justify-content-between gap-3 h-100">
            <span className="fw-semibold text-secondary">Correo</span>
            <a
              href={`mailto:${contacto.correo}`}
              className="text-decoration-none fw-medium text-break"
            >
              {contacto.correo}
            </a>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <div className="border rounded-3 shadow-sm p-3 d-flex align-items-center justify-content-between gap-3 h-100">
            <span className="fw-semibold text-secondary">GitHub</span>
            <a
              href={contacto.github}
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none fw-medium text-break"
            >
              {contacto.github}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer className="border-top py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-center align-items-center gap-2 text-secondary small">
        <p className="mb-0">© {new Date().getFullYear()} Alejandro Valls</p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
    <Navbar />
    <main className="container">
    <Hero />
    <Skills />
    <Projects />
    <Contacto />
    </main>
    <Footer />
    </>
  )
}

export default App
