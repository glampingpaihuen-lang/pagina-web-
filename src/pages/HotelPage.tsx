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
import { ServicesMosaic } from '../components/ServicesMosaic';
import { Gallery } from '../components/Gallery';
import { ReserveBand } from '../components/ReserveBand';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useUnits } from '../lib/useUnits';
import { ed } from '../lib/editor';

const MSG = 'Hola, quiero reservar una habitación en el Hotel Rosalinda Campestre del Llano.';

export function HotelPage() {
  useDocumentTitle('Hotel');
  const { content } = useContent();
  const h = content.hotel;
  const units = useUnits('hotel');
  const gallery = useAsync(() => store.listMedia('hotel'), []);
  const side = gallery.data?.[0]?.url ?? h.hero_image;

  return (
    <>
      <PageHero path="hotel" kicker="Hotel Rosalinda" title={h.hero_title} subtitle={h.hero_subtitle} image={h.hero_image}>
        <BookingButton url={content.contact.booking_url} label="Reservar ahora" />
        <WhatsAppButton variant="ghost" message={MSG} line="hotel" />
      </PageHero>

      <section className="section">
        <div className="container split split--flip">
          <Reveal className="split-media"><Parallax amount={50}><Img src={side} alt="Hotel Rosalinda" {...ed('link:/admin/galerias', 'link', 'Galería del Hotel (esta foto sale de la galería)')} /></Parallax></Reveal>
          <Reveal className="split-text" delay={120}>
            <p className="kicker" {...ed('hotel.intro_kicker', 'text', 'Texto pequeño')}>{h.intro_kicker}</p>
            <SplitText text={h.intro_title} className="display" edit={ed('hotel.intro_title', 'title', 'Título del hotel')} />
            <span className="ornament ornament--left" aria-hidden="true"><i /><b /><i /></span>
            <p className="lead" {...ed('hotel.intro_text', 'textarea', 'Texto del hotel')}>{h.intro_text}</p>
            <WhatsAppButton variant="dark" message={MSG} line="hotel" />
          </Reveal>
        </div>
      </section>

      {(units.data?.length ?? 0) > 0 && (
        <section className="section section--sand">
          <div className="container">
            <SectionHeading index="02" kicker={h.rooms.kicker} title={h.rooms.title} path="hotel.rooms" />
            <div className="units">{units.data!.map((u, i) => <UnitCard key={u.id} unit={u} index={i} />)}</div>
          </div>
        </section>
      )}

      {h.spaces.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading index="03" kicker={h.spaces_heading.kicker} title={h.spaces_heading.title} path="hotel.spaces_heading" />
            <div className="spaces">
              {h.spaces.map((s, i) => (
                <Reveal key={s.title + i} delay={i * 110} className="space">
                  <div className="space-media" {...ed(`hotel.spaces.${i}.image`, 'image', 'Foto de la instalación')}><Parallax amount={36}><Img src={s.image} alt={s.title} /></Parallax></div>
                  <h3 {...ed(`hotel.spaces.${i}.title`, 'text', 'Nombre de la instalación')}>{s.title}</h3>
                  <p {...ed(`hotel.spaces.${i}.text`, 'textarea', 'Descripción de la instalación')}>{s.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--forest">
        <div className="container amenities">
          <SectionHeading kicker={h.services_heading.kicker} index="04" title={h.services_heading.title} align="left" light path="hotel.services_heading" />
          <div className="svc-desktop"><FeatureList items={h.services} path="hotel.services" label="Servicios (uno por línea)" /></div>
          <ServicesMosaic items={h.services} photos={h.services_photos} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading index="05" kicker={h.gallery.kicker} title={h.gallery.title} path="hotel.gallery" />
          <div {...ed('link:/admin/galerias', 'link', 'Galería del Hotel')}><Gallery items={gallery.data ?? []} limit={9} /></div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container info-block">
          <Reveal>
            <p className="kicker" {...ed('hotel.stay.kicker')}>{h.stay.kicker}</p>
            <h2 className="display-sm" {...ed('hotel.stay.title', 'text', 'Título')}>{h.stay.title}</h2>
          </Reveal>
          <Reveal delay={100}>
            <FeatureList items={h.stay_info} path="hotel.stay_info" label="Información de alojamiento (una por línea)" />
            <div className="mt-m"><WhatsAppButton variant="dark" message={MSG} line="hotel" /></div>
          </Reveal>
        </div>
      </section>

      <ReserveBand title={h.reserve.title} text={h.reserve.text} message={MSG} line="hotel" booking image={h.reserve.image} path="hotel.reserve" />
    </>
  );
}
