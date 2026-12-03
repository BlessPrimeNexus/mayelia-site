// Ajoutez ou modifiez une application ici. Aucune autre modification n'est nécessaire.
// Icône : déposez un fichier dans /public/apps/<slug>.png puis renseignez `icon`.
export type L = { fr: string; en: string };
export type Status = "available" | "dev" | "tbd";

// Statut affiché : Disponible si l'application a un lien de téléchargement, sinon En développement.
export function statusOf(p: { url?: string }): Status {
  return p.url ? "available" : "dev";
}
export type Project = {
  slug: string;
  name: string;
  category: L;
  status: Status;
  description: L;
  features?: L[];
  url?: string;
  icon?: string;
  tagline?: L;
  version?: string;
  screenshots?: { src: string; alt: L }[]; // captures d'écran affichées sur la carte et dans la galerie
  screenshot?: string; // ex. "/apps/shots/litora-1.jpg" : s'affiche automatiquement dans la carte
  hue: number; // teinte du visuel de remplacement
  featured?: boolean;
};


const tbd: L = { fr: "À préciser", en: "To be specified" };

export const projects: Project[] = [
  {
    slug: "medi-reminder",
    icon: "/apps/medi-reminder.png",
    name: "Medi Reminder",
    category: { fr: "Application Android · Santé", en: "Android app · Health" },
    tagline: { fr: "Un rappel intelligent pour vos médicaments.", en: "A smart reminder for your medications." },
    version: "0.3.0",
    status: "available",
    featured: true,
    url: "https://medi-reminder-site.vercel.app",
    hue: 160,
    screenshots: [
      { src: "/apps/shots/medi-01-aujourdhui.jpg", alt: { fr: "Aujourd'hui : prises du jour, à prendre ou manquées", en: "Today: doses for the day, to take or missed" } },
      { src: "/apps/shots/medi-02-planning.jpg", alt: { fr: "Planning : programmer les prises jour par jour", en: "Planning: schedule doses day by day" } },
      { src: "/apps/shots/medi-03-historique.jpg", alt: { fr: "Historique : taux de prises, séries et calendrier sur 4 semaines", en: "History: intake rate, streaks and a 4-week calendar" } },
      { src: "/apps/shots/medi-04-profil.jpg", alt: { fr: "Profil : médicaments, assistant, rendez-vous, journal de santé et carte santé", en: "Profile: medications, assistant, appointments, health journal and health card" } },
      { src: "/apps/shots/medi-05-ajouter-medicament.jpg", alt: { fr: "Ajouter un médicament : nom, dosage, forme, moment et heures de prise", en: "Add a medication: name, dosage, form, timing and times" } },
    ],
    description: {
      fr: "Medi Reminder est une application Android gratuite, en français, conçue pour aider à suivre ses traitements au quotidien. Elle fonctionne hors ligne et ne demande aucune création de compte. Elle affiche les prises du jour, permet de les marquer comme prises ou manquées, et garde un historique avec taux de prise et séries. Elle s'adresse aux patients, à leurs proches aidants et à toute personne qui gère plusieurs traitements. Elle ne remplace jamais un avis médical : elle aide à organiser les prises et à garder une trace fiable.",
      en: "Medi Reminder is a free Android app in French, designed to help people follow their treatments day to day. It works offline and requires no account. It shows the day's doses, lets you mark them as taken or missed, and keeps a history with intake rate and streaks. It is made for patients, their caregivers and anyone managing several treatments. It never replaces medical advice: it helps organize doses and keep a reliable record.",
    },
    features: [
      { fr: "Rappels de médicaments avec alarmes, et vérification des alarmes sur votre téléphone", en: "Medication reminders with alarms, and alarm checks on your phone" },
      { fr: "Suivi des prises : pris, manqué, avec le planning de la journée", en: "Dose tracking: taken or missed, with the day's schedule" },
      { fr: "Historique : taux de prise sur 7 jours, séries et calendrier sur 4 semaines", en: "History: intake rate over 7 days, streaks and a 4-week calendar" },
      { fr: "Ajout de médicament : nom, dosage, forme, moment de la prise, quantité et heures", en: "Add a medication: name, dosage, form, timing of intake, quantity and times" },
      { fr: "Alerte de stock à renouveler pour les médicaments épuisés", en: "Low-stock alert for medications that need renewing" },
      { fr: "Notifications aux proches aidants par SMS ou WhatsApp", en: "Caregiver notifications via SMS or WhatsApp" },
      { fr: "Rendez-vous médicaux : rappels la veille et 2 h avant", en: "Medical appointments: reminders the day before and 2 hours before" },
      { fr: "Journal de santé : tension, glycémie, poids, température et pouls", en: "Health journal: blood pressure, glucose, weight, temperature and pulse" },
      { fr: "Ma carte santé : groupe sanguin, allergies et proche aidant", en: "My health card: blood group, allergies and caregiver" },
      { fr: "Rapports pour médecins et pharmaciens", en: "Reports for doctors and pharmacists" },
      { fr: "Assistant Medi (IA) : questions sur vos médicaments et sur l'application", en: "Medi Assistant (AI): questions about your medications and the app" },
    ],
  },
  {
    slug: "mayelia-kodex",
    icon: "/apps/mayelia-kodex.png",
    name: "Mayelia Kodex",
    category: { fr: "Apprentissage du code", en: "Coding education" },
    tagline: { fr: "Apprendre à coder, pas à pas.", en: "Learn to code, step by step." },
    version: "1.43.0 (52)",
    status: "tbd",
    hue: 250,
    screenshots: [
      { src: "/apps/shots/kodex-01-accueil.jpg", alt: { fr: "Accueil : focus du jour, série, XP et semaine d'apprentissage", en: "Home: focus of the day, streak, XP and weekly learning" } },
      { src: "/apps/shots/kodex-02-parcours.jpg", alt: { fr: "Mes parcours : liste des langages et technologies, avec la progression", en: "My paths: list of languages and technologies, with progress" } },
      { src: "/apps/shots/kodex-03-parcours-detail.jpg", alt: { fr: "Détail d'un parcours : unités, leçons, niveau et reprise", en: "Path details: units, lessons, level and resume" } },
      { src: "/apps/shots/kodex-04-succes.jpg", alt: { fr: "Succès : niveau, XP, badges et trophées", en: "Achievements: level, XP, badges and trophies" } },
      { src: "/apps/shots/kodex-05-profil.jpg", alt: { fr: "Profil : parcours en cours, précision et meilleure série", en: "Profile: current path, accuracy and best streak" } },
      { src: "/apps/shots/kodex-06-langages.jpg", alt: { fr: "Langages : Kotlin, Flutter & Dart, HTML, CSS, JavaScript, Python", en: "Languages: Kotlin, Flutter & Dart, HTML, CSS, JavaScript, Python" } },
    ],
    description: {
      fr: "Mayelia Kodex est l'espace d'apprentissage de Mayelia. Il regroupe CODELINGO, une application qui enseigne la programmation pas à pas : des bases d'Internet jusqu'à des niveaux avancés. Chaque parcours est découpé en unités et leçons, avec une progression suivie, des séries quotidiennes, de l'XP et des badges pour garder le rythme.",
      en: "Mayelia Kodex is Mayelia's learning space. It brings together CODELINGO, an app that teaches programming step by step: from the basics of the Internet to advanced levels. Each path is split into units and lessons, with tracked progress, daily streaks, XP and badges to keep you going.",
    },
    features: [
      { fr: "19 parcours : Internet, algorithmique et logique, TypeScript, React, PHP, Kotlin, Flutter & Dart, HTML, CSS, JavaScript, Python, API, Git et GitHub, PostgreSQL, MySQL, MongoDB, Firebase, Laravel, React Native", en: "19 paths: Internet, algorithms and logic, TypeScript, React, PHP, Kotlin, Flutter & Dart, HTML, CSS, JavaScript, Python, API, Git and GitHub, PostgreSQL, MySQL, MongoDB, Firebase, Laravel, React Native" },
      { fr: "Chaque parcours : 10 unités, 21 leçons, du niveau débutant à intermédiaire", en: "Each path: 10 units, 21 lessons, from beginner to intermediate level" },
      { fr: "Focus du jour et reprise de la leçon en cours", en: "Focus of the day and resume your current lesson" },
      { fr: "Suivi de progression par parcours et de leçons validées", en: "Progress tracking per path and completed lessons" },
      { fr: "Séries quotidiennes et semaine d'apprentissage", en: "Daily streaks and a weekly learning calendar" },
      { fr: "XP, niveaux et barre de progression vers le niveau suivant", en: "XP, levels and a progress bar toward the next level" },
      { fr: "Badges et trophées à débloquer (bronze, argent, or)", en: "Badges and trophies to unlock (bronze, silver, gold)" },
      { fr: "Profil avec parcours en cours, précision, meilleure série et réglages du compte", en: "Profile with current path, accuracy, best streak and account settings" },
    ],
  },
  {
    slug: "grin",
    icon: "/apps/grin.png",
    name: "Grin",
    category: { fr: "Statuts & humour", en: "Statuses & humour" },
    tagline: { fr: "Des statuts qui font rire, en 2 secondes.", en: "Statuses that make people laugh, in 2 seconds." },
    version: "1.0.0 (1)",
    status: "tbd",
    hue: 95,
    screenshots: [
      { src: "/apps/shots/grin-01-accueil.jpg", alt: { fr: "Accueil : recherche, blague du jour, créer et catégories", en: "Home: search, joke of the day, create and categories" } },
      { src: "/apps/shots/grin-02-modeles-populaires.jpg", alt: { fr: "Modèles populaires : statuts prêts à personnaliser", en: "Popular templates: ready-to-customize statuses" } },
      { src: "/apps/shots/grin-03-modeles-galerie.jpg", alt: { fr: "Galerie de modèles : statuts viraux, blagues et styles variés", en: "Template gallery: viral statuses, jokes and varied styles" } },
      { src: "/apps/shots/grin-04-modeles-liste.jpg", alt: { fr: "Liste des modèles avec recherche et catégories", en: "Template list with search and categories" } },
      { src: "/apps/shots/grin-05-editeur.jpg", alt: { fr: "Éditeur : 63 styles de texte, formes, fonds et photos", en: "Editor: 63 text styles, shapes, backgrounds and photos" } },
      { src: "/apps/shots/grin-06-blagues.jpg", alt: { fr: "Blagues et humour : recherche, favoris, copie et utilisation", en: "Jokes and humour: search, favourites, copy and use" } },
      { src: "/apps/shots/grin-07-parametres.jpg", alt: { fr: "Paramètres : thème, qualité d'export et format PNG", en: "Settings: theme, export quality and PNG format" } },
    ],
    description: {
      fr: "GRIN est le studio des statuts drôles de Mayelia. Il permet de créer et de partager des statuts qui font sourire en quelques secondes : choisissez un modèle populaire ou une blague du jour, personnalisez le texte, les formes, les fonds et les photos, puis exportez votre création. Une bibliothèque de blagues et d'humour, classée par thèmes, vous aide à trouver la bonne réplique au bon moment.",
      en: "GRIN is Mayelia's studio for funny statuses. It lets you create and share statuses that make people smile in seconds: pick a popular template or the joke of the day, customize the text, shapes, backgrounds and photos, then export your creation. A library of jokes and humour, sorted by theme, helps you find the right line at the right moment.",
    },
    features: [
      { fr: "Accueil : recherche, blague du jour et accès rapide à créer, surligné, blagues, photos et animations", en: "Home: search, joke of the day and quick access to create, highlight, jokes, photos and animations" },
      { fr: "Modèles populaires et catégories : statuts viraux, blagues classiques, Toto & école, couple, sport et famille", en: "Popular templates and categories: viral statuses, classic jokes, Toto & school, couples, sport and family" },
      { fr: "Éditeur : 63 styles de texte, formes, fonds et photos, avec aperçu en 1080 × 1920", en: "Editor: 63 text styles, shapes, backgrounds and photos, with a 1080 × 1920 preview" },
      { fr: "Blagues et humour : recherche par thème, favoris, copie et bouton « Utiliser »", en: "Jokes and humour: search by theme, favourites, copy and a « Use » button" },
      { fr: "Export en haute qualité, au format PNG", en: "High-quality export in PNG format" },
      { fr: "Thème clair ou sombre, et stockage de vos créations directement sur l'appareil", en: "Light or dark theme, with your creations stored directly on the device" },
    ],
  },
  {
    slug: "passlock",
    icon: "/apps/passlock.png",
    name: "PASSLOCK",
    category: { fr: "Sécurité · Gestionnaire de mots de passe", en: "Security · Password manager" },
    tagline: { fr: "Votre coffre-fort, protégé.", en: "Your vault, protected." },
    version: "1.4.0",
    status: "tbd",
    hue: 250,
    screenshots: [
      { src: "/apps/shots/passlock-01-accueil.jpg", alt: { fr: "Accueil : état du coffre-fort, statistiques et accès rapide", en: "Home: vault status, statistics and quick access" } },
      { src: "/apps/shots/passlock-02-securite.jpg", alt: { fr: "Sécurité : audit des mots de passe, 2FA et exclusions de surveillance", en: "Security: password audit, 2FA and monitoring exclusions" } },
      { src: "/apps/shots/passlock-03-profil.jpg", alt: { fr: "Profil : biométrie, verrouillage automatique, thème et presse-papiers", en: "Profile: biometrics, auto-lock, theme and clipboard" } },
      { src: "/apps/shots/passlock-04-ajouter.jpg", alt: { fr: "Ajouter au coffre-fort : codes QR, identifiants, notes, cartes, Wi-Fi et codes 2FA", en: "Add to vault: QR codes, credentials, notes, cards, Wi-Fi and 2FA codes" } },
    ],
    description: {
      fr: "PASSLOCK est un gestionnaire de mots de passe de Mayelia, conçu pour garder vos accès protégés et faciles à retrouver. Il regroupe vos identifiants, vos codes à deux facteurs, un coffre pour vos fichiers et un générateur de mots de passe forts. L'audit local signale les mots de passe faibles, réutilisés ou sans 2FA.",
      en: "PASSLOCK is Mayelia's password manager, designed to keep your access protected and easy to find. It brings together your credentials, two-factor codes, a vault for your files and a strong password generator. The local audit flags weak, reused or unprotected passwords without 2FA.",
    },
    features: [
      { fr: "Coffre-fort : identifiants, notes et éléments protégés", en: "Vault: credentials, notes and protected items" },
      { fr: "Authentificateur : codes 2FA intégrés", en: "Authenticator: built-in 2FA codes" },
      { fr: "Coffre de fichiers : photos et documents protégés", en: "File vault: protected photos and documents" },
      { fr: "Verrouillage des applications par code PIN ou empreinte", en: "App locking with PIN or fingerprint" },
      { fr: "Générateur de mots de passe forts", en: "Strong password generator" },
      { fr: "Audit local PASSLOCK Guard : mots de passe faibles, réutilisés et 2FA inactive", en: "Local PASSLOCK Guard audit: weak, reused passwords and inactive 2FA" },
      { fr: "Déverrouillage biométrique, verrouillage automatique et vidage du presse-papiers", en: "Biometric unlock, auto-lock and clipboard clearing" },
      { fr: "Thème clair, sombre ou automatique suivant le système Android", en: "Light, dark or automatic theme following the Android system" },
    ],
  },
  {
    slug: "formexa",
    icon: "/apps/formexa.png",
    name: "Formexa",
    category: { fr: "Productivité · Fichiers", en: "Productivity · Files" },
    tagline: { fr: "Le studio de fichiers.", en: "The file studio." },
    version: "1.0.6 (7)",
    status: "tbd",
    hue: 205,
    screenshots: [
      { src: "/apps/shots/formexa-01-accueil.jpg", alt: { fr: "Accueil : conversions populaires et accès aux outils, 100 % local", en: "Home: popular conversions and tool access, 100% local" } },
      { src: "/apps/shots/formexa-02-outils.jpg", alt: { fr: "Tous les outils : images, PDF, documents, archives, compression et plus", en: "All tools: images, PDF, documents, archives, compression and more" } },
      { src: "/apps/shots/formexa-03-profil.jpg", alt: { fr: "Profil : thème, langue, qualité JPEG, formats et stockage", en: "Profile: theme, language, JPEG quality, formats and storage" } },
    ],
    description: {
      fr: "Formexa est le studio de fichiers de Mayelia. Convertissez, compressez, fusionnez et découpez vos images, PDF, documents et archives, directement sur votre téléphone. Tout se passe en local : aucun fichier n'est envoyé sur Internet.",
      en: "Formexa is Mayelia's file studio. Convert, compress, merge and split your images, PDFs, documents and archives, directly on your phone. Everything happens locally: no file is sent over the Internet.",
    },
    features: [
      { fr: "100 % local : aucun fichier n'est envoyé sur Internet, et les conversions fonctionnent hors ligne", en: "100% local: no file is sent over the Internet, and conversions work offline" },
      { fr: "Images : conversion entre JPG, PNG, BMP, GIF, TIFF et ICO, dont PNG vers JPG et JPG vers PNG", en: "Images: conversion between JPG, PNG, BMP, GIF, TIFF and ICO, including PNG to JPG and JPG to PNG" },
      { fr: "Outils PDF : images vers PDF et ajout de filigrane", en: "PDF tools: images to PDF and watermarking" },
      { fr: "Documents : TXT, MD, HTML, CSV, DOCX, ODT, RTF et PDF", en: "Documents: TXT, MD, HTML, CSV, DOCX, ODT, RTF and PDF" },
      { fr: "Archives : créer et extraire des ZIP, TAR et GZ", en: "Archives: create and extract ZIP, TAR and GZ files" },
      { fr: "Compresseur pour images, ZIP et GZIP", en: "Compressor for images, ZIP and GZIP" },
      { fr: "Conversion par lots : plusieurs fichiers, avec progression et export", en: "Batch conversion: several files, with progress and export" },
      { fr: "Fusion de fichiers texte, découpage et rassemblement, et lecture des métadonnées", en: "Merging text files, splitting and reassembling, and reading metadata" },
      { fr: "Réglages : qualité JPEG par défaut, thème clair, sombre ou automatique, et langue", en: "Settings: default JPEG quality, light, dark or automatic theme, and language" },
      { fr: "Gestion du stockage : espace utilisé, vidage du cache et suppression des fichiers produits", en: "Storage management: space used, cache clearing and deletion of produced files" },
    ],
  },
  {
    slug: "nexobless-forge",
    icon: "/apps/nexobless-forge.png",
    name: "NEXOBLESS FORGE",
    category: { fr: "Outils développeur · Cloud", en: "Developer tools · Cloud" },
    tagline: { fr: "Compilez vos projets Flutter dans le cloud.", en: "Compile your Flutter projects in the cloud." },
    status: "tbd",
    hue: 15,
    screenshots: [
      { src: "/apps/shots/nexobless-01-accueil.jpg", alt: { fr: "Accueil : solde de crédits, cartes et actions rapides", en: "Home: credit balance, cards and quick actions" } },
      { src: "/apps/shots/nexobless-02-build.jpg", alt: { fr: "Nouveau build : source ZIP, nom, identifiant de package, couleur et icône", en: "New build: ZIP source, name, package ID, colour and icon" } },
      { src: "/apps/shots/nexobless-03-outils.jpg", alt: { fr: "Boîte à outils : compression, protection JS, antivirus et convertisseur", en: "Toolbox: compression, JS protection, antivirus and converter" } },
      { src: "/apps/shots/nexobless-04-compte.jpg", alt: { fr: "Compte : crédits, applications livrées, parrainage et premium", en: "Account: credits, apps delivered, referrals and premium" } },
    ],
    description: {
      fr: "NEXOBLESS FORGE est un service de compilation Flutter dans le cloud. Déposez votre projet en ZIP ou indiquez une adresse de site, personnalisez le nom, l'identifiant de package, la couleur et l'icône, puis lancez le build sans installer d'environnement de développement sur votre appareil. Une boîte à outils complète le service : compression du projet, protection du code JS, vérification antivirus et convertisseur JS/HTML vers Dart.",
      en: "NEXOBLESS FORGE is a Flutter compilation service in the cloud. Upload your project as a ZIP or enter a website address, customize the name, package ID, colour and icon, then start the build without installing a development environment on your device. A toolbox completes the service: project compression, JS code protection, antivirus checks and a JS/HTML to Dart converter.",
    },
    features: [
      { fr: "Build depuis un fichier ZIP (jusqu'à 200 Mo) ou depuis l'adresse d'un site web", en: "Build from a ZIP file (up to 200 MB) or from a website address" },
      { fr: "Personnalisation : nom de l'application, identifiant de package, couleur principale et icône", en: "Customization: app name, package ID, main colour and icon" },
      { fr: "Options de build : mode release et obfuscation du code embarqué", en: "Build options: release mode and obfuscation of the embedded code" },
      { fr: "File d'attente et historique des builds", en: "Build queue and build history" },
      { fr: "Actions rapides : APK, ZIP rapide, site, déployer, compression, protection JS, antivirus, convertisseur", en: "Quick actions: APK, fast ZIP, site, deploy, compression, JS protection, antivirus, converter" },
      { fr: "Outils avancés : analyse des fonctions actives et domaines et points d'API", en: "Advanced tools: analysis of active functions and domains and API endpoints" },
      { fr: "Crédits et abonnement : acheter des crédits ou passer en Premium", en: "Credits and subscription: buy credits or go Premium" },
      { fr: "Communauté : programme de parrainage et signalement de problème", en: "Community: referral programme and problem reporting" },
    ],
  },
  {
    slug: "apihub",
    icon: "/apps/apihub.png",
    name: "APIHUB",
    category: { fr: "Outils développeur · API", en: "Developer tools · APIs" },
    tagline: { fr: "Build. Test. Manage. Scale.", en: "Build. Test. Manage. Scale." },
    version: "1.0.0 (1)",
    status: "tbd",
    hue: 275,
    screenshots: [
      { src: "/apps/shots/apihub-01-tableau-de-bord.jpg", alt: { fr: "Tableau de bord : requêtes, taux de succès et erreurs", en: "Dashboard: requests, success and error rates" } },
      { src: "/apps/shots/apihub-02-projets.jpg", alt: { fr: "Projets : regroupez vos API et environnements", en: "Projects: group your APIs and environments" } },
      { src: "/apps/shots/apihub-03-constructeur.jpg", alt: { fr: "Constructeur d'API : définissez endpoints et réponses", en: "API builder: define endpoints and responses" } },
      { src: "/apps/shots/apihub-04-testeur.jpg", alt: { fr: "Testeur de requêtes HTTP", en: "HTTP request tester" } },
      { src: "/apps/shots/apihub-05-espace-travail.jpg", alt: { fr: "Espace de travail : documentation, surveillance, collections et tests", en: "Workspace: documentation, monitoring, collections and tests" } },
      { src: "/apps/shots/apihub-06-fonctionnalites.jpg", alt: { fr: "Fonctionnalités : constructeur, testeur, documentation, surveillance, collections et environnements", en: "Features: builder, tester, documentation, monitoring, collections and environments" } },
    ],
    description: {
      fr: "APIHUB est un espace de travail mobile pour concevoir, tester, documenter et surveiller vos API, directement depuis votre téléphone. Créez endpoints et réponses sans écrire de code, envoyez vos requêtes HTTP, générez la documentation et suivez la disponibilité de vos services. Tout fonctionne hors ligne sur votre appareil.",
      en: "APIHUB is a mobile workspace to design, test, document and monitor your APIs, straight from your phone. Create endpoints and responses without writing code, send HTTP requests, generate documentation and track the availability of your services. Everything works offline on your device.",
    },
    features: [
      { fr: "Constructeur d'API : endpoints, réponses et authentification sans écrire de code", en: "API builder: endpoints, responses and authentication without writing code" },
      { fr: "Testeur de requêtes : GET, en-têtes, corps, authentification et analyse des réponses", en: "Request tester: GET, headers, body, authentication and response analysis" },
      { fr: "Documentation OpenAPI 3.1 générée depuis vos endpoints", en: "OpenAPI 3.1 documentation generated from your endpoints" },
      { fr: "Surveillance : disponibilité, erreurs et alertes avec votre serveur", en: "Monitoring: availability, errors and alerts with your server" },
      { fr: "Collections et tests automatisés, historique des requêtes", en: "Collections and automated tests, request history" },
      { fr: "Environnements : développement, test, production, variables et secrets", en: "Environments: development, testing, production, variables and secrets" },
      { fr: "Outils : assistant IA, clés API et générateur de données de test", en: "Tools: AI assistant, API keys and test data generator" },
      { fr: "Hors ligne : tout fonctionne sur votre appareil ; vos API ne tournent en ligne qu'après publication sur votre serveur APIHUB", en: "Offline: everything works on your device; your APIs only run online after publishing to your APIHUB server" },
      { fr: "Sécurité : vos secrets sont protégés par le Keystore Android", en: "Security: your secrets are protected by the Android Keystore" },
    ],
  },
  {
    slug: "kinevo",
    icon: "/apps/kinevo.png",
    name: "KINEVO",
    category: { fr: "Streaming & découverte", en: "Streaming & discovery" },
    tagline: { fr: "Explorer, regarder et découvrir.", en: "Explore, watch and discover." },
    version: "1.0.0 (1)",
    status: "tbd",
    hue: 340,
    screenshots: [
      { src: "/apps/shots/kinevo-01-accueil.jpg", alt: { fr: "Accueil : sélection à la une, catégories et top 10 de la semaine", en: "Home: featured picks, categories and weekly top 10" } },
      { src: "/apps/shots/kinevo-02-top10.jpg", alt: { fr: "Top 10 de la semaine et section gratuite", en: "Weekly top 10 and free section" } },
      { src: "/apps/shots/kinevo-03-explorer.jpg", alt: { fr: "Explorer : films, séries, filtres par genre et recherche", en: "Explore: films, series, genre filters and search" } },
      { src: "/apps/shots/kinevo-04-explorer-liste.jpg", alt: { fr: "Explorer : grille de titres avec notes et filtres", en: "Explore: grid of titles with ratings and filters" } },
    ],
    description: {
      fr: "KINEVO est une application de streaming et de découverte, un produit Mayelia. Elle rassemble films, séries, animés et documentaires dans une interface sombre et fluide, avec une sélection à la une, un top 10 de la semaine et une section gratuite. Recherchez un titre ou explorez par genre pour trouver votre prochaine lecture.",
      en: "KINEVO is a streaming and discovery app, a Mayelia product. It gathers films, series, animations and documentaries in a dark, fluid interface, with a featured selection, a weekly top 10 and a free section. Search for a title or browse by genre to find your next watch.",
    },
    features: [
      { fr: "Films, séries, animés et documentaires organisés par catégorie", en: "Films, series, animations and documentaries organized by category" },
      { fr: "Sélection à la une et carrousel de titres mis en avant", en: "Featured selection and a carousel of highlighted titles" },
      { fr: "Top 10 de la semaine avec classement visuel", en: "Weekly top 10 with a visual ranking" },
      { fr: "Section Gratuit et filtres par genre : action, comédie, famille…", en: "Free section and genre filters: action, comedy, family…" },
      { fr: "Recherche de films et séries, avec notes et années de sortie", en: "Search for films and series, with ratings and release years" },
      { fr: "Fiche Découvrir pour chaque titre, favoris et téléchargements", en: "Discover page for each title, bookmarks and downloads" },
      { fr: "Compte utilisateur et profil", en: "User account and profile" },
    ],
  },
  {
    slug: "quotia",
    icon: "/apps/quotia.png",
    name: "Quotia",
    category: { fr: "Citations · Communauté", en: "Quotes · Community" },
    tagline: { fr: "Les mots qui inspirent", en: "Words that inspire" },
    version: "3.2.0",
    status: "tbd",
    hue: 45,
    screenshots: [
      { src: "/apps/shots/quotia-01-accueil.jpg", alt: { fr: "Accueil : citation du jour, catégories et accès à la découverte et aux quiz", en: "Home: quote of the day, categories and access to discovery and quizzes" } },
      { src: "/apps/shots/quotia-02-fil.jpg", alt: { fr: "Fil d'actualité : citations publiées par la communauté, avec likes et partage", en: "Feed: quotes shared by the community, with likes and sharing" } },
      { src: "/apps/shots/quotia-03-explorer.jpg", alt: { fr: "Explorer : catégories par émotion et recherche par personnage ou manga", en: "Explore: categories by emotion and search by character or manga" } },
      { src: "/apps/shots/quotia-04-citations.jpg", alt: { fr: "Citations : liste avec filtres, recherche et tri par popularité", en: "Quotes: list with filters, search and sorting by popularity" } },
      { src: "/apps/shots/quotia-05-parametres.jpg", alt: { fr: "Paramètres : profil, mode d'affichage, noir pur et taille du texte", en: "Settings: profile, display mode, pure black and text size" } },
      { src: "/apps/shots/quotia-06-themes.jpg", alt: { fr: "Thèmes : Classique, Sung Jin-woo, Naruto, Roronoa Zoro et d'autres", en: "Themes: Classic, Sung Jin-woo, Naruto, Roronoa Zoro and more" } },
    ],
    description: {
      fr: "Quotia rassemble plus de 1 000 citations du monde entier : anime, films, philosophie, littérature, sport, proverbes. Lisez, partagez et publiez les vôtres avec la communauté. L'accueil propose une citation du jour, le fil d'actualité met en avant les publications de la communauté, et l'explorateur classe les citations par émotion : motivation, courage, amour, sagesse, détermination et bien d'autres.",
      en: "Quotia gathers over 1,000 quotes from around the world: anime, films, philosophy, literature, sport, proverbs. Read, share and publish your own with the community. The home screen offers a quote of the day, the feed highlights community posts, and the explorer sorts quotes by emotion: motivation, courage, love, wisdom, determination and many more.",
    },
    features: [
      { fr: "Plus de 1 000 citations : anime, films, philosophie, littérature, sport et proverbes", en: "Over 1,000 quotes: anime, films, philosophy, literature, sport and proverbs" },
      { fr: "Citation du jour sur l'accueil, avec partage et favoris", en: "Quote of the day on the home screen, with sharing and favourites" },
      { fr: "Fil d'actualité avec les onglets Pour toi, Abonnements et Populaires", en: "Feed with For you, Following and Popular tabs" },
      { fr: "Catégories par émotion : motivation, courage, amour, amitié, sagesse, détermination…", en: "Categories by emotion: motivation, courage, love, friendship, wisdom, determination…" },
      { fr: "Filtres Anime & Manga, Films & Séries, Philosophie, Littérature et recherche", en: "Filters for Anime & Manga, Films & Series, Philosophy, Literature and search" },
      { fr: "Quiz et découverte, avec favoris et partage", en: "Quizzes and discovery, with favourites and sharing" },
      { fr: "Thèmes de couleurs, mode clair ou sombre, noir pur (AMOLED) et taille du texte", en: "Colour themes, light or dark mode, pure black (AMOLED) and text size" },
      { fr: "Profil avec abonnés, abonnements et publications", en: "Profile with followers, following and posts" },
    ],
  },
  {
    slug: "litora",
    icon: "/apps/litora.png",
    name: "LITORA",
    category: { fr: "Lecture & publication", en: "Reading & publishing" },
    tagline: { fr: "Read. Write. Connect.", en: "Read. Write. Connect." },
    version: "1.0.0 (1)",
    status: "tbd",
    hue: 185,
    screenshots: [
      { src: "/apps/shots/litora-01-accueil.jpg", alt: { fr: "Accueil : recherche, genres, livre à la une et reprise de lecture", en: "Home: search, genres, featured book and resume reading" } },
      { src: "/apps/shots/litora-02-decouvrir.jpg", alt: { fr: "Découvrir : genres, populaires, nouveautés et bibliothèque libre", en: "Discover: genres, popular, new releases and free library" } },
      { src: "/apps/shots/litora-03-tendances.jpg", alt: { fr: "Tendances littéraires et nouveaux livres", en: "Literary trends and new books" } },
      { src: "/apps/shots/litora-04-profil.jpg", alt: { fr: "Profil : rôles auteur et lecteur, à propos, abonnés et abonnements", en: "Profile: author and reader roles, about, followers and following" } },
      { src: "/apps/shots/litora-05-espace-auteur.jpg", alt: { fr: "Espace auteur et onglets Livres, Publications, Lectures et Collections", en: "Author space and Books, Posts, Reads and Collections tabs" } },
      { src: "/apps/shots/litora-06-a-propos.jpg", alt: { fr: "À propos de LITORA : Read. Write. Connect.", en: "About LITORA: Read. Write. Connect." } },
      { src: "/apps/shots/litora-07-fonctionnalites.jpg", alt: { fr: "Lire, publier, découvrir, échanger, suivre et protéger", en: "Read, publish, discover, interact, track and protect" } },
      { src: "/apps/shots/litora-08-parametres.jpg", alt: { fr: "Paramètres : notifications, aide et informations, compte", en: "Settings: notifications, help and information, account" } },
      { src: "/apps/shots/litora-09-confidentialite.jpg", alt: { fr: "Politique de confidentialité", en: "Privacy policy" } },
      { src: "/apps/shots/litora-10-securite-droits.jpg", alt: { fr: "Sécurité, droits des utilisateurs et protection des mineurs", en: "Security, user rights and protection of minors" } },
      { src: "/apps/shots/litora-11-mayelia.jpg", alt: { fr: "Édité par Mayelia", en: "Published by Mayelia" } },
    ],
    description: {
      fr: "LITORA est une plateforme sociale de lecture et de publication, éditée par Mayelia. Lisez des histoires, publiez vos propres livres chapitre par chapitre et rejoignez une communauté de lecteurs et d'auteurs. L'accueil réunit la recherche, les genres, un livre à la une, la reprise de lecture, les tendances littéraires et les nouveaux livres. Une bibliothèque libre propose des romans, de l'histoire et des documentaires du domaine public, à lire gratuitement. Chaque membre dispose d'un profil de lecteur et d'auteur, avec abonnés, abonnements, collections et un espace auteur pour publier.",
      en: "LITORA is a social reading and publishing platform, published by Mayelia. Read stories, publish your own books chapter by chapter and join a community of readers and authors. The home screen brings together search, genres, a featured book, resume reading, literary trends and new books. A free library offers novels, history and documentaries from the public domain, free to read. Every member has a reader and author profile, with followers, following, collections and an author space to publish.",
    },
    features: [
      { fr: "Lire : lecteur confortable avec taille, police et thème au choix, reprise automatique et lecture hors ligne", en: "Read: comfortable reader with size, font and theme of your choice, automatic resume and offline reading" },
      { fr: "Publier : éditeur soigné, ou import d'un EPUB ou d'un PDF vérifié avant publication, chapitre par chapitre", en: "Publish: polished editor, or import of an EPUB or a checked PDF before publication, chapter by chapter" },
      { fr: "Découvrir : genres (littérature africaine, action, spiritualité, jeunesse, biographie, éducation, histoire, poésie), populaires, nouveautés, tendances et recherche par titre, auteur ou série", en: "Discover: genres (African literature, action, spirituality, youth, biography, education, history, poetry), popular, new releases, trends and search by title, author or series" },
      { fr: "Bibliothèque libre : romans, histoire et documentaires du domaine public, à lire gratuitement", en: "Free library: novels, history and documentaries from the public domain, free to read" },
      { fr: "Échanger : abonnement aux auteurs, commentaires, réactions et messages", en: "Interact: follow authors, comment, react and send messages" },
      { fr: "Suivre : bibliothèque, collections, progression et statistiques de lecture", en: "Track: library, collections, progress and reading statistics" },
      { fr: "Profil : rôles auteur et lecteur, abonnés, abonnements et espace auteur avec onglets Livres, Publications, Lectures et Collections", en: "Profile: author and reader roles, followers, following and an author space with Books, Posts, Reads and Collections tabs" },
      { fr: "Protéger : signalements, blocage, règles de la communauté, conditions de publication et respect des droits d'auteur", en: "Protect: reporting, blocking, community rules, publication terms and respect for authors' rights" },
      { fr: "Protection des mineurs : les contenus signalés 18+ sont masqués lorsque l'année de naissance indiquée correspond à un mineur", en: "Protection of minors: content flagged 18+ is hidden when the stated birth year corresponds to a minor" },
      { fr: "Paramètres : thème, langue, profil privé, comptes bloqués et notifications internes (nouvel abonné, commentaire, réponse, réaction, mention, actualité, récompense)", en: "Settings: theme, language, private profile, blocked accounts and in-app notifications (new follower, comment, reply, reaction, mention, news, reward)" },
    ],
  },
];
