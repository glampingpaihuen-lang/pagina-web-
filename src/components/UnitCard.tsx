import type { Unit } from '../data/types';
import { Img } from './Img';
import { Parallax } from './Parallax';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { BookingButton, WhatsAppButton } from './WhatsAppButton';
import { useContent } from '../context/ContentContext';
import { ed } from '../lib/editor';

function featureIcon(f: string) {
  const t = f.toLowerCase();
  if (/jacuzzi|tina|bañera/.test(t)) return 'tub';
  if (/baño/.test(t)) return 'home';
  if (/terraza|balc|deck|porche/.test(t)) return 'terrace';
  if (/tv|televis/.test(t)) return 'tv';
  if (/cama/.test(t)) return 'bed';
  return 'check';
}

export function UnitCard({ unit, index }: { unit: Unit; index: number }) {
  const { content } = useContent();
  const kind = unit.category === 'glamping' ? 'el glamping' : 'el hotel';
  return (
    <Reveal className={`unit ${index % 2 ? 'unit--flip' : ''}`} y={60}>
      <div className="unit-media" {...ed(`unit:${unit.id}.image_url`, 'image', `Foto · ${unit.name}`)}>
        <Parallax amount={40}><Img src={unit.image_url} alt={unit.name} /></Parallax>
        <div className="unit-overlay" aria-hidden="true">
          <span className="unit-overlay-num">{String(index + 1).padStart(2, '0')}</span>
          <div className="unit-overlay-text">
            <p className="kicker kicker--light">{unit.category === 'glamping' ? 'Glamping' : 'Habitación'}</p>
            <p className="unit-overlay-title">{unit.name}</p>
          </div>
        </div>
      </div>
      <div className="unit-body">
        <p className="kicker unit-kicker">{unit.category === 'glamping' ? 'Glamping' : 'Habitación'}</p>
        <p className="unit-num">{String(index + 1).padStart(2, '0')}</p>
        <h3 className="unit-title" {...ed(`unit:${unit.id}.name`, 'text', 'Nombre del alojamiento')}>{unit.name}</h3>
        <p className="unit-text" {...ed(`unit:${unit.id}.description`, 'textarea', `Descripción · ${unit.name}`)}>{unit.description}</p>
        {(unit.capacity || unit.bed || unit.size || unit.price) && (
        <ul className="unit-facts">
          {unit.capacity && <li><Icon name="users" size={16} />{unit.capacity}</li>}
          {unit.bed && <li><Icon name="bed" size={16} />{unit.bed}</li>}
          {unit.size && <li><Icon name="ruler" size={16} />{unit.size}</li>}
          {unit.price && <li><Icon name="tag" size={16} />{unit.price}</li>}
        </ul>
        )}
        {unit.features.length > 0 && (
          <ul className="unit-features" {...ed(`unit:${unit.id}.features`, 'lines', `Características · ${unit.name}`)}>
            {unit.features.map((f) => <li key={f}><Icon name={featureIcon(f)} size={15} className="unit-feature-icon" />{f}</li>)}
          </ul>
        )}
        <div className="unit-actions">
          <BookingButton url={content.contact.booking_url} variant="dark" label="Reservar" />
          <WhatsAppButton variant="ghost-dark" label="WhatsApp" line={unit.category} message={`Hola, quiero consultar disponibilidad de "${unit.name}" en ${kind} del Hotel Rosalinda.`} />
        </div>
      </div>
    </Reveal>
  );
}
