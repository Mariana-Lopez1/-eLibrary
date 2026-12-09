export default function LibroCard({ libro }) {
  return (
    <article className="card">
      <h3>{libro.titulo}</h3>
      <p>{libro.autor}</p>
      <p className="muted">{libro.categoriaNombre} · {libro.anio}</p>
      <span className={libro.disponible ? 'badge ok' : 'badge no'}>
        {libro.disponible
          ? `Disponible (${libro.ejemplaresDisponibles}/${libro.ejemplaresTotales})`
          : 'Agotado'}
      </span>
    </article>
  );
}