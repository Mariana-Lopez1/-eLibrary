import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import './App.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ correo: '', password: '' });
  const [errores, setErrores] = useState({});
  const [errorApi, setErrorApi] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validar = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.correo)) e.correo = 'Escribe un correo válido';
    if (!form.password) e.password = 'La contraseña es obligatoria';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setErrorApi('');
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return;

    setEnviando(true);
    try {
      await login(form.correo, form.password);
      navigate(destino, { replace: true });
    } catch (err) {
      setErrorApi(err.message); // aquí sale el 401 de la API
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Iniciar sesión</h1>

        {errorApi && <p className="form-error" role="alert">{errorApi}</p>}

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

        <button type="submit" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>

        <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
      </form>
    </main>
  );
}