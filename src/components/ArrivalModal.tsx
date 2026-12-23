import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useContent } from '../context/ContentContext';
import { store } from '../data/store';
import { embedUrl } from '../lib/media';
import { EASE } from '../lib/motion';
import { ed } from '../lib/editor';
import { Rich } from '../lib/rich';
import { Icon } from './Icon';

/** Botón "Cómo llegar" que abre la ventana con el video del camino y el mapa. */
export function ArrivalButton({ className = '' }: { className?: string }) {
  const { content } = useContent();
  const [open, setOpen] = useState(false);
  const a = content.home.arrival;
  return (
    <>
      <button type="button" className={`arrival-btn ${className}`} onClick={() => setOpen(true)} {...ed('home.arrival.button', 'text', 'Texto del botón Cómo llegar')}>
        <Icon name="pin" size={16} /> {a.button}
      </button>
      {createPortal(<AnimatePresence>{open && <ArrivalModal onClose={() => setOpen(false)} />}</AnimatePresence>, document.body)}
    </>
  );
}

function ArrivalModal({ onClose }: { onClose: () => void }) {
  const { content } = useContent();
  const a = content.home.arrival;
  const c = content.contact;
  const query = c.map_query || [c.address, c.city].filter(Boolean).join(', ') || 'Hotel Rosalinda, Villavicencio';
  const q = encodeURIComponent(query);
  const mapsLink = c.maps_url || `https://www.google.com/maps/search/?api=1&query=${q}`;
  const wazeLink = `https://waze.com/ul?q=${q}&navigate=yes`;
  const place = [c.address, c.city].filter(Boolean).join(' · ');
  const embed = a.video ? embedUrl(a.video) : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div className="arrival" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose}>
      <motion.div
        className="arrival-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Cómo llegar"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } }}
        exit={{ opacity: 0, y: 24, transition: { duration: 0.25 } }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="arrival-close" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={20} /></button>
        <header className="arrival-head">
          <span className="arrival-pin"><Icon name="pin" size={20} /></span>
          <div>
            <h2 className="arrival-title"><Rich text={a.title} /></h2>
            {place && <p className="arrival-place">{place}</p>}
          </div>
        </header>

        <div className={`arrival-media ${a.video ? '' : 'is-map-only'}`}>
          {a.video && (
            <div className="arrival-video">
              {embed ? (
                <iframe src={embed} title="Video de cómo llegar" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
              ) : (
                <video src={store.resolve(a.video)} controls playsInline preload="metadata" />
              )}
            </div>
          )}
          <div className="arrival-map">
            <iframe title="Mapa del hotel" src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>

        <div className="arrival-actions">
          <a className="btn btn--gold" href={mapsLink} target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>
          <a className="btn btn--ghost" href={wazeLink} target="_blank" rel="noopener noreferrer">Ir con Waze</a>
        </div>
      </motion.div>
    </motion.div>
  );
}
