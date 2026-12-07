import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BEAUTY_STORIES, EDITORIAL_IMAGES } from '../data/editorialData';
import { BeautyCategory, Language, PageId } from '../types/editorial';
import {
  EditorialImage,
  EditorialReveal,
  ParallaxLayer,
} from '../components/MotionPrimitives';

interface BeautyPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

const BEAUTY_CATEGORIES: { id: BeautyCategory; label: { en: string; fr: string } }[] = [
  { id: 'all', label: { en: 'All', fr: 'Tout Voir' } },
  { id: 'lips', label: { en: 'Makeup', fr: 'Maquillage' } },
  { id: 'eyes', label: { en: 'Beauty Through Colour', fr: 'Couleur' } },
  { id: 'complexion', label: { en: 'The Art of Complexion', fr: 'Teint' } },
  { id: 'skincare', label: { en: 'Skincare', fr: 'Soin' } },
  { id: 'inspiration', label: { en: 'Inspiration', fr: 'Inspiration' } },
];

export const BeautyPage: React.FC<BeautyPageProps> = ({ language, onNavigate }) => {
  const [selectedCat, setSelectedCat] = useState<BeautyCategory>('all');

  const stories = useMemo(() => {
    if (selectedCat === 'all') return BEAUTY_STORIES;
    return BEAUTY_STORIES.filter((b) => b.category === selectedCat);
  }, [selectedCat]);

  return (
    <div className="bg-[#F7F4EF] pt-16 lg:pt-[72px]">
      {/* Beauty Hero */}
      <section className="relative overflow-hidden bg-[#E9D9D5]/45 py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <EditorialReveal className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
              {language === 'en' ? 'Beauty & Skincare' : 'Beauté & Soin'}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal text-[#171717] sm:text-6xl">
              {language === 'en' ? 'BEAUTY IN EVERY DETAIL.' : 'LA BEAUTÉ DANS CHAQUE DÉTAIL.'}
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#4A453F] sm:text-lg">
              {language === 'en'
                ? 'Discover makeup and skincare inspired by colour, creativity and care.'
                : 'Découvrez maquillage et soins inspirés par la couleur, la créativité et le soin.'}
            </p>
          </EditorialReveal>

          <div className="grid items-center gap-5 sm:grid-cols-12 lg:col-span-7">
            <ParallaxLayer offsetPx={16} className="sm:col-span-6">
              <EditorialImage
                src={EDITORIAL_IMAGES.beautyArtistry}
                alt="Close-up beauty portrait showing natural skin and crimson lip colour"
                aspectClass="aspect-[3/4]"
                objectPosition="object-top"
                priority
                caption={
                  language === 'en'
                    ? 'Rich velvet lip colour.'
                    : 'Couleur velours intense.'
                }
              />
            </ParallaxLayer>

            <div className="flex flex-col gap-5 sm:col-span-6">
              <ParallaxLayer offsetPx={-18}>
                <EditorialImage
                  src={EDITORIAL_IMAGES.beautyColour}
                  alt="Cosmetic mineral pigments in champagne gold, taupe, and rosewood"
                  aspectClass="aspect-[4/3]"
                  priority
                  ambientFloat
                />
              </ParallaxLayer>
              <ParallaxLayer offsetPx={10}>
                <EditorialImage
                  src={EDITORIAL_IMAGES.beautySkincare}
                  alt="Frosted glass skincare bottle and ceramic cream jar with fresh pink rose petals"
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Interactive Beauty Category Filter */}
      <section className="sticky top-16 z-20 border-y border-[#E4DDD4] bg-[#FFFFFF]/95 backdrop-blur-md lg:top-[72px]">
        <div className="mx-auto max-w-[1440px] px-6 py-3.5 sm:px-10 lg:px-14">
          <div
            role="tablist"
            aria-label="Beauty categories"
            className="flex items-center gap-2 overflow-x-auto py-1"
          >
            {BEAUTY_CATEGORIES.map((cat) => {
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCat(cat.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? 'bg-[#171717] text-[#F7F4EF]'
                      : 'text-[#5C564F] hover:bg-[#F7F4EF] hover:text-[#171717]'
                  }`}
                >
                  {cat.label[language]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Beauty Stories with Orientation-Matched Aspect Ratios */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="space-y-20">
          {stories.map((story, idx) => {
            const isPortrait =
              story.image === EDITORIAL_IMAGES.beautyArtistry ||
              story.image === EDITORIAL_IMAGES.fashionSilhouette;
            return (
              <EditorialReveal
                key={story.id}
                className="grid items-center gap-10 border-b border-[#E4DDD4] pb-16 lg:grid-cols-12 lg:gap-14"
              >
                <ParallaxLayer
                  offsetPx={idx % 2 === 1 ? -14 : 14}
                  className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <EditorialImage
                    src={story.image}
                    alt={story.imageAlt[language]}
                    aspectClass={isPortrait ? 'aspect-[3/4] max-h-[600px] mx-auto w-full' : 'aspect-[4/3]'}
                    objectPosition={isPortrait ? 'object-top' : 'object-center'}
                    fallbackTitle={story.title[language]}
                  />
                </ParallaxLayer>

                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}`}>
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#8C6F47]">
                    <span>{story.sectionGroup[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#5C564F] tabular-nums">{story.plateNumber}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl text-[#171717] sm:text-4xl">
                    {story.title[language]}
                  </h2>
                  <p className="mt-4 font-serif text-xl italic text-[#5C564F]">
                    {story.lead[language]}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4A453F] sm:text-base">
                    {story.body[language]}
                  </p>

                  <div className="mt-6 flex items-center gap-4 border-t border-[#E4DDD4] pt-5">
                    <span
                      aria-hidden="true"
                      className="h-8 w-8 shrink-0 rounded-full border border-[#171717]/15"
                      style={{ backgroundColor: story.swatchHex }}
                    />
                    <span className="text-xs uppercase tracking-[0.16em] text-[#5C564F]">
                      {story.ritualNote[language]}
                    </span>
                  </div>
                </div>
              </EditorialReveal>
            );
          })}
        </div>

        {/* Cross-link to Fragrance */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-[#E4DDD4] bg-[#FFFFFF] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6F47]">
              {language === 'en' ? 'Next Chapter' : 'Chapitre Suivant'}
            </p>
            <h3 className="mt-2 font-serif text-2xl text-[#171717] sm:text-3xl">
              {language === 'en'
                ? 'A Scent to Remember'
                : 'Un Parfum Inoubliable'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('fragrance')}
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-3 whitespace-nowrap bg-[#171717] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F7F4EF] transition-colors hover:bg-[#332E2A]"
          >
            <span>{language === 'en' ? 'DISCOVER FRAGRANCE' : 'DÉCOUVRIR LES PARFUMS'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </button>
        </div>
      </section>
    </div>
  );
};
