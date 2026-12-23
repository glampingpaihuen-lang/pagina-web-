/**
 * Modo edición: la página se abre dentro del panel de administración (en un
 * iframe con ?editor=1). El panel le manda el contenido en borrador y la página
 * le avisa qué texto o foto tocó la persona. Fuera del panel no hace nada.
 */
import { useSyncExternalStore } from 'react';
import type { SiteContent, Unit } from '../data/types';

const FLAG = 'rosalinda-editor';
const inFrame = typeof window !== 'undefined' && window.parent !== window;

/** Dirección del panel publicado (los paneles en este computador se aceptan en cualquier puerto). */
const CONFIGURED_ADMIN = (import.meta.env.VITE_ADMIN_URL as string | undefined) || 'https://panel-admin-five-rho.vercel.app';
const isLocal = (origin: string) => /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(origin);
function allowedOrigin(origin: string) {
  if (!origin) return false;
  if (CONFIGURED_ADMIN && origin === new URL(CONFIGURED_ADMIN).origin) return true;
  return isLocal(origin);
}

if (inFrame && new URLSearchParams(window.location.search).has('editor')) {
  let parentOrigin = '';
  try {
    parentOrigin = document.referrer ? new URL(document.referrer).origin : '';
  } catch {
    /* sin referencia */
  }
  if (allowedOrigin(parentOrigin)) {
    sessionStorage.setItem(FLAG, '1');
    sessionStorage.setItem(`${FLAG}-origin`, parentOrigin);
  }
}

export const IS_EDITOR = inFrame && sessionStorage.getItem(FLAG) === '1';
// En el editor no se muestra la cortina de entrada.
if (IS_EDITOR) sessionStorage.setItem('rosalinda-intro-visto', '1');

/** Dirección del panel que abrió la página: solo se aceptan mensajes de ahí. */
export const ADMIN_ORIGIN = IS_EDITOR ? sessionStorage.getItem(`${FLAG}-origin`) || '' : '';

export type EditKind = 'text' | 'title' | 'textarea' | 'lines' | 'image' | 'link';

interface EditorState {
  content: SiteContent | null;
  units: Unit[] | null;
  dirty: string[];
  selected: string | null;
}
let state: EditorState = { content: null, units: null, dirty: [], selected: null };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function postToAdmin(msg: Record<string, unknown>) {
  if (IS_EDITOR) window.parent.postMessage({ source: 'rosalinda-site', ...msg }, ADMIN_ORIGIN);
}

let navigateHandler: ((to: string) => void) | null = null;
export const onAdminNavigate = (fn: (to: string) => void) => (navigateHandler = fn);

if (IS_EDITOR) {
  window.addEventListener('message', (e) => {
    if (e.origin !== ADMIN_ORIGIN || e.data?.source !== 'rosalinda-admin') return;
    const d = e.data;
    if (d.type === 'state') {
      state = { content: d.content ?? state.content, units: d.units ?? state.units, dirty: d.dirty ?? state.dirty, selected: d.selected === undefined ? state.selected : d.selected };
      emit();
    } else if (d.type === 'navigate' && typeof d.to === 'string') {
      navigateHandler?.(d.to);
    } else if (d.type === 'focus' && typeof d.path === 'string') {
      const el = document.querySelector(`[data-edit="${CSS.escape(d.path)}"]`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

const subscribe = (l: () => void) => (listeners.add(l), () => listeners.delete(l));
export const useEditorState = () => useSyncExternalStore(subscribe, () => state);

/**
 * Marca un elemento como editable desde el panel. Fuera del modo edición no
 * agrega nada al HTML.
 */
export function ed(path: string, kind: EditKind = 'text', label?: string): Record<string, string> {
  if (!IS_EDITOR) return {};
  return { 'data-edit': path, 'data-edit-kind': kind, ...(label ? { 'data-edit-label': label } : {}) };
}
