import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SEARCH_INDEX, UI_COPY } from '../data/editorialData';
import { Language, PageId } from '../types/editorial';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onNavigate: (page: PageId) => void;
}

const SUGGESTED_TERMS = ['Haute Couture', 'Miss Dior', '1947', 'Savoir-Faire', 'Lady Dior', 'Jonathan Anderson'];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  language,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
    setQuery('');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return SEARCH_INDEX.slice(0, 6);
    }
    return SEARCH_INDEX.filter((item) => {
      const haystack = [
        item.title[language],
        item.category[language],
        item.excerpt[language],
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [query, language]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={UI_COPY.nav.searchLabel[language]}
      className="fixed inset-0 z-50 flex flex-col bg-[#F7F4EF]/98 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 py-8 sm:px-10 sm:py-12">
        <div className="flex items-center justify-between border-b border-[#D8D0C5] pb-5">
          <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#5C564F]">
            DIOR — {language === 'en' ? 'Search the Website' : 'Rechercher sur le Site'}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.nav.menuClose[language]}
            className="flex h-11 w-11 items-center justify-center text-[#171717] transition-colors hover:text-[#8C6F47]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="relative mt-8 border-b border-[#171717] pb-3">
          <Search
            className="pointer-events-none absolute top-1/2 left-0 h-5 w-5 -translate-y-1/2 text-[#5C564F]"
            strokeWidth={1.5}
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.nav.searchPlaceholder[language]}
            className="w-full bg-transparent py-2 pl-9 pr-4 font-serif text-2xl text-[#171717] placeholder:text-[#B9B2AA] focus:outline-none sm:text-3xl"
          />
        </div>

        {/* Suggested Quick Queries */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5C564F]">
          <span className="uppercase tracking-[0.2em]">
            {language === 'en' ? 'Popular:' : 'Suggestions :'}
          </span>
          {SUGGESTED_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="py-1 underline decoration-[#C5A77D]/50 underline-offset-4 transition-colors hover:text-[#171717]"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="mt-8 flex-1 overflow-y-auto pr-1">
          {results.length === 0 ? (
            <p className="py-12 font-serif text-xl italic text-[#5C564F]">
              {UI_COPY.nav.noResults[language]}
            </p>
          ) : (
            <ul className="divide-y divide-[#E4DDD4]">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.page);
                      onClose();
                    }}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-[#FFFFFF]/60 sm:px-3"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6F47]">
                        {item.category[language]}
                      </p>
                      <h3 className="mt-1 font-serif text-xl text-[#171717] sm:text-2xl">
                        {item.title[language]}
                      </h3>
                      <p className="mt-1 line-clamp-2 max-w-2xl text-sm text-[#5C564F]">
                        {item.excerpt[language]}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#5C564F] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#171717]"
                      strokeWidth={1.5}
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
