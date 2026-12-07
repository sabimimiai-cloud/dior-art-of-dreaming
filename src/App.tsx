/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollProgressRule } from './components/MotionPrimitives';
import { OpeningCinematic } from './components/OpeningCinematic';
import { SearchOverlay } from './components/SearchOverlay';
import { UI_COPY } from './data/editorialData';
import { BeautyPage } from './pages/BeautyPage';
import { FashionPage } from './pages/FashionPage';
import { FragrancePage } from './pages/FragrancePage';
import { HomePage } from './pages/HomePage';
import { MaisonPage } from './pages/MaisonPage';
import { SavoirFairePage } from './pages/SavoirFairePage';
import { Language, PageId } from './types/editorial';

export default function App() {
  const [hasEntered, setHasEntered] = useState(true);
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
  };

  const handleEnterWorld = () => {
    setHasEntered(true);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#171717]">
      {/* Opening Cinematic Experience */}
      <AnimatePresence>
        {!hasEntered && (
          <OpeningCinematic
            language={language}
            onEnter={handleEnterWorld}
            onToggleLanguage={toggleLanguage}
          />
        )}
      </AnimatePresence>

      {/* Main Editorial Website */}
      {hasEntered && <ScrollProgressRule />}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        language={language}
        onToggleLanguage={toggleLanguage}
        onOpenSearch={() => setSearchOpen(true)}
        transparentOverHero={currentPage === 'home'}
      />

      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${language}`}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'home' && (
              <HomePage language={language} onNavigate={handleNavigate} />
            )}
            {currentPage === 'fashion' && (
              <FashionPage language={language} onNavigate={handleNavigate} />
            )}
            {currentPage === 'fragrance' && (
              <FragrancePage language={language} />
            )}
            {currentPage === 'beauty' && (
              <BeautyPage language={language} onNavigate={handleNavigate} />
            )}
            {currentPage === 'savoir-faire' && (
              <SavoirFairePage language={language} onNavigate={handleNavigate} />
            )}
            {currentPage === 'maison' && (
              <MaisonPage language={language} onNavigate={handleNavigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        language={language}
        onNavigate={handleNavigate}
        onReplayOpening={() => setHasEntered(false)}
      />

      {/* Global Search Overlay */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        language={language}
        onNavigate={handleNavigate}
      />

      {/* Floating Return-to-Top Control */}
      {hasEntered && showBackToTop && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: prefersReduced ? 'auto' : 'smooth',
            })
          }
          aria-label={UI_COPY.nav.backToTop[language]}
          className="fixed right-6 bottom-6 z-30 flex h-11 w-11 items-center justify-center border border-[#D4CBC0] bg-[#F7F4EF]/95 text-[#171717] shadow-sm backdrop-blur-sm transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F7F4EF]"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}
