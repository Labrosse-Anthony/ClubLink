// Membres du club fictif. role : "admin", "coach" ou "member".
// groupIds : les groupes où l'administrateur a placé la personne.
export const members = [
  { id: 1, name: "Sophie Martin", role: "admin", groupIds: [] },
  { id: 2, name: "Marc Dupont", role: "coach", groupIds: ["tennis-kids"] },
  {
    id: 3,
    name: "Julien Bernard",
    role: "coach",
    groupIds: ["tennis-u13", "padel-loisirs"],
  },
  { id: 4, name: "Lucas (enfant)", role: "member", groupIds: ["tennis-kids"] },
  { id: 5, name: "Emma (enfant)", role: "member", groupIds: ["tennis-kids"] },
  { id: 6, name: "Hugo (enfant)", role: "member", groupIds: ["tennis-u13"] },
  { id: 7, name: "Camille Roux", role: "member", groupIds: ["padel-loisirs"] },
  { id: 8, name: "Nicolas Petit", role: "member", groupIds: ["padel-loisirs"] },
]