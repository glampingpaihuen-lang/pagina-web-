import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { SplitText } from './SplitText';
import { EASE } from '../lib/motion';
import { ed } from '../lib/editor';

export function SectionHeading({ kicker, title, children, align = 'center', light = false, index, path, textPath }: { kicker?: string; title: string; children?: ReactNode; align?: 'center' | 'left'; light?: boolean; index?: string; path?: string; textPath?: string }) {
  const fade = (d: number) => ({
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1, ease: EASE, delay: d },
  });
  return (
    <div className={`heading heading--${align} ${light ? 'heading--light' : ''}`}>
      {kicker && (
        <motion.p className="kicker" {...fade(0)} {...(path ? ed(`${path}.kicker`, 'text', 'Texto pequeño de la sección') : {})}>
          {index && <span className="kicker-index">{index}</span>}
          {kicker}
        </motion.p>
      )}
      <SplitText text={title} className="heading-title" edit={path ? ed(`${path}.title`, 'title', 'Título de la sección') : undefined} />
      <motion.span className="ornament" aria-hidden="true" initial={{ opacity: 0, scaleX: 0.3 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}>
        <i /><b /><i />
      </motion.span>
      {children && <motion.div className="heading-text" {...fade(0.35)} {...(textPath ? ed(textPath, 'textarea', 'Texto bajo el título') : {})}>{children}</motion.div>}
    </div>
  );
}
