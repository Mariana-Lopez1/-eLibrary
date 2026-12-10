import { useEffect, useState } from "react";
import { getLibros } from "../services/librosService.js";
import { getCategorias } from "../services/categoriasService.js";
import LibroCard from "../components/LibroCard.jsx";
import Pagination from "../components/Pagination.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { Link } from "react-router-dom";

export default function Libros() {
  const [libros, setLibros] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [paginacion, setPaginacion] = useState({ totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [busqueda, setBusqueda] = useState("");
  const [filtros, setFiltros] = useState({
    search: "",
    categoria: "",
    disponible: "",
  });
  const [page, setPage] = useState(1);

  // Las categorías se cargan una sola vez, para el select del filtro
  useEffect(() => {
    getCategorias()
      .then(setCategorias)
      .catch(() => setCategorias([]));
  }, []);

  // Los libros se piden cada vez que cambian los filtros o la página
  useEffect(() => {
    setLoading(true);
    setError(null);
    getLibros({ ...filtros, page, limit: 6 })
      .then((r) => {
        setLibros(r.libros);
        setPaginacion({ totalPages: r.totalPages, total: r.total });
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [filtros, page]);

  function handleBuscar(e) {
    e.preventDefault();
    setPage(1);
    setFiltros({ ...filtros, search: busqueda.trim() });
  }

  function handleFiltro(campo, valor) {
    setPage(1);
    setFiltros({ ...filtros, [campo]: valor });
  }

  return (
    <section>
      <div className="encabezado">
        <h1>Libros</h1>
        <Link to="/libros/nuevo" className="btn">
          Nuevo libro
        </Link>
      </div>

      <form className="filtros" onSubmit={handleBuscar}>
        <input
          type="text"
          placeholder="Buscar por título o autor"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <select
          value={filtros.categoria}
          onChange={(e) => handleFiltro("categoria", e.target.value)}
        >
          <option value="">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
        <select
          value={filtros.disponible}
          onChange={(e) => handleFiltro("disponible", e.target.value)}
        >
          <option value="">Todos</option>
          <option value="true">Disponibles</option>
          <option value="false">Agotados</option>
        </select>
        <button type="submit" className="btn">
          Buscar
        </button>
      </form>

      {loading && <Loader />}
      {error && <ErrorMessage mensaje={error} />}
      {!loading && !error && libros.length === 0 && (
        <EmptyState mensaje="No se encontraron libros con esos filtros" />
      )}

      {!loading && !error && libros.length > 0 && (
        <>
          <p className="muted">{paginacion.total} libro(s) encontrados</p>
          <div className="grid">
            {libros.map((libro) => (
              <LibroCard key={libro.id} libro={libro} />
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={paginacion.totalPages}
            onChange={setPage}
          />
        </>
      )}
    </section>
  );
}
