export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  price: number;
  priceEur: number;
  image: string;
  images: string[];
  category: string;
  concern: string[];
  hairType: string[];
  rating: number;
  reviews: number;
  badge?: 'bestseller' | 'new' | 'organic';
  ingredients: string[];
  benefits: string[];
  howToUse: string;
  volume: string;
  inStock: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  image: string;
  rating: number;
  text: string;
  result: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Ingredient {
  id: string;
  name: string;
  image: string;
  benefits: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Crème coiffante Soa Mibango',
    slug: 'Crème-coiffante-Soa-Mibango',
    tagline: 'Active la croissance en 30 jours',
    description: 'Crème coiffante conçue pour sublimer vos boucles, renforcer vos cheveux et faciliter le coiffage au quotidien.',
    price: 20000,
    priceEur: 4,
    image: '/images/creme_presentation.png',
    images: [
      '/images/creme_presentation.png',
      '/images/creme_multiple.png',
      '/images/creme_femme.JPG',
    ],
    category: 'Crème',
    concern: ['chute', 'pousse-lente'],
    hairType: ['4a-4c', '3a-3c'],
    rating: 5,
    reviews: 234,
    badge: 'bestseller',
    ingredients: ['Cire de Madagascar', 'Huile de tournesol', 'Huile essentielle'],
    benefits: ['Stoppe la chute', 'Active les boucles (Curly)', 'Favorise une repousse ultra rapide', 'Idéale pour tresser 100% naturel'],
    howToUse: 'Appliquer une petite quantité sur le cuir chevelu chaque jour',
    volume: '120ml',
    inStock: true
  },
  {
    id: '2',
    name: 'Huile capillaire Soa Mibango',
    slug: 'Huile-capillaire-Soa-Mibango',
    tagline: 'Nettoie en douceur, renforce en profondeur',
    description: 'Shampooing sans sulfate enrichi à l\'extrait de baobab pour nettoyer en douceur tout en renforçant les cheveux fragilisés. Prévient la casse et la chute.',
    price: 15000,
    priceEur: 3,
    image: '/images/huile.png',
    images: [
      '/images/huile.png',
      '/images/huile_multiple.jpg',
    ],
    category: 'Huile',
    concern: ['chute', 'casse'],
    hairType: ['4a-4c', '3a-3c', 'ondulee'],
    rating: 4,
    reviews: 189,
    badge: 'bestseller',
    ingredients: ['Huile de tournesol', 'Oignon'],
    benefits: ['Renforce la fibre', 'Prévient la casse', 'Hydrate intensément'],
    howToUse: 'Appliquer une petite quantité sur le cuir chevelu, masser pendant 3 à 5 minutes afin de stimuler la repousse, puis laisser agir sans rincer. Utiliser quotidiennement ou 4 à 5 fois par semaine.',
    volume: '100ml',
    inStock: true
  },
  {
    id: '3',
    name: 'Shampooing solides à base d’hibiscus',
    slug: 'Shampooing-solides-a-base-d-hibiscus-Bio',
    tagline: 'Le secret ancestral malgache',
    description: 'À base d’hibiscus, ce shampooing naturel nettoie en douceur tout en fortifiant les cheveux. Idéal pour les cheveux fragilisés, il prévient la casse et favorise une croissance saine.',
    price: 22000,
    priceEur: 4.4,
    image: '/images/Shapooing.png',
    images: [
      '/images/Shapooing.png',
      '/images/Shapooing_mutliple2.png',
      '/images/Shapooing2.jpg',
      '/images/Shapooing_mutliple.jpg',
    ],
    category: 'huile',
    concern: ['pousse-lente', 'secheresse'],
    hairType: ['4a-4c', '3a-3c', 'ondulee', 'defrises'],
    rating: 3,
    reviews: 80,
    badge: 'organic',
    ingredients: ['hibiscus'],
    benefits: ['Accélère la pousse', 'Parfum naturel divin', 'Nourrit en profondeur', 'Fait briller'],
    howToUse: 'Chauffer quelques gouttes entre les paumes. Appliquer sur les longueurs et pointes. Peut être utilisée en bain d\'huile avant shampooing.',
    volume: '104mg',
    inStock: true
  },
  {
    id: '4',
    name: 'Masque Réparation Intense Coco & Karité',
    slug: 'masque-reparation-intense-coco-karite',
    tagline: 'Répare les cheveux les plus abîmés',
    description: 'Masque ultra-nourrissant qui pénètre la fibre capillaire pour réparer les dommages. Idéal pour les cheveux très secs, cassants ou défrisés.',
    price: 25000,
    priceEur: 6,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=800&h=800&fit=crop'
    ],
    category: 'Accessoires',
    concern: ['casse', 'secheresse'],
    hairType: ['4a-4c', '3a-3c', 'defrises'],
    rating: 4.9,
    reviews: 276,
    badge: 'bestseller',
    ingredients: ['Huile de Coco Vierge', 'Beurre de Karité', 'Miel', 'Protéines de Blé'],
    benefits: ['Réparation profonde', 'Démêlage facilité', 'Cheveux souples', 'Éclat retrouvé'],
    howToUse: 'Appliquer généreusement sur cheveux lavés et essorés. Laisser poser 15-30 minutes sous chaleur. Rincer abondamment.',
    volume: '200ml',
    inStock: true
  },
  {
    id: '5',
    name: 'Lotion Stimulante Cuir Chevelu Aloe Vera',
    slug: 'lotion-stimulante-cuir-chevelu-aloe-vera',
    tagline: 'Apaise et stimule le cuir chevelu',
    description: 'Lotion légère à l\'aloe vera frais qui apaise les irritations tout en stimulant la micro-circulation du cuir chevelu pour favoriser la repousse.',
    price: 22000,
    priceEur: 5,
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=800&h=800&fit=crop'
    ],
    category: 'lotion',
    concern: ['chute', 'cuir-chevelu-sensible'],
    hairType: ['4a-4c', '3a-3c', 'ondulee'],
    rating: 4.6,
    reviews: 145,
    badge: 'new',
    ingredients: ['Aloe Vera Bio', 'Menthe Poivrée', 'Romarin', 'Niacinamide'],
    benefits: ['Apaise les démangeaisons', 'Stimule la circulation', 'Sensation de fraîcheur', 'Sans rinçage'],
    howToUse: 'Vaporiser directement sur le cuir chevelu. Masser légèrement. Ne pas rincer. Utiliser matin et/ou soir.',
    volume: '150ml',
    inStock: true
  },
  {
    id: '6',
    name: 'Kit Complet Repousse 30 Jours',
    slug: 'kit-complet-repousse-30-jours',
    tagline: 'Tout pour une repousse optimale',
    description: 'Notre kit signature comprenant tous les essentiels pour démarrer votre parcours de repousse : sérum, shampooing, huile et masque dans un coffret premium.',
    price: 75000,
    priceEur: 18,
    image: 'https://images.unsplash.com/photo-1556228841-a3c527ebefe5?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556228841-a3c527ebefe5?w=800&h=800&fit=crop'
    ],
    category: 'kit',
    concern: ['chute', 'pousse-lente', 'casse'],
    hairType: ['4a-4c', '3a-3c'],
    rating: 5.0,
    reviews: 89,
    badge: 'bestseller',
    ingredients: ['Ricin', 'Moringa', 'Baobab', 'Ylang-Ylang', 'Coco', 'Karité'],
    benefits: ['Programme complet', 'Économie de 20%', 'Guide d\'utilisation inclus', 'Résultats garantis'],
    howToUse: 'Suivre le protocole de 30 jours inclus dans le coffret. Routine hebdomadaire complète expliquée étape par étape.',
    volume: 'Sérum 50ml + Shampooing 250ml + Huile 100ml + Masque 200ml',
    inStock: true
  },
  {
    id: '7',
    name: 'Beurre Capillaire Nourrissant Mangue',
    slug: 'beurre-capillaire-nourrissant-mangue',
    tagline: 'Hydratation gourmande longue durée',
    description: 'Beurre fondant au parfum de mangue fraîche qui scelle l\'hydratation et définit les boucles. Texture légère, non grasse.',
    price: 20000,
    priceEur: 5,
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=800&h=800&fit=crop'
    ],
    category: 'soin',
    concern: ['secheresse'],
    hairType: ['4a-4c', '3a-3c', 'ondulee'],
    rating: 4.7,
    reviews: 167,
    badge: 'new',
    ingredients: ['Beurre de Mangue', 'Beurre de Karité', 'Huile d\'Avocat', 'Vitamine E'],
    benefits: ['Hydratation 72h', 'Définit les boucles', 'Parfum fruité', 'Texture légère'],
    howToUse: 'Prélever une petite quantité, chauffer entre les mains. Appliquer sur cheveux humides ou secs. Scruncher pour définir les boucles.',
    volume: '150ml',
    inStock: true
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Fara',
    age: 28,
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'Après des années de lutte contre la chute de cheveux, j\'ai enfin trouvé LA solution. Le sérum activateur a transformé mes tempes clairsemées en seulement 6 semaines. Je recommande à 100% !',
    result: 'Résultats visibles en 6 semaines'
  },
  {
    id: '2',
    name: 'Nadia',
    age: 35,
    image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'Après mon accouchement, j\'ai perdu énormément de cheveux. Grâce au kit complet Soamibango, mes cheveux ont enfin repoussé. Ma coiffeuse n\'en revient pas !',
    result: 'Repousse post-partum réussie'
  },
  {
    id: '3',
    name: 'Miora',
    age: 42,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'À 42 ans, je pensais que mes tempes dégarnies étaient une fatalité. L\'huile miracle ylang-ylang a prouvé le contraire. Mes tempes se garnissent à nouveau !',
    result: 'Tempes regarnies en 8 semaines'
  },
  {
    id: '4',
    name: 'Sophie',
    age: 31,
    image: 'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'Des produits naturels qui fonctionnent vraiment ! J\'ai converti toute ma famille et mes amies. L\'odeur est divine et les résultats sont au rendez-vous.',
    result: 'Cheveux plus forts et brillants'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '5 Causes Principales de la Chute de Cheveux',
    slug: '5-causes-principales-chute-cheveux',
    excerpt: 'Découvrez les facteurs qui peuvent provoquer la chute de vos cheveux et comment y remédier naturellement.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop',
    category: 'Repousse',
    date: '2024-01-15',
    readTime: '5 min'
  },
  {
    id: '2',
    title: 'Comment Stimuler Naturellement la Pousse des Cheveux Crépus',
    slug: 'stimuler-pousse-cheveux-crepus',
    excerpt: 'Les meilleures techniques et ingrédients pour accélérer la croissance de vos cheveux afro.',
    image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e1dfa?w=600&h=400&fit=crop',
    category: 'Soins',
    date: '2024-01-10',
    readTime: '7 min'
  },
  {
    id: '3',
    title: 'Routine Capillaire Anti-Chute : Le Guide Complet',
    slug: 'routine-capillaire-anti-chute-guide',
    excerpt: 'Construisez une routine efficace pour stopper la chute et favoriser la repousse de vos cheveux.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&h=400&fit=crop',
    category: 'Routine',
    date: '2024-01-05',
    readTime: '10 min'
  },
  {
    id: '4',
    title: 'Huile de Ricin : Le Secret d\'une Repousse Rapide',
    slug: 'huile-ricin-secret-repousse-rapide',
    excerpt: 'Tout savoir sur l\'huile de ricin de Madagascar et ses bienfaits exceptionnels pour vos cheveux.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=400&fit=crop',
    category: 'Ingrédients',
    date: '2023-12-28',
    readTime: '6 min'
  },
  {
    id: '5',
    title: 'Massage du Cuir Chevelu : Technique Efficace',
    slug: 'massage-cuir-chevelu-technique',
    excerpt: 'Apprenez les gestes qui stimulent la circulation sanguine et favorisent la pousse des cheveux.',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=600&h=400&fit=crop',
    category: 'Techniques',
    date: '2023-12-20',
    readTime: '4 min'
  },
  {
    id: '6',
    title: 'Casse vs Chute de Cheveux : Comprendre la Différence',
    slug: 'casse-vs-chute-cheveux-difference',
    excerpt: 'Apprenez à distinguer ces deux problèmes pour mieux adapter votre routine capillaire.',
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&h=400&fit=crop',
    category: 'Conseils',
    date: '2023-12-15',
    readTime: '5 min'
  },
  {
    id: '7',
    title: 'Alimentation et Pousse des Cheveux',
    slug: 'alimentation-pousse-cheveux',
    excerpt: 'Les nutriments essentiels pour des cheveux forts et une croissance optimale.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop',
    category: 'Nutrition',
    date: '2023-12-10',
    readTime: '8 min'
  },
  {
    id: '8',
    title: 'Recette DIY : Masque Repousse aux Ingrédients Malgaches',
    slug: 'recette-diy-masque-repousse-malgache',
    excerpt: 'Préparez votre propre masque stimulant avec des ingrédients naturels de Madagascar.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=400&fit=crop',
    category: 'DIY',
    date: '2023-12-05',
    readTime: '6 min'
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Haja Randria',
    role: 'Fondatrice & Formulatrice',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    bio: 'Passionnée par la beauté naturelle et les trésors botaniques de Madagascar, Haja a fondé Soamibango pour partager les secrets ancestraux de la repousse capillaire.'
  },
  {
    id: '2',
    name: 'Nivo Rakoto',
    role: 'Experte en Pharmacopée Malgache',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    bio: 'Diplômée en phytothérapie, Nivo sélectionne les meilleurs ingrédients locaux et veille à la qualité de chaque formulation.'
  },
  {
    id: '3',
    name: 'Miora Andriana',
    role: 'Responsable Qualité',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    bio: 'Avec 10 ans d\'expérience en cosmétique, Miora garantit que chaque produit répond aux normes les plus strictes.'
  },
  {
    id: '4',
    name: 'Fara Razafy',
    role: 'Consultante Experte Capillaire',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=face',
    bio: 'Coiffeuse spécialisée dans les cheveux texturés, Fara conseille nos clientes et développe nos protocoles de soins.'
  }
];


export const categories = [
  { id: 'serum', name: 'Sérums activateurs', icon: '💧' },
  { id: 'shampooing', name: 'Shampooings fortifiants', icon: '🧴' },
  { id: 'huile', name: 'Huiles stimulantes', icon: '🌿' },
  { id: 'masque', name: 'Masques réparateurs', icon: '✨' },
  { id: 'lotion', name: 'Lotions anti-chute', icon: '💫' },
  { id: 'kit', name: 'Kits repousse', icon: '🎁' },
  { id: 'soin', name: 'Soins quotidiens', icon: '💆' }
];

export const concerns = [
  { id: 'chute', name: 'Chute de cheveux' },
  { id: 'casse', name: 'Casse' },
  { id: 'pousse-lente', name: 'Pousse lente' },
  { id: 'secheresse', name: 'Sécheresse' },
  { id: 'cuir-chevelu-sensible', name: 'Cuir chevelu sensible' }
];

export const hairTypes = [
  { id: '4a-4c', name: 'Crépus 4A-4C' },
  { id: '3a-3c', name: 'Bouclés 3A-3C' },
  { id: 'ondulee', name: 'Ondulés' },
  { id: 'defrises', name: 'Défrisés' }
];

export const faqData = [
  {
    category: 'Produits',
    questions: [
      {
        question: 'Vos produits sont-ils vraiment 100% naturels ?',
        answer: 'Oui, tous nos produits sont formulés avec des ingrédients d\'origine naturelle, sans parabènes, sulfates, silicones ni colorants artificiels. Nous privilégions les ingrédients locaux de Madagascar.'
      },
      {
        question: 'Comment conserver mes produits Soamibango ?',
        answer: 'Conservez vos produits à l\'abri de la lumière directe et de la chaleur excessive. Une fois ouverts, utilisez-les dans les 12 mois. Les huiles peuvent être conservées au réfrigérateur pour prolonger leur fraîcheur.'
      },
      {
        question: 'Puis-je utiliser vos produits sur des cheveux colorés ?',
        answer: 'Absolument ! Nos formules douces sont compatibles avec les cheveux colorés et contribuent même à maintenir l\'hydratation et l\'éclat de votre couleur.'
      }
    ]
  },
  {
    category: 'Efficacité',
    questions: [
      {
        question: 'En combien de temps vais-je voir des résultats ?',
        answer: 'La majorité de nos clientes constatent des premiers résultats en 4 à 6 semaines d\'utilisation régulière. Pour des résultats optimaux, nous recommandons un minimum de 3 mois de traitement.'
      },
      {
        question: 'Vos produits fonctionnent-ils sur tous les types de chute ?',
        answer: 'Nos produits sont particulièrement efficaces pour la chute liée au stress, post-partum, à la casse ou à un cuir chevelu affaibli. Pour les chutes hormonales ou génétiques, consultez un spécialiste en complément.'
      },
      {
        question: 'À quelle fréquence dois-je utiliser les produits ?',
        answer: 'Chaque produit a sa fréquence recommandée. Le sérum s\'utilise quotidiennement, le shampooing 1-2 fois par semaine, le masque 1 fois par semaine, et les huiles 2-3 fois par semaine.'
      }
    ]
  },
  {
    category: 'Commandes',
    questions: [
      {
        question: 'Quels moyens de paiement acceptez-vous ?',
        answer: 'Nous acceptons les paiements par Mobile Money (MVola, Orange Money, Airtel Money), virement bancaire, et paiement à la livraison à Antananarivo. Pour l\'international, nous acceptons PayPal et les cartes bancaires.'
      },
      {
        question: 'Comment suivre ma commande ?',
        answer: 'Dès l\'expédition de votre commande, vous recevez un SMS et un email avec votre numéro de suivi. Vous pouvez également contacter notre service client par WhatsApp.'
      }
    ]
  },
  {
    category: 'Livraison',
    questions: [
      {
        question: 'Livrez-vous partout à Madagascar ?',
        answer: 'Oui ! Nous livrons dans toute l\'île. Antananarivo sous 24-48h, autres grandes villes sous 3-5 jours, zones rurales sous 5-7 jours.'
      },
      {
        question: 'Livrez-vous à l\'international ?',
        answer: 'Oui, nous expédions en France, Réunion, Mayotte, Maurice et dans plusieurs pays d\'Afrique. Les délais varient de 7 à 15 jours selon la destination.'
      },
      {
        question: 'La livraison est-elle gratuite ?',
        answer: 'La livraison est gratuite à Antananarivo pour toute commande supérieure à 50 000 Ar. Pour les autres zones, les frais sont calculés selon le poids et la destination.'
      }
    ]
  },
  {
    category: 'Retours',
    questions: [
      {
        question: 'Puis-je retourner un produit ?',
        answer: 'Oui, vous disposez de 14 jours après réception pour retourner un produit non ouvert et dans son emballage d\'origine. Contactez notre service client pour initier le retour.'
      },
      {
        question: 'Offrez-vous une garantie satisfaction ?',
        answer: 'Nous sommes convaincus de l\'efficacité de nos produits. Si vous n\'êtes pas satisfait après 30 jours d\'utilisation régulière, contactez-nous pour trouver une solution.'
      }
    ]
  },
  {
    category: 'Revendeurs',
    questions: [
      {
        question: 'Comment devenir revendeur Soamibango ?',
        answer: 'Nous recherchons des partenaires passionnés ! Salons de coiffure, boutiques de cosmétiques, ou entrepreneurs individuels, contactez-nous via le formulaire de contact avec l\'objet "Devenir revendeur".'
      },
      {
        question: 'Quels sont les avantages partenaires ?',
        answer: 'Nos revendeurs bénéficient de tarifs préférentiels, de supports marketing, de formations produits et d\'un accompagnement personnalisé.'
      }
    ]
  }
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('fr-MG').format(price) + ' Ar';
};
