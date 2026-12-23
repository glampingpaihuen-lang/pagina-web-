import { store } from '../data/store';
import type { UnitCategory } from '../data/types';
import { IS_EDITOR, useEditorState } from './editor';
import { useAsync } from './useAsync';

/** Domos o habitaciones; dentro del panel muestra el borrador que se está editando. */
export function useUnits(cat: UnitCategory) {
  const saved = useAsync(() => store.listUnits(cat), [cat]);
  const editor = useEditorState();
  if (IS_EDITOR && editor.units) {
    return { ...saved, data: editor.units.filter((u) => u.category === cat).sort((a, b) => a.sort_order - b.sort_order) };
  }
  return saved;
}
