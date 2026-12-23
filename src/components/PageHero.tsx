import type { ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { store } from '../data/store';
import { SplitText } from './SplitText';
import { EASE } from '../lib/motion';
import { ed } from '../lib/editor';

export function PageHero({ title, subtitle, image, kicker, logo, children, path }: { title: string; subtitle?: string; image: string; kicker?: string; logo?: ReactNode; children?: ReactNode; path?: string }) {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 220]);
  const bgScale = useTransform(scrollY, [0, 900], [1.04, 1.16]);
  const fade = useTransform(scrollY, [0, 450], [1, 0]);
  const lift = useTransform(scrollY, [0, 450], [0, -60]);
  const anim = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.2, ease: EASE, delay: d } });

  return (
    <section className="page-hero" {...(path ? ed(`${path}.hero_image`, 'image', 'Foto de portada') : {})}>
      <motion.div className="page-hero-bg" style={{ backgroundImage: `url("${store.resolve(image)}")`, y: bgY, scale: bgScale }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4 }} />
      <div className="page-hero-shade" />
      <motion.div className="page-hero-content container" style={{ opacity: fade, y: lift }}>
        {logo && <motion.div className="page-hero-logo" {...anim(0.05)}>{logo}</motion.div>}
        {kicker && <motion.p className="kicker kicker--light" {...anim(0.15)}>{kicker}</motion.p>}
        <SplitText as="h1" text={title} className="page-hero-title" play delay={0.25} edit={path ? ed(`${path}.hero_title`, 'title', 'Título de la portada') : undefined} />
        {subtitle && <motion.p className="page-hero-sub" {...anim(0.6)} {...(path ? ed(`${path}.hero_subtitle`, 'text', 'Subtítulo de la portada') : {})}>{subtitle}</motion.p>}
        {children && <motion.div className="hero-actions" {...anim(0.8)}>{children}</motion.div>}
      </motion.div>
      <motion.span className="page-hero-line" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.4, ease: EASE, delay: 0.9 }} aria-hidden="true" />
    </section>
  );
}
