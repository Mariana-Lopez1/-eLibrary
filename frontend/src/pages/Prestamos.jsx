import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as prestamosService from '../services/prestamosService';

const fmt = (f) => (f ? new Date(f).toLocaleDateString('es-MX') : '—');

export default function Prestamos() {
  const [estado, setEstado] = useState('');
  const [page, setPage] = useState(1);
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setResultado(await prestamosService.listar({ estado, page, limit: 10 }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [estado, page]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const devolver = async (p) => {
    if (!window.confirm(`¿Registrar la devolución de "${p.libro?.titulo}"?`)) return;
    setAviso('');
    setError('');
    try {
      await prestamosService.devolver(p._id);
      setAviso('Devolución registrada');
      cargar();
    } catch (err) {
      setError(err.message);
    }
  };

  const eliminar = async (p) => {
    if (!window.confirm('¿Eliminar este préstamo?')) return;
    setAviso('');
    setError('');
    try {
      await prestamosService.eliminar(p._id);
      setAviso('Préstamo eliminado');
      cargar();
    } catch (err) {
      setError(err.message);
    }
  };

  const prestamos = resultado?.data || [];

  return (
    <main className="page">
      <div className="toolbar">
        <h1>Préstamos</h1>
        <div className="toolbar-actions">
          <select
            value={estado}
            onChange={(e) => {
              setEstado(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Todos</option>
            <option value="activo">Activos</option>
            <option value="vencido">Vencidos</option>
            <option value="devuelto">Devueltos</option>
          </select>
          <Link className="btn" to="/prestamos/nuevo">Nuevo préstamo</Link>
        </div>
      </div>

      {aviso && <p className="form-ok">{aviso}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      {loading && <p>Cargando préstamos...</p>}

      {!loading && !error && prestamos.length === 0 && <p>No hay préstamos para mostrar.</p>}

      {!loading && prestamos.length > 0 && (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Libro</th>
                  <th>Usuario</th>
                  <th>Préstamo</th>
                  <th>Límite</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {prestamos.map((p) => (
                  <tr key={p._id}>
                    <td>{p.libro?.titulo ?? '(libro eliminado)'}</td>
                    <td>{p.usuario?.nombre ?? '(usuario eliminado)'}</td>
                    <td>{fmt(p.fechaPrestamo)}</td>
                    <td>{fmt(p.fechaLimite)}</td>
                    <td><span className={`badge badge-${p.estado}`}>{p.estado}</span></td>
                    <td className="row-actions">
                      <Link to={`/prestamos/${p._id}`}>Ver</Link>
                      {p.estado !== 'devuelto' && (
                        <button onClick={() => devolver(p)}>Devolver</button>
                      )}
                      <button className="danger" onClick={() => eliminar(p)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Anterior</button>
            <span>Página {resultado.page} de {resultado.totalPages || 1}</span>
            <button disabled={page >= resultado.totalPages} onClick={() => setPage(page + 1)}>
              Siguiente
            </button>
          </div>
        </>
      )}
    </main>
  );
}