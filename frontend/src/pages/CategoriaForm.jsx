import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getCategoria, createCategoria, updateCategoria } from '../services/categoriasService.js';
import FormField from '../components/FormField.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

function validar(v) {
  const errores = {};
  const nombre = v.nombre.trim();
  if (nombre.length < 3 || nombre.length > 40) errores.nombre = 'El nombre debe tener entre 3 y 40 caracteres';
  if (v.descripcion.trim().length > 200) errores.descripcion = 'La descripción no puede pasar de 200 caracteres';
  return errores;
}

export default function CategoriaForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();

  const [valores, setValores] = useState({ nombre: '', descripcion: '' });
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(editando);
  const [guardando, setGuardando] = useState(false);
  const [errorCarga, setErrorCarga] = useState(null);
  const [errorApi, setErrorApi] = useState(null);

  useEffect(() => {
    if (!editando) return;
    getCategoria(id)
      .then((c) => setValores({ nombre: c.nombre, descripcion: c.descripcion || '' }))
      .catch((e) => setErrorCarga(e.message))
      .finally(() => setCargando(false));
  }, [id, editando]);

  function handleChange(e) {
    setValores({ ...valores, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorApi(null);

    const erroresForm = validar(valores);
    setErrores(erroresForm);
    if (Object.keys(erroresForm).length > 0) return;

    const datos = { nombre: valores.nombre.trim(), descripcion: valores.descripcion.trim() };

    setGuardando(true);
    try {
      if (editando) await updateCategoria(id, datos);
      else await createCategoria(datos);
      navigate('/categorias');
    } catch (err) {
      setErrorApi(err); // 400 o 409 (nombre repetido)
    } finally {
      setGuardando(false);
    }
  }

  if (cargando) return <Loader />;
  if (errorCarga) return <ErrorMessage mensaje={errorCarga} />;

  return (
    <section className="page form-page">
      <h1>{editando ? 'Editar categoría' : 'Nueva categoría'}</h1>

      <form className="formulario formulario-tarjeta" onSubmit={handleSubmit} noValidate>
        <FormField label="Nombre" name="nombre" value={valores.nombre} onChange={handleChange} error={errores.nombre} />
        <FormField label="Descripción" name="descripcion" value={valores.descripcion} onChange={handleChange} error={errores.descripcion} />

        {errorApi && (
          <div className="error-api">
            <strong>{errorApi.message}</strong>
            {errorApi.details?.length > 0 && (
              <ul>
                {errorApi.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="form-acciones">
          <button type="submit" className="btn" disabled={guardando}>
            {guardando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Crear categoría'}
          </button>
          <Link to="/categorias" className="btn btn-cancelar">
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  );
}