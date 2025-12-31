// Mock data for TechInstall Pro website

export const services = [
  {
    id: 1,
    icon: "Monitor",
    title: "Installation PC",
    description: "Configuration complète de postes de travail, installation des logiciels nécessaires et optimisation des performances pour votre productivité.",
    features: ["Assemblage et configuration", "Installation logiciels", "Optimisation système"],
    color: "bg-blue-100",
    iconColor: "text-blue-500",
    borderColor: "border-l-blue-500"
  },
  {
    id: 2,
    icon: "Printer",
    title: "Installation Imprimantes",
    description: "Installation et configuration d'imprimantes réseau, mise en place des pilotes et paramétrage pour une impression optimale.",
    features: ["Configuration réseau", "Installation pilotes", "Partage multi-utilisateurs"],
    color: "bg-purple-100",
    iconColor: "text-purple-500",
    borderColor: "border-l-purple-500"
  },
  {
    id: 3,
    icon: "Phone",
    title: "Téléphonie IP",
    description: "Déploiement de solutions de téléphonie IP modernes pour une communication professionnelle efficace et économique.",
    features: ["Installation téléphones IP", "Configuration VOIP", "Tests de qualité"],
    color: "bg-green-100",
    iconColor: "text-green-500",
    borderColor: "border-l-green-500"
  },
  {
    id: 4,
    icon: "Network",
    title: "Mise en Réseau",
    description: "Création et optimisation de réseaux locaux sécurisés pour connecter tous vos équipements efficacement.",
    features: ["Installation câblage", "Configuration routeurs", "Sécurisation réseau"],
    color: "bg-orange-100",
    iconColor: "text-orange-500",
    borderColor: "border-l-orange-500"
  },
  {
    id: 5,
    icon: "Wrench",
    title: "Dépannage & Support",
    description: "Intervention rapide en cas de problème informatique pour minimiser les interruptions de votre activité.",
    features: ["Diagnostic rapide", "Réparation sur site", "Assistance téléphonique"],
    color: "bg-red-100",
    iconColor: "text-red-500",
    borderColor: "border-l-red-500"
  },
  {
    id: 6,
    icon: "Shield",
    title: "Maintenance Préventive",
    description: "Contrats de maintenance pour assurer la pérennité et la performance de votre infrastructure informatique.",
    features: ["Vérifications régulières", "Mises à jour système", "Optimisation continue"],
    color: "bg-indigo-100",
    iconColor: "text-indigo-500",
    borderColor: "border-l-indigo-500"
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
