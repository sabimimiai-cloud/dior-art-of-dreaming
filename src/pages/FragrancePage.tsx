import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  EDITORIAL_IMAGES,
  FRAGRANCE_PROFILES,
  SCENT_PREFERENCES,
} from '../data/editorialData';
import { Language, ScentPreference } from '../types/editorial';
import {
  AmbientLightVeil,
  EditorialImage,
  EditorialReveal,
  ParallaxLayer,
} from '../components/MotionPrimitives';

interface FragrancePageProps {
  language: Language;
}

export const FragrancePage: React.FC<FragrancePageProps> = ({ language }) => {
  const [selectedPrefs, setSelectedPrefs] = useState<ScentPreference[]>(['floral']);
  const [expandedFragId, setExpandedFragId] = useState<string | null>('miss-dior');

  const togglePreference = (pref: ScentPreference) => {
    setSelectedPrefs((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const matchedProfiles = useMemo(() => {
    if (selectedPrefs.length === 0) return FRAGRANCE_PROFILES;
    const scored = FRAGRANCE_PROFILES.map((profile) => {
      const score = profile.preferences.filter((p) => selectedPrefs.includes(p)).length;
      return { profile, score };
    })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    return scored.map((s) => s.profile);
  }, [selectedPrefs]);

  return (
    <div className="bg-[#F7F4EF] pt-16 lg:pt-[72px]">
      {/* Atmospheric Fragrance Hero */}
      <section className="relative overflow-hidden bg-[#F4EDE3] py-16 sm:py-24">
        <AmbientLightVeil />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6F47]">
                {language === 'en' ? 'Fragrance · Paris & Grasse' : 'Parfums · Paris & Grasse'}
              </p>
              <h1 className="mt-4 font-serif text-4xl font-normal text-[#171717] sm:text-6xl">
                {language === 'en' ? 'A SCENT TO REMEMBER.' : 'UN PARFUM INOUBLIABLE.'}
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#4A453F] sm:text-lg">
                {language === 'en'
                  ? 'Discover fragrances created to leave a lasting impression.'
                  : 'Découvrez des parfums créés pour laisser un souvenir durable.'}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#5C564F]">
                {language === 'en'
                  ? 'Christian Dior wanted perfume to feel like walking into a sunlit garden—pairing fresh morning flowers, crisp citrus, and warm woods.'
                  : 'Christian Dior voulait que le parfum évoque un jardin ensoleillé, mêlant fleurs fraîches du matin, agrumes vifs et bois chaleureux.'}
              </p>
            </EditorialReveal>

            <div className="grid items-center gap-5 sm:grid-cols-12 lg:col-span-7">
              <ParallaxLayer offsetPx={14} className="sm:col-span-7">
                <EditorialImage
                  src={EDITORIAL_IMAGES.fragranceFlacon}
                  alt="Faceted crystal perfume bottle filled with golden scent beside fresh pink roses"
                  aspectClass="aspect-[4/3]"
                  priority
                  parallax
                  caption={
                    language === 'en'
                      ? 'Miss Dior · Rose & iris'
                      : 'Miss Dior · Rose & iris'
                  }
                />
              </ParallaxLayer>

              <div className="flex flex-col gap-5 sm:col-span-5">
                <ParallaxLayer offsetPx={-14}>
                  <EditorialImage
                    src={EDITORIAL_IMAGES.fragranceJadore}
                    alt="Curved golden glass amphora perfume bottle with white jasmine flowers"
                    aspectClass="aspect-[4/3]"
                    priority
                    ambientFloat
                  />
                </ParallaxLayer>
                <ParallaxLayer offsetPx={10}>
                  <EditorialImage
                    src={EDITORIAL_IMAGES.fragranceSauvage}
                    alt="Deep midnight-blue glass fragrance bottle on dark stone at dusk"
                    aspectClass="aspect-[4/3]"
                    priority
                  />
                </ParallaxLayer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Fragrance Stories */}
      <section className="border-t border-[#E4DDD4] bg-[#FFFFFF] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6F47]">
              {language === 'en' ? 'Signature Creations' : 'Signatures Emblématiques'}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#171717] sm:text-5xl">
              {language === 'en' ? 'Four Beloved Fragrances' : 'Quatre Parfums Emblématiques'}
            </h2>
          </EditorialReveal>

          <div className="mt-14 space-y-20">
            {FRAGRANCE_PROFILES.map((frag, idx) => {
              const isOpen = expandedFragId === frag.id;
              const reverse = idx % 2 === 1;
              return (
                <EditorialReveal
                  key={frag.id}
                  className="grid items-center gap-10 border-b border-[#E4DDD4] pb-16 lg:grid-cols-12 lg:gap-14"
                >
                  <ParallaxLayer
                    offsetPx={reverse ? -14 : 14}
                    className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}
                  >
                    <EditorialImage
                      src={frag.image}
                      alt={frag.imageAlt[language]}
                      aspectClass="aspect-[4/3]"
                      fallbackTitle={frag.name}
                    />
                  </ParallaxLayer>

                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6F47]">
                      {frag.plateNumber} · {frag.collection[language]} · {frag.family[language]}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl text-[#171717] sm:text-4xl">
                      {frag.name}
                    </h3>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4A453F] sm:text-base">
                      {frag.story[language]}
                    </p>

                    <button
                      type="button"
                      onClick={() => setExpandedFragId(isOpen ? null : frag.id)}
                      aria-expanded={isOpen}
                      className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#8C6F47]"
                    >
                      <span>
                        {isOpen
                          ? language === 'en'
                            ? 'Hide Scent Profile'
                            : 'Masquer le Profil'
                          : language === 'en'
                            ? 'See Scent Profile'
                            : 'Voir le Profil Olfactif'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </button>

                    {isOpen && (
                      <dl className="mt-4 divide-y divide-[#E4DDD4] border-t border-[#E4DDD4] bg-[#F7F4EF] px-5 py-3 text-sm">
                        <div className="py-3">
                          <dt className="text-[10px] uppercase tracking-[0.2em] text-[#8C6F47]">
                            {language === 'en' ? 'Opening Feel' : 'Première Impression'}
                          </dt>
                          <dd className="mt-1 text-[#171717]">{frag.topNotes[language]}</dd>
                        </div>
                        <div className="py-3">
                          <dt className="text-[10px] uppercase tracking-[0.2em] text-[#8C6F47]">
                            {language === 'en' ? 'Heart' : 'Cœur Floral ou Aromatique'}
                          </dt>
                          <dd className="mt-1 text-[#171717]">{frag.heartNotes[language]}</dd>
                        </div>
                        <div className="py-3">
                          <dt className="text-[10px] uppercase tracking-[0.2em] text-[#8C6F47]">
                            {language === 'en' ? 'Warm Finish' : 'Sillage'}
                          </dt>
                          <dd className="mt-1 text-[#171717]">{frag.baseNotes[language]}</dd>
                        </div>
                        <div className="py-3">
                          <dt className="text-[10px] uppercase tracking-[0.2em] text-[#8C6F47]">
                            {language === 'en' ? 'Inspiration' : 'Inspiration'}
                          </dt>
                          <dd className="mt-1 italic text-[#5C564F]">
                            {frag.inspiration[language]}
                          </dd>
                        </div>
                      </dl>
                    )}
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Art of Perfumery */}
      <section className="bg-[#E9D9D5]/40 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <ParallaxLayer offsetPx={16} className="lg:col-span-5">
            <EditorialImage
              src={EDITORIAL_IMAGES.beautySkincare}
              alt="Dewy pink rose petals and glass bottle on natural stone"
              aspectClass="aspect-[4/3]"
              ambientFloat
            />
          </ParallaxLayer>

          <EditorialReveal delay={0.1} className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6F47]">
              {language === 'en' ? 'The Art of Perfumery' : 'L’Art de la Parfumerie'}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#171717] sm:text-4xl">
              {language === 'en'
                ? 'Natural Ingredients Picked at Their Peak'
                : 'Des Ingrédients Cueillis au Meilleur Moment'}
            </h2>

            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              <div className="border-t border-[#171717]/20 pt-5">
                <p className="font-serif text-xl text-[#171717]">
                  {language === 'en' ? 'Fresh Roses' : 'Roses Fraîches'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4A453F]">
                  {language === 'en'
                    ? 'Picked by hand in Grasse at sunrise before warm midday light fades their scent.'
                    : 'Cueillies à la main à Grasse dès l’aube avant que la chaleur du jour ne dissipe leur parfum.'}
                </p>
              </div>
              <div className="border-t border-[#171717]/20 pt-5">
                <p className="font-serif text-xl text-[#171717]">
                  {language === 'en' ? 'Bright Citrus' : 'Agrumes Vifs'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4A453F]">
                  {language === 'en'
                    ? 'Crisp bergamot peel adds an uplifting, airy freshness to floral and woody blends.'
                    : 'Le zeste de bergamote apporte une fraîcheur vive et lumineuse dès les premières notes.'}
                </p>
              </div>
              <div className="border-t border-[#171717]/20 pt-5">
                <p className="font-serif text-xl text-[#171717]">
                  {language === 'en' ? 'Warm Woods' : 'Bois Chaleureux'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4A453F]">
                  {language === 'en'
                    ? 'Smooth sandalwood and dry cedar anchor bright petals so the scent lingers gently.'
                    : 'Le santal doux et le cèdre sec ancrent les fleurs pour laisser un sillage durable.'}
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Interactive Fragrance Finder */}
      <section className="relative overflow-hidden bg-[#171717] py-20 text-[#F7F4EF] sm:py-28">
        <AmbientLightVeil dark />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal className="flex flex-col justify-between gap-6 border-b border-[#FFFFFF]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A77D]">
                {language === 'en' ? 'Fragrance Finder' : 'Sélecteur de Parfums'}
              </p>
              <h2 className="mt-3 font-serif text-3xl text-[#FFFFFF] sm:text-5xl">
                {language === 'en'
                  ? 'Find a Scent You Love'
                  : 'Trouvez Votre Sillage'}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B9B2AA]">
                {language === 'en'
                  ? 'Choose the scent notes you enjoy most to filter the four sample profiles on this showcase.'
                  : 'Choisissez les notes que vous préférez pour filtrer les profils présentés sur ce site.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedPrefs([])}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start whitespace-nowrap text-xs uppercase tracking-[0.18em] text-[#B9B2AA] transition-colors hover:text-[#FFFFFF]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{language === 'en' ? 'Show All' : 'Tout Afficher'}</span>
            </button>
          </EditorialReveal>

          {/* Selectable Scent Preference Buttons */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SCENT_PREFERENCES.map((pref) => {
              const active = selectedPrefs.includes(pref.id);
              return (
                <button
                  key={pref.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => togglePreference(pref.id)}
                  className={`flex min-h-[76px] flex-col items-start justify-between border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#C5A77D] bg-[#C5A77D]/15 text-[#FFFFFF]'
                      : 'border-[#FFFFFF]/15 bg-transparent text-[#B9B2AA] hover:border-[#FFFFFF]/40 hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="font-serif text-lg">{pref.label[language]}</span>
                  <span className="mt-1 text-[11px] opacity-80">{pref.caption[language]}</span>
                </button>
              );
            })}
          </div>

          {/* Filtered Sample Fragrance Profiles with Visual Thumbnails */}
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {matchedProfiles.map((frag) => (
              <div
                key={frag.id}
                className="flex flex-col gap-5 border border-[#FFFFFF]/15 bg-[#FFFFFF]/[0.03] p-6 sm:flex-row sm:items-center sm:p-7"
              >
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#22201D] sm:w-36">
                  <img
                    src={frag.image}
                    alt={frag.imageAlt[language]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-3xl text-[#FFFFFF]">{frag.name}</h3>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A77D]">
                      {frag.family[language]}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B9B2AA]">
                    {frag.story[language]}
                  </p>
                  <div className="mt-4 border-t border-[#FFFFFF]/10 pt-3 text-xs text-[#E9D9D5]">
                    <span>{frag.heartNotes[language]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 border-t border-[#FFFFFF]/15 pt-6 text-xs leading-relaxed text-[#B9B2AA]">
            {language === 'en'
              ? 'Note: These matches come from illustrative showcase profiles for this independent concept website and are not official Dior guidance.'
              : 'Note : Ces résultats proviennent des profils d’exemple de ce site concept indépendant et ne constituent pas un conseil officiel Dior.'}
          </p>
        </div>
      </section>
    </div>
  );
};
