import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <span className="hero-etiqueta">Biblioteca escolar</span>
          <h1>Bienvenido a eLibrary</h1>
          <p>
            Sistema de gestión de una biblioteca escolar. Consulta el catálogo,
            revisa qué libros están disponibles y administra los préstamos desde
            un solo lugar.
          </p>
          <div className="acciones">
            <Link to="/libros" className="btn btn-claro">Ver catálogo</Link>
            <Link to="/prestamos" className="btn">Préstamos</Link>
          </div>
        </div>
        <img
          className="hero-img"
          src="img/libros.jpg"
          alt="Libros en un estante"
        />
      </section>

      <section className="page">
        <div className="resumen">
          <div className="resumen-item"><strong>120</strong><span>Libros</span></div>
          <div className="resumen-item"><strong>8</strong><span>Categorías</span></div>
          <div className="resumen-item"><strong>35</strong><span>Préstamos activos</span></div>
        </div>
      </section>
    </>
  )
}