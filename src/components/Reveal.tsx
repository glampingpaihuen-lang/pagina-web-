import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { EASE } from '../lib/motion';

/** Aparición suave al entrar en pantalla (sube, se aclara y enfoca). */
export function Reveal({ children, as = 'div', delay = 0, className = '', y = 34 }: { children: ReactNode; as?: 'div' | 'li' | 'section'; delay?: number; className?: string; y?: number }) {
  const Comp = as === 'li' ? motion.li : as === 'section' ? motion.section : motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 1.1, ease: EASE, delay: delay / 1000 }}
    >
      {children}
    </Comp>
  );
}
