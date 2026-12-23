import { store } from '../data/store';
import { foto } from '../data/defaults';
import { Reveal } from './Reveal';
import { Parallax } from './Parallax';
import { SplitText } from './SplitText';
import { BookingButton, WhatsAppButton } from './WhatsAppButton';
import { useContent } from '../context/ContentContext';
import type { WaLine } from '../lib/whatsapp';
import { ed } from '../lib/editor';

/** Franja final con foto y botón de reserva; queda pegada al pie de página. */
export function ReserveBand({ title = 'Tu refugio *te espera*', text = 'Escríbenos y te ayudamos a planear tu estadía, tu celebración o tu escapada.', message, image, line, booking = false, path, paths }: { title?: string; text?: string; message?: string; image?: string; line?: WaLine; booking?: boolean; path?: string; paths?: { title: string; text: string; image: string } }) {
  const p = paths ?? (path ? { title: `${path}.title`, text: `${path}.text`, image: `${path}.image` } : null);
  const { content } = useContent();
  const bg = image || foto('piscina-palmeras');
  return (
    <section className="reserve-band" {...(p ? ed(p.image, 'image', 'Foto de la franja de reserva') : {})}>
      <Parallax amount={110} className="reserve-band-bg-wrap"><div className="reserve-band-bg" style={{ backgroundImage: `url("${store.resolve(bg)}")` }} /></Parallax>
      <Reveal className="container reserve-band-inner">
        <p className="kicker kicker--light">Reservas directas</p>
        <SplitText text={title} edit={p ? ed(p.title, 'title', 'Título de la franja de reserva') : undefined} />
        <p {...(p ? ed(p.text, 'textarea', 'Texto de la franja de reserva') : {})}>{text}</p>
        <div className="reserve-band-actions">
          {booking && <BookingButton url={content.contact.booking_url} variant="light" label="Reservar en línea" />}
          <WhatsAppButton message={message} variant="wa" label="Reservar por WhatsApp" line={line} />
        </div>
      </Reveal>
    </section>
  );
}

