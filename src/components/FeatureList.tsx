import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { ed } from '../lib/editor';

export function FeatureList({ items, path, label = 'Lista (una por línea)' }: { items: string[]; path?: string; label?: string }) {
  return (
    <ul className="feature-list" {...(path ? ed(path, 'lines', label) : {})}>
      {items.map((t, i) => (
        <Reveal as="li" key={t + i} delay={(i % 4) * 60}>
          <span className="feature-check"><Icon name="check" size={14} stroke={2} /></span>
          {t}
        </Reveal>
      ))}
    </ul>
  );
}
