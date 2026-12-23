import { Link } from 'react-router-dom';
import { LogoImage } from './Logo';
import { Icon } from './Icon';
import { useContent } from '../context/ContentContext';
import { formatPhone, waGroups, waLink } from '../lib/whatsapp';
import { ed } from '../lib/editor';

/** Pie de página: barra negra delgada con menú, logo al centro y contacto. */
export function Footer() {
  const { content } = useContent();
  const c = content.contact;
  const socials = [
    { name: 'instagram', url: c.instagram, label: 'Instagram' },
    { name: 'facebook', url: c.facebook, label: 'Facebook' },
    { name: 'tiktok', url: c.tiktok, label: 'TikTok' },
  ].filter((s) => s.url);
  const place = [c.address, c.city].filter(Boolean).join(', ');

  return (
    <footer className="footer footer--bar">
      <div className="footer-main">
        <nav className="footer-nav" aria-label="Pie de página">
          <Link to="/">Inicio</Link>
          <Link to="/eventos">Eventos</Link>
          <Link to="/glamping">Glamping</Link>
          <Link to="/hotel">Hotel</Link>
        </nav>
        <Link to="/" className="footer-logo" aria-label="Hotel Rosalinda, ir al inicio">
          <LogoImage light height={66} />
        </Link>
        <div className="footer-contact-row" {...ed('link:/admin/contacto', 'link', 'Datos de contacto y WhatsApp')}>
          {waGroups(c).map((g) => (
            <span key={g.line} className="footer-lines">
              <Icon name="whatsapp" size={15} />
              <b>{g.title}</b>
              {g.numbers.map((n, i) => (
                <span key={n}>{i > 0 && <i aria-hidden="true">·</i>}<a href={waLink(n, c.whatsapp_message)} target="_blank" rel="noopener noreferrer">{formatPhone(n)}</a></span>
              ))}
            </span>
          ))}
          {place && (c.maps_url ? <a href={c.maps_url} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={15} /> {place}</a> : <span><Icon name="pin" size={15} /> {place}</span>)}
          {socials.length > 0 && (
            <span className="footer-social">
              {socials.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Icon name={s.name} size={16} /></a>
              ))}
            </span>
          )}
        </div>
      </div>
      <div className="footer-bottom-bar">
        <span>© {new Date().getFullYear()} Hotel Rosalinda Campestre del Llano{c.hours ? ` · ${c.hours}` : ''}</span>
      </div>
    </footer>
  );
}

