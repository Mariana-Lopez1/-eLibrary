export default function Loader({ mensaje = 'Cargando...' }) {
  return <p className="estado">{mensaje}</p>;
}