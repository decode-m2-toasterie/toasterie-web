/** Menu : sections de la maquette, avec leurs sous-pages (affichées si la section est active). */
export const NAV: {
  href: string;
  label: string;
  adminOnly?: boolean;
  children?: [href: string, label: string][];
}[] = [
  { href: "/", label: "Dashboard" },
  { href: "/commandes", label: "Commandes", children: [["/commandes/nouvelle", "Création"]] },
  {
    href: "/stock",
    label: "Stock",
    children: [
      ["/stock/mouvements", "Mouvements"],
      ["/stock/inventaire", "Ajustement"],
      ["/stock/seuils", "Seuils & réappro"],
    ],
  },
  { href: "/produits", label: "Produits" },
  { href: "/capteurs", label: "Capteurs", children: [["/capteurs/ajout", "Ajout"]] },
  { href: "/fournisseurs", label: "Fournisseurs", children: [["/fournisseurs/performance", "Performance"]] },
  { href: "/notifications", label: "Notifications" },
  { href: "/depenses", label: "Dépenses" },
  { href: "/previsions", label: "Prévisions" },
  {
    href: "/admin",
    label: "Admin",
    adminOnly: true,
    children: [
      ["/admin/comptes/inviter", "Inviter un membre"],
      ["/admin/capteurs", "Capteurs"],
      ["/admin/referentiels", "Référentiels"],
      ["/admin/audit", "Journal d’audit"],
    ],
  },
];
