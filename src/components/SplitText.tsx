import type { ElementType } from 'react';
import { motion } from 'motion/react';
import { plain, tokens } from '../lib/rich';
import { EASE } from '../lib/motion';

/**
 * Título que aparece palabra por palabra, como si subiera desde una línea.
 * Respeta el énfasis *entre asteriscos*.
 */
export function SplitText({ text, as: Tag = 'h2', className = '', delay = 0, stagger = 0.07, play, edit }: { text: string; as?: ElementType; className?: string; delay?: number; stagger?: number; play?: boolean; edit?: Record<string, string> }) {
  const words: { t: string; em: boolean }[] = [];
  tokens(text).forEach((k) => k.t.split(/\s+/).filter(Boolean).forEach((w) => words.push({ t: w, em: k.em })));
  const trigger = play === undefined ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -40px 0px' } } : { animate: play ? 'show' : 'hidden' };

  return (
    <Tag className={`split-text ${className}`} aria-label={plain(text)} {...edit}>
      <motion.span aria-hidden="true" initial="hidden" {...trigger} variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
        {words.map((w, i) => (
          <span key={i}>
            <span className="split-word">
              <motion.span className="split-inner" variants={{ hidden: { y: '115%', rotate: 2 }, show: { y: '0%', rotate: 0, transition: { duration: 1.2, ease: EASE } } }}>
                {w.em ? <em>{w.t}</em> : w.t}
              </motion.span>
            </span>{' '}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
