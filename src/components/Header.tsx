import React, { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { NAV_ITEMS, UI_COPY } from '../data/editorialData';
import { Language, PageId } from '../types/editorial';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onToggleLanguage: () => void;
  onOpenSearch: () => void;
  transparentOverHero?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  language,
  onToggleLanguage,
  onOpenSearch,
  transparentOverHero = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const isTransparent = transparentOverHero && !scrolled;

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#171717]/65 via-[#171717]/25 to-transparent text-[#FFFFFF]'
            : 'border-b border-[#E4DDD4] bg-[#F7F4EF]/95 text-[#171717] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px] lg:gap-8 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="shrink-0 whitespace-nowrap font-serif text-2xl font-medium tracking-[0.28em] transition-opacity hover:opacity-75"
            aria-label="DIOR — The Art of Dreaming Home"
          >
            DIOR
          </button>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Editorial Navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[11px] font-medium tracking-[0.2em] transition-colors ${
                    isTransparent
                      ? active
                        ? 'text-[#FFFFFF]'
                        : 'text-[#FFFFFF]/80 hover:text-[#FFFFFF]'
                      : active
                        ? 'text-[#171717]'
                        : 'text-[#5C564F] hover:text-[#171717]'
                  }`}
                >
                  {item.label[language]}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1px] transition-transform duration-300 origin-left ${
                      isTransparent ? 'bg-[#FFFFFF]' : 'bg-[#8C6F47]'
                    } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Search, Language Selector & Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={UI_COPY.nav.searchLabel[language]}
              className={`flex h-10 w-10 items-center justify-center transition-colors ${
                isTransparent
                  ? 'text-[#FFFFFF] hover:text-[#E9D9D5]'
                  : 'text-[#171717] hover:text-[#8C6F47]'
              }`}
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={language === 'en' ? 'Switch language to French' : 'Passer en anglais'}
              className={`h-10 shrink-0 whitespace-nowrap px-2.5 text-[11px] font-medium tracking-[0.18em] transition-colors ${
                isTransparent
                  ? 'text-[#FFFFFF]/90 hover:text-[#FFFFFF]'
                  : 'text-[#5C564F] hover:text-[#171717]'
              }`}
            >
              <span className={language === 'en' ? 'underline underline-offset-4' : 'opacity-60'}>
                EN
              </span>
              <span className="mx-1 opacity-40" aria-hidden="true">
                /
              </span>
              <span className={language === 'fr' ? 'underline underline-offset-4' : 'opacity-60'}>
                FR
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={UI_COPY.nav.menuOpen[language]}
              aria-expanded={mobileMenuOpen}
              className={`flex h-11 w-11 items-center justify-center lg:hidden ${
                isTransparent ? 'text-[#FFFFFF]' : 'text-[#171717]'
              }`}
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171717] px-6 py-6 text-[#F7F4EF] lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-2xl tracking-[0.28em]">DIOR</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={UI_COPY.nav.menuClose[language]}
              className="flex h-11 w-11 items-center justify-center text-[#F7F4EF] hover:text-[#C5A77D]"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-5">
            {NAV_ITEMS.map((item, idx) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="group flex items-baseline justify-between border-b border-[#FFFFFF]/10 pb-4 text-left"
                >
                  <span
                    className={`font-serif text-3xl tracking-wide transition-colors ${
                      active ? 'text-[#C5A77D] italic' : 'text-[#F7F4EF] group-hover:text-[#C5A77D]'
                    }`}
                  >
                    {item.label[language]}
                  </span>
                  <span className="text-xs tracking-[0.2em] text-[#B9B2AA] tabular-nums">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center justify-between border-t border-[#FFFFFF]/15 pt-5 text-xs tracking-[0.18em] text-[#B9B2AA]">
            <span>{language === 'en' ? 'INDEPENDENT CONCEPT' : 'CONCEPT INDÉPENDANT'}</span>
            <button
              type="button"
              onClick={onToggleLanguage}
              className="min-h-[44px] px-3 uppercase text-[#F7F4EF]"
            >
              {language === 'en' ? 'Français' : 'English'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
