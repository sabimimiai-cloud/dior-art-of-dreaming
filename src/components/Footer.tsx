import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { NAV_ITEMS, UI_COPY } from '../data/editorialData';
import { Language, PageId } from '../types/editorial';

interface FooterProps {
  language: Language;
  onNavigate: (page: PageId) => void;
  onReplayOpening: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onNavigate,
  onReplayOpening,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E4DDD4] bg-[#F7F4EF] text-[#171717]">
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
        <div className="grid gap-10 border-b border-[#E4DDD4] pb-12 md:grid-cols-12">
          {/* Signature */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium tracking-[0.26em] text-[#171717]">
              DIOR
            </p>
            <p className="mt-4 font-serif text-lg italic text-[#171717]">
              {UI_COPY.disclaimer.title[language]}
            </p>
            <p className="mt-1 text-sm text-[#5C564F]">
              {UI_COPY.disclaimer.subline[language]}
            </p>
            <button
              type="button"
              onClick={onReplayOpening}
              className="mt-6 inline-flex min-h-[40px] items-center border-b border-[#171717]/40 pb-1 text-xs uppercase tracking-[0.2em] text-[#171717] transition-colors hover:border-[#8C6F47] hover:text-[#8C6F47]"
            >
              {UI_COPY.opening.replayFilm[language]}
            </button>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5C564F]">
              {language === 'en' ? 'Inside Dior' : 'Dans l’Univers Dior'}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="min-h-[36px] text-left text-xs uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#8C6F47]"
                  >
                    {item.label[language]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official External Notice & Return to Top */}
          <div className="flex flex-col justify-between md:col-span-3 md:items-end md:text-right">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5C564F]">
                {UI_COPY.disclaimer.externalNotice[language]}
              </p>
              <a
                href="https://www.dior.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#171717] underline decoration-[#C5A77D] underline-offset-4 transition-colors hover:text-[#8C6F47]"
              >
                <span>dior.com</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="mt-8 inline-flex min-h-[44px] items-center gap-2 border border-[#D4CBC0] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F7F4EF]"
            >
              <span>{UI_COPY.nav.backToTop[language]}</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Concise Independent Concept Disclaimer */}
        <div className="pt-7 text-center md:flex md:items-center md:justify-between md:text-left">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C564F]">
            {UI_COPY.disclaimer.notice[language]}
          </p>
          <p className="mt-2 text-xs text-[#5C564F] md:mt-0">
            {language === 'en'
              ? 'Editorial concept showcase · Non-commercial'
              : 'Concept éditorial · Non commercial'}
          </p>
        </div>
      </div>
    </footer>
  );
};
