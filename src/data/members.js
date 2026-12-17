// Membres du club fictif (noms inventés).
// role : "admin", "manager", "coach" ou "member".
// title : étiquette facultative affichée à côté du nom.
// groupIds : les groupes où l'administrateur a placé la personne.
export const members = [
  { id: 1, name: "Sophie Martin", role: "admin", title: "Présidente", groupIds: [] },
  { id: 2, name: "Thomas Lefèvre", role: "manager", title: "Community manager", groupIds: [] },
  { id: 3, name: "Claire Moreau", role: "manager", title: "Trésorière", groupIds: [] },
  { id: 4, name: "Marc Dupont", role: "coach", groupIds: ["tennis-kids"] },
  { id: 5, name: "Julien Bernard", role: "coach", groupIds: ["tennis-u13", "padel-loisirs"] },
  { id: 6, name: "Lucas (enfant)", role: "member", groupIds: ["tennis-kids"] },
  { id: 7, name: "Emma (enfant)", role: "member", groupIds: ["tennis-kids"] },
  { id: 8, name: "Hugo (enfant)", role: "member", groupIds: ["tennis-u13"] },
  { id: 9, name: "Camille Roux", role: "member", groupIds: ["padel-loisirs"] },
  { id: 10, name: "Nicolas Petit", role: "member", groupIds: ["padel-loisirs"] },
]