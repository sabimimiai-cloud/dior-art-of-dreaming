import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { EDITORIAL_IMAGES, UI_COPY, WORLD_PANELS } from '../data/editorialData';
import { Language, PageId } from '../types/editorial';
import {
  AmbientLightVeil,
  CinematicHeroScene,
  EditorialImage,
  EditorialReveal,
  HeroSceneFrame,
  ParallaxLayer,
} from '../components/MotionPrimitives';

interface HomePageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

const HOME_HERO_FRAMES: HeroSceneFrame[] = [
  {
    src: EDITORIAL_IMAGES.heroOpening,
    alt: 'Model wearing a flowing ivory silk couture gown walking through a sunlit Parisian colonnade',
    label: '01 · Colonnade',
    objectPosition: 'object-[50%_38%]',
    motionVariant: 'default',
  },
  {
    src: EDITORIAL_IMAGES.fashionGown,
    alt: 'Pleated ivory silk haute couture gown swaying lightly inside a tall Paris salon',
    label: '02 · Couture',
    objectPosition: 'object-top',
    motionVariant: 'alt',
  },
  {
    src: EDITORIAL_IMAGES.fashionSilhouette,
    alt: 'Tailored ivory wool Bar jacket and pleated black silk skirt in a stone gallery',
    label: '03 · Silhouette',
    objectPosition: 'object-top',
    motionVariant: 'default',
  },
  {
    src: EDITORIAL_IMAGES.savoirFaireAtelier,
    alt: 'Close-up of hands stitching champagne-gold floral embroidery onto silk organza',
    label: '04 · Details',
    objectPosition: 'object-center',
    motionVariant: 'alt',
  },
];

const CLOSING_FRAMES: HeroSceneFrame[] = [
  {
    src: EDITORIAL_IMAGES.maisonMontaigne,
    alt: 'Parisian limestone townhouse facade glowing softly at twilight',
    objectPosition: 'object-center',
    motionVariant: 'alt',
  },
  {
    src: EDITORIAL_IMAGES.heroOpening,
    alt: 'Flowing silk evening gown in soft Parisian colonnade light',
    objectPosition: 'object-[50%_38%]',
    motionVariant: 'default',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ language, onNavigate }) => {
  const prefersReduced = useReducedMotion();
  const [heroSceneIdx, setHeroSceneIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setHeroSceneIdx((prev) => (prev + 1) % HOME_HERO_FRAMES.length);
    }, 6400);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const scrollToWorld = () => {
    const el = document.getElementById('world-of-dior');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <div>
      {/* SECTION 1 — CINEMATIC HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#171717] text-[#FFFFFF]">
        <CinematicHeroScene
          frames={HOME_HERO_FRAMES}
          posterSrc={EDITORIAL_IMAGES.heroOpening}
          activeIndex={heroSceneIdx}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-14 pt-32 sm:px-10 lg:px-14 lg:pb-20">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <EditorialReveal className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.28em] text-[#E9D9D5]">
                {UI_COPY.opening.supporting[language]}
              </p>
              <h1 className="mt-4 font-serif text-4xl font-normal tracking-[0.04em] text-[#FFFFFF] sm:text-6xl lg:text-7xl">
                {UI_COPY.opening.headline[language]}
              </h1>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={scrollToWorld}
                  className="group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap border border-[#FFFFFF]/75 bg-[#171717]/40 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFFFF] backdrop-blur-sm transition-colors duration-300 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#171717]"
                >
                  <span>{UI_COPY.opening.enterCta[language]}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </EditorialReveal>

            {/* Interactive Campaign Scene Selector */}
            <div
              role="tablist"
              aria-label={language === 'en' ? 'Campaign scenes' : 'Scènes de campagne'}
              className="flex flex-wrap items-center gap-4 border-t border-[#FFFFFF]/20 pt-4 lg:border-t-0 lg:pt-0"
            >
              {HOME_HERO_FRAMES.map((frame, index) => {
                const active = index === heroSceneIdx;
                return (
                  <button
                    key={frame.label}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHeroSceneIdx(index)}
                    className={`min-h-[36px] whitespace-nowrap border-b pb-1 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? 'border-[#C5A77D] text-[#FFFFFF]'
                        : 'border-transparent text-[#B9B2AA] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {frame.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — THE WORLD OF DIOR */}
      <section
        id="world-of-dior"
        className="relative overflow-hidden bg-[#F7F4EF] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal className="border-b border-[#E4DDD4] pb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8C6F47]">
              {UI_COPY.home.worldsEyebrow[language]}
            </p>
            <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h2 className="max-w-2xl font-serif text-3xl font-normal leading-[1.08] text-[#171717] sm:text-5xl lg:text-6xl">
                {UI_COPY.home.worldsTitle[language]}
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#5C564F] sm:text-base">
                {UI_COPY.home.worldsLead[language]}
              </p>
            </div>
          </EditorialReveal>

          {/* Non-overlapping Staggered Architectural & Couture Grid */}
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="grid items-center gap-6 sm:grid-cols-12 lg:col-span-7">
              <ParallaxLayer offsetPx={16} className="sm:col-span-7">
                <EditorialImage
                  src={EDITORIAL_IMAGES.fashionGown}
                  alt="Flowing pleated ivory silk evening gown inside a Parisian salon"
                  aspectClass="aspect-[3/4]"
                  objectPosition="object-top"
                  parallax
                />
              </ParallaxLayer>
              <div className="flex flex-col gap-6 sm:col-span-5">
                <ParallaxLayer offsetPx={-16}>
                  <EditorialImage
                    src={EDITORIAL_IMAGES.maisonMontaigne}
                    alt="Parisian limestone townhouse facade in soft twilight"
                    aspectClass="aspect-[4/3]"
                  />
                </ParallaxLayer>
                <ParallaxLayer offsetPx={12}>
                  <EditorialImage
                    src={EDITORIAL_IMAGES.savoirFaireLeather}
                    alt="Hand-stitched cream calfskin leather in sunlit Parisian workshop"
                    aspectClass="aspect-[4/3]"
                  />
                </ParallaxLayer>
              </div>
            </div>

            <div className="divide-y divide-[#E4DDD4] lg:col-span-5 lg:pl-4">
              {WORLD_PANELS.map((panel, index) => (
                <EditorialReveal
                  key={panel.id}
                  delay={index * 0.06}
                  className="py-6 first:pt-0 last:pb-0"
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6F47]">
                    {panel.kicker[language]}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-[#171717] sm:text-3xl">
                    {panel.title[language]}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C564F]">
                    {panel.description[language]}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(panel.page)}
                    className="group mt-3.5 inline-flex items-center gap-2 border-b border-[#171717]/40 pb-1 text-xs font-medium uppercase tracking-[0.2em] text-[#171717] transition-colors hover:border-[#8C6F47] hover:text-[#8C6F47]"
                  >
                    <span>{panel.cta[language]}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </button>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — FASHION (Sticky Narrative + Clean Portrait Grid) */}
      <section className="relative overflow-hidden bg-[#171717] py-24 text-[#F7F4EF] sm:py-32">
        <AmbientLightVeil dark />
        <div className="relative z-10 mx-auto grid max-w-[1440px] items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-14">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A77D]">
                {language === 'en' ? '01 · Fashion' : '01 · Mode'}
              </p>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#FFFFFF] sm:text-5xl lg:text-6xl">
                {UI_COPY.home.fashionHeadline[language]}
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#E9D9D5]">
                {UI_COPY.home.fashionCopy[language]}
              </p>
              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('fashion')}
                  className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap border border-[#C5A77D] px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#F7F4EF] transition-colors duration-300 hover:bg-[#C5A77D] hover:text-[#171717]"
                >
                  <span>{UI_COPY.home.fashionCta[language]}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </EditorialReveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-12 lg:col-span-7">
            <ParallaxLayer offsetPx={16} className="sm:col-span-7">
              <EditorialImage
                src={EDITORIAL_IMAGES.fashionSilhouette}
                alt="Ivory tailored Bar jacket and pleated black silk skirt in a Parisian stone gallery"
                aspectClass="aspect-[3/4]"
                objectPosition="object-top"
                parallax
              />
            </ParallaxLayer>

            <div className="flex flex-col justify-between gap-6 sm:col-span-5">
              <ParallaxLayer offsetPx={-18}>
                <EditorialImage
                  src={EDITORIAL_IMAGES.fashionMens}
                  alt="Charcoal wool double-breasted menswear tailoring in limestone hall"
                  aspectClass="aspect-[3/4]"
                  objectPosition="object-top"
                />
              </ParallaxLayer>

              <ParallaxLayer offsetPx={14}>
                <EditorialImage
                  src={EDITORIAL_IMAGES.fashionLeather}
                  alt="Quilted cream calfskin handbag beside ivory silk gloves on travertine"
                  aspectClass="aspect-[4/3]"
                />
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — FRAGRANCE (Warm Champagne Campaign Backdrop + Balanced 3-Bottle Triptych) */}
      <section className="relative overflow-hidden bg-[#F4EDE3] py-24 sm:py-32">
        <AmbientLightVeil />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="grid items-center gap-5 sm:grid-cols-12 lg:col-span-7">
              <ParallaxLayer offsetPx={14} className="sm:col-span-7">
                <EditorialImage
                  src={EDITORIAL_IMAGES.fragranceFlacon}
                  alt="Faceted crystal perfume bottle filled with amber liquid beside fresh pink roses"
                  aspectClass="aspect-[4/3]"
                  parallax
                  caption={
                    language === 'en'
                      ? 'Fresh roses, bright citrus, and warm woods.'
                      : 'Roses fraîches, agrumes vifs et bois chaleureux.'
                  }
                />
              </ParallaxLayer>
              <div className="flex flex-col gap-5 sm:col-span-5">
                <ParallaxLayer offsetPx={-16}>
                  <EditorialImage
                    src={EDITORIAL_IMAGES.fragranceJadore}
                    alt="Curved golden glass perfume amphora bathed in warm morning light"
                    aspectClass="aspect-[4/3]"
                    ambientFloat
                  />
                </ParallaxLayer>
                <ParallaxLayer offsetPx={10}>
                  <EditorialImage
                    src={EDITORIAL_IMAGES.fragranceSauvage}
                    alt="Deep midnight-blue fragrance bottle resting on warm dusk stone"
                    aspectClass="aspect-[4/3]"
                  />
                </ParallaxLayer>
              </div>
            </div>

            <EditorialReveal delay={0.08} className="lg:col-span-5 lg:pl-4">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
                {language === 'en' ? '02 · Fragrance' : '02 · Parfums'}
              </p>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#171717] sm:text-5xl lg:text-6xl">
                {UI_COPY.home.fragranceHeadline[language]}
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#4A453F]">
                {UI_COPY.home.fragranceCopy[language]}
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C564F]">
                {language === 'en'
                  ? 'Fresh roses picked at sunrise, bright citrus zest, and warm cedar blended to stay close to memory.'
                  : 'Roses cueillies au lever du jour, agrumes vifs et cèdre chaleureux mêlés pour durer dans les souvenirs.'}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#171717]/15 pt-5">
                <div>
                  <p className="font-serif text-lg text-[#171717]">Miss Dior</p>
                  <p className="mt-0.5 text-xs text-[#5C564F]">
                    {language === 'en' ? 'Rose & iris' : 'Rose & iris'}
                  </p>
                </div>
                <div>
                  <p className="font-serif text-lg text-[#171717]">J’adore</p>
                  <p className="mt-0.5 text-xs text-[#5C564F]">
                    {language === 'en' ? 'Sunny jasmine' : 'Jasmin solaire'}
                  </p>
                </div>
                <div>
                  <p className="font-serif text-lg text-[#171717]">Sauvage</p>
                  <p className="mt-0.5 text-xs text-[#5C564F]">
                    {language === 'en' ? 'Crisp cedar' : 'Cèdre frais'}
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('fragrance')}
                  className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap border border-[#171717] px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#171717] transition-colors duration-300 hover:bg-[#171717] hover:text-[#FFFFFF]"
                >
                  <span>{UI_COPY.home.fragranceCta[language]}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* SECTION 5 — BEAUTY (Blush Editorial Spread) */}
      <section className="relative overflow-hidden bg-[#E9D9D5]/45 py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-14">
          <EditorialReveal className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
              {language === 'en' ? '03 · Beauty & Skincare' : '03 · Beauté & Soin'}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#171717] sm:text-5xl lg:text-6xl">
              {UI_COPY.home.beautyHeadline[language]}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#4A453F]">
              {UI_COPY.home.beautyCopy[language]}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#171717]/15 pt-6">
              <div>
                <p className="font-serif text-lg text-[#171717]">
                  {language === 'en' ? 'Makeup' : 'Maquillage'}
                </p>
                <p className="mt-1 text-xs text-[#5C564F]">
                  {language === 'en' ? 'Rich lip colour' : 'Couleurs riches'}
                </p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#171717]">
                  {language === 'en' ? 'Complexion' : 'Teint'}
                </p>
                <p className="mt-1 text-xs text-[#5C564F]">
                  {language === 'en' ? 'Natural glow' : 'Éclat naturel'}
                </p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#171717]">
                  {language === 'en' ? 'Skincare' : 'Soin'}
                </p>
                <p className="mt-1 text-xs text-[#5C564F]">
                  {language === 'en' ? 'Daily floral care' : 'Soin floral'}
                </p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onNavigate('beauty')}
                className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap bg-[#171717] px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#F7F4EF] transition-colors duration-300 hover:bg-[#332E2A]"
              >
                <span>{UI_COPY.home.beautyCta[language]}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </EditorialReveal>

          <div className="grid items-center gap-6 sm:grid-cols-12 lg:col-span-7">
            <ParallaxLayer offsetPx={16} className="sm:col-span-6">
              <EditorialImage
                src={EDITORIAL_IMAGES.beautyArtistry}
                alt="Close-up beauty portrait showing crimson lipstick and natural glowing skin"
                aspectClass="aspect-[3/4]"
                objectPosition="object-top"
                parallax
              />
            </ParallaxLayer>

            <div className="flex flex-col gap-6 sm:col-span-6">
              <ParallaxLayer offsetPx={-18}>
                <EditorialImage
                  src={EDITORIAL_IMAGES.beautyColour}
                  alt="Cosmetic pigments in champagne, taupe, and rosewood beside natural brushes"
                  aspectClass="aspect-[4/3]"
                  ambientFloat
                />
              </ParallaxLayer>
              <ParallaxLayer offsetPx={12}>
                <EditorialImage
                  src={EDITORIAL_IMAGES.beautySkincare}
                  alt="Frosted glass skincare bottle and ceramic cream jar with pink rose petals"
                  aspectClass="aspect-[4/3]"
                />
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — SAVOIR-FAIRE (Staggered Workshop Cascade) */}
      <section className="relative overflow-hidden bg-[#F7F4EF] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <EditorialReveal>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
                  {language === 'en' ? '04 · Savoir-Faire' : '04 · Savoir-Faire'}
                </p>
                <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#171717] sm:text-5xl lg:text-6xl">
                  {UI_COPY.home.craftHeadline[language]}
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-[#5C564F]">
                  {UI_COPY.home.craftCopy[language]}
                </p>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C564F]">
                  {language === 'en'
                    ? 'Inside the Paris workshops, tailors, embroiderers, and leather artisans turn fine silk, wool, and calfskin into pieces made to last.'
                    : 'Dans les ateliers parisiens, couturiers, brodeurs et maroquiniers transforment soie, laine et cuir en pièces durables.'}
                </p>
                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onNavigate('savoir-faire')}
                    className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap border border-[#171717] px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#171717] transition-colors duration-300 hover:bg-[#171717] hover:text-[#FFFFFF]"
                  >
                    <span>{UI_COPY.home.craftCta[language]}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </button>
                </div>
              </EditorialReveal>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              <ParallaxLayer offsetPx={18} className="sm:col-span-2">
                <EditorialImage
                  src={EDITORIAL_IMAGES.savoirFaireAtelier}
                  alt="Artisan hands stitching floral gold-thread embroidery onto silk organza"
                  aspectClass="aspect-[16/9]"
                  parallax
                />
              </ParallaxLayer>
              <ParallaxLayer offsetPx={-14}>
                <EditorialImage
                  src={EDITORIAL_IMAGES.savoirFaireTailoring}
                  alt="Lightweight cotton pattern pinned onto a Paris dressmaker mannequin"
                  aspectClass="aspect-[4/3]"
                />
              </ParallaxLayer>
              <ParallaxLayer offsetPx={18} className="sm:mt-8">
                <EditorialImage
                  src={EDITORIAL_IMAGES.savoirFaireLeather}
                  alt="Artisan hands stitching cream calfskin leather with waxed linen thread"
                  aspectClass="aspect-[4/3]"
                  ambientFloat
                />
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — THE MAISON (Architectural Framing + Key Heritage Years) */}
      <section className="bg-[#FFFFFF] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
              30 Avenue Montaigne · Paris
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal text-[#171717] sm:text-5xl lg:text-6xl">
              {UI_COPY.home.heritageHeadline[language]}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#5C564F] sm:text-lg">
              {UI_COPY.home.heritageCopy[language]}
            </p>
          </EditorialReveal>

          <ParallaxLayer offsetPx={16} className="mt-14">
            <EditorialImage
              src={EDITORIAL_IMAGES.maisonMontaigne}
              alt="Neoclassical Parisian limestone townhouse facade glowing warmly at twilight"
              aspectClass="aspect-[16/9]"
              parallax
            />
          </ParallaxLayer>

          <div className="mt-12 grid gap-8 border-t border-[#E4DDD4] pt-10 sm:grid-cols-3">
            <div>
              <p className="font-serif text-3xl text-[#8C6F47] tabular-nums">1946</p>
              <p className="mt-2 text-sm text-[#171717]">
                {language === 'en'
                  ? 'Christian Dior founds his Paris house at 30 Avenue Montaigne.'
                  : 'Christian Dior fonde sa maison au 30 Avenue Montaigne.'}
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#8C6F47] tabular-nums">1947</p>
              <p className="mt-2 text-sm text-[#171717]">
                {language === 'en'
                  ? 'The New Look collection and Miss Dior fragrance premiere together.'
                  : 'Le New Look et le parfum Miss Dior voient le jour ensemble.'}
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#8C6F47] tabular-nums">2022</p>
              <p className="mt-2 text-sm text-[#171717]">
                {language === 'en'
                  ? 'La Galerie Dior opens at 30 Avenue Montaigne to share decades of craft.'
                  : 'La Galerie Dior ouvre au 30 Avenue Montaigne.'}
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('maison')}
              className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap border border-[#171717] px-8 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#171717] transition-colors duration-300 hover:bg-[#171717] hover:text-[#FFFFFF]"
            >
              <span>{UI_COPY.home.heritageCta[language]}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8 — CLOSING EXPERIENCE */}
      <section className="relative flex min-h-[76svh] items-center overflow-hidden bg-[#171717] py-28 text-[#FFFFFF] sm:py-36">
        <CinematicHeroScene
          frames={CLOSING_FRAMES}
          posterSrc={EDITORIAL_IMAGES.maisonMontaigne}
          intervalMs={7200}
        />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <EditorialReveal>
            <h2 className="font-serif text-4xl font-normal tracking-wide text-[#FFFFFF] sm:text-5xl lg:text-6xl">
              {UI_COPY.home.closingHeadline[language]}
            </h2>
            <p className="mt-5 font-serif text-xl italic text-[#E9D9D5] sm:text-2xl">
              {UI_COPY.home.closingCopy[language]}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap border border-[#C5A77D] bg-[#171717]/40 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#FFFFFF] backdrop-blur-sm transition-colors duration-300 hover:bg-[#C5A77D] hover:text-[#171717]"
              >
                <ArrowUp
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1"
                  strokeWidth={1.5}
                />
                <span>{UI_COPY.home.closingCta[language]}</span>
              </button>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
};
