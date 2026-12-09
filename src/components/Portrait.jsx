import { useMemo, useState } from 'react';
import { resolvePhoto } from '../lib/photos';

/* Muestra la foto del alumno; si no existe, usa el retrato SVG de respaldo. */
export default function Portrait({ names, svg }) {
  const url = useMemo(() => resolvePhoto(names), [names]);
  const [failed, setFailed] = useState(false);

  if (url && !failed) {
    return (
      <img
        src={url}
        alt={names?.[0] || ''}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top block"
      />
    );
  }
  return <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: svg }} />;
}
