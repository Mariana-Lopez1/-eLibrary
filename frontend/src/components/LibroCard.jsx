import { Link } from 'react-router-dom';
import Portada from './Portada.jsx';

export default function LibroCard({ libro }) {
  const porcentaje =
    libro.ejemplaresTotales > 0
      ? Math.round((libro.ejemplaresDisponibles / libro.ejemplaresTotales) * 100)
      : 0;

  return (
    <article className="card libro-card">
      <Portada src={libro.imagen} titulo={libro.titulo} />
      <div className="libro-info">
        <h3><Link to={`/libros/${libro.id}`}>{libro.titulo}</Link></h3>
        <p>{libro.autor}</p>
        <p className="muted">{libro.anio}</p>
        <span className="badge categoria">{libro.categoriaNombre}</span>
        <div className="barra">
          <div
            className={libro.disponible ? 'barra-relleno' : 'barra-relleno vacio'}
            style={{ width: `${porcentaje}%` }}
          />
        </div>
        <p className="muted">
          {libro.ejemplaresDisponibles} / {libro.ejemplaresTotales} disponibles
        </p>
        <div className="acciones-card">
          <Link to={`/libros/${libro.id}`} className="btn-mini">Ver detalle</Link>
          <Link to={`/libros/${libro.id}/editar`} className="btn-mini">Editar</Link>
        </div>
      </div>
    </article>
  );
}