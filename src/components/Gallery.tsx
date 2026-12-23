import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { MediaItem } from '../data/types';
import { EASE } from '../lib/motion';
import { Lightbox } from './Lightbox';
import { MediaThumb } from './MediaThumb';
import { Icon } from './Icon';

type Item = Pick<MediaItem, 'id' | 'kind' | 'url' | 'caption'>;
type Filter = 'all' | 'image' | 'video';

/**
 * Galería audiovisual en mosaico. Si hay fotos y videos aparecen filtros.
 * Los videos subidos se previsualizan al pasar el cursor.
 */
export function Gallery({ items, layout = 'mosaic', limit }: { items: Item[]; layout?: 'mosaic' | 'grid'; limit?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');
  const photos = items.filter((i) => i.kind === 'image').length;
  const videos = items.length - photos;
  const filtered = filter === 'all' ? items : items.filter((i) => i.kind === filter);
  const visible = limit && !showAll ? filtered.slice(0, limit) : filtered;
  if (!items.length) return <p className="empty-note">Pronto compartiremos más fotografías.</p>;

  const hoverPlay = (e: React.MouseEvent, play: boolean) => {
    const v = (e.currentTarget as HTMLElement).querySelector('video');
    if (!v) return;
    if (play) v.play().catch(() => {});
    else {
      v.pause();
      v.currentTime = 2;
    }
  };

  return (
    <>
      {photos > 0 && videos > 0 && (
        <div className="gallery-filters" role="tablist" aria-label="Tipo de contenido">
          {([['all', `Todo · ${items.length}`], ['image', `Fotos · ${photos}`], ['video', `Videos · ${videos}`]] as [Filter, string][]).map(([id, label]) => (
            <button key={id} role="tab" aria-selected={filter === id} className={`gallery-filter ${filter === id ? 'is-active' : ''}`} onClick={() => { setFilter(id); setShowAll(false); }}>
              {filter === id && <motion.span layoutId="gallery-filter-pill" className="gallery-filter-pill" transition={{ duration: 0.5, ease: EASE }} />}
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
      <motion.div layout className={`gallery gallery--${layout}`}>
        <AnimatePresence mode="popLayout">
          {visible.map((it, i) => (
            <motion.div
              layout
              key={it.id}
              className="gallery-cell"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
              viewport={{ once: true, margin: '0px 0px -40px 0px' }}
              transition={{ duration: 1, ease: EASE, delay: (i % 4) * 0.08 }}
            >
              <button className="gallery-item" onClick={() => setOpen(i)} onMouseEnter={(e) => hoverPlay(e, true)} onMouseLeave={(e) => hoverPlay(e, false)} aria-label={it.caption ? `Ver ${it.caption}` : 'Ver en grande'}>
                <MediaThumb item={it} />
                {it.kind === 'image' && <span className="gallery-hover"><Icon name="plus" size={18} stroke={1.2} /></span>}
                {it.caption && <span className="gallery-caption">{it.caption}</span>}
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {limit && filtered.length > limit && (
        <div className="center mt-l">
          <button className="btn btn--ghost-dark" onClick={() => setShowAll((s) => !s)}>
            {showAll ? 'Ver menos' : `Ver los ${filtered.length} elementos`}
          </button>
        </div>
      )}
      <AnimatePresence>{open !== null && <Lightbox key="lb" items={visible} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}</AnimatePresence>
    </>
  );
}
