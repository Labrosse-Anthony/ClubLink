// Fausses annonces. groupId : null = tout le club, sinon l'id d'un groupe.
export const posts = [
  {
    id: 1,
    title: "Cours Tennis Kids annulé mercredi",
    content:
      "Le court est gelé, le cours de 17 h est annulé. Rattrapage samedi à 10 h.",
    author: "Marc, entraîneur",
    date: "2026-12-16",
    groupId: "tennis-kids",
    important: true,
  },
  {
    id: 2,
    title: "Goûter de Noël des Tennis Kids",
    content:
      "Vendredi après le cours, goûter pour les enfants. Les parents peuvent rester.",
    author: "Marc, entraîneur",
    date: "2026-12-15",
    groupId: "tennis-kids",
    important: false,
  },
  {
    id: 3,
    title: "Tournoi interne de fin d'année",
    content:
      "Les inscriptions sont ouvertes jusqu'à vendredi. Tous les niveaux sont les bienvenus.",
    author: "Sophie, administratrice",
    date: "2026-12-14",
    groupId: null,
    important: false,
  },
  {
    id: 4,
    title: "Entraînement U13 déplacé à jeudi",
    content: "Même heure, même court. Merci de prévenir en cas d'absence.",
    author: "Julien, entraîneur",
    date: "2026-12-13",
    groupId: "tennis-u13",
    important: false,
  },
  {
    id: 5,
    title: "Soirée des bénévoles",
    content:
      "Rendez-vous samedi à 19 h au club-house pour remercier tous les bénévoles.",
    author: "Sophie, administratrice",
    date: "2026-12-12",
    groupId: null,
    important: false,
  },
  {
    id: 6,
    title: "Stage de padel pendant les vacances",
    content:
      "Deux demi-journées d'initiation. Places limitées, inscription auprès de l'entraîneur.",
    author: "Julien, entraîneur",
    date: "2026-12-10",
    groupId: "padel-loisirs",
    important: false,
  },
  {
    id: 7,
    title: "Nouvelle tenue du club",
    content:
      "Les polos aux couleurs du club sont arrivés. Ils sont à retirer à l'accueil.",
    author: "Sophie, administratrice",
    date: "2026-12-08",
    groupId: null,
    important: false,
  },
]