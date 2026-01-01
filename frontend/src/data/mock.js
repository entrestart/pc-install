// Mock data for TechInstall Pro website

export const services = [
  {
    id: 1,
    slug: "installation-pc",
    icon: "Monitor",
    title: "Installation PC",
    description: "Configuration complète de postes de travail, installation des logiciels nécessaires et optimisation des performances pour votre productivité.",
    features: ["Assemblage et configuration", "Installation logiciels", "Optimisation système"],
    color: "bg-blue-100",
    iconColor: "text-blue-500",
    borderColor: "border-l-blue-500",
    bgGradient: "from-blue-500 to-blue-600",
    // Détails étendus pour la page service
    fullDescription: "Notre service d'installation PC offre une solution complète pour équiper votre entreprise avec des postes de travail performants et parfaitement configurés. De l'assemblage matériel à l'installation des logiciels métiers, nous prenons en charge l'intégralité du processus pour vous garantir des équipements prêts à l'emploi.",
    detailedFeatures: [
      {
        title: "Assemblage et configuration matérielle",
        description: "Montage professionnel de vos PC, configuration du BIOS, installation des composants et tests de stabilité."
      },
      {
        title: "Installation du système d'exploitation",
        description: "Installation et activation de Windows 10/11 Pro, configuration des comptes utilisateurs et des paramètres de sécurité."
      },
      {
        title: "Installation des logiciels métiers",
        description: "Mise en place de votre suite bureautique (Microsoft 365, LibreOffice), logiciels de comptabilité, CRM et autres outils spécifiques."
      },
      {
        title: "Optimisation des performances",
        description: "Configuration des paramètres système pour des performances optimales, désactivation des services inutiles, optimisation du démarrage."
      },
      {
        title: "Sauvegarde et sécurité",
        description: "Configuration des sauvegardes automatiques, installation et paramétrage de l'antivirus, activation du pare-feu."
      },
      {
        title: "Intégration réseau",
        description: "Connexion au réseau d'entreprise, configuration des partages de fichiers et des imprimantes réseau."
      }
    ],
    pricing: [
      { name: "Installation basique", price: "À partir de 89€", description: "Installation OS + logiciels essentiels" },
      { name: "Installation complète", price: "À partir de 149€", description: "Configuration complète + optimisation" },
      { name: "Installation entreprise", price: "Sur devis", description: "Déploiement multi-postes + intégration réseau" }
    ],
    faq: [
      { question: "Combien de temps prend une installation ?", answer: "Une installation complète prend généralement entre 2 et 4 heures selon la complexité." },
      { question: "Fournissez-vous le matériel ?", answer: "Nous pouvons vous conseiller et commander le matériel adapté à vos besoins, ou intervenir sur vos équipements existants." },
      { question: "Proposez-vous un service sur site ?", answer: "Oui, nous intervenons directement dans vos locaux pour plus de commodité." }
    ],
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&h=500&fit=crop&auto=format"
  },
  {
    id: 2,
    slug: "installation-imprimantes",
    icon: "Printer",
    title: "Installation Imprimantes",
    description: "Installation et configuration d'imprimantes réseau, mise en place des pilotes et paramétrage pour une impression optimale.",
    features: ["Configuration réseau", "Installation pilotes", "Partage multi-utilisateurs"],
    color: "bg-purple-100",
    iconColor: "text-purple-500",
    borderColor: "border-l-purple-500",
    bgGradient: "from-purple-500 to-purple-600",
    fullDescription: "Simplifiez votre gestion documentaire avec notre service d'installation d'imprimantes professionnelles. Nous configurons vos imprimantes pour un fonctionnement optimal en réseau, permettant à tous vos collaborateurs d'imprimer facilement et en toute sécurité.",
    detailedFeatures: [
      {
        title: "Installation physique",
        description: "Déballage, mise en place et connexion de l'imprimante (USB, Ethernet ou WiFi) selon votre configuration."
      },
      {
        title: "Configuration réseau",
        description: "Attribution d'une adresse IP fixe, configuration des paramètres réseau pour une connexion stable."
      },
      {
        title: "Installation des pilotes",
        description: "Installation des pilotes sur tous les postes concernés, configuration des préférences d'impression par défaut."
      },
      {
        title: "Partage multi-utilisateurs",
        description: "Configuration du partage d'imprimante pour permettre l'accès à tous les utilisateurs autorisés."
      },
      {
        title: "Configuration avancée",
        description: "Paramétrage des fonctions avancées : scan vers email, numérisation réseau, impression recto-verso automatique."
      },
      {
        title: "Formation utilisateurs",
        description: "Explication des fonctionnalités de base et avancées à vos équipes."
      }
    ],
    pricing: [
      { name: "Installation simple", price: "À partir de 59€", description: "1 imprimante + 1 poste" },
      { name: "Installation réseau", price: "À partir de 99€", description: "Configuration réseau + multi-postes" },
      { name: "Parc imprimantes", price: "Sur devis", description: "Plusieurs imprimantes + gestion centralisée" }
    ],
    faq: [
      { question: "Quelles marques d'imprimantes installez-vous ?", answer: "Nous installons toutes les marques : HP, Canon, Epson, Brother, Xerox, etc." },
      { question: "Pouvez-vous configurer le scan vers email ?", answer: "Oui, nous configurons toutes les fonctionnalités de numérisation selon vos besoins." },
      { question: "Intervenez-vous en cas de panne ?", answer: "Oui, nous proposons également un service de dépannage pour vos imprimantes." }
    ],
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&h=500&fit=crop&auto=format"
  },
  {
    id: 3,
    slug: "telephonie-ip",
    icon: "Phone",
    title: "Téléphonie IP",
    description: "Déploiement de solutions de téléphonie IP modernes pour une communication professionnelle efficace et économique.",
    features: ["Installation téléphones IP", "Configuration VOIP", "Tests de qualité"],
    color: "bg-green-100",
    iconColor: "text-green-500",
    borderColor: "border-l-green-500",
    bgGradient: "from-green-500 to-green-600",
    fullDescription: "Modernisez vos communications avec notre service de téléphonie IP. Réduisez vos coûts téléphoniques tout en bénéficiant de fonctionnalités avancées : messagerie vocale, transfert d'appels, conférences téléphoniques et bien plus encore.",
    detailedFeatures: [
      {
        title: "Audit des besoins",
        description: "Analyse de vos besoins en communication, évaluation de votre infrastructure réseau existante."
      },
      {
        title: "Installation des téléphones IP",
        description: "Mise en place et configuration des postes téléphoniques IP (Yealink, Cisco, Grandstream, etc.)."
      },
      {
        title: "Configuration du standard",
        description: "Paramétrage du standard téléphonique virtuel, création des extensions, groupes d'appels."
      },
      {
        title: "Messagerie vocale",
        description: "Configuration des messageries vocales individuelles et de groupe, notification par email."
      },
      {
        title: "Fonctionnalités avancées",
        description: "Mise en place du transfert d'appels, de la mise en attente musicale, des conférences téléphoniques."
      },
      {
        title: "Tests et formation",
        description: "Tests de qualité audio, formation des utilisateurs aux fonctionnalités du système."
      }
    ],
    pricing: [
      { name: "Pack Starter", price: "À partir de 199€", description: "Jusqu'à 5 postes téléphoniques" },
      { name: "Pack Business", price: "À partir de 399€", description: "Jusqu'à 15 postes + standard" },
      { name: "Pack Enterprise", price: "Sur devis", description: "Solution sur mesure + maintenance" }
    ],
    faq: [
      { question: "Quels sont les avantages de la téléphonie IP ?", answer: "Réduction des coûts, mobilité, fonctionnalités avancées et évolutivité sont les principaux avantages." },
      { question: "Ma connexion internet est-elle suffisante ?", answer: "Nous évaluons votre bande passante et recommandons les ajustements nécessaires si besoin." },
      { question: "Puis-je conserver mon numéro actuel ?", answer: "Oui, la portabilité de votre numéro est généralement possible." }
    ],
    image: "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=800&h=500&fit=crop&auto=format"
  },
  {
    id: 4,
    slug: "mise-en-reseau",
    icon: "Network",
    title: "Mise en Réseau",
    description: "Création et optimisation de réseaux locaux sécurisés pour connecter tous vos équipements efficacement.",
    features: ["Installation câblage", "Configuration routeurs", "Sécurisation réseau"],
    color: "bg-orange-100",
    iconColor: "text-orange-500",
    borderColor: "border-l-orange-500",
    bgGradient: "from-orange-500 to-orange-600",
    fullDescription: "Un réseau performant est la colonne vertébrale de votre entreprise. Notre service de mise en réseau vous garantit une infrastructure stable, sécurisée et évolutive pour supporter toutes vos activités numériques.",
    detailedFeatures: [
      {
        title: "Étude et conception",
        description: "Analyse de vos locaux et besoins, conception d'une architecture réseau adaptée."
      },
      {
        title: "Installation câblage",
        description: "Pose de câbles Ethernet Cat6/Cat6a, installation des prises murales, passage de goulottes."
      },
      {
        title: "Configuration routeurs et switchs",
        description: "Installation et paramétrage des équipements réseau (routeurs, switchs, points d'accès WiFi)."
      },
      {
        title: "Réseau WiFi professionnel",
        description: "Déploiement d'un réseau WiFi sécurisé avec couverture optimale de vos locaux."
      },
      {
        title: "Sécurisation réseau",
        description: "Configuration du pare-feu, segmentation réseau (VLAN), mise en place d'un VPN si nécessaire."
      },
      {
        title: "Documentation et support",
        description: "Remise d'une documentation complète de votre infrastructure, support post-installation."
      }
    ],
    pricing: [
      { name: "Réseau simple", price: "À partir de 299€", description: "Jusqu'à 5 postes + WiFi" },
      { name: "Réseau PME", price: "À partir de 599€", description: "Jusqu'à 20 postes + sécurité avancée" },
      { name: "Réseau entreprise", price: "Sur devis", description: "Infrastructure complète sur mesure" }
    ],
    faq: [
      { question: "Faut-il un câblage filaire ou le WiFi suffit ?", answer: "Le câblage filaire offre plus de stabilité et de débit, mais un bon réseau WiFi professionnel peut suffire selon vos usages." },
      { question: "Comment sécurisez-vous le réseau ?", answer: "Pare-feu, segmentation VLAN, mots de passe forts, mises à jour régulières et monitoring." },
      { question: "Pouvez-vous interconnecter plusieurs sites ?", answer: "Oui, nous mettons en place des solutions VPN site-à-site pour interconnecter vos différents locaux." }
    ],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop&auto=format"
  },
  {
    id: 5,
    slug: "depannage-support",
    icon: "Wrench",
    title: "Dépannage & Support",
    description: "Intervention rapide en cas de problème informatique pour minimiser les interruptions de votre activité.",
    features: ["Diagnostic rapide", "Réparation sur site", "Assistance téléphonique"],
    color: "bg-red-100",
    iconColor: "text-red-500",
    borderColor: "border-l-red-500",
    bgGradient: "from-red-500 to-red-600",
    fullDescription: "Un problème informatique peut paralyser votre activité. Notre service de dépannage vous garantit une intervention rapide et efficace pour résoudre tous vos incidents techniques et vous remettre en selle au plus vite.",
    detailedFeatures: [
      {
        title: "Diagnostic à distance",
        description: "Première analyse du problème par téléphone ou prise en main à distance pour les incidents simples."
      },
      {
        title: "Intervention sur site",
        description: "Déplacement rapide dans vos locaux pour les problèmes nécessitant une intervention physique."
      },
      {
        title: "Dépannage matériel",
        description: "Diagnostic et réparation des pannes matérielles : PC qui ne démarre plus, écran noir, surchauffe, etc."
      },
      {
        title: "Dépannage logiciel",
        description: "Résolution des problèmes Windows, virus, logiciels qui plantent, lenteurs système."
      },
      {
        title: "Récupération de données",
        description: "Tentative de récupération de vos données en cas de panne de disque dur ou suppression accidentelle."
      },
      {
        title: "Assistance téléphonique",
        description: "Support par téléphone pour vous guider dans la résolution de problèmes simples."
      }
    ],
    pricing: [
      { name: "Intervention ponctuelle", price: "À partir de 69€/h", description: "Dépannage à la demande" },
      { name: "Carnet 5 heures", price: "299€", description: "5h de support prépayées" },
      { name: "Contrat support", price: "Sur devis", description: "Support illimité + priorité" }
    ],
    faq: [
      { question: "Quel est votre délai d'intervention ?", answer: "Nous intervenons généralement sous 24h, et en urgence sous 4h selon disponibilité." },
      { question: "Intervenez-vous à distance ?", answer: "Oui, pour de nombreux problèmes, une intervention à distance est possible et plus rapide." },
      { question: "Que se passe-t-il si vous ne pouvez pas réparer ?", answer: "Si la réparation est impossible, nous vous conseillons sur les solutions alternatives et le remplacement éventuel." }
    ],
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&h=500&fit=crop&auto=format"
  },
  {
    id: 6,
    slug: "maintenance-preventive",
    icon: "Shield",
    title: "Maintenance Préventive",
    description: "Contrats de maintenance pour assurer la pérennité et la performance de votre infrastructure informatique.",
    features: ["Vérifications régulières", "Mises à jour système", "Optimisation continue"],
    color: "bg-indigo-100",
    iconColor: "text-indigo-500",
    borderColor: "border-l-indigo-500",
    bgGradient: "from-indigo-500 to-indigo-600",
    fullDescription: "Prévenir vaut mieux que guérir. Notre service de maintenance préventive assure le bon fonctionnement continu de votre parc informatique grâce à des interventions régulières et planifiées, évitant ainsi les pannes coûteuses.",
    detailedFeatures: [
      {
        title: "Audit initial",
        description: "État des lieux complet de votre parc informatique, identification des points d'amélioration."
      },
      {
        title: "Mises à jour système",
        description: "Application régulière des mises à jour Windows, pilotes et logiciels pour la sécurité et les performances."
      },
      {
        title: "Vérification matérielle",
        description: "Contrôle de l'état des composants, nettoyage des poussières, vérification des températures."
      },
      {
        title: "Optimisation des performances",
        description: "Nettoyage des fichiers temporaires, défragmentation, optimisation du démarrage."
      },
      {
        title: "Sauvegarde et sécurité",
        description: "Vérification des sauvegardes, mise à jour de l'antivirus, scan de sécurité."
      },
      {
        title: "Rapport de maintenance",
        description: "Compte-rendu détaillé après chaque intervention avec recommandations."
      }
    ],
    pricing: [
      { name: "Maintenance Essentielle", price: "À partir de 49€/mois", description: "1 à 5 postes, 1 visite/trimestre" },
      { name: "Maintenance Pro", price: "À partir de 99€/mois", description: "6 à 15 postes, 1 visite/mois" },
      { name: "Maintenance Premium", price: "Sur devis", description: "Parc illimité + support prioritaire" }
    ],
    faq: [
      { question: "À quelle fréquence intervenez-vous ?", answer: "Selon le contrat choisi : trimestriel, mensuel ou hebdomadaire pour les parcs importants." },
      { question: "La maintenance inclut-elle le dépannage ?", answer: "Les contrats Pro et Premium incluent un quota d'heures de dépannage." },
      { question: "Puis-je résilier mon contrat ?", answer: "Oui, nos contrats sont sans engagement avec un préavis d'un mois." }
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format"
  }
];

export const benefits = [
  {
    id: 1,
    icon: "Clock",
    title: "Intervention Rapide",
    description: "Réponse sous 24h et intervention dans les meilleurs délais",
    bgColor: "bg-blue-50",
    iconBgColor: "bg-blue-100",
    iconColor: "text-blue-500"
  },
  {
    id: 2,
    icon: "Euro",
    title: "Tarifs Compétitifs",
    description: "Prix transparents et adaptés aux budgets des TPE/PME",
    bgColor: "bg-green-50",
    iconBgColor: "bg-green-100",
    iconColor: "text-green-500"
  },
  {
    id: 3,
    icon: "UserCheck",
    title: "Service Personnalisé",
    description: "Écoute attentive et solutions sur mesure pour chaque client",
    bgColor: "bg-pink-50",
    iconBgColor: "bg-pink-100",
    iconColor: "text-pink-500"
  },
  {
    id: 4,
    icon: "Award",
    title: "Expertise Garantie",
    description: "Compétences techniques certifiées et expérience terrain",
    bgColor: "bg-orange-50",
    iconBgColor: "bg-orange-100",
    iconColor: "text-orange-500"
  }
];

export const contactInfo = {
  phone: "+33 1 23 45 67 89",
  email: "contact@techinstall.fr",
  hours: {
    weekdays: "Lundi - Vendredi: 9h - 18h",
    saturday: "Samedi: 9h - 12h",
    emergency: "Urgences: 24/7"
  }
};

export const serviceOptions = [
  { value: "installation-pc", label: "Installation PC" },
  { value: "imprimantes", label: "Installation Imprimantes" },
  { value: "telephonie-ip", label: "Téléphonie IP" },
  { value: "mise-en-reseau", label: "Mise en Réseau" },
  { value: "depannage", label: "Dépannage & Support" },
  { value: "maintenance", label: "Maintenance Préventive" }
];

export const footerLinks = {
  services: [
    { label: "Installation PC", href: "#services" },
    { label: "Imprimantes", href: "#services" },
    { label: "Téléphonie IP", href: "#services" },
    { label: "Mise en réseau", href: "#services" },
    { label: "Dépannage", href: "#services" }
  ],
  quickLinks: [
    { label: "Accueil", href: "#" },
    { label: "À propos", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
    { label: "Devis gratuit", href: "#contact" }
  ]
};
