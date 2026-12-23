import { useLocation } from 'react-router-dom';
import { useWaPicker } from '../context/WaPickerContext';
import { lineForPath, type WaLine } from '../lib/whatsapp';
import { WhatsAppIcon } from './Icon';

type Variant = 'gold' | 'ghost' | 'ghost-dark' | 'dark' | 'light' | 'wa' | 'outline';

/** Botón de WhatsApp: abre el selector con las líneas del hotel, del glamping o de ambos. */
export function WhatsAppButton({ message, label = 'Reservar por WhatsApp', variant = 'gold', className = '', line, tabIndex }: { message?: string; label?: string; variant?: Variant; className?: string; line?: WaLine; tabIndex?: number }) {
  const open = useWaPicker();
  return (
    <button type="button" className={`btn btn--${variant} ${className}`} onClick={() => open({ line, message })} tabIndex={tabIndex}>
      <WhatsAppIcon size={17} />
      <span>{label}</span>
    </button>
  );
}

/** Botón de reserva en línea (motor Lobby). */
export function BookingButton({ url, label = 'Reservar ahora', variant = 'gold', className = '' }: { url: string; label?: string; variant?: Variant; className?: string }) {
  if (!url) return null;
  return (
    <a className={`btn btn--${variant} ${className}`} href={url} target="_blank" rel="noopener noreferrer">
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsApp() {
  const open = useWaPicker();
  const { pathname } = useLocation();
  return (
    <button type="button" className="wa-float" onClick={() => open({ line: lineForPath(pathname) })} aria-label="Reservar por WhatsApp">
      <WhatsAppIcon size={26} />
    </button>
  );
}
