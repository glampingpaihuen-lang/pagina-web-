import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { IS_EDITOR, onAdminNavigate, postToAdmin, useEditorState } from '../lib/editor';

/**
 * Solo dentro del panel: al tocar un texto o una foto avisa al panel cuál es,
 * resalta lo seleccionado y marca en dorado lo que ya se cambió.
 */
export function EditorOverlay() {
  if (!IS_EDITOR) return null;
  return <Overlay />;
}

function Overlay() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { dirty, selected } = useEditorState();

  useEffect(() => {
    document.documentElement.classList.add('is-editor');
    onAdminNavigate((to) => navigate(to));
    postToAdmin({ type: 'ready' });
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-edit]');
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      postToAdmin({ type: 'select', path: el.dataset.edit, kind: el.dataset.editKind, label: el.dataset.editLabel ?? '' });
    };
    let hovered: HTMLElement | null = null;
    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-edit]') ?? null;
      if (el === hovered) return;
      hovered?.classList.remove('is-hover');
      hovered = el;
      el?.classList.add('is-hover');
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('mouseover', onOver);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('mouseover', onOver);
    };
  }, [navigate]);

  useEffect(() => {
    postToAdmin({ type: 'location', path: pathname });
  }, [pathname]);

  // Marca lo cambiado y lo seleccionado; se repite cuando la página dibuja algo nuevo.
  useEffect(() => {
    const set = new Set(dirty);
    const apply = () => {
      document.querySelectorAll<HTMLElement>('[data-edit]').forEach((el) => {
        const p = el.dataset.edit!;
        el.classList.toggle('is-edited', set.has(p));
        el.classList.toggle('is-selected', p === selected);
      });
    };
    apply();
    const obs = new MutationObserver(() => apply());
    obs.observe(document.body, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, [dirty, selected]);

  return null;
}
