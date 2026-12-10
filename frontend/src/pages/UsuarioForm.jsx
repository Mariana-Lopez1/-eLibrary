import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as usuariosService from '../services/usuariosService';

export default function UsuarioForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({ nombre: '', correo: '', password: '' });
  const [errores, setErrores] = useState({});
  const [errorApi, setErrorApi] = useState('');
  const [detalles, setDetalles] = useState([]);
  const [loading, setLoading] = useState(editando);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (!editando) return;
    usuariosService
      .obtener(id)
      .then((u) => setForm({ nombre: u.nombre, correo: u.correo, password: '' }))
      .catch((err) => setErrorApi(err.message))
      .finally(() => setLoading(false));
  }, [id, editando]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validar = () => {
    const e = {};
    if (form.nombre.trim().length < 3) e.nombre = 'El nombre debe tener al menos 3 caracteres';
    if (form.nombre.trim().length > 60) e.nombre = 'El nombre no puede pasar de 60 caracteres';
    if (!/^\S+@\S+\.\S+$/.test(form.correo)) e.correo = 'Escribe un correo válido';
    if (!editando && form.password.length < 6) e.password = 'La contraseña debe tener al menos 6 caracteres';
    if (editando && form.password && form.password.length < 6) e.password = 'Mínimo 6 caracteres';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setErrorApi('');
    setDetalles([]);
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return;

    const datos = { nombre: form.nombre.trim(), correo: form.correo };
    if (form.password) datos.password = form.password;

    setEnviando(true);
    try {
      if (editando) await usuariosService.actualizar(id, datos);
      else await usuariosService.crear(datos);
      navigate('/usuarios');
    } catch (err) {
      setErrorApi(err.message); // 409 correo repetido, 400, 404
      setDetalles(err.details || []);
    } finally {
      setEnviando(false);
    }
  };

  if (loading) return <main className="page"><p>Cargando usuario...</p></main>;

  return (
    <main className="page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h1>{editando ? 'Editar usuario' : 'Nuevo usuario'}</h1>

        {errorApi && (
          <div className="form-error" role="alert">
            <p>{errorApi}</p>
            {detalles.length > 0 && <ul>{detalles.map((d) => <li key={d}>{d}</li>)}</ul>}
          </div>
        )}

        <label className="form-field">
          Nombre
          <input name="nombre" value={form.nombre} onChange={handleChange} />
          {errores.nombre && <span className="field-error">{errores.nombre}</span>}
        </label>

        <label className="form-field">
          Correo
          <input type="email" name="correo" value={form.correo} onChange={handleChange} />
          {errores.correo && <span className="field-error">{errores.correo}</span>}
        </label>

        <label className="form-field">
          Contraseña {editando && '(déjala vacía para no cambiarla)'}
          <input type="password" name="password" value={form.password} onChange={handleChange} />
          {errores.password && <span className="field-error">{errores.password}</span>}
        </label>
 
        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Guardar'}
        </button>
        <Link to="/usuarios">Cancelar</Link>
      </form>
    </main>
  );
}