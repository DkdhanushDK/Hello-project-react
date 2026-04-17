/** Glossier imgix asset URLs (same host + paths as glossier.com) */
export function imgix(file, w = 1200) {
  return `https://glossier-prod.imgix.net/files/${file}?auto=compress,format&cs=srgb&w=${w}`
}

export const products = [
  {
    id: 'glossier-you-soie',
    slug: 'glossier-you-soie',
    name: 'Glossier You Soie',
    category: 'Eau de parfum',
    collection: 'fragrance',
    badge: 'NEW',
    rating: 5,
    reviewCount: 2847,
    price: 9000,
    priceFormatted: 'Rs. 9,000',
    compareAt: null,
    variants: [
      { id: '50ml', label: '50 ml', price: 9000, priceFormatted: 'Rs. 9,000' },
      { id: '8ml', label: '8 ml', price: 3600, priceFormatted: 'Rs. 3,600' },
    ],
    defaultVariantId: '50ml',
    images: [
      imgix('new-glossier-fragrance-you-soie-carousel-01.jpg', 1400),
      imgix('glossier-glossier-you-soie-teaser-ugc-2.png', 1400),
      imgix('glossier-soie-8ml-carousel-01.png', 1400),
    ],
    description:
      'A creamy, solar skin scent inspired by warm evening air on the beach. Glossier You Soie layers soft musks with sun-warmed skin and a hint of salt.',
    ingredients:
      'Alcohol Denat., Fragrance (Parfum), Water (Aqua), Ethylhexyl Methoxycinnamate, Butyl Methoxydibenzoylmethane, Ethylhexyl Salicylate, Limonene, Linalool, Citral, Geraniol, Benzyl Benzoate.',
  },
  {
    id: 'glossier-you',
    slug: 'glossier-you',
    name: 'Glossier You',
    category: 'Eau de parfum',
    collection: 'fragrance',
    badge: 'Best-seller',
    rating: 5,
    reviewCount: 12040,
    price: 9000,
    priceFormatted: 'Rs. 9,000',
    compareAt: null,
    variants: [
      { id: '50ml', label: '50 ml', price: 9000, priceFormatted: 'Rs. 9,000' },
      { id: '100ml', label: '100 ml', price: 12800, priceFormatted: 'Rs. 12,800' },
      { id: '8ml', label: '8 ml', price: 3600, priceFormatted: 'Rs. 3,600' },
    ],
    defaultVariantId: '50ml',
    images: [
      imgix('glossier-fragrance-you-01.png', 1400),
      imgix('glossier-glossier-you-edp-50ml-carousel-02.png', 1400),
      imgix('glossier-fragrance-you-xl-01.png', 1400),
    ],
    description:
      'The ultimate personal fragrance—spicy, warm, and familiar. It smells like you: creamy, sparkling, and a little bit musky.',
    ingredients:
      'Alcohol Denat., Fragrance (Parfum), Water (Aqua), Benzyl Salicylate, Hydroxycitronellal, Limonene, Linalool, Citral, Geraniol, Benzyl Benzoate.',
  },
  {
    id: 'futuredew',
    slug: 'futuredew',
    name: 'Futuredew',
    category: 'Skincare-makeup hybrid',
    collection: 'skincare',
    badge: null,
    rating: 5,
    reviewCount: 5621,
    price: 3300,
    priceFormatted: 'Rs. 3,300',
    compareAt: null,
    variants: [{ id: 'default', label: 'One size', price: 3300, priceFormatted: 'Rs. 3,300' }],
    defaultVariantId: 'default',
    images: [
      imgix('glossier-skincare-futuredew-carousel-01.png', 1400),
      imgix('glossier-futuredew-02.png', 1400),
      imgix('glossier-futuredew-ingrid-tout-desktop.png', 1400),
    ],
    description:
      'An oil-serum hybrid that delivers instant dew and lasting glow. Wear alone or under makeup for a fresh, glass-skin finish.',
    ingredients:
      'Water (Aqua), Glycerin, Evodia Rutaecarpa Fruit Extract, Oryza Sativa (Rice) Bran Oil, Rosa Canina Fruit Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol.',
  },
  {
    id: 'boy-brow',
    slug: 'boy-brow',
    name: 'Boy Brow',
    category: 'Grooming pomade',
    collection: 'makeup',
    badge: 'Best-seller',
    rating: 5,
    reviewCount: 8932,
    price: 2500,
    priceFormatted: 'Rs. 2,500',
    compareAt: null,
    variants: [
      { id: 'dark-brown', label: 'Dark Brown', price: 2500, priceFormatted: 'Rs. 2,500' },
      { id: 'brown', label: 'Brown', price: 2500, priceFormatted: 'Rs. 2,500' },
      { id: 'blond', label: 'Blond', price: 2500, priceFormatted: 'Rs. 2,500' },
    ],
    defaultVariantId: 'dark-brown',
    images: [
      imgix('glossier-boy-brow-dark-brown-carousel-01.png', 1400),
      imgix('glossier-boybrow-darkbrown-02.png', 1400),
      imgix('glossier-boy-brow-brown-carousel-01.png', 1400),
    ],
    description:
      'A creamy wax that thickens, shapes, and grooms brows into place with a flexible hold and natural finish.',
    ingredients:
      'Acrylates/Ethylhexyl Acrylate Copolymer, Alcohol Denat., Beeswax (Cera Alba), Butylene Glycol, Copernicia Cerifera (Carnauba) Wax, Glyceryl Stearate, VP/Eicosene Copolymer.',
  },
  {
    id: 'spring-pinks',
    slug: 'spring-pinks',
    name: 'Spring Pinks',
    category: 'Nourishing lip balms',
    collection: 'balms',
    badge: 'NEW',
    rating: 5,
    reviewCount: 412,
    price: 4700,
    priceFormatted: 'Rs. 4,700',
    compareAt: 5300,
    compareAtFormatted: 'Rs. 5,300',
    variants: [{ id: 'set', label: 'Choose set', price: 4700, priceFormatted: 'Rs. 4,700' }],
    defaultVariantId: 'set',
    images: [
      imgix('glossier-balm-pinks-trio-carousel-01.png', 1400),
      imgix('glossier-balm-pinks-trio-carousel-02.png', 1400),
    ],
    description:
      'A trio of tinted balms in fresh spring pinks for soft color and all-day cushion.',
    ingredients:
      'Castor Seed Oil, Beeswax, Shea Butter, Jojoba Oil, Hydrogenated Castor Oil, Sunflower Seed Wax, Rice Bran Wax, Vitamin E.',
  },
  {
    id: 'vacation-essentials',
    slug: 'vacation-essentials',
    name: 'Vacation Essentials',
    category: 'Eau de parfum + Skincare-makeup hybrid',
    collection: 'sets',
    badge: 'NEW',
    rating: 5,
    reviewCount: 198,
    price: 5700,
    priceFormatted: 'Rs. 5,700',
    compareAt: 6800,
    compareAtFormatted: 'Rs. 6,800',
    variants: [{ id: 'set', label: 'Choose set', price: 5700, priceFormatted: 'Rs. 5,700' }],
    defaultVariantId: 'set',
    images: [
      imgix('glossier-8ml-soie-futuredew-set-carousel-01.png', 1400),
      imgix('glossier-8ml-soie-futuredew-set-carousel-02.png', 1400),
    ],
    description:
      'Travel-ready Soie and Futuredew together for scent and glow on the go.',
    ingredients:
      'See individual product pages for full ingredient listings for each item in the set.',
  },
  {
    id: 'you-soie-travel-spray',
    slug: 'you-soie-travel-spray',
    name: 'You + Soie Travel Spray',
    category: 'Two of You',
    collection: 'sets',
    badge: 'NEW',
    rating: 5,
    reviewCount: 156,
    price: 10700,
    priceFormatted: 'Rs. 10,700',
    compareAt: 12500,
    compareAtFormatted: 'Rs. 12,500',
    variants: [{ id: 'set', label: 'Choose set', price: 10700, priceFormatted: 'Rs. 10,700' }],
    defaultVariantId: 'set',
    images: [
      imgix('glossier-glossier-you-soie-set-carousel-1_127d5cd8-6981-4ca8-bdaf-6f854813ae5d.png', 1400),
      imgix('glossier-glossier-you-soie-set-carousel-2_7eb6b45c-5387-4c3e-8ed5-5994727efac6.png', 1400),
    ],
    description:
      'Layer Glossier You and You Soie with two travel-friendly formats.',
    ingredients:
      'See individual product pages for full ingredient listings for each item in the set.',
  },
  {
    id: 'glossier-you-doux',
    slug: 'glossier-you-doux',
    name: 'Glossier You Doux',
    category: 'Eau de parfum',
    collection: 'fragrance',
    badge: 'Best-seller',
    rating: 5,
    reviewCount: 3201,
    price: 9000,
    priceFormatted: 'Rs. 9,000',
    compareAt: null,
    variants: [
      { id: '50ml', label: '50 ml', price: 9000, priceFormatted: 'Rs. 9,000' },
      { id: '100ml', label: '100 ml', price: 12800, priceFormatted: 'Rs. 12,800' },
      { id: '8ml', label: '8 ml', price: 3600, priceFormatted: 'Rs. 3,600' },
    ],
    defaultVariantId: '50ml',
    images: [
      imgix('glossier-doux-launch-carousel-01.png', 1400),
      imgix('glossier-doux-launch-carousel-02.png', 1400),
      imgix('glossier-carousel-doux-xl-01.png', 1400),
    ],
    description:
      'A softer, powdery take on You—cozy, clean, and comforting with a gentle musk.',
    ingredients:
      'Alcohol Denat., Fragrance (Parfum), Water (Aqua), Benzyl Salicylate, Limonene, Linalool, Citral, Geraniol, Benzyl Benzoate.',
  },
]

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) ?? null
}

export function getProductsByCollection(collectionKey) {
  if (!collectionKey || collectionKey === 'all') return products
  const keyMap = {
    body: 'skincare',
    glossiwear: 'sets',
    bestsellers: 'makeup',
  }
  const key = keyMap[collectionKey] ?? collectionKey
  return products.filter((p) => p.collection === key)
}
