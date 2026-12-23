import type { EventItem, MediaItem, MediaOwner, SiteContent, Unit, UnitCategory } from './types';
import { createLocalStore } from './localStore';
import { createSupabaseStore } from './supabaseStore';

export interface Store {
  mode: 'supabase' | 'demo';
  init(): Promise<void>;
  /** Convierte la URL guardada en una que el navegador pueda mostrar. */
  resolve(url: string): string;

  getContent(): Promise<Partial<SiteContent> | null>;
  saveContent(content: SiteContent): Promise<void>;

  listEvents(includeDrafts?: boolean): Promise<EventItem[]>;
  getEvent(id: string): Promise<EventItem | null>;
  saveEvent(event: Omit<EventItem, 'id'> & { id?: string }): Promise<EventItem>;
  deleteEvent(id: string): Promise<void>;

  listMedia(owner: MediaOwner, ownerId?: string | null): Promise<MediaItem[]>;
  addMedia(item: Omit<MediaItem, 'id'>): Promise<MediaItem>;
  updateMedia(id: string, patch: Partial<MediaItem>): Promise<void>;
  deleteMedia(item: MediaItem): Promise<void>;

  listUnits(category?: UnitCategory): Promise<Unit[]>;
  saveUnit(unit: Omit<Unit, 'id'> & { id?: string }): Promise<Unit>;
  deleteUnit(unit: Unit): Promise<void>;

  /** Sube un archivo y devuelve su URL pública y ruta interna. */
  upload(file: File | Blob, folder: string, filename?: string): Promise<{ url: string; path: string }>;
  /** Borra un archivo subido a partir de su URL (ignora enlaces externos). */
  removeFile(url: string | null | undefined): Promise<void>;

  getUser(): Promise<string | null>;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
}

// Datos públicos de la base de datos (la clave publicable está hecha para ir en la página).
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || 'https://xvhosiwxylrspdnplsjp.supabase.co';
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || 'sb_publishable_QqcABvgRHZO7CZVSiL7bGQ_3w0fFuoq';

export const store: Store =
  url && key && !url.includes('xxxx') ? createSupabaseStore(url, key) : createLocalStore();

export { uid } from './uid';
