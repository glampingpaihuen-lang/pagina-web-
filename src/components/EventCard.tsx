import { Link } from 'react-router-dom';
import type { EventItem } from '../data/types';
import { MONTHS, parseDate, periodOf } from '../lib/dates';
import { Img } from './Img';
import { Icon } from './Icon';

const LABEL = { month: 'Este mes', upcoming: 'Próximo', past: 'Realizado' } as const;

export function EventCard({ event }: { event: EventItem }) {
  const d = parseDate(event.date);
  const period = periodOf(event.date, event.end_date);
  return (
    <Link to={`/eventos/${event.id}`} className="event-card">
      <div className="event-card-media">
        <Img src={event.cover_url} alt={event.title} />
        <span className="event-date">
          <b>{d.getDate()}</b>
          <span>{MONTHS[d.getMonth()].slice(0, 3)}</span>
          <small>{d.getFullYear()}</small>
        </span>
        <span className={`event-badge event-badge--${period}`}>{LABEL[period]}</span>
      </div>
      <div className="event-card-body">
        <h3>{event.title}</h3>
        {event.summary && <p>{event.summary}</p>}
        <ul className="event-meta">
          {event.time && <li><Icon name="clock" size={14} />{event.time}</li>}
          {event.location && <li><Icon name="pin" size={14} />{event.location}</li>}
        </ul>
        <span className="link-arrow">Ver evento <Icon name="arrowRight" size={15} /></span>
      </div>
    </Link>
  );
}
