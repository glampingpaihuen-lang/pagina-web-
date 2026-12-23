import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * Imagen con desplazamiento suave al hacer scroll. El contenedor recorta
 * y el contenido se mueve un poco más lento que la página.
 */
export function Parallax({ children, amount = 60, className = '' }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  return (
    <div ref={ref} className={`parallax ${className}`}>
      <motion.div className="parallax-inner" style={{ y, top: -amount, bottom: -amount }}>
        {children}
      </motion.div>
    </div>
  );
}
