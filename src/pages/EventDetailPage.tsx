import { Link, useParams } from 'react-router-dom';
import { store } from '../data/store';
import { useAsync } from '../lib/useAsync';
import { formatDate, periodOf } from '../lib/dates';
import { PageHero } from '../components/PageHero';
import { Gallery } from '../components/Gallery';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { EventCard } from '../components/EventCard';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

export function EventDetailPage() {
  const { id = '' } = useParams();
  const { data, loading } = useAsync(async () => {
    const [event, media, all] = await Promise.all([store.getEvent(id), store.listMedia('event', id), store.listEvents()]);
    return { event, media, all };
  }, [id]);
  useDocumentTitle(data?.event?.title ?? 'Evento');

  if (loading) return <div className="page-loading"><span className="spinner" /></div>;
  const event = data?.event;
  if (!event || !event.published) return <NotFoundPage />;

  const past = periodOf(event.date, event.end_date) === 'past';
  const others = (data!.all ?? []).filter((e) => e.id !== event.id && periodOf(e.date, e.end_date) !== 'past').slice(0, 3);
  const photos = data!.media.filter((m) => m.kind === 'image').length;
  const videos = data!.media.length - photos;

  return (
    <>
      <PageHero kicker={past ? 'Evento realizado' : 'Próximo evento'} title={event.title} subtitle={event.summary} image={event.cover_url} />

      <section className="section">
        <div className="container event-detail">
          <Reveal className="event-info">
            <ul>
              <li><Icon name="calendar" size={18} /><span><small>Fecha</small>{formatDate(event.date, event.end_date)}</span></li>
              {event.time && <li><Icon name="clock" size={18} /><span><small>Hora</small>{event.time}</span></li>}
              {event.location && <li><Icon name="pin" size={18} /><span><small>Lugar</small>{event.location}</span></li>}
              {event.price && <li><Icon name="tag" size={18} /><span><small>Valor</small>{event.price}</span></li>}
            </ul>
            <WhatsAppButton
              label={past ? 'Quiero un evento así' : 'Reservar mi cupo'}
              message={past ? `Hola, vi el evento "${event.title}" y quiero información para organizar algo similar.` : `Hola, quiero reservar cupo para "${event.title}" (${formatDate(event.date, event.end_date)}).`}
            />
          </Reveal>
          <Reveal className="event-desc" delay={120}>
            {event.description.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
            <Link to="/eventos" className="link-arrow back-link"><Icon name="arrowLeft" size={15} /> Volver a eventos</Link>
          </Reveal>
        </div>
      </section>

      {data!.media.length > 0 && (
        <section className="section section--sand">
          <div className="container">
            <div className="heading heading--center">
              <p className="kicker">Galería del evento</p>
              <h2 className="heading-title">Fotografías{videos ? <> y <em>videos</em></> : ''}</h2>
              <p className="heading-text">{photos} {photos === 1 ? 'foto' : 'fotos'}{videos ? ` · ${videos} ${videos === 1 ? 'video' : 'videos'}` : ''}</p>
            </div>
            <Gallery items={data!.media} />
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="heading heading--center"><p className="kicker">Agenda</p><h2 className="heading-title">Otros eventos</h2></div>
            <div className="events-grid">{others.map((e) => <EventCard key={e.id} event={e} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
