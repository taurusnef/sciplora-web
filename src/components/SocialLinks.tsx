import { SCIPLORA_SOCIAL_LINKS, type SciPloraSocialLink } from '../data/sciploraCatalog';

export function SocialPlatformIcon({
  id,
  className = 'h-4 w-4',
}: {
  id: SciPloraSocialLink['id'];
  className?: string;
}) {
  if (id === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.52 3.55 12 3.55 12 3.55s-7.52 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.86.51 9.38.51 9.38.51s7.52 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.56V8.44L15.84 12 9.6 15.56Z" />
      </svg>
    );
  }

  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (id === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0Z" />
    </svg>
  );
}

interface SocialLinksRowProps {
  tone?: 'dark' | 'light';
  showHandles?: boolean;
  className?: string;
}

export function SocialLinksRow({
  tone = 'dark',
  showHandles = false,
  className = '',
}: SocialLinksRowProps) {
  const linkClass =
    tone === 'dark'
      ? 'inline-flex min-h-[42px] items-center justify-center sm:justify-start gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-100 hover:border-[#F6C945]/60 hover:bg-white/10 hover:text-[#F6C945] transition-colors whitespace-nowrap shrink-0'
      : 'inline-flex min-h-[42px] items-center justify-center sm:justify-start gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-[#781FA2] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0';

  const iconAccent = (id: SciPloraSocialLink['id']) => {
    if (tone === 'dark') {
      if (id === 'youtube') return 'text-[#FF4E6B]';
      if (id === 'instagram') return 'text-[#F472B6]';
      if (id === 'tiktok') return 'text-[#2DD4BF]';
      return 'text-[#60A5FA]';
    }
    if (id === 'youtube') return 'text-[#E11D48]';
    if (id === 'instagram') return 'text-[#C026D3]';
    if (id === 'tiktok') return 'text-[#0F172A]';
    return 'text-[#2563EB]';
  };

  return (
    <div className={`grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center ${className}`}>
      {SCIPLORA_SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`SciPlora on ${item.name} (${item.handle})`}
          className={linkClass}
        >
          <SocialPlatformIcon id={item.id} className={`h-4 w-4 shrink-0 ${iconAccent(item.id)}`} />
          <span className="truncate">
            {showHandles ? (
              <>
                <span className="hidden sm:inline">{item.name} · </span>
                <span>{item.handle}</span>
              </>
            ) : (
              item.name
            )}
          </span>
        </a>
      ))}
    </div>
  );
}
