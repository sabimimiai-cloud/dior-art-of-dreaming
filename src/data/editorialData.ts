import {
  BeautyStory,
  BilingualText,
  CraftDiscipline,
  FashionStory,
  FragranceProfile,
  MaisonMilestone,
  PageId,
  ScentPreference,
  SearchEntry,
} from '../types/editorial';

export const EDITORIAL_IMAGES = {
  heroOpening: '/src/assets/images/hero_paris_couture_1796514212532.jpg',
  fashionSilhouette: '/src/assets/images/fashion_silhouette_editorial_1796514211673.jpg',
  fashionGown: '/src/assets/images/fashion_haute_couture_gown_1796540009725.jpg',
  fashionMens: '/src/assets/images/fashion_mens_tailoring_1796541573455.jpg',
  fashionLeather: '/src/assets/images/fashion_leather_cannage_1796540009636.jpg',
  fashionAccessories: '/src/assets/images/fashion_accessories_silk_1796541573369.jpg',
  fragranceFlacon: '/src/assets/images/fragrance_amber_flacon_1796540008865.jpg',
  fragranceJadore: '/src/assets/images/fragrance_jadore_gold_1796541574226.jpg',
  fragranceSauvage: '/src/assets/images/fragrance_sauvage_dusk_1796541573726.jpg',
  beautyArtistry: '/src/assets/images/beauty_artistry_editorial_1796514212637.jpg',
  beautySkincare: '/src/assets/images/beauty_skincare_editorial_1796540011220.jpg',
  beautyColour: '/src/assets/images/beauty_colour_palette_1796541575070.jpg',
  savoirFaireAtelier: '/src/assets/images/savoir_faire_atelier_1796514212919.jpg',
  savoirFaireTailoring: '/src/assets/images/savoir_faire_tailoring_1796540011084.jpg',
  savoirFaireLeather: '/src/assets/images/savoir_faire_leathercraft_1796540011008.jpg',
  maisonMontaigne: '/src/assets/images/maison_avenue_montaigne_1796514213208.jpg',
} as const;

export const NAV_ITEMS: { id: PageId; label: BilingualText }[] = [
  { id: 'home', label: { en: 'HOME', fr: 'ACCUEIL' } },
  { id: 'fashion', label: { en: 'FASHION', fr: 'MODE' } },
  { id: 'fragrance', label: { en: 'FRAGRANCE', fr: 'PARFUMS' } },
  { id: 'beauty', label: { en: 'BEAUTY', fr: 'BEAUTÉ' } },
  { id: 'savoir-faire', label: { en: 'SAVOIR-FAIRE', fr: 'SAVOIR-FAIRE' } },
  { id: 'maison', label: { en: 'THE MAISON', fr: 'LA MAISON' } },
];

export const UI_COPY = {
  opening: {
    headline: {
      en: 'THE ART OF DREAMING.',
      fr: 'L’ART DE RÊVER.',
    },
    supporting: {
      en: 'A world of fashion, fragrance and beauty.',
      fr: 'Un univers de mode, parfums et beauté.',
    },
    enterCta: {
      en: 'ENTER THE WORLD OF DIOR',
      fr: 'ENTRER DANS L’UNIVERS DIOR',
    },
    replayFilm: {
      en: 'Replay Opening',
      fr: 'Revoir l’Ouverture',
    },
  },
  nav: {
    searchLabel: { en: 'Search', fr: 'Rechercher' },
    searchPlaceholder: {
      en: 'Search fashion, fragrance, beauty, craft, or history…',
      fr: 'Rechercher mode, parfums, beauté, savoir-faire ou histoire…',
    },
    noResults: {
      en: 'Nothing matched your search. Try “Miss Dior”, “1947”, or “Leather”.',
      fr: 'Aucun résultat. Essayez « Miss Dior », « 1947 » ou « Cuir ».',
    },
    menuOpen: { en: 'Open navigation menu', fr: 'Ouvrir le menu' },
    menuClose: { en: 'Close', fr: 'Fermer' },
    backToTop: { en: 'Back to top', fr: 'Haut de page' },
  },
  home: {
    heroSupporting: {
      en: 'A closer look at the world of Dior.',
      fr: 'Un regard privilégié sur l’univers de Dior.',
    },
    heroCta: {
      en: 'ENTER THE WORLD OF DIOR',
      fr: 'ENTRER DANS L’UNIVERS DIOR',
    },
    worldsEyebrow: { en: 'The World of Dior', fr: 'L’Univers de Dior' },
    worldsTitle: {
      en: 'A WORLD OF BEAUTY AND CREATIVITY.',
      fr: 'UN UNIVERS DE BEAUTÉ ET DE CRÉATIVITÉ.',
    },
    worldsLead: {
      en: 'Discover the ideas, people and creations that make Dior special.',
      fr: 'Découvrez les idées, les mains et les créations qui rendent Dior unique.',
    },
    fashionHeadline: {
      en: 'FASHION THAT MAKES A STATEMENT.',
      fr: 'UNE MODE QUI AFFIRME SON STYLE.',
    },
    fashionCopy: {
      en: 'Discover the beauty of Dior fashion, from elegant everyday pieces to extraordinary couture.',
      fr: 'Découvrez la beauté de la mode Dior, des pièces du quotidien à la haute couture.',
    },
    fashionCta: { en: 'DISCOVER FASHION', fr: 'DÉCOUVRIR LA MODE' },
    fragranceHeadline: {
      en: 'A SCENT TO REMEMBER.',
      fr: 'UN PARFUM INOUBLIABLE.',
    },
    fragranceCopy: {
      en: 'Discover fragrances created to leave a lasting impression.',
      fr: 'Découvrez des parfums créés pour laisser un souvenir durable.',
    },
    fragranceCta: { en: 'DISCOVER FRAGRANCE', fr: 'DÉCOUVRIR LES PARFUMS' },
    beautyHeadline: {
      en: 'BEAUTY IN EVERY DETAIL.',
      fr: 'LA BEAUTÉ DANS CHAQUE DÉTAIL.',
    },
    beautyCopy: {
      en: 'Discover makeup and skincare inspired by colour, creativity and care.',
      fr: 'Découvrez maquillage et soins inspirés par la couleur, la créativité et le soin.',
    },
    beautyCta: { en: 'DISCOVER BEAUTY', fr: 'DÉCOUVRIR LA BEAUTÉ' },
    craftHeadline: {
      en: 'THE ART BEHIND EVERY CREATION.',
      fr: 'L’ART DERRIÈRE CHAQUE CRÉATION.',
    },
    craftCopy: {
      en: 'See the skill, patience and attention to detail that bring each creation to life.',
      fr: 'Voyez le talent, la patience et l’attention au détail qui donnent vie à chaque pièce.',
    },
    craftCta: { en: 'SEE THE CRAFTSMANSHIP', fr: 'VOIR LE SAVOIR-FAIRE' },
    heritageHeadline: {
      en: 'THE STORY OF DIOR.',
      fr: 'L’HISTOIRE DE DIOR.',
    },
    heritageCopy: {
      en: 'Discover the history, vision and creative spirit behind the Maison.',
      fr: 'Découvrez l’histoire, la vision et l’esprit créatif de la Maison.',
    },
    heritageCta: { en: 'DISCOVER THE MAISON', fr: 'DÉCOUVRIR LA MAISON' },
    closingHeadline: {
      en: 'THE DREAM CONTINUES.',
      fr: 'LE RÊVE CONTINUE.',
    },
    closingCopy: {
      en: 'Discover more of the world of Dior.',
      fr: 'Poursuivez votre visite dans l’univers de Dior.',
    },
    closingCta: { en: 'RETURN TO THE BEGINNING', fr: 'REVENIR AU DÉBUT' },
  },
  disclaimer: {
    title: {
      en: 'DIOR — THE ART OF DREAMING.',
      fr: 'DIOR — L’ART DE RÊVER.',
    },
    subline: {
      en: 'A world of fashion, fragrance and beauty.',
      fr: 'Un univers de mode, parfums et beauté.',
    },
    notice: {
      en: 'INDEPENDENT CONCEPT EXPERIENCE — NOT AFFILIATED WITH DIOR.',
      fr: 'CONCEPT ÉDITORIAL INDÉPENDANT — NON AFFILIÉ À DIOR.',
    },
    externalNotice: {
      en: 'Official Dior Website (External Link):',
      fr: 'Site Officiel Dior (Lien Externe) :',
    },
  },
};

export const WORLD_PANELS: {
  id: string;
  page: PageId;
  title: BilingualText;
  kicker: BilingualText;
  description: BilingualText;
  cta: BilingualText;
}[] = [
  {
    id: 'panel-fashion',
    page: 'fashion',
    kicker: { en: '01 · Fashion', fr: '01 · Mode' },
    title: { en: 'Tailored Elegance', fr: 'L’Élégance Taillée' },
    description: {
      en: 'Clean tailoring and flowing silk shaped around natural posture and movement.',
      fr: 'Une coupe nette et une soie fluide pensées pour suivre la posture et le mouvement.',
    },
    cta: { en: 'Discover Fashion', fr: 'Découvrir la Mode' },
  },
  {
    id: 'panel-fragrance',
    page: 'fragrance',
    kicker: { en: '02 · Fragrance', fr: '02 · Parfums' },
    title: { en: 'Memorable Scents', fr: 'Des Senteurs Inoubliables' },
    description: {
      en: 'Fresh flowers, bright citrus, and warm woods blended to stay in the memory.',
      fr: 'Fleurs fraîches, agrumes lumineux et bois chaleureux mêlés pour marquer les esprits.',
    },
    cta: { en: 'Discover Fragrance', fr: 'Découvrir les Parfums' },
  },
  {
    id: 'panel-beauty',
    page: 'beauty',
    kicker: { en: '03 · Beauty', fr: '03 · Beauté' },
    title: { en: 'Colour & Care', fr: 'Couleur & Soin' },
    description: {
      en: 'Rich lip colours, light foundations, and soothing skincare designed to bring out natural glow.',
      fr: 'Rouges intenses, teints légers et soins doux conçus pour révéler l’éclat naturel.',
    },
    cta: { en: 'Discover Beauty', fr: 'Découvrir la Beauté' },
  },
  {
    id: 'panel-craft',
    page: 'savoir-faire',
    kicker: { en: '04 · Savoir-Faire', fr: '04 · Savoir-Faire' },
    title: { en: 'Made by Hand', fr: 'Le Travail de la Main' },
    description: {
      en: 'Every creation begins with a pencil sketch, fine cloth, and hours of careful handwork.',
      fr: 'Chaque pièce commence par un croquis, une belle étoffe et des heures de travail minutieux.',
    },
    cta: { en: 'See the Craftsmanship', fr: 'Voir le Savoir-Faire' },
  },
];

export const FASHION_STORIES: FashionStory[] = [
  {
    id: 'haute-couture-story',
    category: 'haute-couture',
    categoryLabel: { en: 'Haute Couture', fr: 'Haute Couture' },
    title: { en: 'Haute Couture: Silk Shaped by Hand', fr: 'Haute Couture : La Soie Façonnée à la Main' },
    subtitle: {
      en: 'Haute Couture',
      fr: 'Haute Couture',
    },
    description: {
      en: 'Every gown starts as lightweight cotton pinned directly onto a dress form. Once the shape feels effortless, layers of pleated silk bring the design to life.',
      fr: 'Chaque robe commence sur une toile de coton épinglée sur mannequin, avant que la soie plissée ne donne vie au modèle.',
    },
    editorialNote: {
      en: 'Hand-rolled edges, hidden seams, and fluid movement shaped to fit seamlessly.',
      fr: 'Ourlets roulottés main, coutures discrètes et tombé fluide.',
    },
    plateCode: '01 · HAUTE COUTURE',
    image: EDITORIAL_IMAGES.fashionGown,
    imageAlt: {
      en: 'Woman wearing a flowing pleated ivory silk evening gown inside a sunlit Parisian salon',
      fr: 'Femme en robe du soir plissée en soie ivoire dans un salon parisien ensoleillé',
    },
    objectPosition: 'object-top',
  },
  {
    id: 'womens-collections-story',
    category: 'womens',
    categoryLabel: { en: 'Women’s Fashion', fr: 'Mode Femme' },
    title: { en: 'Women’s Fashion: The Bar Silhouette', fr: 'Mode Femme : La Silhouette Bar' },
    subtitle: {
      en: 'Women’s Fashion',
      fr: 'Mode Femme',
    },
    description: {
      en: 'First shown in 1947, the Bar jacket pairs gentle shoulders and a fitted waist with a full pleated skirt—creating an easy, graceful line that still defines Dior.',
      fr: 'Présenté en 1947, le tailleur Bar unit épaule douce, taille cintrée et jupe plissée ample : une ligne qui définit toujours Dior.',
    },
    editorialNote: {
      en: 'Structured wool tailoring balanced by the movement of pleated black silk.',
      fr: 'Une coupe tailleur en laine équilibrée par le mouvement de la soie noire plissée.',
    },
    plateCode: '02 · WOMEN’S',
    image: EDITORIAL_IMAGES.fashionSilhouette,
    imageAlt: {
      en: 'Woman wearing a fitted ivory wool jacket and pleated black silk skirt in a limestone gallery',
      fr: 'Femme portant une veste en laine ivoire cintrée et une jupe plissée noire dans une galerie',
    },
    objectPosition: 'object-top',
  },
  {
    id: 'mens-collections-story',
    category: 'mens',
    categoryLabel: { en: 'Men’s Fashion', fr: 'Mode Homme' },
    title: { en: 'Men’s Fashion: Clean Lines & Tailoring', fr: 'Mode Homme : Lignes Nettes & Coupe Tailleur' },
    subtitle: {
      en: 'Men’s Fashion',
      fr: 'Mode Homme',
    },
    description: {
      en: 'Sharp lapels, structured wool, and careful shoulder shaping give men’s tailoring a confident look that remains comfortable throughout the day.',
      fr: 'Revers nets, laine structurée et travail précis de l’épaule offrent aux vestes homme une allure sûre et confortable.',
    },
    editorialNote: {
      en: 'Cut from matte wool with clean double-breasted lines and calm neutral tones.',
      fr: 'Taillée dans une laine mate aux lignes croisées nettes et aux tons neutres.',
    },
    plateCode: '03 · MEN’S',
    image: EDITORIAL_IMAGES.fashionMens,
    imageAlt: {
      en: 'Man in a tailored charcoal wool double-breasted jacket standing in a sunlit Parisian stone hall',
      fr: 'Homme en veste croisée en laine anthracite dans un hall parisien ensoleillé',
    },
    objectPosition: 'object-top',
  },
  {
    id: 'ready-to-wear-story',
    category: 'ready-to-wear',
    categoryLabel: { en: 'Ready-to-Wear', fr: 'Prêt-à-Porter' },
    title: { en: 'Ready-to-Wear: Effortless Everyday Style', fr: 'Prêt-à-Porter : L’Élégance au Quotidien' },
    subtitle: {
      en: 'Ready-to-Wear',
      fr: 'Prêt-à-Porter',
    },
    description: {
      en: 'Crisp cotton shirts, tailored coats, and flowing pleated skirts bring couture discipline and fine fabrics into clothes made for daily life.',
      fr: 'Chemises nettes, manteaux bien coupés et jupes plissées apportent le soin de la couture dans le vestiaire de tous les jours.',
    },
    editorialNote: {
      en: 'Built around natural fabrics, neutral shades, and comfortable movement.',
      fr: 'Des matières naturelles, des tons neutres et des coupes faciles à porter.',
    },
    plateCode: '04 · READY-TO-WEAR',
    image: EDITORIAL_IMAGES.savoirFaireTailoring,
    imageAlt: {
      en: 'Cotton toile garment pinned on a Paris dress form beside tailored wool fabric rolls',
      fr: 'Toile de coton épinglée sur mannequin à côté de rouleaux de laine dans un atelier parisien',
    },
    objectPosition: 'object-center',
  },
  {
    id: 'leather-goods-story',
    category: 'leather-goods',
    categoryLabel: { en: 'Leather Goods', fr: 'Maroquinerie' },
    title: { en: 'Leather Goods: Quilted Craft Built to Last', fr: 'Maroquinerie : Un Cuir Matelassé Fait pour Durer' },
    subtitle: {
      en: 'Leather Goods',
      fr: 'Maroquinerie',
    },
    description: {
      en: 'Inspired by the woven rattan chairs of Dior’s first Paris salons, quilted calfskin bags unite clean geometric stitching with supple leather.',
      fr: 'Inspirés des chaises cannées des premiers salons parisiens, ces sacs unissent matelassage géométrique et cuir souple.',
    },
    editorialNote: {
      en: 'Finished with sculpted handles, even stitching, and brushed gold clasps.',
      fr: 'Des anses galbées, des coutures nettes et un fermoir doré brossé.',
    },
    plateCode: '05 · LEATHER GOODS',
    image: EDITORIAL_IMAGES.fashionLeather,
    imageAlt: {
      en: 'Structured quilted cream leather handbag on a limestone pedestal beside silk gloves',
      fr: 'Sac structuré en cuir matelassé crème posé sur pierre à côté de gants en soie',
    },
    objectPosition: 'object-center',
  },
  {
    id: 'accessories-story',
    category: 'accessories',
    categoryLabel: { en: 'Shoes & Accessories', fr: 'Souliers & Accessoires' },
    title: { en: 'Shoes & Accessories: The Finishing Touch', fr: 'Souliers & Accessoires : La Touche Finale' },
    subtitle: {
      en: 'Shoes & Accessories',
      fr: 'Souliers & Accessoires',
    },
    description: {
      en: 'Ivory silk heels, folded scarves, and slim leather belts add quiet polish and balance to any silhouette.',
      fr: 'Souliers en soie ivoire, foulards pliés et ceintures fines apportent équilibre et finition à chaque allure.',
    },
    editorialNote: {
      en: 'Every buckle, heel curve, and silk edge is shaped and finished with care.',
      fr: 'Chaque boucle, courbe de talon et bordure en soie est façonnée avec soin.',
    },
    plateCode: '06 · ACCESSORIES',
    image: EDITORIAL_IMAGES.fashionAccessories,
    imageAlt: {
      en: 'Ivory silk slingback heels, champagne silk scarf, and leather belt on Parisian stone',
      fr: 'Souliers en soie ivoire, foulard champagne et ceinture en cuir sur pierre parisienne',
    },
    objectPosition: 'object-center',
  },
  {
    id: 'runway-editorial-story',
    category: 'runway',
    categoryLabel: { en: 'Runway', fr: 'Défilés' },
    title: { en: 'Runway: Elegance in Motion', fr: 'Défilés : L’Élégance en Mouvement' },
    subtitle: {
      en: 'Runway Presentation',
      fr: 'Présentation de Défilé',
    },
    description: {
      en: 'Beneath tall stone arches and warm daylight, fabric, colour, and walking movement come together in one memorable scene.',
      fr: 'Sous de hautes arches de pierre et une lumière chaude, étoffe, couleur et mouvement se rejoignent en une seule scène.',
    },
    editorialNote: {
      en: 'An editorial campaign presentation focused on movement and light—with no seasonal pricing or retail listing.',
      fr: 'Une présentation éditoriale centrée sur le mouvement et la lumière, sans liste commerciale.',
    },
    plateCode: '07 · RUNWAY',
    image: EDITORIAL_IMAGES.heroOpening,
    imageAlt: {
      en: 'Flowing ivory silk couture dress moving through sunlit Parisian limestone arches',
      fr: 'Robe couture en soie ivoire traversant une colonnade parisienne ensoleillée',
    },
    objectPosition: 'object-center',
  },
];

export const SCENT_PREFERENCES: {
  id: ScentPreference;
  label: BilingualText;
  caption: BilingualText;
}[] = [
  {
    id: 'floral',
    label: { en: 'Floral', fr: 'Floral' },
    caption: { en: 'Rose, jasmine & iris', fr: 'Rose, jasmin & iris' },
  },
  {
    id: 'fresh',
    label: { en: 'Fresh', fr: 'Frais' },
    caption: { en: 'Crisp & airy', fr: 'Vif & aérien' },
  },
  {
    id: 'woody',
    label: { en: 'Woody', fr: 'Boisé' },
    caption: { en: 'Cedar & sandalwood', fr: 'Cèdre & santal' },
  },
  {
    id: 'amber',
    label: { en: 'Amber', fr: 'Ambré' },
    caption: { en: 'Warm & gentle spice', fr: 'Chaud & ambré' },
  },
  {
    id: 'citrus',
    label: { en: 'Citrus', fr: 'Hespéridé' },
    caption: { en: 'Bright bergamot', fr: 'Bergamote vive' },
  },
  {
    id: 'powdery',
    label: { en: 'Powdery & Musk', fr: 'Doux & Poudré' },
    caption: { en: 'Delicate iris & musk', fr: 'Iris doux & musc' },
  },
];

export const FRAGRANCE_PROFILES: FragranceProfile[] = [
  {
    id: 'miss-dior',
    name: 'Miss Dior',
    collection: { en: 'Floral Classic', fr: 'Classique Floral' },
    preferences: ['floral', 'fresh', 'powdery'],
    family: { en: 'Floral', fr: 'Floral' },
    topNotes: {
      en: 'Bright mandarin and fresh garden greens',
      fr: 'Mandarine lumineuse et fraîcheur végétale',
    },
    heartNotes: {
      en: 'Rose and delicate iris',
      fr: 'Rose et iris délicat',
    },
    baseNotes: {
      en: 'Warm woods and gentle musk',
      fr: 'Bois chaleureux et musc léger',
    },
    story: {
      en: 'Introduced alongside the first 1947 collection, Miss Dior was created to feel like walking into a blooming rose garden filled with optimism.',
      fr: 'Lancée avec la première collection de 1947, Miss Dior évoque un jardin de roses en fleurs rempli de fraîcheur et de joie.',
    },
    inspiration: {
      en: 'Fresh-cut garden roses and silk couture ribbons.',
      fr: 'Roses fraîchement coupées et rubans de soie couture.',
    },
    image: EDITORIAL_IMAGES.fragranceFlacon,
    imageAlt: {
      en: 'Faceted crystal perfume bottle with amber liquid beside fresh pink garden roses',
      fr: 'Flacon en cristal facetté rempli de parfum ambré auprès de roses fraîches',
    },
    plateNumber: 'N° 01',
  },
  {
    id: 'jadore',
    name: 'J’adore',
    collection: { en: 'Golden Floral', fr: 'Floral Doré' },
    preferences: ['floral', 'fresh', 'citrus'],
    family: { en: 'Luminous Floral', fr: 'Floral Lumineux' },
    topNotes: {
      en: 'Fresh citrus and crisp orchard fruit',
      fr: 'Agrumes frais et fruit léger',
    },
    heartNotes: {
      en: 'Sunny white jasmine and rose petals',
      fr: 'Jasmin blanc solaire et pétales de rose',
    },
    baseNotes: {
      en: 'Smooth light woods',
      fr: 'Bois blancs doux',
    },
    story: {
      en: 'Built around radiant white flowers and curved golden glass, J’adore pairs sun-warmed jasmine with clean floral grace.',
      fr: 'Articulée autour de fleurs blanches lumineuses et d’un flacon doré tout en courbes, J’adore unit jasmin solaire et grâce florale.',
    },
    inspiration: {
      en: 'Golden morning light reflecting through sculpted crystal glass.',
      fr: 'Lumière dorée du matin traversant le cristal sculpté.',
    },
    image: EDITORIAL_IMAGES.fragranceJadore,
    imageAlt: {
      en: 'Curved golden glass amphora perfume bottle beside white jasmine flowers in morning light',
      fr: 'Flacon amphore en verre doré auprès de fleurs de jasmin blanc dans la lumière du matin',
    },
    plateNumber: 'N° 02',
  },
  {
    id: 'sauvage',
    name: 'Sauvage',
    collection: { en: 'Fresh & Woody', fr: 'Frais & Boisé' },
    preferences: ['fresh', 'woody', 'citrus', 'amber'],
    family: { en: 'Woody Fresh', fr: 'Boisé Frais' },
    topNotes: {
      en: 'Crisp bergamot and warm spice',
      fr: 'Bergamote vive et épices chaleureuses',
    },
    heartNotes: {
      en: 'Wild lavender and airy herbs',
      fr: 'Lavande aromatique et notes aériennes',
    },
    baseNotes: {
      en: 'Dry cedarwood and warm amber',
      fr: 'Cèdre sec et ambre chaud',
    },
    story: {
      en: 'Inspired by wide open skies at dusk, Sauvage balances bright citrus freshness with dry cedar and deep amber warmth.',
      fr: 'Inspirée par les grands espaces au crépuscule, Sauvage équilibre fraîcheur des agrumes, cèdre sec et chaleur ambrée.',
    },
    inspiration: {
      en: 'Cool evening air, open horizons, and dark stone warmed by dusk.',
      fr: 'Air du soir, grands horizons et pierre sombre réchauffée par le crépuscule.',
    },
    image: EDITORIAL_IMAGES.fragranceSauvage,
    imageAlt: {
      en: 'Midnight-blue glass fragrance bottle resting on dark stone against an amber dusk sky',
      fr: 'Flacon bleu nuit posé sur une pierre sombre face à un ciel crépusculaire ambré',
    },
    plateNumber: 'N° 03',
  },
  {
    id: 'la-collection-privee',
    name: 'La Collection Privée',
    collection: { en: 'Perfumer’s Studio', fr: 'Atelier du Parfumeur' },
    preferences: ['woody', 'amber', 'powdery', 'floral'],
    family: { en: 'Amber & Woods', fr: 'Ambre & Bois' },
    topNotes: {
      en: 'Gentle citrus peel and green leaf',
      fr: 'Zeste doux et feuille verte',
    },
    heartNotes: {
      en: 'Rose and velvety iris',
      fr: 'Rose et iris velouté',
    },
    baseNotes: {
      en: 'Rich amber and smooth cedar',
      fr: 'Ambre riche et cèdre doux',
    },
    story: {
      en: 'An intimate studio line inspired by Dior’s Paris salons, highlighting single flowers, warm woods, and quiet elegance.',
      fr: 'Une ligne intime inspirée des salons parisiens, mettant à l’honneur fleurs pures, bois chaleureux et élégance discrète.',
    },
    inspiration: {
      en: 'The quiet salons of 30 Avenue Montaigne and classic French perfumery.',
      fr: 'Les salons du 30 Avenue Montaigne et la parfumerie française.',
    },
    image: EDITORIAL_IMAGES.maisonMontaigne,
    imageAlt: {
      en: 'Parisian limestone townhouse windows glowing warmly at twilight',
      fr: 'Fenêtres parisiennes illuminées au crépuscule',
    },
    plateNumber: 'N° 04',
  },
];

export const BEAUTY_STORIES: BeautyStory[] = [
  {
    id: 'beauty-lips',
    category: 'lips',
    categoryLabel: { en: 'Makeup · Lips', fr: 'Maquillage · Lèvres' },
    sectionGroup: { en: 'Makeup', fr: 'Maquillage' },
    title: { en: 'Makeup: Rich Colour & Comfort', fr: 'Maquillage : Couleur Intense & Confort' },
    lead: {
      en: 'Velvet matte and satin lipsticks made to brighten the face and feel comfortable all day.',
      fr: 'Des rouges mats et satinés pensés pour illuminer le visage et rester confortables toute la journée.',
    },
    body: {
      en: 'Christian Dior viewed lipstick as the final stroke that completes an outfit. Smooth satin and matte shades bring warmth and confidence with a single sweep.',
      fr: 'Christian Dior considérait le rouge à lèvres comme la touche finale d’une silhouette. Les finis satin et velours offrent éclat et confort.',
    },
    ritualNote: {
      en: 'Signature crimson & velvet satin finish',
      fr: 'Rouge carmin & fini velours satiné',
    },
    image: EDITORIAL_IMAGES.beautyArtistry,
    imageAlt: {
      en: 'Close-up beauty portrait featuring crimson lipstick and luminous natural skin',
      fr: 'Portrait beauté montrant une bouche rouge carmin et une peau lumineuse',
    },
    plateNumber: '01 · MAKEUP',
    swatchHex: '#841F27',
  },
  {
    id: 'beauty-colour',
    category: 'eyes',
    categoryLabel: { en: 'Beauty Through Colour', fr: 'La Beauté par la Couleur' },
    sectionGroup: { en: 'Beauty Through Colour', fr: 'La Beauté par la Couleur' },
    title: { en: 'Beauty Through Colour: Silk & Stone Shades', fr: 'La Beauté par la Couleur : Nuances Soie & Pierre' },
    lead: {
      en: 'Champagne gold, warm taupe, rosewood, and ivory pigments inspired by couture fabrics.',
      fr: 'Champagne doré, taupe chaud, bois de rose et ivoire inspirés des tissus couture.',
    },
    body: {
      en: 'Colour connects Dior fashion and beauty. Easy-to-blend eye and cheek shades take their cue directly from studio fabric swatches and garden blooms.',
      fr: 'La couleur unit mode et beauté chez Dior. Ces teintes faciles à fondre s’inspirent directement des étoffes d’atelier et des fleurs.',
    },
    ritualNote: {
      en: 'Champagne, warm taupe & rosewood shades',
      fr: 'Nuances champagne, taupe chaud & bois de rose',
    },
    image: EDITORIAL_IMAGES.beautyColour,
    imageAlt: {
      en: 'Mineral eyeshadow pigments in champagne gold, taupe, rosewood, and ivory beside natural brushes',
      fr: 'Fards minéraux champagne doré, taupe, bois de rose et ivoire avec pinceaux naturels',
    },
    plateNumber: '02 · COLOUR',
    swatchHex: '#A67C68',
  },
  {
    id: 'beauty-complexion',
    category: 'complexion',
    categoryLabel: { en: 'The Art of Complexion', fr: 'L’Art du Teint' },
    sectionGroup: { en: 'The Art of Complexion', fr: 'L’Art du Teint' },
    title: { en: 'The Art of Complexion: Natural Radiance', fr: 'L’Art du Teint : Éclat Naturel' },
    lead: {
      en: 'Light, breathable textures that even out skin tone while letting real skin shine through.',
      fr: 'Des textures légères et respirantes qui unifient le teint sans masquer le naturel de la peau.',
    },
    body: {
      en: 'Great complexion makeup never feels heavy. Sheer layers soften shadows and leave skin looking rested, fresh, and naturally lit in daylight.',
      fr: 'Un beau teint reste toujours léger. Des voiles fins lissent la lumière et laissent la peau fraîche et reposée.',
    },
    ritualNote: {
      en: 'Light, breathable natural finish',
      fr: 'Fini naturel léger et respirant',
    },
    image: EDITORIAL_IMAGES.fashionSilhouette,
    imageAlt: {
      en: 'Editorial portrait in bright Parisian daylight highlighting calm natural complexion',
      fr: 'Portrait éditorial à la lumière du jour mettant en valeur un teint frais et naturel',
    },
    plateNumber: '03 · COMPLEXION',
    swatchHex: '#E5CFC3',
  },
  {
    id: 'beauty-skincare',
    category: 'skincare',
    categoryLabel: { en: 'Skincare', fr: 'Soin' },
    sectionGroup: { en: 'Skincare', fr: 'Soin' },
    title: { en: 'Skincare: Daily Floral Care', fr: 'Soin : Rituels Floraux Quotidiens' },
    lead: {
      en: 'Gentle serums and rose-inspired creams made to keep skin calm, comfortable, and hydrated.',
      fr: 'Sérums doux et crèmes inspirées des roses pour garder la peau apaisée et hydratée.',
    },
    body: {
      en: 'Calm, well-cared-for skin is the true starting point of beauty. Morning and evening rituals focus on gentle moisture and quiet daily care.',
      fr: 'Une peau apaisée est le vrai point de départ de la beauté, grâce à des rituels simples d’hydratation et de douceur.',
    },
    ritualNote: {
      en: 'Gentle daily moisture & care',
      fr: 'Hydratation et soin au quotidien',
    },
    image: EDITORIAL_IMAGES.beautySkincare,
    imageAlt: {
      en: 'Frosted glass serum bottle and ceramic cream jar surrounded by fresh pink rose petals',
      fr: 'Flacon compte-gouttes en verre dépoli et pot de crème entourés de pétales de rose',
    },
    plateNumber: '04 · SKINCARE',
    swatchHex: '#E9D9D5',
  },
  {
    id: 'beauty-inspiration',
    category: 'inspiration',
    categoryLabel: { en: 'Studio Inspiration', fr: 'Inspiration Studio' },
    sectionGroup: { en: 'Studio Inspiration', fr: 'Inspiration Studio' },
    title: { en: 'Where Fashion & Beauty Meet', fr: 'Là où Mode et Beauté se Rejoignent' },
    lead: {
      en: 'Every lip, eye, and cheek colour begins with the light, flowers, and textiles of Dior.',
      fr: 'Chaque couleur de beauté naît de la lumière, des fleurs et des étoffes de la Maison.',
    },
    body: {
      en: 'From silk petals in the couture workshop to rose gardens by the coast, beauty translates the same sense of care into everyday rituals.',
      fr: 'Des pétales de soie de l’atelier aux jardins côtiers, la beauté prolonge le même sens du détail au quotidien.',
    },
    ritualNote: {
      en: 'Shared studio palette & botanical inspiration',
      fr: 'Palette partagée et inspiration florale',
    },
    image: EDITORIAL_IMAGES.fragranceFlacon,
    imageAlt: {
      en: 'Fresh pink garden roses arranged on warm travertine stone in morning sunlight',
      fr: 'Roses de jardin fraîches posées sur pierre claire à la lumière du matin',
    },
    plateNumber: '05 · INSPIRATION',
    swatchHex: '#C5A77D',
  },
];

export const CRAFT_DISCIPLINES: CraftDiscipline[] = [
  {
    id: 'craft-couture',
    index: '01',
    title: { en: 'Couture Draping', fr: 'Drapé Haute Couture' },
    subtitle: { en: 'Shaping Silk by Hand', fr: 'Façonner la Soie à la Main' },
    summary: {
      en: 'Before silk is ever cut, tailors pin lightweight cotton directly onto a dress form to perfect the line, pleats, and movement.',
      fr: 'Avant de couper la soie, les couturiers épinglent une toile de coton sur mannequin pour ajuster la ligne et le mouvement.',
    },
    materialFocus: { en: 'Silk organza, chiffon, and cotton toile.', fr: 'Organza de soie, mousseline et toile de coton.' },
    processSteps: [
      { en: 'Translate the sketch into a pinned cotton pattern', fr: 'Transformer le croquis en toile épinglée sur mannequin' },
      { en: 'Refine pleats and balance during fittings', fr: 'Ajuster les plis et l’équilibre lors des essayages' },
      { en: 'Sew seams and fine hems completely by hand', fr: 'Coudre coutures et ourlets fins à la main' },
    ],
    image: EDITORIAL_IMAGES.savoirFaireTailoring,
    imageAlt: {
      en: 'Cotton toile pattern pinned onto a Parisian dressmaker mannequin beside tailor chalk',
      fr: 'Toile de coton épinglée sur mannequin parisien avec craie de tailleur',
    },
  },
  {
    id: 'craft-tailoring',
    index: '02',
    title: { en: 'Tailored Structure', fr: 'Coupe Tailleur' },
    subtitle: { en: 'Precision Fit & Line', fr: 'Précision & Tombé' },
    summary: {
      en: 'Tailored jackets keep their clean shape thanks to hidden inner canvas, careful steam shaping, and hand-stitched lapels.',
      fr: 'Les vestes gardent leur tenue grâce à un entoilage discret, un façonnage vapeur et des revers cousus main.',
    },
    materialFocus: { en: 'Fine wool crepe and natural inner canvas.', fr: 'Crêpe de laine fin et entoilage naturel.' },
    processSteps: [
      { en: 'Mark fabric pieces cleanly along the weave grain', fr: 'Tracer chaque pièce dans le droit-fil' },
      { en: 'Shape collars and waists gently with steam', fr: 'Former cols et tailles à la vapeur' },
      { en: 'Hand-stitch sleeves, lapels, and buttonholes', fr: 'Coudre manches, revers et boutonnières à la main' },
    ],
    image: EDITORIAL_IMAGES.fashionMens,
    imageAlt: {
      en: 'Sharp double-breasted charcoal wool tailoring in architectural light',
      fr: 'Veste tailleur croisée en laine anthracite sous une lumière architecturale',
    },
  },
  {
    id: 'craft-embroidery',
    index: '03',
    title: { en: 'Fine Hand Embroidery', fr: 'Broderie à la Main' },
    subtitle: { en: 'Silk Thread & Floral Detail', fr: 'Fils de Soie & Motifs Floraux' },
    summary: {
      en: 'Delicate silk is stretched tight across wooden frames so artisans can stitch petals, leaves, and tiny beads thread by thread.',
      fr: 'La soie fine est tendue sur métier en bois pour broder pétales, feuillages et perles fil après fil.',
    },
    materialFocus: { en: 'Silk organza, fine spun thread, and glass beads.', fr: 'Organza de soie, fils fins et perles de verre.' },
    processSteps: [
      { en: 'Trace floral drawings lightly onto sheer silk', fr: 'Reporter le motif floral sur la soie transparente' },
      { en: 'Stitch petals and leaves by hand on wooden frames', fr: 'Broder pétales et feuillages sur métier en bois' },
      { en: 'Join embroidered panels cleanly at the seams', fr: 'Raccorder les motifs avec précision aux coutures' },
    ],
    image: EDITORIAL_IMAGES.savoirFaireAtelier,
    imageAlt: {
      en: 'Close-up of hands stitching champagne-gold floral embroidery onto ivory silk organza',
      fr: 'Gros plan sur des mains brodant des fleurs dorées sur organza de soie',
    },
  },
  {
    id: 'craft-leather',
    index: '04',
    title: { en: 'Leather Craftsmanship', fr: 'Savoir-Faire Maroquinier' },
    subtitle: { en: 'Hand-Stitched Calfskin', fr: 'Cuir Cousu Main' },
    summary: {
      en: 'Supple calfskin hides are checked in natural light, cut cleanly, quilted in geometric patterns, and stitched by hand over wooden forms.',
      fr: 'Les peaux de veau souples sont vérifiées à la lumière du jour, découpées, matelassées et cousues main sur forme en bois.',
    },
    materialFocus: { en: 'Supple calfskin, waxed linen thread, and brass.', fr: 'Veau souple, fil de lin ciré et laiton.' },
    processSteps: [
      { en: 'Check each hide in daylight and thin the edges', fr: 'Contrôler chaque peau et affiner les bords' },
      { en: 'Quilt patterns and shape the bag over wooden forms', fr: 'Matelasser et monter le sac sur moule en bois' },
      { en: 'Hand-stitch handles and polish every leather edge', fr: 'Coudre les anses et polir chaque bordure à la main' },
    ],
    image: EDITORIAL_IMAGES.savoirFaireLeather,
    imageAlt: {
      en: 'Artisan hands stitching supple cream calfskin leather with waxed linen thread',
      fr: 'Mains de maroquinier cousant un cuir crème au fil de lin ciré',
    },
  },
  {
    id: 'craft-perfumery',
    index: '05',
    title: { en: 'The Art of Perfumery', fr: 'L’Art du Parfum' },
    subtitle: { en: 'From Fresh Flowers to Crystal Bottle', fr: 'De la Fleur au Flacon' },
    summary: {
      en: 'Fine perfumery depends on timing—picking roses and jasmine in the cool morning air before blending natural oils with patience.',
      fr: 'La parfumerie dépend du bon moment : cueillir roses et jasmin au frais du matin avant d’assembler les extraits avec patience.',
    },
    materialFocus: { en: 'Grasse flowers, natural woods, and faceted glass.', fr: 'Fleurs de Grasse, bois naturels et cristal facetté.' },
    processSteps: [
      { en: 'Harvest flowers by hand in the early morning', fr: 'Cueillir les fleurs à la main au petit matin' },
      { en: 'Extract natural oils and let the blend rest', fr: 'Extraire les essences naturelles et laisser reposer' },
      { en: 'Bottle the finished scent in clear faceted glass', fr: 'Mettre le parfum en flacon de cristal facetté' },
    ],
    image: EDITORIAL_IMAGES.fragranceFlacon,
    imageAlt: {
      en: 'Clear faceted crystal perfume bottle with amber liquid and fresh pink roses',
      fr: 'Flacon en cristal facetté rempli de parfum ambré auprès de roses fraîches',
    },
  },
];

export const MAISON_TIMELINE: MaisonMilestone[] = [
  {
    id: '1905-birth',
    year: '1905',
    title: { en: 'Birth of Christian Dior', fr: 'Naissance de Christian Dior' },
    location: 'Granville, Normandy',
    summary: {
      en: 'Christian Dior is born in the seaside town of Granville, France. Growing up beside his family’s rose garden inspires his lifelong love of flowers and design.',
      fr: 'Christian Dior naît à Granville, en Normandie. Grandir près de la roseraie familiale face à la mer nourrit son amour des fleurs et du dessin.',
    },
    archivalNote: {
      en: 'Childhood memories of coastal light and blooming rose gardens.',
      fr: 'Souvenirs d’enfance entre lumière côtière et roseraies.',
    },
    image: EDITORIAL_IMAGES.beautySkincare,
    imageAlt: {
      en: 'Fresh pink garden rose petals arranged on natural stone',
      fr: 'Pétales de roses de jardin posés sur pierre naturelle',
    },
  },
  {
    id: '1946-creation',
    year: '1946',
    title: { en: 'Creation of the House of Dior', fr: 'Fondation de la Maison Dior' },
    location: '30 Avenue Montaigne, Paris',
    summary: {
      en: 'In December 1946, Christian Dior opens his fashion house at 30 Avenue Montaigne in Paris, decorating the salons in calm pearl grey and crisp white.',
      fr: 'En décembre 1946, Christian Dior fonde sa maison de couture au 30 Avenue Montaigne à Paris, dans des salons gris perle et blanc.',
    },
    archivalNote: {
      en: 'Three couture workshops open inside the Paris townhouse.',
      fr: 'Trois ateliers de couture ouvrent dans l’hôtel particulier parisien.',
    },
    image: EDITORIAL_IMAGES.maisonMontaigne,
    imageAlt: {
      en: 'Classic Parisian limestone townhouse facade at twilight',
      fr: 'Façade classique d’un hôtel particulier parisien au crépuscule',
    },
  },
  {
    id: '1947-new-look',
    year: '1947',
    title: { en: 'First Collection and the New Look', fr: 'Premier Défilé et le New Look' },
    location: 'Paris · 12 February 1947',
    summary: {
      en: 'On 12 February 1947, Christian Dior presents his first collection. Its gentle shoulders, fitted waists, and full skirts become famous worldwide as the “New Look.”',
      fr: 'Le 12 février 1947, Christian Dior présente sa première collection : épaules douces, tailles cintrées et jupes amples marquent l’avènement du « New Look ».',
    },
    archivalNote: {
      en: 'A turning point that reshaped modern fashion.',
      fr: 'Un tournant qui a transformé la mode moderne.',
    },
    image: EDITORIAL_IMAGES.fashionSilhouette,
    imageAlt: {
      en: 'Fitted ivory Bar jacket and pleated black silk skirt in a Parisian gallery',
      fr: 'Veste Bar ivoire cintrée et jupe plissée noire dans une galerie parisienne',
    },
  },
  {
    id: '1947-miss-dior',
    year: '1947',
    title: { en: 'Launch of Miss Dior Fragrance', fr: 'Lancement du Parfum Miss Dior' },
    location: 'Paris & Grasse',
    summary: {
      en: 'Introduced alongside the very first fashion show in 1947, Miss Dior becomes the House’s first fragrance—linking fashion and perfume from day one.',
      fr: 'Lancé le jour du premier défilé en 1947, Miss Dior devient le premier parfum de la Maison, liant mode et parfum dès l’origine.',
    },
    archivalNote: {
      en: 'Fashion and fragrance conceived together from the beginning.',
      fr: 'Mode et parfum pensés ensemble dès les premiers instants.',
    },
    image: EDITORIAL_IMAGES.fragranceFlacon,
    imageAlt: {
      en: 'Faceted crystal perfume bottle with amber liquid and fresh pink roses',
      fr: 'Flacon en cristal facetté rempli de parfum ambré auprès de roses fraîches',
    },
  },
  {
    id: '1995-lady-dior',
    year: '1995',
    title: { en: 'The Lady Dior Bag’s Story Begins', fr: 'L’Histoire du Sac Lady Dior' },
    location: 'Paris · 1995',
    summary: {
      en: 'In 1995, a quilted leather handbag is given to Princess Diana during a trip to Paris. Carried by her around the world, it becomes an icon named Lady Dior.',
      fr: 'En 1995, un sac en cuir matelassé est offert à la princesse Diana lors d’un séjour à Paris. Porté partout dans le monde, il prend le nom de Lady Dior.',
    },
    archivalNote: {
      en: 'Known for its signature quilted pattern and sculpted handles.',
      fr: 'Reconnaissable à son matelassage emblématique et ses anses sculptées.',
    },
    image: EDITORIAL_IMAGES.fashionLeather,
    imageAlt: {
      en: 'Structured quilted cream leather handbag on a Parisian limestone pedestal',
      fr: 'Sac structuré en cuir matelassé crème sur socle en pierre',
    },
  },
  {
    id: '1997-granville',
    year: '1997',
    title: { en: 'The Christian Dior Museum Opens in Granville', fr: 'Ouverture du Musée Christian Dior à Granville' },
    location: 'Villa Les Rhumbs, Granville',
    summary: {
      en: 'Christian Dior’s childhood home in Normandy opens as the Christian Dior Museum, displaying historic dresses, original sketches, and seafront gardens.',
      fr: 'La maison d’enfance de Christian Dior en Normandie devient le Musée Christian Dior, présentant robes historiques, croquis et jardins.',
    },
    archivalNote: {
      en: 'A museum set inside the designer’s own family villa.',
      fr: 'Un musée installé au sein même de la villa familiale.',
    },
    image: EDITORIAL_IMAGES.savoirFaireAtelier,
    imageAlt: {
      en: 'Close-up of delicate couture floral embroidery and Parisian tailoring shears',
      fr: 'Gros plan sur une broderie florale couture et des ciseaux de tailleur parisiens',
    },
  },
  {
    id: '2022-galerie',
    year: '2022',
    title: { en: 'La Galerie Dior Opens at 30 Avenue Montaigne', fr: 'Ouverture de La Galerie Dior au 30 Avenue Montaigne' },
    location: '30 Avenue Montaigne, Paris',
    summary: {
      en: 'In 2022, La Galerie Dior opens at the restored 30 Avenue Montaigne address, sharing decades of dresses, patterns, and creative history with the public.',
      fr: 'En 2022, La Galerie Dior ouvre au 30 Avenue Montaigne restauré pour présenter des décennies de robes, toiles et archives au public.',
    },
    archivalNote: {
      en: 'More than seventy-five years of Dior creativity on display.',
      fr: 'Plus de soixante-quinze ans de créativité Dior exposés au public.',
    },
    image: EDITORIAL_IMAGES.fashionGown,
    imageAlt: {
      en: 'Flowing pleated ivory silk couture gown inside a classic Parisian salon',
      fr: 'Robe haute couture en soie ivoire plissée dans un salon parisien',
    },
  },
  {
    id: '2025-anderson',
    year: '2025',
    title: {
      en: 'Jonathan Anderson Appointed Creative Director',
      fr: 'Nomination de Jonathan Anderson à la Direction Artistique',
    },
    location: 'Paris · 2025',
    summary: {
      en: 'In 2025, Jonathan Anderson is appointed Creative Director across Dior’s women’s, men’s, and haute couture collections, uniting all three lines under one vision.',
      fr: 'En 2025, Jonathan Anderson est nommé Directeur Artistique des collections femme, homme et haute couture de Dior.',
    },
    archivalNote: {
      en: 'One creative voice leading women’s, men’s, and haute couture.',
      fr: 'Une seule direction artistique pour la femme, l’homme et la haute couture.',
    },
    image: EDITORIAL_IMAGES.heroOpening,
    imageAlt: {
      en: 'Flowing ivory silk couture dress illuminated inside a Parisian colonnade',
      fr: 'Robe haute couture en soie ivoire illuminée dans une colonnade parisienne',
    },
  },
];

export const SEARCH_INDEX: SearchEntry[] = [
  {
    id: 'sr-home-dream',
    page: 'home',
    category: { en: 'Home', fr: 'Accueil' },
    title: { en: 'A World of Beauty and Creativity', fr: 'Un Univers de Beauté et de Créativité' },
    excerpt: {
      en: 'Discover the ideas, people and creations that make Dior special.',
      fr: 'Découvrez les idées, les mains et les créations qui rendent Dior unique.',
    },
    keywords: ['home', 'art of dreaming', 'fashion', 'new look', 'world of dior'],
  },
  ...FASHION_STORIES.map((story) => ({
    id: `sr-${story.id}`,
    page: 'fashion' as PageId,
    category: story.categoryLabel,
    title: story.title,
    excerpt: story.description,
    keywords: [story.category, story.title.en.toLowerCase(), story.categoryLabel.en.toLowerCase(), 'fashion', 'couture', 'leather', 'runway'],
  })),
  ...FRAGRANCE_PROFILES.map((frag) => ({
    id: `sr-${frag.id}`,
    page: 'fragrance' as PageId,
    category: frag.collection,
    title: { en: frag.name, fr: frag.name },
    excerpt: frag.story,
    keywords: [frag.name.toLowerCase(), ...frag.preferences, 'fragrance', 'perfume', 'scent', 'rose', 'grasse'],
  })),
  ...BEAUTY_STORIES.map((b) => ({
    id: `sr-${b.id}`,
    page: 'beauty' as PageId,
    category: b.categoryLabel,
    title: b.title,
    excerpt: b.lead,
    keywords: [b.category, b.title.en.toLowerCase(), 'beauty', 'makeup', 'skincare', 'lips', 'eyes', 'colour'],
  })),
  ...CRAFT_DISCIPLINES.map((c) => ({
    id: `sr-${c.id}`,
    page: 'savoir-faire' as PageId,
    category: { en: 'Savoir-Faire', fr: 'Savoir-Faire' },
    title: c.title,
    excerpt: c.summary,
    keywords: [c.title.en.toLowerCase(), 'savoir-faire', 'atelier', 'craft', 'embroidery', 'tailoring', 'leather'],
  })),
  ...MAISON_TIMELINE.map((m) => ({
    id: `sr-${m.id}`,
    page: 'maison' as PageId,
    category: { en: `Timeline · ${m.year}`, fr: `Chronologie · ${m.year}` },
    title: m.title,
    excerpt: m.summary,
    keywords: [m.year, m.title.en.toLowerCase(), m.location.toLowerCase(), 'maison', 'history', 'granville', 'montaigne', 'diana', 'anderson'],
  })),
];
