export const groups = [
  { id: "tennis-kids", name: "Tennis Kids 3-6 ans", sport: "Tennis" },
  { id: "tennis-u13", name: "Tennis U13", sport: "Tennis" },
  { id: "padel-loisirs", name: "Padel Loisirs", sport: "Padel" },
]

export function getGroupName(groupId) {
  const group = groups.find((item) => item.id === groupId)
  return group ? group.name : "Vie du club"
}