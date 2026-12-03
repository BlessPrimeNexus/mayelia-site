// Bibliothèque de produits Mayelia. Un produit avec un lien de téléchargement affiche « Disponible ».
export type Product = {
  slug: string; name: string; icon: string;
  category: { fr: string; en: string };
  tagline: { fr: string; en: string };
  url?: string; // lien de téléchargement ou de présentation
};

export const products: Product[] = [
  { slug: "medi-reminder", name: "Medi Reminder", icon: "/apps/medi-reminder.png", category: { fr: "Santé", en: "Health" }, tagline: { fr: "Rappels de médicaments hors ligne", en: "Offline medication reminders" }, url: "https://medi-reminder-site.vercel.app" },
  { slug: "mayelia-kodex", name: "Mayelia Kodex", icon: "/apps/mayelia-kodex.png", category: { fr: "Éducation", en: "Education" }, tagline: { fr: "Apprendre à coder, pas à pas", en: "Learn to code, step by step" } },
  { slug: "grin", name: "GRIN", icon: "/apps/grin.png", category: { fr: "Créativité", en: "Creativity" }, tagline: { fr: "Des statuts qui font rire", en: "Statuses that make people laugh" } },
  { slug: "passlock", name: "PASSLOCK", icon: "/apps/passlock.png", category: { fr: "Sécurité", en: "Security" }, tagline: { fr: "Gestionnaire de mots de passe", en: "Password manager" } },
  { slug: "formexa", name: "Formexa", icon: "/apps/formexa.png", category: { fr: "Productivité", en: "Productivity" }, tagline: { fr: "Le studio de fichiers", en: "The file studio" } },
  { slug: "nexobless-forge", name: "NEXOBLESS FORGE", icon: "/apps/nexobless-forge.png", category: { fr: "Outils développeur", en: "Developer tools" }, tagline: { fr: "Compilation Flutter dans le cloud", en: "Flutter compilation in the cloud" } },
  { slug: "apihub", name: "APIHUB", icon: "/apps/apihub.png", category: { fr: "Outils développeur", en: "Developer tools" }, tagline: { fr: "Concevoir, tester et surveiller vos API", en: "Design, test and monitor your APIs" } },
  { slug: "kinevo", name: "KINEVO", icon: "/apps/kinevo.png", category: { fr: "Streaming", en: "Streaming" }, tagline: { fr: "Streaming et découverte", en: "Streaming and discovery" } },
  { slug: "quotia", name: "Quotia", icon: "/apps/quotia.png", category: { fr: "Citations", en: "Quotes" }, tagline: { fr: "Les mots qui inspirent", en: "Words that inspire" } },
  { slug: "litora", name: "LITORA", icon: "/apps/litora.png", category: { fr: "Lecture", en: "Reading" }, tagline: { fr: "Lecture et publication, en communauté", en: "Reading and publishing, as a community" } },
];
