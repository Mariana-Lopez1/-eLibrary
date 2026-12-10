import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getLibro, createLibro, updateLibro } from '../services/librosService.js';
import { getCategorias } from '../services/categoriasService.js';
import FormField from '../components/FormField.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

const anioActual = new Date().getFullYear();

const vacio = {
  titulo: '',
  autor: '',
  isbn: '',
  anio: '',
  categoria: '',
  ejemplaresTotales: '',
  ejemplaresDisponibles: '',
  imagen: '',
};

// Devuelve un objeto con un mensaje por cada campo inválido
function validar(v) {
  const errores = {};
  const titulo = v.titulo.trim();
  const autor = v.autor.trim();
  const anio = Number(v.anio);
  const totales = Number(v.ejemplaresTotales);
  const disponibles = Number(v.ejemplaresDisponibles);

  if (titulo.length < 2 || titulo.length > 120) errores.titulo = 'El título debe tener entre 2 y 120 caracteres';
  if (autor.length < 2 || autor.length > 80) errores.autor = 'El autor debe tener entre 2 y 80 caracteres';
  if (!/^[0-9Xx-]{10,17}$/.test(v.isbn.trim())) errores.isbn = 'El ISBN debe tener entre 10 y 17 caracteres (números y guiones)';
  if (!Number.isInteger(anio) || anio < 1000 || anio > anioActual) errores.anio = `El año debe estar entre 1000 y ${anioActual}`;
  if (!v.categoria) errores.categoria = 'Selecciona una categoría';
  if (!Number.isInteger(totales) || totales < 1) errores.ejemplaresTotales = 'Debe haber al menos 1 ejemplar';
  if (v.ejemplaresDisponibles === '' || !Number.isInteger(disponibles) || disponibles < 0) {
    errores.ejemplaresDisponibles = 'Indica los ejemplares disponibles (0 o más)';
  } else if (Number.isInteger(totales) && disponibles > totales) {
    errores.ejemplaresDisponibles = 'No pueden superar a los ejemplares totales';
  }
  if (v.imagen.trim() && !/^https?:\/\/\S+$/.test(v.imagen.trim())) {
    errores.imagen = 'La imagen debe ser una URL que empiece con http:// o https://';
  }
  return errores;
}

export default function LibroForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();

  const [valores, setValores] = useState(vacio);
  const [errores, setErrores] = useState({});
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [errorCarga, setErrorCarga] = useState(null);
  const [errorApi, setErrorApi] = useState(null);

  useEffect(() => {
    const peticiones = [getCategorias().then(setCategorias)];
    if (editando) {
      peticiones.push(
        getLibro(id).then((l) =>
          setValores({
            titulo: l.titulo,
            autor: l.autor,
            isbn: l.isbn,
            anio: String(l.anio),
            categoria: l.categoriaId,
            ejemplaresTotales: String(l.ejemplaresTotales),
            ejemplaresDisponibles: String(l.ejemplaresDisponibles),
            imagen: l.imagen || '',
          })
        )
      );
    }
    Promise.all(peticiones)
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

    const datos = {
      titulo: valores.titulo.trim(),
      autor: valores.autor.trim(),
      isbn: valores.isbn.trim(),
      anio: Number(valores.anio),
      categoria: valores.categoria,
      ejemplaresTotales: Number(valores.ejemplaresTotales),
      ejemplaresDisponibles: Number(valores.ejemplaresDisponibles),
      imagen: valores.imagen.trim(),
    };

    setGuardando(true);
    try {
      const libro = editando ? await updateLibro(id, datos) : await createLibro(datos);
      navigate(`/libros/${libro.id}`);
    } catch (err) {
      setErrorApi(err); // aquí llegan el 400, 404 y 409 de la API
    } finally {
      setGuardando(false);
    }
  }

  if (cargando) return <Loader />;
  if (errorCarga) return <ErrorMessage mensaje={errorCarga} />;

  return (
    <section className="page form-page">
      <h1>{editando ? 'Editar libro' : 'Nuevo libro'}</h1>

      <form className="formulario formulario-tarjeta" onSubmit={handleSubmit} noValidate>
        <FormField label="Título" name="titulo" value={valores.titulo} onChange={handleChange} error={errores.titulo} />
        <FormField label="Autor" name="autor" value={valores.autor} onChange={handleChange} error={errores.autor} />
        <FormField label="ISBN" name="isbn" value={valores.isbn} onChange={handleChange} error={errores.isbn} />
        <FormField label="Año" name="anio" type="number" value={valores.anio} onChange={handleChange} error={errores.anio} />

        <FormField label="Categoría" name="categoria" error={errores.categoria}>
          <select id="categoria" name="categoria" value={valores.categoria} onChange={handleChange}>
            <option value="">Selecciona una categoría</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Ejemplares totales"
          name="ejemplaresTotales"
          type="number"
          value={valores.ejemplaresTotales}
          onChange={handleChange}
          error={errores.ejemplaresTotales}
        />
        <FormField
          label="Ejemplares disponibles"
          name="ejemplaresDisponibles"
          type="number"
          value={valores.ejemplaresDisponibles}
          onChange={handleChange}
          error={errores.ejemplaresDisponibles}
        />
        <FormField
          label="URL de la portada (opcional)"
          name="imagen"
          type="url"
          value={valores.imagen}
          onChange={handleChange}
          error={errores.imagen}
        />
        {valores.imagen.trim() && !errores.imagen && (
          <img
            key={valores.imagen}
            className="portada-preview"
            src={valores.imagen}
            alt="Vista previa de la portada"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        )}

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
            {guardando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Crear libro'}
          </button>
          <Link to={editando ? `/libros/${id}` : '/libros'} className="btn btn-cancelar">
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  );
}