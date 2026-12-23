import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE, EASE_IN_OUT } from '../lib/motion';
import { useContent } from './ContentContext';
import { store } from '../data/store';

const KEY = 'rosalinda-intro-visto';
const IntroCtx = createContext(true);
/** true cuando la cortina de bienvenida ya se levantó (o no hubo cortina). */
export const useIntroDone = () => useContext(IntroCtx);

/**
 * Bienvenida de la primera visita: la foto de portada del hotel, desenfocada
 * y en penumbra, con el logo encima. Luego la foto se enfoca y se aclara,
 * y aparece la portada. Solo una vez por sesión y nunca si el visitante
 * pidió reducir animaciones.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [show] = useState(() => {
    try {
      return window.location.pathname === '/' && !sessionStorage.getItem(KEY) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });
  const [done, setDone] = useState(!show);
  const { content } = useContent();
  const photo = store.resolve(content.home.hero_image);

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem(KEY, '1');
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      setDone(true);
      document.body.style.overflow = '';
    }, 2100);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
    };
  }, [show]);

  return (
    <IntroCtx.Provider value={done}>
      {children}
      <AnimatePresence>
        {!done && (
          <motion.div className="curtain" exit={{ opacity: 0 }} transition={{ duration: 1.3, ease: EASE_IN_OUT }}>
            <motion.div
              className="curtain-photo"
              style={{ backgroundImage: `url("${photo}")` }}
              initial={{ scale: 1.18, filter: 'blur(18px) brightness(0.45)' }}
              animate={{ scale: 1.12, filter: 'blur(14px) brightness(0.5)' }}
              exit={{ scale: 1.14, filter: 'blur(0px) brightness(1)' }}
              transition={{ duration: 2.2, ease: EASE }}
            />
            <div className="curtain-shade" />
            <motion.img
              src={store.resolve(content.brand.logo_light)}
              alt=""
              className="curtain-logo"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            />
            <motion.span className="curtain-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, ease: EASE_IN_OUT, delay: 0.4 }} />
            <motion.span className="curtain-place" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }}>
              Villavicencio · Meta
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroCtx.Provider>
  );
}
