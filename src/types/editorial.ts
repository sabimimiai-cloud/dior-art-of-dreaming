export type PageId =
  | 'home'
  | 'fashion'
  | 'fragrance'
  | 'beauty'
  | 'savoir-faire'
  | 'maison';

export type Language = 'en' | 'fr';

export type ScentPreference =
  | 'floral'
  | 'fresh'
  | 'woody'
  | 'amber'
  | 'citrus'
  | 'powdery';

export type BeautyCategory =
  | 'all'
  | 'lips'
  | 'complexion'
  | 'eyes'
  | 'skincare'
  | 'inspiration';

export type FashionCategory =
  | 'all'
  | 'haute-couture'
  | 'womens'
  | 'mens'
  | 'ready-to-wear'
  | 'leather-goods'
  | 'accessories'
  | 'runway';

export interface BilingualText {
  en: string;
  fr: string;
}

export interface FashionStory {
  id: string;
  category: Exclude<FashionCategory, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  editorialNote: BilingualText;
  plateCode: string;
  image: string;
  imageAlt: BilingualText;
  objectPosition?: string;
}

export interface FragranceProfile {
  id: string;
  name: string;
  collection: BilingualText;
  preferences: ScentPreference[];
  family: BilingualText;
  topNotes: BilingualText;
  heartNotes: BilingualText;
  baseNotes: BilingualText;
  story: BilingualText;
  inspiration: BilingualText;
  image: string;
  imageAlt: BilingualText;
  plateNumber: string;
}

export interface BeautyStory {
  id: string;
  category: Exclude<BeautyCategory, 'all'>;
  categoryLabel: BilingualText;
  sectionGroup: BilingualText;
  title: BilingualText;
  lead: BilingualText;
  body: BilingualText;
  ritualNote: BilingualText;
  image: string;
  imageAlt: BilingualText;
  plateNumber: string;
  swatchHex: string;
}

export interface CraftDiscipline {
  id: string;
  index: string;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  materialFocus: BilingualText;
  processSteps: BilingualText[];
  image: string;
  imageAlt: BilingualText;
}

export interface MaisonMilestone {
  id: string;
  year: string;
  title: BilingualText;
  location: string;
  summary: BilingualText;
  archivalNote: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export interface SearchEntry {
  id: string;
  page: PageId;
  category: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  keywords: string[];
}
