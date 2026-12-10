import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getLibro, deleteLibro } from "../services/librosService.js";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Portada from "../components/Portada.jsx";

export default function LibroDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [libro, setLibro] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [errorBorrado, setErrorBorrado] = useState(null);

  useEffect(() => {
    getLibro(id)
      .then(setLibro)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleEliminar() {
    if (!window.confirm(`¿Seguro que quieres eliminar "${libro.titulo}"?`))
      return;
    try {
      await deleteLibro(id);
      navigate("/libros");
    } catch (e) {
      setErrorBorrado(e.message);
    }
  }

  if (loading) return <Loader />;
  if (error) return <ErrorMessage mensaje={error} />;

  const porcentaje =
    libro.ejemplaresTotales > 0
      ? Math.round((libro.ejemplaresDisponibles / libro.ejemplaresTotales) * 100)
      : 0;

  return (
    <section className="page detalle-page">
      <Link to="/libros" className="btn btn-cancelar">← Volver al listado</Link>

      <article className="detalle-card">
        <div className="portada-detalle">
          <Portada src={libro.imagen} titulo={libro.titulo} />
        </div>

        <div className="detalle-info">
          <span className="badge categoria">{libro.categoriaNombre}</span>
          <h1>{libro.titulo}</h1>
          <p className="detalle-autor">{libro.autor}</p>
          {libro.categoriaDescripcion && (
            <p className="muted">{libro.categoriaDescripcion}</p>
          )}

          <dl className="detalle-datos">
            <div>
              <dt>ISBN</dt>
              <dd>{libro.isbn}</dd>
            </div>
            <div>
              <dt>Año</dt>
              <dd>{libro.anio}</dd>
            </div>
            <div>
              <dt>Disponibilidad</dt>
              <dd>
                <span className={libro.disponible ? 'badge ok' : 'badge no'}>
                  {libro.disponible ? 'Disponible' : 'Agotado'}
                </span>
              </dd>
            </div>
          </dl>

          <div className="barra">
            <div
              className={libro.disponible ? 'barra-relleno' : 'barra-relleno vacio'}
              style={{ width: `${porcentaje}%` }}
            />
          </div>
          <p className="muted">
            {libro.ejemplaresDisponibles} de {libro.ejemplaresTotales} ejemplares disponibles
          </p>

          {errorBorrado && <ErrorMessage mensaje={errorBorrado} />}

          <div className="acciones">
            <Link to={`/libros/${id}/editar`} className="btn">Editar</Link>
            <button className="btn btn-peligro" onClick={handleEliminar}>Eliminar</button>
          </div>
        </div>
      </article>
    </section>
  );
}