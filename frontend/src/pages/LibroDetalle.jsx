import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getLibro, deleteLibro } from '../services/librosService.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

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
    if (!window.confirm(`¿Seguro que quieres eliminar "${libro.titulo}"?`)) return;
    try {
      await deleteLibro(id);
      navigate('/libros');
    } catch (e) {
      setErrorBorrado(e.message);
    }
  }

  if (loading) return <Loader />;
  if (error) return <ErrorMessage mensaje={error} />;

  return (
    <section>
      <Link to="/libros">← Volver al listado</Link>
      <h1>{libro.titulo}</h1>
      <p><strong>Autor:</strong> {libro.autor}</p>
      <p><strong>ISBN:</strong> {libro.isbn}</p>
      <p><strong>Año:</strong> {libro.anio}</p>
      <p><strong>Categoría:</strong> {libro.categoriaNombre}</p>
      {libro.categoriaDescripcion && <p className="muted">{libro.categoriaDescripcion}</p>}
      <p>
        <strong>Ejemplares:</strong> {libro.ejemplaresDisponibles} disponibles de {libro.ejemplaresTotales}
      </p>

      {errorBorrado && <ErrorMessage mensaje={errorBorrado} />}

      <div className="acciones">
        <Link to={`/libros/${id}/editar`} className="btn">Editar</Link>
        <button className="btn btn-peligro" onClick={handleEliminar}>Eliminar</button>
      </div>
    </section>
  );
}