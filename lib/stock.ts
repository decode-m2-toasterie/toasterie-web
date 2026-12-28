import type { Stock } from "@/lib/api";

/** Le seuil se lit sur le disponible à venir du site (MODELE_FIRESTORE.md). */
export function level({ available, minStock, reorderPoint }: Stock) {
  if (!minStock && !reorderPoint) return "Non défini";
  if (available <= minStock) return "Critique";
  return available <= reorderPoint ? "Sous seuil" : "Normal";
}

/** « creme » trouve « Crème », « oeuf » trouve « Œufs ». */
const fold = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replaceAll("œ", "oe");

export function filterStock(
  items: Stock[],
  { search, category, location }: { search: string; category: string; location: string },
) {
  const needle = fold(search.trim());
  return items
    .filter(
      (item) =>
        item.active !== false &&
        (!category || item.category === category) &&
        (!location || item.location === location) &&
        fold(`${item.productName} ${item.productId}`).includes(needle),
    )
    .sort((a, b) => a.productName.localeCompare(b.productName, "fr"));
}
