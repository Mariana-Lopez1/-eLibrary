import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as prestamosService from '../services/prestamosService';

export default function PrestamoForm() {
  const navigate = useNavigate();
  const hoy = new Date().toLocaleDateString('en-CA'); // AAAA-MM-DD en hora local

  const [libros, setLibros] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ libro: '', usuario: '', fechaLimite: '' });
  const [errores, setErrores] = useState({});
  const [errorApi, setErrorApi] = useState('');
  const [detalles, setDetalles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    Promise.all([prestamosService.opcionesLibros(), prestamosService.opcionesUsuarios()])
      .then(([l, u]) => {
        setLibros(l);
        setUsuarios(u);
      })
      .catch((err) => setErrorCarga(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validar = () => {
    const e = {};
    if (!form.libro) e.libro = 'Selecciona un libro';
    if (!form.usuario) e.usuario = 'Selecciona un usuario';
    if (!form.fechaLimite) e.fechaLimite = 'Elige la fecha límite';
    else if (form.fechaLimite < hoy) e.fechaLimite = 'La fecha no puede ser anterior a hoy';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setErrorApi('');
    setDetalles([]);
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return;

    setEnviando(true);
    try {
      await prestamosService.crear({
        libro: form.libro,
        usuario: form.usuario,
        // fin del día en hora local, para que "hoy" sea válido y no venza antes de tiempo
        fechaLimite: new Date(`${form.fechaLimite}T23:59:59`).toISOString(),
      });
      navigate('/prestamos');
    } catch (err) {
      setErrorApi(err.message); // 404, 409 o 400 que manda la API
      setDetalles(err.details || []);
    } finally {
      setEnviando(false);
    }
  };

  if (loading) return <main className="page"><p>Cargando formulario...</p></main>;
  if (errorCarga) return <main className="page"><p className="form-error">{errorCarga}</p></main>;

  return (
    <main className="page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Nuevo préstamo</h1>

        {errorApi && (
          <div className="form-error" role="alert">
            <p>{errorApi}</p>
            {detalles.length > 0 && <ul>{detalles.map((d) => <li key={d}>{d}</li>)}</ul>}
          </div>
        )}

        <label className="form-field">
          Libro
          <select name="libro" value={form.libro} onChange={handleChange}>
            <option value=""></option>
            {libros.map((l) => (
              <option key={l._id} value={l._id}>
                {l.titulo} ({l.ejemplaresDisponibles} disponibles)
              </option>
            ))}
          </select>
          {errores.libro && <span className="field-error">{errores.libro}</span>}
        </label>

        <label className="form-field">
          Usuario
          <select name="usuario" value={form.usuario} onChange={handleChange}>
            <option value=""></option>
            {usuarios.map((u) => (
              <option key={u._id} value={u._id}>{u.nombre} ({u.correo})</option>
            ))}
          </select>
          {errores.usuario && <span className="field-error">{errores.usuario}</span>}
        </label>

        <label className="form-field">
          Fecha límite
          <input type="date" name="fechaLimite" min={hoy} value={form.fechaLimite} onChange={handleChange} />
          {errores.fechaLimite && <span className="field-error">{errores.fechaLimite}</span>}
        </label>

        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Prestar libro'}
        </button>
        <Link to="/prestamos">Cancelar</Link>
      </form>
    </main>
  );
}