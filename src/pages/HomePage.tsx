import { ArrivalButton } from '../components/ArrivalModal';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useContent } from '../context/ContentContext';
import { useIntroDone } from '../context/IntroContext';
import { store } from '../data/store';
import { useAsync } from '../lib/useAsync';
import { periodOf } from '../lib/dates';
import { embedUrl } from '../lib/media';
import { EASE } from '../lib/motion';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { IS_EDITOR, ed } from '../lib/editor';
import { Img } from '../components/Img';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { Parallax } from '../components/Parallax';
import { Marquee } from '../components/Marquee';
import { SectionHeading } from '../components/SectionHeading';
import { EventCard } from '../components/EventCard';
import { Gallery } from '../components/Gallery';
import { ReserveBand } from '../components/ReserveBand';

const SLIDE_MS = 7000;
const pad = (n: number) => String(n).padStart(2, '0');

export function HomePage() {
  useDocumentTitle('');
  const { content } = useContent();
  const h = content.home;
  const introDone = useIntroDone();
  const events = useAsync(() => store.listEvents(), []);
  const gallery = useAsync(() => store.listMedia('home'), []);
  const upcoming = (events.data ?? [])
    .filter((e) => periodOf(e.date, e.end_date) !== 'past')
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  const embed = h.hero_video ? embedUrl(h.hero_video) : null;

  // Portada: la foto principal + las primeras fotos de la galería de inicio, en secuencia.
  const slides = useMemo(() => {
    const extra = (gallery.data ?? []).filter((m) => m.kind === 'image').map((m) => m.url);
    // En el editor se deja quieta la foto principal para poder cambiarla.
    if (IS_EDITOR) return [h.hero_image].filter(Boolean);
    return [...new Set([h.hero_image, ...extra].filter(Boolean))].slice(0, 6);
  }, [h.hero_image, gallery.data]);
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    if (h.hero_video || slides.length < 2) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [slides.length, h.hero_video]);
  useEffect(() => {
    // Precarga la siguiente foto para que el cambio sea limpio.
    const next = slides[(slide + 1) % slides.length];
    if (next) new Image().src = store.resolve(next);
  }, [slide, slides]);
  const current = slides[slide % Math.max(slides.length, 1)];

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 260]);
  const heroFade = useTransform(scrollY, [0, 520], [1, 0]);
  const heroLift = useTransform(scrollY, [0, 520], [0, -80]);

  const cards = [
    { to: '/hotel', key: 'hotel_card', title: 'Hotel', text: h.hotel_card, image: h.hotel_card_image, n: '01', verb: 'Descansa' },
    { to: '/glamping', key: 'glamping_card', title: 'Glamping', text: h.glamping_card, image: h.glamping_card_image, n: '02', verb: 'Vive' },
    { to: '/eventos', key: 'events_card', title: 'Eventos', text: h.events_card, image: h.events_card_image, n: '03', verb: 'Celebra' },
  ];
  const appear = (d: number) => ({ initial: { opacity: 0, y: 26 }, animate: introDone ? { opacity: 1, y: 0 } : {}, transition: { duration: 1.2, ease: EASE, delay: d } });

  return (
    <>
      <section className="hero" {...ed('home.hero_image', 'image', 'Foto principal de la portada')}>
        <motion.div className="hero-media" style={{ y: heroY }}>
          {h.hero_video && !embed ? (
            <video src={store.resolve(h.hero_video)} poster={store.resolve(h.hero_image)} autoPlay muted loop playsInline />
          ) : h.hero_video && embed ? (
            <iframe src={`${embed}&autoplay=1&mute=1&controls=0&loop=1&playsinline=1`} title="Video de bienvenida" allow="autoplay; encrypted-media" tabIndex={-1} />
          ) : (
            <AnimatePresence initial={false}>
              <motion.div
                key={current}
                className="hero-slide"
                style={{ backgroundImage: `url("${store.resolve(current)}")` }}
                initial={{ opacity: 0, scale: 1.14 }}
                animate={{ opacity: 1, scale: 1.02, transition: { opacity: { duration: 1.8, ease: 'easeInOut' }, scale: { duration: SLIDE_MS / 1000 + 2, ease: 'linear' } } }}
                exit={{ opacity: 0, transition: { duration: 1.8, ease: 'easeInOut' } }}
              />
            </AnimatePresence>
          )}
        </motion.div>
        <div className="hero-shade" />
        <div className="hero-grain" aria-hidden="true" />

        <motion.div className="hero-content hero-content--d container" style={{ opacity: heroFade, y: heroLift }}>
          <motion.p className="hero-brand" {...appear(0.1)} {...ed('home.hero_kicker', 'text', 'Texto pequeño de la portada')}>{h.hero_kicker}</motion.p>
          <SplitText as="h1" text={h.hero_title} className="hero-title hero-title--d" play={introDone} delay={0.25} stagger={0.09} edit={ed('home.hero_title', 'title', 'Frase principal de la portada')} />
          <motion.p className="hero-sub hero-sub--d" {...appear(0.85)} {...ed('home.hero_subtitle', 'text', 'Texto secundario de la portada')}>{h.hero_subtitle}</motion.p>
          <motion.div className="hero-arrival" {...appear(1)}><ArrivalButton /></motion.div>
        </motion.div>

        {!h.hero_video && slides.length > 1 && (
          <motion.div className="hero-index hero-index--d" aria-label={`Foto ${slide + 1} de ${slides.length}`} initial={{ opacity: 0 }} animate={introDone ? { opacity: 1 } : {}} transition={{ duration: 1.4, delay: 1.3 }}>
            <span className="hero-index-num">{pad(slide + 1)}</span>
            <span className="hero-bars">
              {slides.map((s, i) => (
                <button key={s} onClick={() => setSlide(i)} aria-label={`Ver foto ${i + 1}`} className={i === slide ? 'is-active' : ''}>
                  {i === slide && <motion.i key={slide} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }} />}
                </button>
              ))}
            </span>
            <span className="hero-index-num is-muted">{pad(slides.length)}</span>
          </motion.div>
        )}

        <motion.nav id="experiencias-rapidas" className="hero-links" aria-label="Descubre nuestras experiencias" {...appear(1.1)}>
          {cards.map((c) => (
            <Link key={c.to} to={c.to} className="hero-link">
              <span className="hero-link-img" {...ed(`home.${c.key}_image`, 'image', `Foto de la tarjeta ${c.title}`)}><img src={store.resolve(c.image)} alt="" loading="eager" decoding="async" /></span>
              <span className="hero-link-text"><small>{c.verb}</small><b>{c.title}</b></span>
              <Icon name="arrowRight" size={16} className="hero-link-arrow" />
            </Link>
          ))}
        </motion.nav>
      </section>

      <section className="section intro" id="bienvenida">
        <div className="container intro-grid">
          <div className="intro-text">
            <Reveal><p className="kicker" {...ed('home.intro_kicker', 'text', 'Texto pequeño de la presentación')}><span className="kicker-index">01</span>{h.intro_kicker}</p></Reveal>
            <SplitText text={h.intro_title} className="display" edit={ed('home.intro_title', 'title', 'Título de la presentación')} />
            <Reveal delay={150}>
              <span className="ornament ornament--left" aria-hidden="true"><i /><b /><i /></span>
              <p className="lead" {...ed('home.intro_text', 'textarea', 'Texto de la presentación')}>{h.intro_text}</p>
              <ul className="pillars" {...ed('home.pillars', 'lines', 'Tres palabras de la presentación')}>
                {h.pillars.slice(0, 3).map((p, i) => (
                  <li key={i}><Icon name={['leaf', 'bed', 'sparkle'][i]} size={22} stroke={1.2} /><span>{p}</span></li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="intro-media">
            <motion.div className="intro-img intro-img--a" initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.5, ease: EASE }}>
              <Parallax amount={50}><Img src={h.glamping_card_image} alt="Glamping" {...ed('home.glamping_card_image', 'image', 'Foto del Glamping')} /></Parallax>
            </motion.div>
            <motion.div className="intro-img intro-img--b" initial={{ clipPath: 'inset(0% 0% 100% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.5, ease: EASE, delay: 0.25 }}>
              <Parallax amount={30}><Img src={h.hotel_card_image} alt="Hotel" {...ed('home.hotel_card_image', 'image', 'Foto del Hotel')} /></Parallax>
            </motion.div>
            <motion.span className="intro-seal" aria-hidden="true" initial={{ opacity: 0, scale: 0.7, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}>
              <svg viewBox="0 0 120 120" className="intro-seal-ring"><defs><path id="seal" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs><text><textPath href="#seal">HOTEL ROSALINDA · CAMPESTRE DEL LLANO · </textPath></text></svg>
              <img src={store.resolve(content.brand.seal_image)} alt="" {...ed('brand.seal_image', 'image', 'Ícono del sello giratorio')} />
            </motion.span>
          </div>
        </div>
      </section>

      {(h.marquee.length > 0 || IS_EDITOR) && <div {...ed('home.marquee', 'lines', 'Palabras de la franja que se desliza')}><Marquee words={h.marquee.length ? h.marquee : ['(franja vacía)']} /></div>}

      <section className="section experiences" id="experiencias">
        <div className="container">
          <SectionHeading index="02" kicker={h.experiences.kicker} title={h.experiences.title} path="home.experiences" />
          <div className="exp-grid">
            {cards.map((c, i) => (
              <Reveal key={c.to} delay={i * 140} y={60}>
                <Link to={c.to} className="exp-card">
                  <Parallax amount={40} className="exp-img"><Img src={c.image} alt={c.title} {...ed(`home.${c.key}_image`, 'image', `Foto de la tarjeta ${c.title}`)} /></Parallax>
                  <span className="exp-shade" />
                  <span className="exp-num">{c.n}</span>
                  <span className="exp-body">
                    <span className="exp-title">{c.title}</span>
                    <span className="exp-text" {...ed(`home.${c.key}`, 'textarea', `Texto de la tarjeta ${c.title}`)}>{c.text}</span>
                    <span className="exp-link">Descubrir <Icon name="arrowRight" size={15} /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading index="03" kicker={h.events.kicker} title={h.events.title} path="home.events" textPath="home.events.text">
            {h.events.text && <p>{h.events.text}</p>}
          </SectionHeading>
          {upcoming.length ? (
            <div className="events-grid" {...ed('link:/admin/eventos', 'link', 'Eventos')}>
              {upcoming.map((e, i) => (
                <Reveal key={e.id} delay={i * 120}><EventCard event={e} /></Reveal>
              ))}
            </div>
          ) : (
            !events.loading && <p className="empty-note">Muy pronto anunciaremos nuevos eventos.</p>
          )}
          <Reveal className="center mt-l">
            <Link to="/eventos" className="btn btn--ghost-dark">Ver todos los eventos <Icon name="arrowRight" size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="quote-band" {...ed('home.quote_image', 'image', 'Foto de la frase destacada')}>
        <Parallax amount={120} className="quote-bg-wrap">
          <div className="quote-bg" style={{ backgroundImage: `url("${store.resolve(h.quote_image)}")` }} />
        </Parallax>
        <div className="container quote-inner">
          <motion.span className="quote-mark" aria-hidden="true" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }}>“</motion.span>
          <SplitText as="blockquote" text={h.quote} stagger={0.035} edit={ed('home.quote', 'textarea', 'Frase destacada')} />
        </div>
      </section>

      {(gallery.data?.length ?? 0) > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading index="04" kicker={h.gallery.kicker} title={h.gallery.title} path="home.gallery" />
            <div {...ed('link:/admin/galerias', 'link', 'Galería de Inicio')}><Gallery items={gallery.data ?? []} /></div>
          </div>
        </section>
      )}

      <ReserveBand title={h.reserve.title} text={h.reserve.text} image={h.reserve.image} path="home.reserve" />
    </>
  );
}
