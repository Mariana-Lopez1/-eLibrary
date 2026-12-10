import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategorias, deleteCategoria } from '../services/categoriasService.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [errorBorrado, setErrorBorrado] = useState(null);

  useEffect(() => {
    getCategorias()
      .then(setCategorias)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleEliminar(categoria) {
    if (!window.confirm(`¿Seguro que quieres eliminar la categoría "${categoria.nombre}"?`)) return;
    setErrorBorrado(null);
    try {
      await deleteCategoria(categoria.id);
      setCategorias((actuales) => actuales.filter((c) => c.id !== categoria.id));
    } catch (e) {
      setErrorBorrado(e.message); // aquí aparece el 409 si tiene libros
    }
  }

  return (
    <section>
      <div className="encabezado">
        <h1>Categorías</h1>
        <Link to="/categorias/nuevo" className="btn">Nueva categoría</Link>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage mensaje={error} />}
      {errorBorrado && <ErrorMessage mensaje={errorBorrado} />}
      {!loading && !error && categorias.length === 0 && (
        <EmptyState mensaje="Todavía no hay categorías" />
      )}

      {!loading && !error && categorias.length > 0 && (
        <div className="grid">
          {categorias.map((c) => (
            <article key={c.id} className="card">
              <h3>{c.nombre}</h3>
              <p className="muted">{c.descripcion || 'Sin descripción'}</p>
              <div className="acciones">
                <Link to={`/categorias/${c.id}/editar`} className="btn">Editar</Link>
                <button className="btn btn-peligro" onClick={() => handleEliminar(c)}>Eliminar</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}