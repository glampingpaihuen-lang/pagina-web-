import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo, PaihuenLogo } from './Logo';
import { Icon } from './Icon';
import { WhatsAppButton } from './WhatsAppButton';
import { lineForPath } from '../lib/whatsapp';

const NAV = [
  { to: '/', label: 'Inicio' },
  { to: '/eventos', label: 'Eventos' },
  { to: '/glamping', label: 'Glamping' },
  { to: '/hotel', label: 'Hotel' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const { scrollY } = useScroll();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const line = lineForPath(pathname);
  // En Hotel, Glamping y Eventos el menú es un botón con la palabra "Menú"; en Inicio queda el ícono.
  const pill = pathname !== '/';

  // Se oculta al bajar y reaparece al subir, para dejar respirar las fotos.
  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 40);
    const delta = y - last.current;
    if (Math.abs(delta) > 6) setHidden(delta > 0 && y > 320);
    last.current = y;
  });
  useEffect(() => setScrolled(window.scrollY > 40), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-inner">
        <div className="header-brands">
          <Link to="/" className="header-logo" aria-label="Hotel Rosalinda, ir al inicio">
            <Logo compact={scrolled} light={!scrolled || open} />
          </Link>
          <span className="header-brands-sep" aria-hidden="true" />
          <Link to="/glamping" className="header-paihuen" aria-label="Glamping Paihuen">
            <PaihuenLogo size={scrolled ? 46 : 58} />
          </Link>
        </div>
        <nav className="nav" aria-label="Principal">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav-link">
              {n.label}
            </NavLink>
          ))}
        </nav>
        <WhatsAppButton variant="outline" className="header-cta" line={line} />
        <button className={`burger ${pill ? 'has-pill' : ''}`} onClick={() => setOpen((o) => !o)} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} size={24} stroke={1.2} />
        </button>
        {pill && (
          <button className="menu-pill" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} size={18} stroke={1.8} />
            <span>{open ? 'Cerrar' : 'Menú'}</span>
          </button>
        )}
      </div>

      <div className="mobile-menu" aria-hidden={!open}>
        <nav>
          {NAV.map((n, i) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="mobile-link" style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }} tabIndex={open ? 0 : -1}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <WhatsAppButton variant="gold" line={line} tabIndex={open ? 0 : -1} />
      </div>
    </header>
  );
}
