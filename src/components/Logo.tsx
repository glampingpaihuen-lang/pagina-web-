import { useContent } from '../context/ContentContext';
import { store } from '../data/store';
import { ed } from '../lib/editor';

/**
 * Logos de la marca. Se cambian desde el panel (Textos y portadas → Marca);
 * por defecto son los archivos de public/logo/.
 */
export function LogoImage({ light = false, height = 64, className = '' }: { light?: boolean; height?: number; className?: string }) {
  const { content } = useContent();
  const src = light ? content.brand.logo_light : content.brand.logo_dark;
  return (
    <img
      src={store.resolve(src)}
      alt="Hotel Rosalinda Campestre del Llano"
      height={height}
      style={{ height, width: 'auto' }}
      className={`logo-img ${className}`}
      {...ed(light ? 'brand.logo_light' : 'brand.logo_dark', 'image', light ? 'Logo del hotel (letras claras)' : 'Logo del hotel (letras oscuras)')}
      decoding="async"
    />
  );
}

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <span className={`logo ${compact ? 'logo--compact' : ''}`}>
      <LogoImage light={light} height={compact ? 50 : 66} />
    </span>
  );
}

/** Sello del Glamping Paihuen. */
export function PaihuenLogo({ size = 56, className = '' }: { size?: number; className?: string }) {
  const { content } = useContent();
  return <img src={store.resolve(content.brand.logo_paihuen)} alt="Glamping Paihuen" width={size} height={size} className={`paihuen-logo ${className}`} decoding="async" {...ed('brand.logo_paihuen', 'image', 'Sello Glamping Paihuen')} />;
}
