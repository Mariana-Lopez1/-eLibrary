import { useState } from 'react';

export default function Portada({ src, titulo }) {
  const [fallo, setFallo] = useState(false);

  if (!src || fallo) {
    return (
      <div className="portada portada-vacia" role="img" aria-label={`Sin portada: ${titulo}`}>
        📖
      </div>
    );
  }

  return (
    <img
      className="portada"
      src={src}
      alt={`Portada de ${titulo}`}
      loading="lazy"
      onError={() => setFallo(true)}
    />
  );
}