export interface ProductUnit {
  id: string;
  name: {
    en: string;
    fr: string;
  };
  price: number;
  description?: {
    en: string;
    fr: string;
  };
}

export interface Product {
  id: string;
  slug: string;
  name: {
    en: string;
    fr: string;
  };
  description: {
    en: string;
    fr: string;
  };
  longDescription: {
    en: string;
    fr: string;
  };
  category: 'vegetables' | 'grains' | 'spices';
  image: string;
  units: ProductUnit[];
  featured: boolean;
  inStock: boolean;
  tags: string[];
}

export const products: Product[] = [
  {
    id: 'dry-ndole',
    slug: 'dry-ndole',
    name: {
      en: 'Dry Ndolé Leaves',
      fr: 'Feuilles de Ndolé Séchées',
    },
    description: {
      en: 'Premium dried ndolé leaves for the famous Cameroonian ndolé dish. Sun-dried using traditional village methods.',
      fr: 'Feuilles de ndolé séchées de qualité supérieure pour le célèbre plat camerounais. Séchées au soleil selon les méthodes traditionnelles du village.',
    },
    longDescription: {
      en: 'Our dry ndolé leaves are carefully harvested from the lush gardens of Cameroon\'s western highlands. Each batch is sun-dried using time-honored village techniques, preserving the authentic bitter taste that makes ndolé unique. Perfect for preparing the traditional ndolé dish with groundnuts, meat, and fish.',
      fr: 'Nos feuilles de ndolé séchées sont soigneusement récoltées dans les jardins luxuriants des hauts plateaux de l\'ouest du Cameroun. Chaque lot est séché au soleil selon des techniques villageoises ancestrales, préservant le goût amer authentique qui rend le ndolé unique. Parfait pour préparer le plat traditionnel de ndolé avec des arachides, de la viande et du poisson.',
    },
    category: 'vegetables',
    image: '/src/assets/products/dry-ndole.jpg',
    units: [
      { id: 'sachet-100g', name: { en: 'Small Sachet (100g)', fr: 'Petit Sachet (100g)' }, price: 1500 },
      { id: 'sachet-250g', name: { en: 'Medium Sachet (250g)', fr: 'Sachet Moyen (250g)' }, price: 3500 },
      { id: 'sachet-500g', name: { en: 'Large Sachet (500g)', fr: 'Grand Sachet (500g)' }, price: 6500 },
      { id: 'kg', name: { en: '1 Kilogram', fr: '1 Kilogramme' }, price: 12000 },
      { id: 'bundle-5kg', name: { en: 'Wholesale Bundle (5kg)', fr: 'Paquet Grossiste (5kg)' }, price: 55000 },
    ],
    featured: true,
    inStock: true,
    tags: ['village food', 'dry ndole', 'cameroon', 'traditional'],
  },
  {
    id: 'dry-okro',
    slug: 'dry-okro',
    name: {
      en: 'Dry Okro',
      fr: 'Gombo Sec',
    },
    description: {
      en: 'Traditional village dried okra, perfect for soups and stews. Adds authentic thickness and flavor to your dishes.',
      fr: 'Gombo séché traditionnel du village, parfait pour les soupes et les ragoûts. Ajoute une épaisseur et une saveur authentiques à vos plats.',
    },
    longDescription: {
      en: 'Our dry okro is harvested at peak freshness and carefully dried using traditional village methods. The okra retains its natural mucilaginous properties, making it perfect for thickening soups and stews. Each piece is hand-selected to ensure the highest quality.',
      fr: 'Notre gombo sec est récolté à maturité optimale et soigneusement séché selon les méthodes traditionnelles du village. Le gombo conserve ses propriétés mucilagineuses naturelles, ce qui le rend parfait pour épaissir les soupes et les ragoûts. Chaque pièce est sélectionnée à la main pour garantir la meilleure qualité.',
    },
    category: 'vegetables',
    image: '/src/assets/products/dry-okro.jpg',
    units: [
      { id: 'sachet-100g', name: { en: 'Small Sachet (100g)', fr: 'Petit Sachet (100g)' }, price: 2000 },
      { id: 'sachet-250g', name: { en: 'Medium Sachet (250g)', fr: 'Sachet Moyen (250g)' }, price: 4500 },
      { id: 'sachet-500g', name: { en: 'Large Sachet (500g)', fr: 'Grand Sachet (500g)' }, price: 8000 },
      { id: 'kg', name: { en: '1 Kilogram', fr: '1 Kilogramme' }, price: 15000 },
    ],
    featured: true,
    inStock: true,
    tags: ['dry okro', 'cameroon', 'village', 'traditional'],
  },
  {
    id: 'village-groundnuts',
    slug: 'village-groundnuts',
    name: {
      en: 'Village Groundnuts (Arachide de Village)',
      fr: 'Arachides de Village',
    },
    description: {
      en: 'Premium quality village groundnuts, perfect for making groundnut paste, roasting, or cooking. Rich, flavorful, and naturally grown.',
      fr: 'Arachides de village de qualité supérieure, parfaites pour faire de la pâte d\'arachide, griller ou cuisiner. Riches, savoureuses et naturellement cultivées.',
    },
    longDescription: {
      en: 'Our village groundnuts are cultivated using organic methods passed down through generations. These groundnuts are known for their rich flavor and high oil content, making them perfect for traditional groundnut soup, peanut butter, or simply roasted as a snack.',
      fr: 'Nos arachides de village sont cultivées selon des méthodes biologiques transmises de génération en génération. Ces arachides sont connues pour leur saveur riche et leur haute teneur en huile, ce qui les rend parfaites pour la soupe traditionnelle aux arachides, le beurre de cacahuète ou simplement grillées comme collation.',
    },
    category: 'grains',
    image: '/src/assets/products/groundnuts.jpg',
    units: [
      { id: 'kg', name: { en: '1 Kilogram', fr: '1 Kilogramme' }, price: 3000 },
      { id: 'bucket-5kg', name: { en: 'Small Bucket (5kg)', fr: 'Petit Seau (5kg)' }, price: 14000 },
      { id: 'bucket-10kg', name: { en: 'Large Bucket (10kg)', fr: 'Grand Seau (10kg)' }, price: 30000 },
      { id: 'sack-50kg', name: { en: 'Wholesale Sack (50kg)', fr: 'Sac Grossiste (50kg)' }, price: 140000 },
    ],
    featured: true,
    inStock: true,
    tags: ['groundnuts', 'peanuts', 'arachide', 'village', 'cameroon'],
  },
  {
    id: 'koki-village',
    slug: 'koki-village',
    name: {
      en: 'Koki Beans (Village)',
      fr: 'Haricots Koki du Village',
    },
    description: {
      en: 'Authentic village beans specially selected for preparing the traditional Cameroonian koki dish wrapped in banana leaves.',
      fr: 'Haricots authentiques du village spécialement sélectionnés pour préparer le koki traditionnel camerounais enveloppé dans des feuilles de bananier.',
    },
    longDescription: {
      en: 'These premium beans are the essential ingredient for preparing koki, a beloved Cameroonian delicacy. Our beans are sourced directly from village farmers who use traditional cultivation methods, ensuring superior taste and texture in your koki preparation.',
      fr: 'Ces haricots de qualité supérieure sont l\'ingrédient essentiel pour préparer le koki, une délicatesse camerounaise bien-aimée. Nos haricots proviennent directement des fermiers du village qui utilisent des méthodes de culture traditionnelles, garantissant un goût et une texture supérieurs dans votre préparation de koki.',
    },
    category: 'grains',
    image: '/src/assets/products/koki.jpg',
    units: [
      { id: 'kg', name: { en: '1 Kilogram', fr: '1 Kilogramme' }, price: 2500 },
      { id: 'bucket-5kg', name: { en: 'Bucket (5kg)', fr: 'Seau (5kg)' }, price: 11000 },
      { id: 'sack-25kg', name: { en: 'Sack (25kg)', fr: 'Sac (25kg)' }, price: 55000 },
    ],
    featured: false,
    inStock: true,
    tags: ['koki', 'beans', 'cameroon', 'traditional'],
  },
  {
    id: 'village-beans',
    slug: 'village-beans',
    name: {
      en: 'Village Beans (Mixed Varieties)',
      fr: 'Haricots du Village (Variétés Mixtes)',
    },
    description: {
      en: 'A selection of premium village-grown beans including red beans, black-eyed peas, and local varieties. Perfect for soups, stews, and traditional dishes.',
      fr: 'Une sélection de haricots cultivés au village de qualité supérieure, y compris les haricots rouges, les pois à œil noir et les variétés locales. Parfait pour les soupes, les ragoûts et les plats traditionnels.',
    },
    longDescription: {
      en: 'Our village beans collection features the finest legumes from Cameroonian farmlands. Each variety is carefully sorted and cleaned, ready for your cooking needs. These beans are protein-rich, naturally grown, and maintain their authentic taste.',
      fr: 'Notre collection de haricots du village présente les meilleures légumineuses des terres agricoles camerounaises. Chaque variété est soigneusement triée et nettoyée, prête pour vos besoins culinaires. Ces haricots sont riches en protéines, cultivés naturellement et conservent leur goût authentique.',
    },
    category: 'grains',
    image: '/src/assets/products/beans.jpg',
    units: [
      { id: 'kg', name: { en: '1 Kilogram', fr: '1 Kilogramme' }, price: 2000 },
      { id: 'bucket-5kg', name: { en: 'Bucket (5kg)', fr: 'Seau (5kg)' }, price: 9000 },
      { id: 'sack-25kg', name: { en: 'Sack (25kg)', fr: 'Sac (25kg)' }, price: 42000 },
      { id: 'sack-50kg', name: { en: 'Wholesale Sack (50kg)', fr: 'Sac Grossiste (50kg)' }, price: 80000 },
    ],
    featured: true,
    inStock: true,
    tags: ['beans', 'legumes', 'village', 'cameroon'],
  },
  {
    id: 'village-corn',
    slug: 'village-corn',
    name: {
      en: 'Village Corn (Maize)',
      fr: 'Maïs du Village',
    },
    description: {
      en: 'Fresh village-grown corn/maize for making fufu, pap, or corn on the cob. Available as whole corn or ground cornmeal.',
      fr: 'Maïs frais cultivé au village pour faire du fufu, de la bouillie ou du maïs en épi. Disponible en maïs entier ou en farine de maïs.',
    },
    longDescription: {
      en: 'Our village corn is harvested from the fertile highlands of Cameroon. Whether you need whole corn for grinding or pre-ground cornmeal for immediate use, our corn delivers the authentic taste of traditional Cameroonian cuisine.',
      fr: 'Notre maïs du village est récolté dans les hautes terres fertiles du Cameroun. Que vous ayez besoin de maïs entier pour moudre ou de farine de maïs prémoulue pour une utilisation immédiate, notre maïs offre le goût authentique de la cuisine camerounaise traditionnelle.',
    },
    category: 'grains',
    image: '/src/assets/products/corn.jpg',
    units: [
      { id: 'kg', name: { en: '1 Kilogram (Grain)', fr: '1 Kilogramme (Grain)' }, price: 1500 },
      { id: 'bucket-10kg', name: { en: 'Bucket (10kg)', fr: 'Seau (10kg)' }, price: 13000 },
      { id: 'sack-50kg', name: { en: 'Sack (50kg)', fr: 'Sac (50kg)' }, price: 60000 },
      { id: 'cornmeal-kg', name: { en: 'Cornmeal (1kg)', fr: 'Farine de Maïs (1kg)' }, price: 2000 },
    ],
    featured: false,
    inStock: true,
    tags: ['corn', 'maize', 'village', 'cameroon'],
  },
  {
    id: 'village-garlic',
    slug: 'village-garlic',
    name: {
      en: 'Village Garlic',
      fr: 'Ail du Village',
    },
    description: {
      en: 'Potent village-grown garlic with strong flavor. Essential for traditional Cameroonian cooking and medicinal uses.',
      fr: 'Ail puissant cultivé au village avec une saveur forte. Essentiel pour la cuisine traditionnelle camerounaise et les usages médicinaux.',
    },
    longDescription: {
      en: 'Our village garlic is renowned for its potency and medicinal properties. Grown without chemicals in village gardens, this garlic adds an authentic punch to any dish. It\'s also prized for its traditional health benefits.',
      fr: 'Notre ail du village est réputé pour sa puissance et ses propriétés médicinales. Cultivé sans produits chimiques dans les jardins du village, cet ail ajoute une touche authentique à tous les plats. Il est également prisé pour ses bienfaits traditionnels pour la santé.',
    },
    category: 'spices',
    image: '/src/assets/products/garlic.jpg',
    units: [
      { id: 'bundle-10', name: { en: 'Bundle (10 heads)', fr: 'Botte (10 têtes)' }, price: 2500 },
      { id: 'kg', name: { en: '1 Kilogram', fr: '1 Kilogramme' }, price: 5000 },
      { id: 'bucket', name: { en: 'Bucket (5kg)', fr: 'Seau (5kg)' }, price: 22000 },
    ],
    featured: false,
    inStock: true,
    tags: ['garlic', 'spices', 'village', 'cameroon'],
  },
  {
    id: 'village-spice-mix',
    slug: 'village-spice-mix',
    name: {
      en: 'Village Spice Collection',
      fr: 'Collection d\'Épices du Village',
    },
    description: {
      en: 'A curated selection of traditional Cameroonian dry spices including rondelle, country onion, country pepper, and seasoning blends.',
      fr: 'Une sélection de épices sèches traditionnelles camerounaises comprenant la rondelle, l\'oignon de pays, le poivre de pays et les mélanges d\'assaisonnements.',
    },
    longDescription: {
      en: 'This collection brings together the essential spices of Cameroonian cuisine. Each spice is sun-dried and packaged to preserve its potent aroma and flavor. Perfect for authentic traditional cooking.',
      fr: 'Cette collection rassemble les épices essentielles de la cuisine camerounaise. Chaque épice est séchée au soleil et emballée pour préserver son arôme et sa saveur puissants. Parfait pour une cuisine traditionnelle authentique.',
    },
    category: 'spices',
    image: '/src/assets/products/spices.jpg',
    units: [
      { id: 'rondelle-100g', name: { en: 'Rondelle (100g)', fr: 'Rondelle (100g)' }, price: 2000 },
      { id: 'country-onion-100g', name: { en: 'Country Onion (100g)', fr: 'Oignon de Pays (100g)' }, price: 1500 },
      { id: 'country-pepper-100g', name: { en: 'Country Pepper (100g)', fr: 'Poivre de Pays (100g)' }, price: 2500 },
      { id: 'seasoning-blend', name: { en: 'Village Seasoning Blend (200g)', fr: 'Mélange d\'Assaisonnement (200g)' }, price: 3500 },
      { id: 'combo-pack', name: { en: 'Complete Spice Pack', fr: 'Pack Épices Complet' }, price: 8000 },
    ],
    featured: true,
    inStock: true,
    tags: ['spices', 'rondelle', 'country pepper', 'cameroon', 'traditional'],
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((p) => p.featured);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter((p) => p.category === category);
};
