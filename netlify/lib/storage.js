const icons = new Map();

export function saveIcon(icon) {
  icons.set(icon.id, icon);
  return icon;
}
export function getRecentIcons(limit = 20) {
  return Array.from(icons.values())
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, limit);
}
export function getIconsByCategory(category) {
  return Array.from(icons.values())
    .filter((x) => x.category === category)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
export function getIcon(id) {
  return icons.get(id);
}
