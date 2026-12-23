import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE } from '../lib/motion';
import { useContent } from '../context/ContentContext';
import { store } from '../data/store';
import { useAsync } from '../lib/useAsync';
import { MONTHS, periodOf, type EventPeriod } from '../lib/dates';
import { PageHero } from '../components/PageHero';
import { EventCard } from '../components/EventCard';
import { SectionHeading } from '../components/SectionHeading';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { ReserveBand } from '../components/ReserveBand';
import { ed } from '../lib/editor';
import { useDocumentTitle } from '../lib/useDocumentTitle';

type Tab = EventPeriod | 'all';
const TABS: { id: Tab; label: string }[] = [
  { id: 'month', label: 'Este mes' },
  { id: 'upcoming', label: 'Próximos' },
  { id: 'past', label: 'Realizados' },
  { id: 'all', label: 'Todos' },
];

export function EventsPage() {
  useDocumentTitle('Eventos');
  const { content } = useContent();
  const ev = content.events;
  const { data, loading, error } = useAsync(() => store.listEvents(), []);
  const all = data ?? [];
  const [tab, setTab] = useState<Tab | null>(null);
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const counts = useMemo(() => {
    const c = { month: 0, upcoming: 0, past: 0, all: all.length };
    all.forEach((e) => c[periodOf(e.date, e.end_date)]++);
    return c;
  }, [all]);
  // Si no hay eventos este mes, se abre directamente en "Próximos".
  const activeTab: Tab = tab ?? (counts.month ? 'month' : counts.upcoming ? 'upcoming' : 'all');

  const years = useMemo(() => {
    const ys = new Set(all.map((e) => e.date.slice(0, 4)));
    ys.add(String(new Date().getFullYear()));
    return [...ys].sort().reverse();
  }, [all]);

  const filtered = all
    .filter((e) => activeTab === 'all' || periodOf(e.date, e.end_date) === activeTab)
    .filter((e) => !year || e.date.startsWith(year))
    .filter((e) => !month || e.date.slice(5, 7) === month)
    .sort((a, b) => (activeTab === 'past' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  const hasFilters = month || year;

  return (
    <>
      <PageHero path="events" kicker="Hotel Rosalinda" title={ev.hero_title} subtitle={ev.hero_subtitle} image={ev.hero_image} />

      <section className="section">
        <div className="container">
          <SectionHeading index="01" kicker={ev.agenda.kicker} title={ev.agenda.title} path="events.agenda" textPath="events.agenda.text">
            {ev.agenda.text && <p>{ev.agenda.text}</p>}
          </SectionHeading>

          <div className="filters">
            <div className="tabs" role="tablist" aria-label="Tipo de evento">
              {TABS.map((t) => (
                <button key={t.id} role="tab" aria-selected={activeTab === t.id} className={`tab ${activeTab === t.id ? 'is-active' : ''}`} onClick={() => setTab(t.id)}>
                  {activeTab === t.id && <motion.span layoutId="events-tab-pill" className="tab-pill" transition={{ duration: 0.5, ease: EASE }} />}
                  <span className="tab-label">{t.label} <span className="tab-count">{counts[t.id]}</span></span>
                </button>
              ))}
            </div>
            <div className="selects">
              <label className="select">
                <span>Mes</span>
                <select value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Filtrar por mes">
                  <option value="">Todos</option>
                  {MONTHS.map((m, i) => <option key={m} value={String(i + 1).padStart(2, '0')}>{m[0].toUpperCase() + m.slice(1)}</option>)}
                </select>
              </label>
              <label className="select">
                <span>Año</span>
                <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="Filtrar por año">
                  <option value="">Todos</option>
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </label>
              {hasFilters && <button className="clear-filters" onClick={() => { setMonth(''); setYear(''); }}>Limpiar</button>}
            </div>
          </div>

          {error && <p className="empty-note">No pudimos cargar los eventos. Intenta de nuevo más tarde.</p>}
          {loading ? (
            <div className="events-grid">{[0, 1, 2].map((i) => <div key={i} className="skeleton event-skeleton" />)}</div>
          ) : filtered.length ? (
            <motion.div layout className="events-grid" {...ed('link:/admin/eventos', 'link', 'Eventos')}>
              <AnimatePresence mode="popLayout">
                {filtered.map((e, i) => (
                  <motion.div
                    layout
                    key={e.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: (i % 3) * 0.08 } }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
                    transition={{ layout: { duration: 0.6, ease: EASE } }}
                  >
                    <EventCard event={e} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="empty-state">
              <p className="display-sm">No hay eventos para esta búsqueda</p>
              <p>Prueba con otro mes o año, o escríbenos para conocer lo que estamos preparando.</p>
              {hasFilters && <button className="btn btn--ghost-dark" onClick={() => { setMonth(''); setYear(''); }}>Ver todos</button>}
            </div>
          )}
        </div>
      </section>

      <ReserveBand title={ev.private_title} text={ev.private_text} message="Hola, quiero cotizar un evento privado en el Hotel Rosalinda." image={ev.private_image} paths={{ title: 'events.private_title', text: 'events.private_text', image: 'events.private_image' }} />
    </>
  );
}
