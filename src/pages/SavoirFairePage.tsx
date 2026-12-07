import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CRAFT_DISCIPLINES, EDITORIAL_IMAGES } from '../data/editorialData';
import { Language, PageId } from '../types/editorial';
import {
  EditorialImage,
  EditorialReveal,
  ParallaxLayer,
} from '../components/MotionPrimitives';

interface SavoirFairePageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const SavoirFairePage: React.FC<SavoirFairePageProps> = ({
  language,
  onNavigate,
}) => {
  const [activeDisciplineId, setActiveDisciplineId] = useState<string>(
    CRAFT_DISCIPLINES[0].id
  );

  const activeDiscipline =
    CRAFT_DISCIPLINES.find((d) => d.id === activeDisciplineId) ??
    CRAFT_DISCIPLINES[0];

  const isPortraitActive = activeDiscipline.image === EDITORIAL_IMAGES.fashionMens;

  return (
    <div className="bg-[#F7F4EF] pt-16 lg:pt-[72px]">
      {/* Craftsmanship Hero (Non-overlapping Staggered Gallery) */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <EditorialReveal className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
              {language === 'en' ? 'Savoir-Faire · Paris Workshops' : 'Savoir-Faire · Ateliers de Paris'}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal text-[#171717] sm:text-6xl">
              {language === 'en'
                ? 'THE ART BEHIND EVERY CREATION.'
                : 'L’ART DERRIÈRE CHAQUE CRÉATION.'}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#5C564F] sm:text-lg">
              {language === 'en'
                ? 'See the skill, patience and attention to detail that bring each creation to life.'
                : 'Voyez le talent, la patience et l’attention au détail qui donnent vie à chaque pièce.'}
            </p>
          </EditorialReveal>

          <div className="grid items-center gap-6 sm:grid-cols-12 lg:col-span-7">
            <ParallaxLayer offsetPx={14} className="sm:col-span-7">
              <EditorialImage
                src={EDITORIAL_IMAGES.savoirFaireAtelier}
                alt="Artisan hands stitching floral gold-thread embroidery onto ivory silk organza beside tailoring shears"
                aspectClass="aspect-[4/3]"
                priority
                parallax
              />
            </ParallaxLayer>
            <ParallaxLayer offsetPx={-16} className="sm:col-span-5">
              <EditorialImage
                src={EDITORIAL_IMAGES.savoirFaireLeather}
                alt="Artisan hands stitching cream calfskin leather with waxed linen thread"
                aspectClass="aspect-[4/3]"
                priority
                ambientFloat
              />
            </ParallaxLayer>
          </div>
        </div>
      </section>

      {/* Three-Discipline Workshop Close-Up Gallery */}
      <section className="border-t border-[#E4DDD4] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6F47]">
              {language === 'en' ? 'Inside the Paris Workshops' : 'Au Cœur des Ateliers'}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#171717] sm:text-5xl">
              {language === 'en'
                ? 'Tailoring, Embroidery, and Leathercraft'
                : 'Coupe Tailleur, Broderie et Maroquinerie'}
            </h2>
          </EditorialReveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            <ParallaxLayer offsetPx={14}>
              <EditorialImage
                src={EDITORIAL_IMAGES.savoirFaireTailoring}
                alt="Lightweight cotton pattern pinned onto a dressmaker mannequin beside tailor chalk"
                aspectClass="aspect-[4/3]"
              />
              <h3 className="mt-5 font-serif text-2xl text-[#171717]">
                {language === 'en' ? 'Pattern & Tailoring' : 'Patronage & Coupe'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C564F]">
                {language === 'en'
                  ? 'Tailors pin cotton toile directly on a dress form to test every fold before cutting fine wool or silk.'
                  : 'Les couturiers épinglent la toile de coton sur mannequin pour ajuster chaque pli avant de couper la laine ou la soie.'}
              </p>
            </ParallaxLayer>

            <ParallaxLayer offsetPx={-12} className="md:mt-10">
              <EditorialImage
                src={EDITORIAL_IMAGES.savoirFaireAtelier}
                alt="Hands guiding needle and gold thread across delicate silk organza"
                aspectClass="aspect-[4/3]"
              />
              <h3 className="mt-5 font-serif text-2xl text-[#171717]">
                {language === 'en' ? 'Hand Embroidery' : 'Broderie Main'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C564F]">
                {language === 'en'
                  ? 'Sheer silk is stretched tight over wooden frames so delicate floral motifs can be stitched thread by thread.'
                  : 'La soie fine est tendue sur métier en bois pour broder des motifs floraux fil après fil.'}
              </p>
            </ParallaxLayer>

            <ParallaxLayer offsetPx={18}>
              <EditorialImage
                src={EDITORIAL_IMAGES.savoirFaireLeather}
                alt="Leatherworker hands stitching cream calfskin with waxed linen thread"
                aspectClass="aspect-[4/3]"
              />
              <h3 className="mt-5 font-serif text-2xl text-[#171717]">
                {language === 'en' ? 'Leather & Saddle Stitch' : 'Cuir & Point Sellier'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C564F]">
                {language === 'en'
                  ? 'Supple calfskin hides are checked in daylight, quilted, and hand-stitched with waxed linen thread.'
                  : 'Les peaux de veau souples sont vérifiées à la lumière du jour, matelassées et cousues au fil de lin ciré.'}
              </p>
            </ParallaxLayer>
          </div>
        </div>
      </section>

      {/* Interactive Step-by-Step Process Guide */}
      <section className="border-t border-[#E4DDD4] bg-[#F7F4EF] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal className="border-b border-[#E4DDD4] pb-10">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
              {language === 'en' ? 'Step by Step' : 'Étape par Étape'}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[#171717] sm:text-5xl">
              {language === 'en' ? 'THE HANDS BEHIND THE ART.' : 'LES MAINS DERRIÈRE L’ART.'}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C564F]">
              {language === 'en'
                ? 'Choose a craft below to see how raw silk, wool, leather, and fresh flowers become finished Dior pieces.'
                : 'Choisissez un savoir-faire ci-dessous pour découvrir comment la soie, la laine, le cuir et les fleurs prennent vie.'}
            </p>
          </EditorialReveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="Craftsmanship Disciplines">
              {CRAFT_DISCIPLINES.map((item) => {
                const active = item.id === activeDiscipline.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDisciplineId(item.id)}
                    className={`flex w-full items-baseline justify-between gap-4 border-b border-[#E4DDD4] px-4 py-5 text-left transition-colors ${
                      active
                        ? 'bg-[#FFFFFF] text-[#171717]'
                        : 'text-[#5C564F] hover:bg-[#FFFFFF]/60 hover:text-[#171717]'
                    }`}
                  >
                    <div>
                      <span className="mr-3 font-mono text-xs text-[#8C6F47] tabular-nums">
                        {item.index}.
                      </span>
                      <span className="font-serif text-2xl">{item.title[language]}</span>
                      <p className="mt-1 pl-7 text-xs text-[#5C564F]">
                        {item.subtitle[language]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="border border-[#E4DDD4] bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-7">
              <div className="grid items-start gap-8 md:grid-cols-12">
                <div className="md:col-span-6">
                  <EditorialImage
                    src={activeDiscipline.image}
                    alt={activeDiscipline.imageAlt[language]}
                    aspectClass={isPortraitActive ? 'aspect-[3/4]' : 'aspect-[4/3]'}
                    objectPosition={isPortraitActive ? 'object-top' : 'object-center'}
                  />
                </div>
                <div className="md:col-span-6">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6F47] tabular-nums">
                    {activeDiscipline.index} · {activeDiscipline.subtitle[language]}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-[#171717]">
                    {activeDiscipline.title[language]}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A453F]">
                    {activeDiscipline.summary[language]}
                  </p>
                  <p className="mt-4 border-t border-[#E4DDD4] pt-4 text-xs text-[#5C564F]">
                    <strong className="font-medium uppercase tracking-[0.16em] text-[#171717]">
                      {language === 'en' ? 'Materials: ' : 'Matières : '}
                    </strong>
                    {activeDiscipline.materialFocus[language]}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E4DDD4] pt-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5C564F]">
                  {language === 'en' ? 'How It’s Made' : 'Étapes de Fabrication'}
                </p>
                <ol className="mt-4 grid gap-4 sm:grid-cols-3">
                  {activeDiscipline.processSteps.map((step, i) => (
                    <li
                      key={i}
                      className="border border-[#E4DDD4] bg-[#F7F4EF] p-4"
                    >
                      <span className="font-mono text-xs text-[#8C6F47] tabular-nums">
                        0{i + 1}
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-[#171717]">
                        {step[language]}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Finished Creations */}
      <section className="border-t border-[#E4DDD4] bg-[#E9D9D5]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6F47]">
              {language === 'en' ? 'Finished Pieces' : 'Pièces Achevées'}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#171717] sm:text-4xl">
              {language === 'en'
                ? 'Made with Care. Created to Last.'
                : 'Fait avec Soin. Créé pour Durer.'}
            </h2>
          </EditorialReveal>

          <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
            <EditorialReveal className="bg-[#FFFFFF] p-6">
              <EditorialImage
                src={EDITORIAL_IMAGES.fashionLeather}
                alt="Finished quilted cream calfskin leather handbag on a Parisian limestone pedestal"
                aspectClass="aspect-[4/3]"
              />
              <h3 className="mt-5 font-serif text-2xl text-[#171717]">
                {language === 'en' ? 'Quilted Leather Bags' : 'Sacs en Cuir Matelassé'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C564F]">
                {language === 'en'
                  ? 'Hours of cutting, quilting, and edge polishing turn smooth calfskin into a structured bag that holds its shape.'
                  : 'Des heures de découpe, de matelassage et de polissage transforment le cuir souple en sac structuré.'}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.08} className="bg-[#FFFFFF] p-6">
              <EditorialImage
                src={EDITORIAL_IMAGES.fashionGown}
                alt="Finished pleated ivory silk evening gown moving inside a sunlit salon"
                aspectClass="aspect-[3/4] max-h-[540px] w-full"
                objectPosition="object-top"
              />
              <h3 className="mt-5 font-serif text-2xl text-[#171717]">
                {language === 'en' ? 'Pleated Silk Gowns' : 'Robes en Soie Plissée'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C564F]">
                {language === 'en'
                  ? 'Careful draping and invisible hand stitching let an evening dress flow lightly with every movement.'
                  : 'Un drapé précis et des coutures invisibles permettent à la robe du soir de flotter à chaque pas.'}
              </p>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Link to The Maison Heritage */}
      <section className="bg-[#171717] py-20 text-[#F7F4EF]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C5A77D]">
              30 Avenue Montaigne · 1946
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#FFFFFF] sm:text-4xl">
              {language === 'en'
                ? 'THE STORY OF DIOR.'
                : 'L’HISTOIRE DE DIOR.'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('maison')}
            className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap border border-[#C5A77D] px-7 py-3 text-xs uppercase tracking-[0.22em] text-[#FFFFFF] transition-colors hover:bg-[#C5A77D] hover:text-[#171717]"
          >
            <span>{language === 'en' ? 'DISCOVER THE MAISON' : 'DÉCOUVRIR LA MAISON'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </button>
        </div>
      </section>
    </div>
  );
};
