import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EDITORIAL_IMAGES, MAISON_TIMELINE } from '../data/editorialData';
import { Language, PageId } from '../types/editorial';
import {
  EditorialImage,
  EditorialReveal,
  ParallaxLayer,
} from '../components/MotionPrimitives';

interface MaisonPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const MaisonPage: React.FC<MaisonPageProps> = ({ language, onNavigate }) => {
  const prefersReduced = useReducedMotion();
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(
    MAISON_TIMELINE[2].id
  );

  const activeMilestone =
    MAISON_TIMELINE.find((m) => m.id === activeMilestoneId) ??
    MAISON_TIMELINE[0];

  const isPortraitPhoto =
    activeMilestone.image === EDITORIAL_IMAGES.fashionSilhouette ||
    activeMilestone.image === EDITORIAL_IMAGES.fashionGown ||
    activeMilestone.image === EDITORIAL_IMAGES.fashionMens;

  return (
    <div className="bg-[#F7F4EF] pt-16 lg:pt-[72px]">
      {/* Heritage Opening */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <EditorialReveal className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
            {language === 'en'
              ? 'Heritage · 1905 — 2025'
              : 'Histoire · 1905 — 2025'}
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal text-[#171717] sm:text-6xl lg:text-7xl">
            {language === 'en' ? 'THE STORY OF DIOR.' : 'L’HISTOIRE DE DIOR.'}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#5C564F] sm:text-lg">
            {language === 'en'
              ? 'Discover the history, vision and creative spirit behind the Maison.'
              : 'Découvrez l’histoire, la vision et l’esprit créatif de la Maison.'}
          </p>
        </EditorialReveal>

        <ParallaxLayer offsetPx={16} className="mt-12">
          <EditorialImage
            src={EDITORIAL_IMAGES.maisonMontaigne}
            alt="Neoclassical Parisian limestone townhouse facade at twilight"
            aspectClass="aspect-[16/9]"
            priority
            parallax
            caption={
              language === 'en'
                ? '30 Avenue Montaigne in Paris — home of the House of Dior since 1946.'
                : '30 Avenue Montaigne à Paris — demeure de la Maison Dior depuis 1946.'
            }
          />
        </ParallaxLayer>
      </section>

      {/* Interactive Historical Timeline */}
      <section className="border-t border-[#E4DDD4] bg-[#FFFFFF] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal className="flex flex-col justify-between gap-4 border-b border-[#E4DDD4] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6F47]">
                {language === 'en' ? 'Timeline' : 'Chronologie'}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#171717] sm:text-5xl">
                {language === 'en' ? 'Key Moments in Dior History' : 'Grandes Dates de la Maison'}
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#5C564F]">
              {language === 'en'
                ? 'Select any year to read the story'
                : 'Sélectionnez une année pour lire son histoire'}
            </p>
          </EditorialReveal>

          {/* Horizontal Year Rail */}
          <div
            role="tablist"
            aria-label="Maison Historical Timeline Years"
            className="mt-8 flex items-center gap-2 overflow-x-auto border-b border-[#E4DDD4] pb-4"
          >
            {MAISON_TIMELINE.map((milestone) => {
              const active = milestone.id === activeMilestone.id;
              return (
                <button
                  key={milestone.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveMilestoneId(milestone.id)}
                  className={`flex min-h-[54px] shrink-0 flex-col items-start border px-4 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-[#171717] bg-[#171717] text-[#F7F4EF]'
                      : 'border-[#E4DDD4] bg-[#F7F4EF] text-[#171717] hover:border-[#8C6F47]'
                  }`}
                >
                  <span className="font-serif text-2xl tabular-nums">
                    {milestone.year}
                  </span>
                  <span
                    className={`mt-0.5 max-w-[170px] truncate text-[10px] uppercase tracking-[0.14em] ${
                      active ? 'text-[#C5A77D]' : 'text-[#5C564F]'
                    }`}
                  >
                    {milestone.title[language]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Focused Milestone Stage + Vertical Archive List */}
          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
            {/* Active Milestone Exhibition Card with Smooth Transition */}
            <div className="border border-[#E4DDD4] bg-[#F7F4EF] p-6 sm:p-10 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-baseline justify-between border-b border-[#E4DDD4] pb-5">
                    <span className="font-serif text-5xl font-normal text-[#8C6F47] tabular-nums sm:text-7xl">
                      {activeMilestone.year}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#5C564F]">
                      {activeMilestone.location}
                    </span>
                  </div>

                  <div className="mt-8">
                    <EditorialImage
                      src={activeMilestone.image}
                      alt={activeMilestone.imageAlt[language]}
                      aspectClass={isPortraitPhoto ? 'aspect-[3/4] max-h-[540px] w-full' : 'aspect-[4/3]'}
                      objectPosition={isPortraitPhoto ? 'object-top' : 'object-center'}
                    />
                  </div>

                  <h3 className="mt-8 font-serif text-3xl text-[#171717] sm:text-4xl">
                    {activeMilestone.title[language]}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#4A453F]">
                    {activeMilestone.summary[language]}
                  </p>

                  <div className="mt-6 border-t border-[#E4DDD4] pt-5">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6F47]">
                      {language === 'en' ? 'Why It Matters' : 'Pourquoi Cette Date Compte'}
                    </p>
                    <p className="mt-2 font-serif text-lg italic text-[#171717]">
                      {activeMilestone.archivalNote[language]}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Full Vertical Chronology Index */}
            <div className="divide-y divide-[#E4DDD4] lg:col-span-5">
              {MAISON_TIMELINE.map((item) => {
                const active = item.id === activeMilestone.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveMilestoneId(item.id)}
                    className={`flex w-full items-start gap-5 px-4 py-5 text-left transition-colors ${
                      active ? 'bg-[#F7F4EF]' : 'hover:bg-[#F7F4EF]/60'
                    }`}
                  >
                    <span
                      className={`w-14 shrink-0 font-serif text-2xl tabular-nums ${
                        active ? 'text-[#8C6F47]' : 'text-[#171717]'
                      }`}
                    >
                      {item.year}
                    </span>
                    <div>
                      <p className="font-serif text-xl text-[#171717]">
                        {item.title[language]}
                      </p>
                      <p className="mt-1 text-xs text-[#5C564F]">{item.location}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Heritage Callout */}
      <section className="bg-[#E9D9D5]/45 py-16 sm:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-10 lg:px-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6F47]">
              {language === 'en' ? 'Next Chapter' : 'Chapitre Suivant'}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#171717]">
              {language === 'en'
                ? 'Fashion That Makes a Statement'
                : 'Une Mode Qui Affirme Son Style'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('fashion')}
            className="group inline-flex min-h-[46px] shrink-0 items-center gap-3 whitespace-nowrap bg-[#171717] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#F7F4EF] transition-colors hover:bg-[#332E2A]"
          >
            <span>{language === 'en' ? 'DISCOVER FASHION' : 'DÉCOUVRIR LA MODE'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </button>
        </div>
      </section>
    </div>
  );
};
