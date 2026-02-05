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
  fullBio?: string;
  expertise?: string[];
  quote?: string;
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
    id: '8',
    name: 'Bonnet de Nuit en Satin Premium - Protection Capillaire',
    slug: 'bonnet-nuit-satin-premium',
    tagline: 'Protection capillaire pendant votre sommeil',
    description: 'Protégez vos cheveux pendant votre sommeil avec notre bonnet en satin de qualité supérieure. Conçu pour préserver l\'hydratation naturelle de vos cheveux, réduire les frisottis et maintenir vos coiffures plus longtemps. Sa texture douce en satin glisse délicatement sur vos cheveux sans créer de friction, contrairement au coton qui absorbe l\'humidité. Idéal pour tous types de cheveux, particulièrement recommandé pour les cheveux bouclés, crépus, traités ou fragiles.',
    price: 10000,
    priceEur: 2.3,
    image: '/images/bonnet.jpeg',
    images: [
      '/images/bonnet.jpeg',
      '/images/bonnet_multiple.png',
      '/images/bonnet_multiple2.jpeg'
    ],
    category: 'soin',
    concern: ['secheresse', 'casse', 'frisottis'],
    hairType: ['4a-4c', '3a-3c', 'ondulee', 'defrises'],
    rating: 4.8,
    reviews: 156,
    badge: 'bestseller',
    ingredients: ['Satin 100% polyester', 'Doublure en satin', 'Élastique ajustable'],
    benefits: ['Préserve l\'hydratation', 'Réduit les frisottis', 'Protège pendant le sommeil', 'Texture douce en satin'],
    howToUse: 'Avant de dormir: Attachez vos cheveux en chignon haut, tresses ou nattes souples. Enfilez le bonnet en couvrant entièrement vos cheveux jusqu\'à la racine. Ajustez l\'élastique pour un maintien confortable sans serrer. Le matin, retirez délicatement et libérez vos cheveux. Astuce: Appliquez votre soin capillaire habituel avant de mettre le bonnet pour maximiser la pénétration des actifs.',
    volume: 'Unique, ajustable',
    inStock: true
  },
  {
    id: '9',
    name: 'Brosse Démêlante Multi-Picots - Coiffage Doux et Sans Douleur',
    slug: 'brosse-demêlante-multi-picots',
    tagline: 'Démêlage doux et sans casse',
    description: 'Démêlez vos cheveux en douceur et sans casse avec notre brosse innovante à picots flexibles. Ses centaines de picots souples de différentes hauteurs glissent facilement à travers les nœuds les plus tenaces sans tirer ni abîmer vos cheveux. Idéale pour tous types de cheveux : fins, épais, bouclés, lisses ou crépus. Son design ergonomique avec poignée confortable assure une prise en main parfaite. La brosse stimule également le cuir chevelu, favorisant la circulation sanguine et une pousse saine.',
    price: 20000,
    priceEur: 4.7,
    image: '/images/brosse.png',
    images: [
      '/images/brosse.png',
      '/images/brosse_femme.jpeg',
      '/images/brosse_multiple.jpeg'
    ],
    category: 'soin',
    concern: ['casse'],
    hairType: ['4a-4c', '3a-3c', 'ondulee', 'defrises'],
    rating: 4.9,
    reviews: 203,
    badge: 'bestseller',
    ingredients: ['Picots plastique souple', 'Corps ABS résistant', 'Poignée ergonomique anti-dérapante'],
    benefits: ['Démêlage sans casse', 'Picots flexibles et souples', 'Stimule le cuir chevelu', 'Utilisable cheveux mouillés ou secs'],
    howToUse: 'Sur cheveux mouillés: Commencez par les pointes et remontez progressivement vers les racines. Sur cheveux secs: Brossez de la racine aux pointes en sections. Massage du cuir chevelu: Effectuez des mouvements circulaires doux. Nettoyage: Retirez les cheveux accumulés après chaque utilisation, lavez à l\'eau tiède 1 fois/semaine. Conseil: Pour les cheveux très emmêlés, appliquez d\'abord un spray démêlant ou de l\'huile de coco.',
    volume: 'Longueur 23 cm x Largeur 7 cm',
    inStock: true
  },
  {
    id: '10',
    name: 'Bandeau Élastique Large - Confort et Style au Quotidien',
    slug: 'bandeau-elastique-large-soamibango',
    tagline: 'Maintenez vos cheveux parfaitement en place',
    description: 'Bandeau élastique ultra-confortable disponible dans 24 couleurs vibrantes. Tissu doux et extensible qui épouse délicatement la forme de votre tête sans serrer. Parfait pour le sport, les soins capillaires, le maquillage et le quotidien. Protège vos cheveux des frottements et garde votre coiffure intacte toute la journée.',
    price: 5000,
    priceEur: 1.2,
    image: '/images/bandeau.jpeg',
    images: [
      '/images/bandeau.jpeg',
      '/images/bandeau_multiple.jpeg',
      '/images/bandeau_couleurs.jpeg'
    ],
    category: 'Accessoire',
    concern: ['casse', 'protection'],
    hairType: ['4a-4c', '3a-3c', 'ondulee', 'defrises', 'lisses'],
    rating: 4.7,
    reviews: 89,
    badge: 'new',
    ingredients: ['90% Coton', '10% Élasthanne (Spandex)'],
    benefits: ['Maintient les cheveux en place', 'Protège contre les frottements', 'Jersey doux et extensible', 'Absorbe la transpiration', '24 couleurs disponibles'],
    howToUse: 'Coiffure quotidienne: Placez le bandeau sur cheveux secs ou mouillés, à la racine ou en serre-tête. Soins capillaires: Utilisez pour maintenir vos cheveux pendant l\'application de masques ou d\'huiles. Sport & activités: Enfilez avant votre séance pour absorber la transpiration. Maquillage: Repoussez les cheveux du visage pour une application précise. Astuce styling: Superposez 2 bandeaux de couleurs différentes pour un look original !',
    volume: 'Taille unique extensible (50-60 cm), Largeur 5-6 cm',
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
    name: 'Soa Mariannick Vanessa',
    role: 'Fondatrice & Formulatrice',
    image: '/images/Fondatrice .png',
    bio: 'Passionnée par la beauté naturelle et les trésors botaniques de Madagascar, Soa Mariannick Vanessa a fondé Soamibango pour redonner aux femmes et aux enfants la confiance en leur beauté naturelle. Après avoir observé les difficultés capillaires de sa propre fille et de nombreuses femmes malgaches, elle a décidé de puiser dans la sagesse ancestrale de son île pour créer des solutions authentiques et efficaces. Formée en cosmétologie naturelle, elle développe personnellement chaque formule en combinant les secrets traditionnels malgaches avec les exigences de qualité moderne. Son engagement : 100% naturel, 100% fabriqué à Madagascar, 100% efficace.',
    expertise: ['Cosmétologie naturelle', 'Formulation capillaire', 'Phytothérapie malgache', 'Beauté naturelle'],
    quote: '100% naturel, 100% fabriqué à Madagascar, 100% efficace.'
  },
  {
    id: '2',
    name: 'Anjara Ivano',
    role: 'Co-fondateur & CEO',
    image: '/images/co-fondateur.png',
    bio: 'Aux côtés de Soa Mariannick Vanessa, Anjara Ivano incarne la force complémentaire de Soamibango. Tandis que Soa crée les formules magiques, Anjara bâtit l\'infrastructure qui permet à ces trésors d\'atteindre chaque foyer malgache et au-delà. Passionné par l\'entrepreneuriat social, il a immédiatement cru au potentiel de Soamibango. Son expertise en management, marketing digital et développement commercial a permis de transformer une passion familiale en entreprise florissante. Anjara pilote aujourd\'hui la stratégie globale de la marque : optimisation de la production, expansion des canaux de distribution, digitalisation de l\'expérience client et développement de partenariats stratégiques.',
    expertise: ['Management', 'Marketing digital', 'Développement commercial', 'Entrepreneuriat social', 'Stratégie de marque']
  },
 
  {
    id: '3',
    name: 'Florencio Randrianjafitahina',
    role: 'Consultant Web Development | IA & Automation',
    image: '/images/Consultant_Digital.png',
    bio: 'Expert en transformation digitale et automatisation intelligente, Florencio accompagne Soamibango dans sa révolution numérique. Spécialisé en création web, intégration IA et optimisation marketing digital, il façonne l\'écosystème technologique qui propulse la marque vers de nouveaux sommets. De la conception du site vitrine à l\'automatisation des processus métier, en passant par l\'analyse de données et les stratégies d\'acquisition client, Florencio traduit la vision de Soamibango en solutions digitales concrètes et performantes. Son approche : allier innovation technologique et authenticité de marque, pour créer une expérience digitale qui reflète fidèlement les valeurs de Soamibango tout en maximisant l\'impact commercial.',
    expertise: ['Développement web', 'Intégration IA', 'Automatisation intelligente', 'Marketing digital', 'Analytics & data-driven decisions', 'UX/UI optimization']
  },
  {
    id: '7',
    name: 'SOA Julia Alice',
    role: 'Responsable Qualité',
    image: '/images/responsable_qulite.png',
    bio: 'Gardienne de l\'excellence et de l\'authenticité Soamibango, Julia Alice veille à ce que chaque produit respecte les standards les plus élevés de qualité et de sécurité. Experte en contrôle qualité cosmétique et formulation naturelle, elle garantit que chaque pot, chaque flacon, chaque accessoire qui porte le nom Soamibango est irréprochable. De la sélection rigoureuse des matières premières malgaches à l\'inspection finale avant commercialisation, Julia supervise l\'ensemble de la chaîne qualité. Elle établit les protocoles de fabrication, effectue les tests de stabilité, vérifie la conformité des formules et s\'assure que chaque produit tient ses promesses. Son engagement : aucun compromis sur la qualité. Grâce à sa vigilance, Soamibango maintient un taux de satisfaction client de 98% et une réputation d\'excellence inégalée.',
    expertise: ['Contrôle qualité cosmétique', 'Formulation naturelle', 'Tests de stabilité', 'Conformité réglementaire', 'Sélection des matières premières'],
    quote: 'La qualité n\'est pas un accident, c\'est le résultat d\'un effort constant et d\'une attention méticuleuse à chaque détail.'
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
        answer: 'Oui ! Nous livrons dans toute l\'île, du nord au sud.'
      },
      {
        question: 'Livrez-vous à l\'international ?',
        answer: 'Oui, nous expédions en France, Réunion, Mayotte, Maurice et dans plusieurs pays d\'Afrique.'
      },
      {
        question: 'La livraison est-elle gratuite ?',
        answer: 'Non, la livraison est payante. Les frais sont calculés selon le poids et la destination.'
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
