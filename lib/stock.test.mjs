import assert from "node:assert/strict";
import { test } from "node:test";
import { filterStock, level } from "./stock.ts";

const line = (over) => ({
  productId: "far-065", productName: "Farine T65", category: "farines", location: "reserve-seche",
  available: 100, minStock: 50, reorderPoint: 80, ...over,
});
const none = { search: "", category: "", location: "" };

test("état lu sur le disponible, bornes incluses", () => {
  assert.equal(level(line({})), "Normal");
  assert.equal(level(line({ available: 80 })), "Sous seuil");
  assert.equal(level(line({ available: 50 })), "Critique");
  assert.equal(level(line({ minStock: 0, reorderPoint: 0, available: 0 })), "Non défini");
});

test("recherche sans accents ni ligature, filtres, inactifs masqués, tri", () => {
  const items = [
    line({ productId: "oeu-001", productName: "Œufs", category: "laitiers" }),
    line({ productId: "cre-001", productName: "Crème", category: "laitiers", location: "chambre-froide" }),
    line({ productName: "Ancien", active: false }),
  ];
  const names = (filters) => filterStock(items, { ...none, ...filters }).map((i) => i.productName);
  assert.deepEqual(names({}), ["Crème", "Œufs"]);
  assert.deepEqual(names({ search: " oeuf " }), ["Œufs"]);
  assert.deepEqual(names({ search: "creme" }), ["Crème"]);
  assert.deepEqual(names({ location: "chambre-froide" }), ["Crème"]);
  assert.deepEqual(names({ category: "farines" }), []);
});
