import { store } from '../data/store';
import { ed } from '../lib/editor';

const MAX_PHOTOS = 5;
const norm = (t: string) => t.trim().toLowerCase();

/** Servicios en celular: mosaico con las fotos elegidas en el panel y el resto en pastillas. */
export function ServicesMosaic({ items, photos }: { items: string[]; photos: { title: string; image: string }[] }) {
  let withPhoto = photos.map((p, idx) => ({ ...p, idx })).filter((p) => p.title && p.image).slice(0, MAX_PHOTOS);
  // Con número impar de fotos pequeñas la última fila queda coja: se pasa a pastilla.
  if (withPhoto.length > 1 && (withPhoto.length - 1) % 2 === 1) withPhoto = withPhoto.slice(0, -1);
  const shown = new Set(withPhoto.map((p) => norm(p.title)));
  const rest = items.filter((r) => !shown.has(norm(r)));

  return (
    <div className="svc-mosaic">
      <div className="svc-grid">
        {withPhoto.map((s, i) => (
          <div key={s.title + i} className={`svc-tile ${i === 0 ? 'svc-tile--big' : ''}`} style={{ backgroundImage: `url("${store.resolve(s.image)}")` }} {...ed(`hotel.services_photos.${s.idx}.image`, 'image', 'Foto del servicio')}>
            <span {...ed(`hotel.services_photos.${s.idx}.title`, 'text', 'Nombre del servicio')}>{s.title}</span>
          </div>
        ))}
      </div>
      {rest.length > 0 && (
        <ul className="svc-pills" {...ed('hotel.services', 'lines', 'Servicios (uno por línea)')}>
          {rest.map((r) => <li key={r}>{r}</li>)}
        </ul>
      )}
    </div>
  );
}
