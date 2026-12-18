import { useState } from 'react';

export interface SciPloraLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
  /** Set true for above-the-fold logo instances to load eagerly with high fetch priority. */
  priority?: boolean;
}

export const SCIPLORA_MAIN_LOGO_SRC = '/assets/optimized/sciplora_main_logo.webp';
export const SCIPLORA_MAIN_LOGO_FALLBACK = '/assets/originals/SciPlora_Main_Logo_v01_e9708666.png';

export function SciPloraLogo({ size = 'md', className = '', priority = false }: SciPloraLogoProps) {
  const [useFallback, setUseFallback] = useState(false);

  const sizeClass =
    size === 'sm'
      ? 'h-11 sm:h-[52px]'
      : size === 'hero'
        ? 'h-32 sm:h-48 lg:h-52'
        : size === 'lg'
          ? 'h-28 sm:h-40'
          : 'h-20 sm:h-28';

  return (
    <div
      className={`relative inline-flex w-fit shrink-0 self-start aspect-[1050/724] overflow-hidden select-none ${sizeClass} ${className}`}
    >
      <img
        src={useFallback ? SCIPLORA_MAIN_LOGO_FALLBACK : SCIPLORA_MAIN_LOGO_SRC}
        alt="SciPlora! Play, Explore, Discover"
        width={1086}
        height={362}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setUseFallback(true)}
        className="h-full w-full object-cover object-center drop-shadow-[0_6px_14px_rgba(7,16,32,0.55)]"
      />
    </div>
  );
}
