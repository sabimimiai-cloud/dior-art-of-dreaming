import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EDITORIAL_IMAGES, UI_COPY } from '../data/editorialData';
import { Language } from '../types/editorial';
import { CinematicHeroScene, HeroSceneFrame } from './MotionPrimitives';

interface OpeningCinematicProps {
  language: Language;
  onEnter: () => void;
  onToggleLanguage: () => void;
}

const OPENING_SCENE_FRAMES: HeroSceneFrame[] = [
  {
    src: EDITORIAL_IMAGES.heroOpening,
    alt: 'Model wearing a flowing ivory silk couture dress walking through a sunlit Parisian colonnade',
    objectPosition: 'object-[50%_38%]',
    motionVariant: 'default',
  },
  {
    src: EDITORIAL_IMAGES.fashionGown,
    alt: 'Pleated ivory silk haute couture gown moving gently in a tall Parisian salon',
    objectPosition: 'object-top',
    motionVariant: 'alt',
  },
  {
    src: EDITORIAL_IMAGES.fashionSilhouette,
    alt: 'Tailored ivory wool jacket and pleated black silk skirt framed by classic limestone arches',
    objectPosition: 'object-top',
    motionVariant: 'default',
  },
];

export const OpeningCinematic: React.FC<OpeningCinematicProps> = ({
  language,
  onEnter,
  onToggleLanguage,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      aria-label="Opening Cinematic Experience"
      initial={{ opacity: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#171717] text-[#FFFFFF]"
    >
      {/* Full-Screen Living Campaign Backdrop */}
      <CinematicHeroScene
        frames={OPENING_SCENE_FRAMES}
        posterSrc={EDITORIAL_IMAGES.heroOpening}
      />

      {/* Top Minimal Wordmark Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <span className="w-16" aria-hidden="true" />
        <p className="font-serif text-2xl font-medium tracking-[0.34em] text-[#FFFFFF] sm:text-3xl">
          DIOR
        </p>
        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label={language === 'en' ? 'Switch to French' : 'Passer en anglais'}
          className="min-h-[44px] w-16 text-right text-[11px] font-medium tracking-[0.2em] text-[#FFFFFF]/85 transition-colors hover:text-[#FFFFFF]"
        >
          {language === 'en' ? 'FR' : 'EN'}
        </button>
      </div>

      {/* Centerpiece Opening Editorial Typography */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs uppercase tracking-[0.3em] text-[#E9D9D5]"
        >
          {UI_COPY.opening.supporting[language]}
        </motion.p>

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-serif text-4xl font-normal tracking-[0.06em] text-[#FFFFFF] sm:text-6xl lg:text-7xl"
        >
          {UI_COPY.opening.headline[language]}
        </motion.h1>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onEnter}
            className="group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap border border-[#FFFFFF]/75 bg-[#171717]/35 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#FFFFFF] backdrop-blur-sm transition-all duration-300 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#171717]"
          >
            <span>{UI_COPY.opening.enterCta[language]}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom Quiet Disclaimer */}
      <div className="relative z-10 px-6 pb-6 text-center sm:pb-8">
        <p className="text-[10px] uppercase tracking-[0.24em] text-[#B9B2AA]">
          {UI_COPY.disclaimer.notice[language]}
        </p>
      </div>
    </motion.section>
  );
};
