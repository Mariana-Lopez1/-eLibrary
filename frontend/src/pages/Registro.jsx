import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import './Auth.css';

export default function Registro() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ nombre: '', correo: '', password: '', confirmar: '' });
  const [errores, setErrores] = useState({});
  const [errorApi, setErrorApi] = useState('');
  const [detalles, setDetalles] = useState([]);
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validar = () => {
    const e = {};
    if (form.nombre.trim().length < 3) e.nombre = 'El nombre debe tener al menos 3 caracteres';
    if (form.nombre.trim().length > 60) e.nombre = 'El nombre no puede pasar de 60 caracteres';
    if (!/^\S+@\S+\.\S+$/.test(form.correo)) e.correo = 'Escribe un correo válido';
    if (form.password.length < 6) e.password = 'La contraseña debe tener al menos 6 caracteres';
    if (form.confirmar !== form.password) e.confirmar = 'Las contraseñas no coinciden';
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
      await register({ nombre: form.nombre.trim(), correo: form.correo, password: form.password });
      navigate('/', { replace: true });
    } catch (err) {
      setErrorApi(err.message); // aquí sale el 409 de correo repetido o el 400
      setDetalles(err.details || []);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Crear cuenta</h1>

        {errorApi && (
          <div className="form-error" role="alert">
            <p>{errorApi}</p>
            {detalles.length > 0 && (
              <ul>{detalles.map((d) => <li key={d}>{d}</li>)}</ul>
            )}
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
          Contraseña
          <input type="password" name="password" value={form.password} onChange={handleChange} />
          {errores.password && <span className="field-error">{errores.password}</span>}
        </label>

        <label className="form-field">
          Confirmar contraseña
          <input type="password" name="confirmar" value={form.confirmar} onChange={handleChange} />
          {errores.confirmar && <span className="field-error">{errores.confirmar}</span>}
        </label>

        <button type="submit" disabled={enviando}>
          {enviando ? 'Creando cuenta...' : 'Registrarme'}
        </button>

        <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </form>
    </main>
  );
}