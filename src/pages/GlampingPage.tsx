import { useContent } from '../context/ContentContext';
import { store } from '../data/store';
import { useAsync } from '../lib/useAsync';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { BookingButton, WhatsAppButton } from '../components/WhatsAppButton';
import { Reveal } from '../components/Reveal';
import { Img } from '../components/Img';
import { Parallax } from '../components/Parallax';
import { SplitText } from '../components/SplitText';
import { UnitCard } from '../components/UnitCard';
import { FeatureList } from '../components/FeatureList';
import { Gallery } from '../components/Gallery';
import { ReserveBand } from '../components/ReserveBand';
import { Icon } from '../components/Icon';
import { PaihuenLogo } from '../components/Logo';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useUnits } from '../lib/useUnits';
import { ed } from '../lib/editor';

const MSG = 'Hola, quiero consultar disponibilidad para el glamping del Hotel Rosalinda.';

export function GlampingPage() {
  useDocumentTitle('Glamping');
  const { content } = useContent();
  const g = content.glamping;
  const units = useUnits('glamping');
  const gallery = useAsync(() => store.listMedia('glamping'), []);
  const side = gallery.data?.[1]?.url ?? g.hero_image;

  return (
    <>
      <PageHero path="glamping" kicker="Hotel Rosalinda" logo={<span {...ed('brand.logo_paihuen', 'image', 'Sello Glamping Paihuen')}><PaihuenLogo size={120} /></span>} title={g.hero_title} subtitle={g.hero_subtitle} image={g.hero_image}>
        <BookingButton url={content.contact.booking_url} label="Reservar ahora" />
        <WhatsAppButton variant="ghost" label="Consultar disponibilidad" message={MSG} line="glamping" />
      </PageHero>

      <section className="section">
        <div className="container split">
          <Reveal className="split-media"><Parallax amount={50}><Img src={side} alt="Experiencia de glamping" {...ed('link:/admin/galerias', 'link', 'Galería del Glamping (esta foto sale de la galería)')} /></Parallax></Reveal>
          <Reveal className="split-text" delay={120}>
            <p className="kicker" {...ed('glamping.intro_kicker', 'text', 'Texto pequeño')}>{g.intro_kicker}</p>
            <SplitText text={g.intro_title} className="display" edit={ed('glamping.intro_title', 'title', 'Título de la experiencia')} />
            <span className="ornament ornament--left" aria-hidden="true"><i /><b /><i /></span>
            <p className="lead" {...ed('glamping.intro_text', 'textarea', 'Texto de la experiencia')}>{g.intro_text}</p>
            <div className="highlights">
              {g.highlights.map((h, i) => (
                <div key={h.title + i} className="highlight">
                  <Icon name="sparkle" size={18} stroke={1.2} />
                  <div><h3 {...ed(`glamping.highlights.${i}.title`, 'text', 'Punto destacado · título')}>{h.title}</h3><p {...ed(`glamping.highlights.${i}.text`, 'textarea', 'Punto destacado · texto')}>{h.text}</p></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {(units.data?.length ?? 0) > 0 && (
        <section className="section section--sand">
          <div className="container">
            <SectionHeading index="02" kicker={g.rooms.kicker} title={g.rooms.title} path="glamping.rooms" />
            <div className="units">{units.data!.map((u, i) => <UnitCard key={u.id} unit={u} index={i} />)}</div>
          </div>
        </section>
      )}

      <section className="section section--forest">
        <div className="container amenities">
          <SectionHeading kicker={g.amenities_heading.kicker} index="03" title={g.amenities_heading.title} align="left" light path="glamping.amenities_heading" />
          <FeatureList items={g.amenities} path="glamping.amenities" label="Comodidades (una por línea)" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading index="04" kicker={g.gallery.kicker} title={g.gallery.title} path="glamping.gallery" />
          <div {...ed('link:/admin/galerias', 'link', 'Galería del Glamping')}><Gallery items={gallery.data ?? []} limit={9} /></div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container info-block">
          <Reveal>
            <p className="kicker" {...ed('glamping.stay.kicker')}>{g.stay.kicker}</p>
            <h2 className="display-sm" {...ed('glamping.stay.title', 'text', 'Título')}>{g.stay.title}</h2>
          </Reveal>
          <Reveal delay={100}>
            <FeatureList items={g.stay_info} path="glamping.stay_info" label="Información de alojamiento (una por línea)" />
            <div className="mt-m"><WhatsAppButton variant="dark" label="Consultar disponibilidad" message={MSG} line="glamping" /></div>
          </Reveal>
        </div>
      </section>

      <ReserveBand title={g.reserve.title} text={g.reserve.text} message={MSG} line="glamping" booking image={g.reserve.image} path="glamping.reserve" />
    </>
  );
}
