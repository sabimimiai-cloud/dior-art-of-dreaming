import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { EDITORIAL_IMAGES, FASHION_STORIES } from '../data/editorialData';
import { FashionCategory, Language, PageId } from '../types/editorial';
import {
  AmbientLightVeil,
  CinematicHeroScene,
  EditorialImage,
  EditorialReveal,
  HeroSceneFrame,
  ParallaxLayer,
} from '../components/MotionPrimitives';

interface FashionPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: { id: FashionCategory; label: { en: string; fr: string } }[] = [
  { id: 'all', label: { en: 'All', fr: 'Tout Voir' } },
  { id: 'haute-couture', label: { en: 'Haute Couture', fr: 'Haute Couture' } },
  { id: 'womens', label: { en: 'Women’s Fashion', fr: 'Mode Femme' } },
  { id: 'mens', label: { en: 'Men’s Fashion', fr: 'Mode Homme' } },
  { id: 'ready-to-wear', label: { en: 'Ready-to-Wear', fr: 'Prêt-à-Porter' } },
  { id: 'leather-goods', label: { en: 'Leather Goods', fr: 'Maroquinerie' } },
  { id: 'accessories', label: { en: 'Shoes & Accessories', fr: 'Souliers & Accessoires' } },
  { id: 'runway', label: { en: 'Runway', fr: 'Défilés' } },
];

const FASHION_CAMPAIGN_FRAMES: HeroSceneFrame[] = [
  {
    src: EDITORIAL_IMAGES.heroOpening,
    alt: 'Model wearing a flowing ivory silk couture dress in a sunlit Parisian colonnade',
    objectPosition: 'object-[50%_38%]',
    motionVariant: 'default',
  },
  {
    src: EDITORIAL_IMAGES.fashionGown,
    alt: 'Pleated ivory silk haute couture gown moving inside a tall Paris salon',
    objectPosition: 'object-top',
    motionVariant: 'alt',
  },
];

export const FashionPage: React.FC<FashionPageProps> = ({ language, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<FashionCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>('haute-couture-story');

  const filteredStories = useMemo(() => {
    if (selectedCategory === 'all') return FASHION_STORIES;
    return FASHION_STORIES.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#F7F4EF] pt-16 lg:pt-[72px]">
      {/* Opening Fashion Campaign Split (Contained, Zero Overlapping Boxes) */}
      <section className="relative overflow-hidden bg-[#171717] py-16 text-[#F7F4EF] sm:py-24 lg:py-28">
        <AmbientLightVeil dark />
        <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <EditorialReveal className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A77D]">
              {language === 'en' ? 'Fashion · Paris' : 'Mode · Paris'}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#FFFFFF] sm:text-6xl">
              {language === 'en'
                ? 'FASHION THAT MAKES A STATEMENT.'
                : 'UNE MODE QUI AFFIRME SON STYLE.'}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#E9D9D5]">
              {language === 'en'
                ? 'Discover the beauty of Dior fashion, from elegant everyday pieces to extraordinary couture.'
                : 'Découvrez la beauté de la mode Dior, des pièces du quotidien à la haute couture.'}
            </p>
            <p className="mt-5 border-t border-[#FFFFFF]/15 pt-4 text-xs text-[#B9B2AA]">
              {language === 'en'
                ? 'Independent editorial showcase — presented without prices, seasons, or shopping.'
                : 'Concept éditorial indépendant — présenté sans prix, saisons ni vente en ligne.'}
            </p>
          </EditorialReveal>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#FFFFFF]/15">
              <CinematicHeroScene
                frames={FASHION_CAMPAIGN_FRAMES}
                posterSrc={EDITORIAL_IMAGES.heroOpening}
                intervalMs={6200}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Category Navigation Bar */}
      <section className="sticky top-16 z-20 border-y border-[#E4DDD4] bg-[#FFFFFF]/95 backdrop-blur-md lg:top-[72px]">
        <div className="mx-auto max-w-[1440px] px-6 py-3.5 sm:px-10 lg:px-14">
          <div
            role="tablist"
            aria-label="Fashion categories"
            className="flex items-center gap-2 overflow-x-auto py-1"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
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

      {/* Editorial Alternating Fashion Spreads with Orientation-Matched Aspect Ratios */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="space-y-20 lg:space-y-28">
          {filteredStories.map((story, idx) => {
            const isExpanded = expandedId === story.id;
            const imageOnRight = idx % 2 === 1;
            const isPortrait = story.objectPosition === 'object-top';

            return (
              <EditorialReveal
                key={story.id}
                className="grid items-center gap-10 border-b border-[#E4DDD4] pb-16 lg:grid-cols-12 lg:gap-14"
              >
                <ParallaxLayer
                  offsetPx={imageOnRight ? -14 : 14}
                  className={`lg:col-span-6 ${imageOnRight ? 'lg:order-2' : ''}`}
                >
                  <EditorialImage
                    src={story.image}
                    alt={story.imageAlt[language]}
                    aspectClass={isPortrait ? 'aspect-[3/4] max-h-[640px] mx-auto w-full' : 'aspect-[4/3]'}
                    objectPosition={story.objectPosition ?? 'object-center'}
                    priority={idx === 0}
                    fallbackTitle={story.title[language]}
                  />
                </ParallaxLayer>

                <div
                  className={`lg:col-span-6 ${
                    imageOnRight ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#8C6F47]">
                    <span>{story.categoryLabel[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#5C564F]">{story.plateCode}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-3xl text-[#171717] sm:text-5xl">
                    {story.title[language]}
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4A453F] sm:text-base">
                    {story.description[language]}
                  </p>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : story.id)}
                    aria-expanded={isExpanded}
                    className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#8C6F47]"
                  >
                    <span>
                      {isExpanded
                        ? language === 'en'
                          ? 'Hide Details'
                          : 'Masquer les Détails'
                        : language === 'en'
                          ? 'See the Details'
                          : 'Voir les Détails'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-4 bg-[#FFFFFF] p-5 text-sm leading-relaxed text-[#5C564F]">
                      {story.editorialNote[language]}
                    </div>
                  )}
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </section>

      {/* Bottom Craft Link */}
      <section className="bg-[#171717] py-20 text-[#F7F4EF] sm:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-6">
            <EditorialImage
              src={EDITORIAL_IMAGES.fashionGown}
              alt="Pleated ivory silk haute couture gown moving inside a Parisian salon"
              aspectClass="aspect-[3/4] max-h-[580px] w-full"
              objectPosition="object-top"
              parallax
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C5A77D]">
              {language === 'en' ? 'From Workshop to Runway' : 'De l’Atelier au Défilé'}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#FFFFFF] sm:text-5xl">
              {language === 'en'
                ? 'See the Skill Behind Every Piece'
                : 'Voir le Savoir-Faire Derrière Chaque Pièce'}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#B9B2AA] sm:text-base">
              {language === 'en'
                ? 'Every dress, suit, and leather bag begins with patient pattern-making, hand stitching, and careful finishing in Paris.'
                : 'Chaque robe, costume et sac en cuir repose sur des heures de patronage, de couture et de finitions à la main à Paris.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('savoir-faire')}
              className="group mt-7 inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap border border-[#C5A77D] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#F7F4EF] transition-colors hover:bg-[#C5A77D] hover:text-[#171717]"
            >
              <span>
                {language === 'en' ? 'SEE THE CRAFTSMANSHIP' : 'VOIR LE SAVOIR-FAIRE'}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
