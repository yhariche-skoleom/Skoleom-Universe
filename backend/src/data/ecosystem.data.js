/**
 * Skoleom Group ecosystem - Business Units data
 * Extracted from official brochure FR_Brochure_SKOLEOM_GROUP.pdf
 */

const businessUnits = {
  satellites: [
    {
      id: 'skoleom-invest',
      name: 'Skoleom Invest',
      tagline: "Véhicule d'investissement officiel du groupe",
      description:
        "Cette société gère les levées de fonds internes et externes (seed, Série A/B/C), les acquisitions stratégiques, la structuration financière des Business Units, et les relations avec les banques, VC et partenaires institutionnels.",
      mission: 'Financer, sécuriser et valoriser tous les projets stratégiques de Skoleom.',
      icon: '💼',
      color: '#FF8A00',
      category: 'satellite',
    },
    {
      id: 'skoleom-business',
      name: 'Skoleom Business',
      tagline: 'Société commerciale centrale de Skoleom',
      description:
        "Regroupe et pilote les forces de vente internes et partenaires (Oracle, etc.), les leads B2B/B2C, le réseau d'affiliés, la formation commerciale (CRM, closing) et les reversements en temps réel.",
      mission: 'Gérer 100 % des ventes mondiales du groupe.',
      icon: '📊',
      color: '#0033FF',
      category: 'satellite',
    },
    {
      id: 'skoleom-lab',
      name: 'Skoleom Lab',
      tagline: 'Société de Recherche & Développement',
      description:
        'Réseau de jeunes docteurs, techniciens, experts IA et laboratoires dédiés à l\'IA souveraine, la blockchain, la computer vision, la robotique et le retail immersif.',
      mission: 'Innover, breveter et anticiper les technologies du retail media.',
      icon: '🔬',
      color: '#00D8B0',
      category: 'satellite',
    },
    {
      id: 'secontent-agency',
      name: 'SeContent Agency',
      tagline: 'Première agence transmédiatique internationale',
      description:
        'Production créative (vidéos, XR, capsules immersives), direction artistique, gestion des marques, créateurs, talents, et stratégies de narration transmédia.',
      mission: 'Donner vie à chaque produit ou idée à travers des contenus puissants et monétisables.',
      icon: '🎬',
      color: '#FF3366',
      category: 'satellite',
    },
    {
      id: 'skoleom-rights-management',
      name: 'Skoleom Rights Management',
      tagline: 'Pôle juridique officiel',
      description:
        'Gestion des droits d\'auteur, marques, brevets et licences. Protection de la PI (technologies, IA, vidéos, codes). Conformité juridique internationale (RGPD, e-commerce, IA).',
      mission: 'Protéger les actifs juridiques et garantir la conformité mondiale.',
      icon: '⚖️',
      color: '#7B5CFF',
      category: 'satellite',
    },
    {
      id: 'skoleom-factory',
      name: 'Skoleom Factory',
      tagline: 'Société de planification centrale',
      description:
        'Orchestre la gestion des plannings transmédia, la coordination entre les pôles Retail Media, Transmédia, Lab et Business, et l\'exécution opérationnelle des campagnes.',
      mission: 'Planifier, organiser et exécuter la feuille de route transmédiatique.',
      icon: '🏭',
      color: '#FFD600',
      category: 'satellite',
    },
  ],

  platformInc: [
    {
      id: 'monetizer-studio',
      name: 'Monetizer Studio',
      tagline: 'ERP/DCM SaaS de monétisation',
      description:
        'Gestion, monétisation et analyse des contenus vidéos interactifs. Connecté à +300 API, contrôle total sur ventes, audiences, campagnes, retargeting et performance produit.',
      icon: '☁️',
      color: '#0033FF',
      category: 'platform',
    },
    {
      id: 'sesync',
      name: 'SeSync',
      tagline: 'Premier réseau de distribution InPage',
      description:
        "Permet l'achat instantané à l'intérieur des contenus vidéos ou visuels, sans redirection. Compatible avec +2000 plateformes OTT et 1 milliard de sites web.",
      icon: '🔥',
      color: '#FF6B35',
      category: 'platform',
    },
    {
      id: 'skoleom-retailers',
      name: 'Skoleom Retailers',
      tagline: 'Société d\'import-export du groupe',
      description:
        'Développe des gammes de produits distributeurs sous les marques The 25x et SkoleToon\'s, distribués en magasins physiques, online et via SeContent.',
      icon: '🛒',
      color: '#00B894',
      category: 'platform',
    },
    {
      id: 'skoleom-games',
      name: 'Skoleom Games',
      tagline: 'Jeux vidéo skoléomisés',
      description:
        "Création de jeux intégrant mécaniques de commerce, storytelling immersif et achats in-game via SeSync. Jeux XR, mobiles, consoles, WebGL.",
      icon: '🎮',
      color: '#A855F7',
      category: 'platform',
    },
    {
      id: 'skoleom-music',
      name: 'Skoleom Music',
      tagline: 'Premier label musical transmédiatique',
      description:
        "Production d'artistes skoléomisés, gestion d'avatars, albums, clips, vêtements, concerts et produits dérivés intégrés au format SeContent.",
      icon: '🎵',
      color: '#EC4899',
      category: 'platform',
    },
    {
      id: 'skoleom-cloud',
      name: 'Skoleom Cloud',
      tagline: 'Cloud souverain Skoleom',
      description:
        "Infrastructure hébergeant l'ensemble des technologies Skoleom : IA, stockage, edge computing, bases de données privées, services API.",
      icon: '☁️',
      color: '#0EA5E9',
      category: 'platform',
    },
    {
      id: 'watch-on-skoleom',
      name: 'Watch on Skoleom',
      tagline: 'Box OTT propriétaire',
      description:
        'Chaînes thématiques interconnectées à SeContent. Interface interactive avec achats en direct, contenus exclusifs, formats gamifiés et expériences multisensorielles.',
      icon: '📺',
      color: '#EF4444',
      category: 'platform',
    },
    {
      id: 'skoleom-pay',
      name: 'Skoleom Pay',
      tagline: 'Paiement souverain intégré',
      description:
        'Système de paiement intégré dans les vidéos, plateformes et apps. Iframe interactive, API, paiement CB, wallet, crypto, BNPL.',
      icon: '💳',
      color: '#10B981',
      category: 'platform',
    },
    {
      id: 'skoleom-ads',
      name: 'Skoleom Ads',
      tagline: 'Publicité interactive',
      description:
        "Plateforme permettant de diffuser des capsules sponsorisées skoléomisées à l'intérieur des vidéos. Mesure des performances, retargeting, contextualisation dynamique.",
      icon: '📢',
      color: '#F59E0B',
      category: 'platform',
    },
    {
      id: 'secontent-creation',
      name: 'SeContent Creation',
      tagline: 'Studio SaaS de création',
      description:
        'Création de capsules, contenus immersifs, visuels XR, vidéos IA pour créateurs et marques.',
      icon: '✨',
      color: '#8B5CF6',
      category: 'platform',
    },
    {
      id: 'skoleom-shop',
      name: 'Skoleom Shop',
      tagline: 'Marketplace centralisée',
      description:
        "Marketplace pour tous les produits physiques, numériques et dérivés connectés à l'écosystème.",
      icon: '🛍️',
      color: '#F43F5E',
      category: 'platform',
    },
    {
      id: 'skoleom-magazine',
      name: 'Skoleom Magazine',
      tagline: 'Première agence de presse transmédia',
      description:
        'Actualités dynamiques, capsules éditoriales interactives, IA journalistique, premier média SeContent.',
      icon: '📰',
      color: '#3B82F6',
      category: 'platform',
    },
    {
      id: 'skoleom-publishing',
      name: 'Skoleom Publishing',
      tagline: 'Maison d\'édition transmédia',
      description:
        'Livres, BD, objets d\'auteur, albums, produits dérivés. Distribution via SeContent et en physique.',
      icon: '📚',
      color: '#6366F1',
      category: 'platform',
    },
    {
      id: 'skoleom-universe-engine',
      name: 'Skoleom Universe Engine',
      tagline: 'Moteur de skoléomisation universelle',
      description:
        "Permet d'intégrer capsules, paiement, IA et tracking sur n'importe quelle plateforme tierce.",
      icon: '⚙️',
      color: '#14B8A6',
      category: 'platform',
    },
    {
      id: 'skoleom-pro',
      name: 'Skoleom Pro',
      tagline: 'Outils d\'analyse et datavisualisation',
      description:
        'Suivi temps réel des performances : vues, clics, conversions, retours produits, rétention, A/B tests, intégrés à Monetizer Studio.',
      icon: '📈',
      color: '#84CC16',
      category: 'platform',
    },
  ],

  nexusPark: [
    {
      id: 'skoleom-studio',
      name: 'Skoleom Studio',
      tagline: 'Studios de production transmédia',
      description: 'Espaces IA, XR, tournages, doublage, montage, capsules SeContent.',
      icon: '🎥',
      color: '#DC2626',
      category: 'nexus',
    },
    {
      id: 'skoleom-events',
      name: 'Skoleom Events',
      tagline: 'Événements internationaux',
      description: 'E-sport, concerts, conventions, cérémonies transmédiatiques.',
      icon: '🎪',
      color: '#7C3AED',
      category: 'nexus',
    },
    {
      id: 'skoleom-real-estate',
      name: 'Skoleom Real Estate',
      tagline: 'Promoteur immobilier du groupe',
      description: 'Logements, espaces hybrides, bureaux, scènes immersives, retail centers.',
      icon: '🏙️',
      color: '#0891B2',
      category: 'nexus',
    },
    {
      id: 'skoleom-academy',
      name: 'Skoleom Academy',
      tagline: 'École supérieure du futur (Bac+5)',
      description: 'Forme aux métiers stratégiques. Professeurs hologrammes (Einstein, Tesla, Curie).',
      icon: '🎓',
      color: '#059669',
      category: 'nexus',
    },
    {
      id: 'skoleom-stores',
      name: 'Skoleom Stores',
      tagline: 'Magasins physiques expérientiels',
      description: 'SeSync intégré, essayage IA, événements, capsules SeContent.',
      icon: '🏬',
      color: '#D97706',
      category: 'nexus',
    },
    {
      id: 'skoleom-smart-city',
      name: 'Skoleom Smart City',
      tagline: 'Ville intelligente et autonome',
      description: 'Bureaux, logements, commerces, mobilité, IA urbaine, développement durable.',
      icon: '🌆',
      color: '#2563EB',
      category: 'nexus',
    },
    {
      id: 'skoleom-hotels',
      name: 'Skoleom Hotels',
      tagline: 'Hébergement haut de gamme',
      description: 'IA, domotique, réalité augmentée, NFT, contenus personnalisés.',
      icon: '🏨',
      color: '#BE185D',
      category: 'nexus',
    },
    {
      id: 'skoleom-train',
      name: 'Skoleom Train',
      tagline: 'Transport futuriste',
      description: 'Écrans géants, hologrammes embarqués, vidéos interactives, capsules in-ride.',
      icon: '🚄',
      color: '#0F766E',
      category: 'nexus',
    },
    {
      id: 'skoleom-arena',
      name: 'Skoleom Arena',
      tagline: 'Arène 100 000 places',
      description: 'Concerts XR, e-sport, défilés, performances IA, shows immersifs avec SeSync.',
      icon: '🏟️',
      color: '#9333EA',
      category: 'nexus',
    },
  ],
};

const stats = {
  capital: '194M€',
  collaborators: '+30 000',
  productsIntegrated: '+500M',
  businessUnits: '+30',
  intellectualProperties: '+30',
  creators: '+250M',
  partnerBrands: '+300K',
  countries: '+190',
  ottPlatforms: '+2 000',
  websitesConnected: '+1 milliard',
};

module.exports = { businessUnits, stats };
