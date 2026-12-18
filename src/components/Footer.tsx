import { SCIPLORA_CHANNEL } from '../data/sciploraCatalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { SciPloraLogo } from './SciPloraLogo';
import { SocialLinksRow } from './SocialLinks';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const nav = TRANSLATIONS[lang].nav;
  const footerT = TRANSLATIONS[lang].footer;

  return (
    <footer className="border-t border-white/10 bg-[#071120] py-9 sm:py-10 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 px-4 lg:flex-row lg:items-center sm:px-6">
        <div className="flex flex-col items-start gap-2">
          <SciPloraLogo size="md" />
          <p className="text-xs text-slate-400">
            {SCIPLORA_CHANNEL.tagline} · {footerT.taglineSuffix}
          </p>
        </div>

        <div className="flex w-full lg:w-auto flex-col items-start gap-4 lg:items-end">
          <nav
            aria-label="Footer navigation"
            className="grid w-full grid-cols-2 gap-x-6 gap-y-1 text-sm sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-6"
          >
            <a href="#playlists" className="flex min-h-[40px] items-center hover:text-[#F6C945] transition-colors">
              {nav.playlists}
            </a>
            <a href="#episodes" className="flex min-h-[40px] items-center hover:text-[#F6C945] transition-colors">
              {nav.episodes}
            </a>
            <a href="#game" className="flex min-h-[40px] items-center hover:text-[#F6C945] transition-colors">
              {nav.game}
            </a>
            <a href="#about" className="flex min-h-[40px] items-center hover:text-[#F6C945] transition-colors">
              {nav.about}
            </a>
          </nav>

          <SocialLinksRow tone="dark" showHandles className="w-full sm:w-auto" />
        </div>
      </div>
    </footer>
  );
}
