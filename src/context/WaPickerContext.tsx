import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useContent } from './ContentContext';
import { formatPhone, waGroups, waLink, type WaLine } from '../lib/whatsapp';
import { Icon, WhatsAppIcon } from '../components/Icon';
import { EASE } from '../lib/motion';
import { store } from '../data/store';

interface PickerRequest {
  line?: WaLine;
  message?: string;
}

const Ctx = createContext<(req?: PickerRequest) => void>(() => {});

/** Abre el selector de líneas de WhatsApp (hotel / glamping). */
export const useWaPicker = () => useContext(Ctx);

const SUB: Record<WaLine, string> = {
  hotel: 'habitaciones',
  glamping: 'Paihuen',
};


export function WaPickerProvider({ children }: { children: ReactNode }) {
  const [req, setReq] = useState<PickerRequest | null>(null);
  const open = useCallback((r: PickerRequest = {}) => setReq(r), []);
  const close = () => setReq(null);

  useEffect(() => {
    if (!req) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [req]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>{req && <Picker req={req} onClose={close} />}</AnimatePresence>
    </Ctx.Provider>
  );
}

function Picker({ req, onClose }: { req: PickerRequest; onClose: () => void }) {
  const { content } = useContent();
  const c = content.contact;
  const groups = waGroups(c, req.line);
  const message = req.message || c.whatsapp_message;
  const single = groups.length === 1;

  return (
    <motion.div className="wa-picker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose}>
      <motion.div
        className="wa-picker-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Elige una línea de WhatsApp"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } }}
        exit={{ opacity: 0, y: 30, transition: { duration: 0.25 } }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="wa-picker-close" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={20} /></button>
        <p className="kicker">Reservas por WhatsApp</p>
        <h2 className="wa-picker-title">{single ? <>Líneas del <em>{groups[0].title.toLowerCase()}</em></> : <>¿Con quién quieres <em>hablar?</em></>}</h2>
        <p className="wa-picker-text">{single ? 'Escríbenos a cualquiera de las dos líneas.' : 'El hotel y el glamping tienen sus propias líneas.'}</p>
        <div className={`wa-picker-groups ${single ? 'is-single' : ''}`}>
          {groups.map((g) => (
            <div key={g.line} className="wa-card">
              <div className="wa-card-photo" style={{ backgroundImage: `url("${store.resolve(g.line === 'hotel' ? content.brand.wa_hotel_image : content.brand.wa_glamping_image)}")` }}>
                <span>{g.title} <i>· {SUB[g.line]}</i></span>
              </div>
              <div className="wa-card-lines">
                {g.numbers.map((n, i) => (
                  <a key={n} className="wa-card-btn" href={waLink(n, message)} target="_blank" rel="noopener noreferrer" onClick={onClose} aria-label={`${g.title}, línea ${i + 1}: ${formatPhone(n)}`}>
                    <WhatsAppIcon size={15} />
                    <span>{formatPhone(n)}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        {groups.length === 0 && <p className="wa-picker-text">Aún no hay líneas de WhatsApp configuradas.</p>}
      </motion.div>
    </motion.div>
  );
}
