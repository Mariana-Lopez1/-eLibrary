import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as prestamosService from '../services/prestamosService';

const fmt = (f) => (f ? new Date(f).toLocaleDateString('es-MX') : '—');

export default function PrestamoDetalle() {
  const { id } = useParams();
  const [prestamo, setPrestamo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    try {
      setPrestamo(await prestamosService.obtener(id));
    } catch (err) {
      setError(err.message); // incluye el 404
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const devolver = async () => {
    if (!window.confirm('¿Registrar la devolución?')) return;
    setError('');
    try {
      setPrestamo(await prestamosService.devolver(id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <main className="page"><p>Cargando préstamo...</p></main>;

  return (
    <main className="page">
      <Link to="/prestamos">← Volver a préstamos</Link>
      {error && <p className="form-error" role="alert">{error}</p>}

      {prestamo && (
        <div className="auth-card detail">
          <h1>Detalle del préstamo</h1>
          <p><span className={`badge badge-${prestamo.estado}`}>{prestamo.estado}</span></p>

          <h2>Libro</h2>
          <p>{prestamo.libro?.titulo ?? '(libro eliminado)'}</p>
          <p>Autor: {prestamo.libro?.autor ?? '—'}</p>
          <p>ISBN: {prestamo.libro?.isbn ?? '—'}</p>

          <h2>Usuario</h2>
          <p>{prestamo.usuario?.nombre ?? '(usuario eliminado)'}</p>
          <p>{prestamo.usuario?.correo ?? '—'}</p>

          <h2>Fechas</h2>
          <p>Préstamo: {fmt(prestamo.fechaPrestamo)}</p>
          <p>Límite: {fmt(prestamo.fechaLimite)}</p>
          <p>Devolución: {fmt(prestamo.fechaDevolucion)}</p>

          {prestamo.estado !== 'devuelto' && <button onClick={devolver}>Devolver libro</button>}
        </div>
      )}
    </main>
  );
}