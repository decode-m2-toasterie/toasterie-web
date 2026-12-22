/** Contenu des maquettes Figma « Toasterie ». Données fictives, à remplacer par les vraies. */
export type Action = string[]; // [libellé, lien éventuel]

export type Page = {
  eyebrow: string;
  breadcrumb: string;
  title: string;
  action?: Action;
  secondary?: Action;
  intro?: string;
  status?: string[];
  fields?: string[][];
  stats?: string[][];
  blocks?: string[][];
  table?: { title?: string; columns: string[]; rows: string[][]; rowHref?: string; badge?: boolean };
  pagination?: string[];
  cards?: string[][];
  actions?: Action[];
  history?: string[];
  note?: string;
};

export const dashboard: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Dashboard",
  "title": "Vue globale",
  "action": [
    "Créer une commande",
    "/commandes/nouvelle"
  ],
  "intro": "Aujourd’hui · 25 novembre 2026 · Données synchronisées à 10:42",
  "stats": [
    [
      "Valeur du stock",
      "12 480 €",
      "128 références"
    ],
    [
      "Alertes actives",
      "3",
      "2 stocks sous seuil"
    ],
    [
      "Commandes en cours",
      "3",
      "Dont 1 en retard"
    ],
    [
      "Livraisons du jour",
      "2",
      "1 réception attendue"
    ]
  ],
  "blocks": [
    [
      "Évolution de la valeur du stock",
      "7 derniers jours · Bloc graphique"
    ],
    [
      "Green ops · Pertes déclarées",
      "Gaspillage : 7,1 % ce mois · objectif 4 % (balance poubelle CAP-07) · Bloc graphique"
    ]
  ],
  "cards": [
    [
      "À traiter",
      "Farine T65 : 42 kg / seuil 50 kg (CAP-04) · Proposition CMD-0248 à valider. CMD-0246 : livraison en retard · CAP-01 sonde chambre froide : aucune mesure depuis 09:10"
    ]
  ],
  "actions": [
    [
      "Voir les alertes",
      "/notifications"
    ],
    [
      "Réceptionner une livraison"
    ],
    [
      "Consulter le stock",
      "/stock"
    ]
  ],
  "note": "Employé : suivi et réception · Gérant : validation et dépenses · Admin : configuration technique"
};

export const compte: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Compte",
  "title": "Compte & Réglages",
  "action": [
    "Enregistrer"
  ],
  "intro": "Renseignez les champs obligatoires. Les champs marqués * sont requis.",
  "fields": [
    [
      "Nom complet *",
      "Martin Dupont"
    ],
    [
      "Email *",
      "martin@toasterie.fr"
    ],
    [
      "Rôle attribué",
      "Gérant · Lecture seule",
      "readonly"
    ],
    [
      "Notifications",
      "Push : oui · Email : oui",
      "select"
    ],
    [
      "Accessibilité",
      "Texte : standard · Contraste : élevé",
      "select"
    ],
    [
      "Langue",
      "Français",
      "select"
    ]
  ],
  "blocks": [
    [
      "Préférences personnelles",
      "Le rôle est attribué par l’admin. Les réglages de notification ne modifient pas les seuils du stock."
    ]
  ],
  "actions": [
    [
      "Annuler",
      "/"
    ],
    [
      "Enregistrer"
    ]
  ],
  "note": "Pour vos données personnelles : ouvrir RGPD depuis le menu profil."
};

export const rgpd: Page = {
  "eyebrow": "Tous les rôles",
  "breadcrumb": "Compte / RGPD",
  "title": "RGPD & Mentions légales",
  "cards": [
    [
      "Vos données et vos droits",
      "Profil, accès, mouvements saisis et préférences sont utilisés pour gérer l’atelier. Consultez le détail avant toute demande."
    ],
    [
      "Exporter mes données",
      "Recevoir une copie des informations liées à votre compte.",
      "Demander un export"
    ],
    [
      "Supprimer mes données",
      "Vérifier les obligations de conservation avant suppression.",
      "Demander la suppression"
    ],
    [
      "Conservation et traitement",
      "Finalités, durées de conservation et contact du responsable : informations légales à renseigner avant mise en service."
    ]
  ],
  "actions": [
    [
      "Politique de confidentialité"
    ],
    [
      "Mentions légales"
    ],
    [
      "Contacter le responsable"
    ]
  ],
  "note": "Toute demande sensible présente une confirmation avant envoi."
};

export const commandes: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Commandes",
  "title": "Suivi des commandes",
  "action": [
    "Créer une commande",
    "/commandes/nouvelle"
  ],
  "fields": [
    [
      "Rechercher",
      "N° de commande ou fournisseur",
      "search"
    ],
    [
      "Statut",
      "Tous les statuts",
      "select"
    ],
    [
      "Période",
      "Ce mois-ci",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Commande",
      "Fournisseur",
      "Livraison",
      "Montant HT",
      "Statut"
    ],
    "rows": [
      [
        "CMD-0248",
        "Moulin de la Brie",
        "25 nov.",
        "486,00 €",
        "À valider"
      ],
      [
        "CMD-0247",
        "Laiterie du Vexin",
        "25 nov.",
        "222,40 €",
        "Expédiée"
      ],
      [
        "CMD-0246",
        "Moulin de la Brie",
        "24 nov.",
        "315,00 €",
        "En retard"
      ],
      [
        "CMD-0245",
        "Centrale Éco-Emballages",
        "23 nov.",
        "188,00 €",
        "Reçue"
      ],
      [
        "CMD-0244",
        "Laiterie du Vexin",
        "22 nov.",
        "156,00 €",
        "Reçue"
      ],
      [
        "CMD-0243",
        "Moulin de la Brie",
        "21 nov.",
        "420,00 €",
        "Reçue"
      ]
    ],
    "rowHref": "/commandes/detail"
  },
  "pagination": [
    "1–6 sur 24 résultats",
    "1 / 4"
  ],
  "note": "Annulation possible avant expédition. Les propositions nécessitent la validation du gérant."
};

export const commandeNouvelle: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Commandes / Suivi / Proposition CMD-0248",
  "title": "Création et validation",
  "action": [
    "Enregistrer le brouillon"
  ],
  "intro": "Proposition générée après alerte · Vérifiez les quantités avant validation.",
  "fields": [
    [
      "Fournisseur *",
      "Moulin de la Brie",
      "select"
    ],
    [
      "Date de livraison *",
      "25 / 11 / 2026"
    ],
    [
      "Destination *",
      "Atelier Paris",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Article",
      "Stock / seuil",
      "Quantité modifiable",
      "Total HT"
    ],
    "rows": [
      [
        "Farine T65",
        "42 / 50 kg",
        "300 kg",
        "360,00 €"
      ],
      [
        "Farine de seigle",
        "20 / 50 kg",
        "100 kg",
        "126,00 €"
      ]
    ],
    "title": "Panier proposé · Total HT : 486,00 €",
    "badge": false
  },
  "cards": [
    [
      "Contrôles avant envoi",
      "Un fournisseur par commande. Après validation, un QR sera associé à la livraison. Annulation possible avant expédition."
    ]
  ],
  "actions": [
    [
      "Ajouter un article"
    ],
    [
      "Modifier les quantités"
    ],
    [
      "Annuler",
      "/commandes"
    ],
    [
      "Refuser la proposition"
    ],
    [
      "Accepter et envoyer · 486,00 €"
    ]
  ],
  "note": "Proposition créée à 10:42 · Décision et modifications conservées dans l’historique."
};

export const commandeDetail: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Commandes / Suivi / CMD-0248",
  "title": "Commande CMD-0248",
  "action": [
    "Accepter la commande"
  ],
  "status": [
    "À valider",
    "Proposition issue des seuils · Fournisseur : Moulin de la Brie"
  ],
  "stats": [
    [
      "Fournisseur",
      "Moulin de la Brie"
    ],
    [
      "Livraison prévue",
      "25 novembre 2026"
    ],
    [
      "Total HT",
      "486,00 €"
    ]
  ],
  "blocks": [
    [
      "Bon de commande / QR de réception",
      "Aperçu du document · QR associé à la livraison après validation"
    ]
  ],
  "table": {
    "columns": [
      "Article",
      "Référence",
      "Quantité",
      "Prix unitaire",
      "État"
    ],
    "rows": [
      [
        "Farine T65",
        "FAR-065",
        "300 kg",
        "1,20 €",
        "Attendu"
      ],
      [
        "Farine de seigle",
        "SEI-001",
        "100 kg",
        "1,26 €",
        "Attendu"
      ]
    ],
    "title": "Articles commandés"
  },
  "history": [
    "25 nov. · 10:42 — Proposition générée après alerte de seuil",
    "25 nov. · 10:42 — En attente de validation du gérant · Annulable avant expédition"
  ],
  "secondary": [
    "Annuler la commande"
  ]
};

export const stock: Page = {
  "eyebrow": "Employé · Atelier Paris",
  "breadcrumb": "Toasterie / Stock",
  "title": "Stock en temps réel",
  "action": [
    "Ajuster le stock",
    "/stock/inventaire"
  ],
  "fields": [
    [
      "Rechercher",
      "Nom ou référence produit",
      "search"
    ],
    [
      "Catégorie",
      "Toutes les catégories",
      "select"
    ],
    [
      "Emplacement",
      "Tous les emplacements",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Produit",
      "Emplacement",
      "Disponible",
      "Seuil mini",
      "État"
    ],
    "rows": [
      [
        "Farine T65",
        "Réserve sèche",
        "42 kg",
        "50 kg",
        "Sous seuil"
      ],
      [
        "Beurre doux",
        "Chambre froide",
        "18 kg",
        "10 kg",
        "Normal"
      ],
      [
        "Lait entier",
        "Chambre froide",
        "64 L",
        "30 L",
        "Normal"
      ],
      [
        "Farine de seigle",
        "Réserve sèche",
        "20 kg",
        "50 kg",
        "Sous seuil"
      ],
      [
        "Miel de fleurs",
        "Réserve sèche",
        "24 kg",
        "10 kg",
        "Normal"
      ],
      [
        "Sachets kraft",
        "Réserve sèche",
        "800 unités",
        "200 unités",
        "Normal"
      ]
    ]
  },
  "pagination": [
    "1–6 sur 6 résultats",
    "1 / 1"
  ],
  "note": "Employé : consulter et déclarer un mouvement. Mesures capteurs et équipe synchronisées · 10:42."
};

export const mouvements: Page = {
  "eyebrow": "Admin · Atelier Paris",
  "breadcrumb": "Toasterie / Stock",
  "title": "Historique des mouvements",
  "action": [
    "Exporter l’historique"
  ],
  "fields": [
    [
      "Rechercher",
      "Produit ou référence",
      "search"
    ],
    [
      "Type",
      "Tous les mouvements",
      "select"
    ],
    [
      "Période",
      "Aujourd’hui",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Horodatage",
      "Produit",
      "Mouvement",
      "Auteur / source",
      "État"
    ],
    "rows": [
      [
        "25 nov. · 10:42",
        "Farine T65",
        "−8 kg · sortie",
        "CAP-04",
        "Synchronisé"
      ],
      [
        "25 nov. · 10:30",
        "Beurre doux",
        "+10 kg · réception",
        "Léa · mobile",
        "Synchronisé"
      ],
      [
        "25 nov. · 10:15",
        "Farine T65",
        "−2 kg · perte",
        "Léa · atelier",
        "Synchronisé"
      ],
      [
        "25 nov. · 10:00",
        "Lait entier",
        "−4 L · sortie",
        "Léa · mobile",
        "Synchronisé"
      ],
      [
        "25 nov. · 09:45",
        "Miel de fleurs",
        "+12 kg · réception",
        "Paul · mobile",
        "Synchronisé"
      ],
      [
        "25 nov. · 09:30",
        "Comté",
        "−1 kg · sortie",
        "CAP-05",
        "Synchronisé"
      ]
    ]
  },
  "pagination": [
    "1–6 sur 6 résultats",
    "1 / 1"
  ],
  "note": "Chaque correction conserve son motif, son auteur et son horodatage."
};

export const inventaire: Page = {
  "eyebrow": "Employé · Atelier Paris",
  "breadcrumb": "Stock / Suivi / Ajustement",
  "title": "Ajustement du stock",
  "action": [
    "Enregistrer"
  ],
  "intro": "Renseignez les champs obligatoires. Les champs marqués * sont requis.",
  "fields": [
    [
      "Produit *",
      "Farine T65",
      "select"
    ],
    [
      "Emplacement *",
      "Réserve sèche",
      "select"
    ],
    [
      "Stock mesuré",
      "42 kg · Lecture seule",
      "readonly"
    ],
    [
      "Nouveau stock *",
      "40 kg"
    ],
    [
      "Motif obligatoire *",
      "Perte / Casse",
      "select"
    ],
    [
      "Commentaire *",
      "Sac endommagé · 2 kg perdus"
    ]
  ],
  "blocks": [
    [
      "Correction de −2 kg",
      "Un motif est requis. Le mouvement conserve l’auteur, la date et la valeur avant correction."
    ]
  ],
  "actions": [
    [
      "Annuler",
      "/stock"
    ],
    [
      "Enregistrer"
    ]
  ],
  "note": "Au retour du réseau : vérifier les modifications concurrentes avant synchronisation."
};

export const seuils: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Stock / Paramètres / Seuils",
  "title": "Seuils et réapprovisionnement",
  "action": [
    "Enregistrer"
  ],
  "intro": "Renseignez les champs obligatoires. Les champs marqués * sont requis.",
  "fields": [
    [
      "Produit *",
      "Farine T65",
      "select"
    ],
    [
      "Catégorie",
      "Farines",
      "select"
    ],
    [
      "Seuil minimum *",
      "50 kg"
    ],
    [
      "Stock cible *",
      "350 kg"
    ],
    [
      "Délai de sécurité *",
      "1 jour"
    ],
    [
      "Validation des propositions",
      "Gérant du site",
      "select"
    ]
  ],
  "blocks": [
    [
      "Aperçu de la règle",
      "Si le stock passe sous 50 kg : notifier le gérant et préparer une proposition. Aucune commande automatique."
    ]
  ],
  "actions": [
    [
      "Annuler",
      "/stock"
    ],
    [
      "Enregistrer"
    ]
  ],
  "note": "Le stock cible doit être supérieur au seuil minimum. Application à l’atelier Paris."
};

export const produits: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Produits",
  "title": "Catalogue produits",
  "action": [
    "Synchroniser le catalogue"
  ],
  "fields": [
    [
      "Rechercher",
      "Nom ou référence",
      "search"
    ],
    [
      "Catégorie",
      "Matières premières",
      "select"
    ],
    [
      "Statut",
      "Actifs et inactifs",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Produit",
      "Fournisseur",
      "Tarif HT",
      "Unité",
      "Statut"
    ],
    "rows": [
      [
        "Farine T65 · FAR-065",
        "Moulin de la Brie",
        "1,20 €",
        "kg",
        "Actif"
      ],
      [
        "Beurre doux · BEU-001",
        "Laiterie du Vexin",
        "8,40 €",
        "kg",
        "Actif"
      ],
      [
        "Lait entier · LAI-001",
        "Laiterie du Vexin",
        "1,10 €",
        "L",
        "Actif"
      ],
      [
        "Farine de seigle · SEI-001",
        "Moulin de la Brie",
        "1,26 €",
        "kg",
        "Actif"
      ],
      [
        "Miel de fleurs · MIE-001",
        "Épicerie du Terroir",
        "11,00 €",
        "kg",
        "Actif"
      ],
      [
        "Sachets · SAC-002",
        "Centrale Éco-Emballages",
        "0,12 €",
        "unité",
        "Inactif"
      ]
    ],
    "rowHref": "/produits/detail"
  },
  "pagination": [
    "1–6 sur 6 résultats",
    "1 / 1"
  ],
  "note": "Référentiel fournisseurs et tarifs négociés · Dernière synchronisation Supabase à 10:40."
};

export const produitDetail: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Produits / Catalogue / FAR-065",
  "title": "Farine de blé T65",
  "action": [
    "Consulter le stock",
    "/stock"
  ],
  "status": [
    "Actif",
    "Matière première · Référence FAR-065 · Unité : kg"
  ],
  "stats": [
    [
      "Tarif négocié HT",
      "1,20 € / kg"
    ],
    [
      "Fournisseur",
      "Moulin de la Brie"
    ],
    [
      "Stock / seuil mini",
      "42 kg / 50 kg"
    ]
  ],
  "blocks": [
    [
      "Fiche technique / document",
      "Emplacement : Réserve sèche · Capteur associé : CAP-04"
    ]
  ],
  "table": {
    "columns": [
      "Donnée",
      "Valeur",
      "Origine",
      "Mise à jour",
      "État"
    ],
    "rows": [
      [
        "Conditionnement",
        "Sac de 25 kg",
        "Fournisseur",
        "25 nov.",
        "À jour"
      ],
      [
        "Délai moyen",
        "2,4 jours",
        "Livraisons reçues",
        "25 nov.",
        "À jour"
      ]
    ],
    "title": "Conditionnement et approvisionnement"
  },
  "history": [
    "25 nov. · 10:40 — Tarif synchronisé depuis Supabase",
    "24 nov. · 16:00 — Fiche technique mise à jour"
  ]
};

export const capteurs: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Capteurs",
  "title": "Suivi des capteurs",
  "action": [
    "Ajouter un capteur",
    "/capteurs/ajout"
  ],
  "fields": [
    [
      "Rechercher",
      "Nom ou identifiant",
      "search"
    ],
    [
      "État",
      "Tous les états",
      "select"
    ],
    [
      "Emplacement",
      "Atelier Paris",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Capteur",
      "Zone / suivi",
      "Dernière mesure",
      "Batterie",
      "État"
    ],
    "rows": [
      [
        "CAP-04 · Balance farine",
        "Bac de farine",
        "42 kg · 10:42",
        "84 %",
        "Connecté"
      ],
      [
        "CAP-02 · Sonde T° frigo",
        "Frigo comptoir",
        "3,6 °C · 10:42",
        "72 %",
        "Connecté"
      ],
      [
        "CAP-05 · Balance fromages",
        "Bac de fromages",
        "6 kg · 10:40",
        "16 %",
        "Batterie faible"
      ],
      [
        "CAP-06 · Balance légumes",
        "Étagère légumes",
        "28 kg · 10:40",
        "91 %",
        "Connecté"
      ],
      [
        "CAP-01 · Sonde T° froid",
        "Chambre froide",
        "3,2 °C · 08:55",
        "12 %",
        "Hors ligne"
      ],
      [
        "CAP-09 · Lecteur RFID",
        "Quai de réception",
        "Aucune lecture",
        "66 %",
        "À vérifier"
      ]
    ],
    "rowHref": "/capteurs/detail"
  },
  "pagination": [
    "1–6 sur 10 capteurs",
    "1 / 2"
  ],
  "note": "Les valeurs aberrantes sont isolées. Ouvrir un capteur pour consulter les mesures filtrées."
};

export const capteurAjout: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Capteurs / Suivi / Ajout",
  "title": "Ajouter un capteur",
  "action": [
    "Enregistrer"
  ],
  "intro": "Renseignez les champs obligatoires. Les champs marqués * sont requis.",
  "fields": [
    [
      "Nom *",
      "Balance beurre"
    ],
    [
      "Identifiant *",
      "CAP-11"
    ],
    [
      "Produit associé *",
      "Beurre doux",
      "select"
    ],
    [
      "Emplacement *",
      "Chambre froide",
      "select"
    ],
    [
      "Unité *",
      "kg",
      "select"
    ],
    [
      "Fréquence *",
      "Toutes les 5 min",
      "select"
    ]
  ],
  "blocks": [
    [
      "Vérifier l’association",
      "Un capteur doit être associé à un produit et un emplacement. Un test de mesure précède son activation."
    ]
  ],
  "actions": [
    [
      "Annuler",
      "/capteurs"
    ],
    [
      "Enregistrer"
    ]
  ],
  "note": "Identifiant unique requis · Plage attendue : 0 à 50 kg."
};

export const capteurDetail: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Capteurs / Suivi / CAP-04",
  "title": "CAP-04 · Balance farine",
  "action": [
    "Configurer le capteur"
  ],
  "status": [
    "Connecté",
    "Farine T65 · Réserve sèche · Dernière communication : 10:42"
  ],
  "stats": [
    [
      "Dernière mesure",
      "42 kg"
    ],
    [
      "Batterie",
      "84 %"
    ],
    [
      "Fréquence",
      "Toutes les 5 min"
    ]
  ],
  "blocks": [
    [
      "Courbe des mesures · 12 mois simulés",
      "Jeu simulé : 12 mois · 1 million d’événements · Mesures aberrantes et manquantes isolées"
    ]
  ],
  "table": {
    "columns": [
      "Horodatage",
      "Mesure brute",
      "Mesure retenue",
      "Contrôle",
      "État"
    ],
    "rows": [
      [
        "25 nov. · 10:42",
        "42 kg",
        "42 kg",
        "Plage valide",
        "Retenue"
      ],
      [
        "25 nov. · 10:37",
        "−6 kg",
        "Non retenue",
        "Valeur aberrante",
        "Isolée"
      ]
    ],
    "title": "Qualité des dernières mesures"
  },
  "history": [
    "25 nov. · 10:37 — Valeur aberrante exclue du calcul de stock",
    "24 nov. · 14:20 — Période sans mesure signalée · Calibration le 20 nov."
  ]
};

export const fournisseurs: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Fournisseurs",
  "title": "Fournisseurs",
  "action": [
    "Synchroniser la liste"
  ],
  "fields": [
    [
      "Rechercher",
      "Nom du fournisseur",
      "search"
    ],
    [
      "Catégorie",
      "Toutes les catégories",
      "select"
    ],
    [
      "Statut",
      "Tous les statuts",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Fournisseur",
      "Contact",
      "Délai moyen",
      "Fiabilité",
      "Statut"
    ],
    "rows": [
      [
        "Moulin de la Brie",
        "Luc Morel",
        "2,4 jours",
        "92 %",
        "Actif"
      ],
      [
        "Laiterie du Vexin",
        "Emma Martin",
        "1,8 jour",
        "96 %",
        "Actif"
      ],
      [
        "Centrale Éco-Emballages",
        "Sami Bernard",
        "4,1 jours",
        "88 %",
        "Actif"
      ],
      [
        "Fromagerie des Deux Vallées",
        "Nina Petit",
        "2,2 jours",
        "94 %",
        "Actif"
      ],
      [
        "Jardins de la Marne",
        "Hugo Simon",
        "1,2 jour",
        "90 %",
        "Actif"
      ],
      [
        "Salaisons du Perche",
        "Inès Robert",
        "2,6 jours",
        "85 %",
        "Actif"
      ]
    ],
    "rowHref": "/fournisseurs/detail"
  },
  "pagination": [
    "1–6 sur 8 fournisseurs",
    "1 / 2"
  ],
  "note": "Délais et fiabilité calculés sur les livraisons reçues. Accéder au détail pour les commentaires."
};

export const performance: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Fournisseurs / Délai moyen et performance",
  "title": "Performance fournisseurs",
  "action": [
    "Exporter le bilan"
  ],
  "status": [
    "Période clôturée",
    "Période : octobre 2026 · Comparaison sur les livraisons reçues"
  ],
  "stats": [
    [
      "Délai moyen global",
      "2,1 jours"
    ],
    [
      "Livraisons à l’heure",
      "94 %"
    ],
    [
      "Échantillon",
      "48 livraisons"
    ]
  ],
  "blocks": [
    [
      "Comparatif des délais / fournisseur",
      "Bloc graphique · Délai réel comparé au délai annoncé · Octobre 2026"
    ]
  ],
  "table": {
    "columns": [
      "Fournisseur",
      "Délai moyen",
      "À l’heure",
      "Livraisons",
      "État"
    ],
    "rows": [
      [
        "Moulin de la Brie",
        "2,4 jours",
        "92 %",
        "24",
        "Suivi"
      ],
      [
        "Laiterie du Vexin",
        "1,8 jour",
        "96 %",
        "24",
        "Suivi"
      ]
    ],
    "title": "Indicateurs par fournisseur"
  },
  "history": [
    "1 nov. · 08:00 — Bilan mensuel calculé sur les réceptions validées",
    "Les livraisons non reçues restent exclues du calcul du délai réel."
  ]
};

export const fournisseurDetail: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Fournisseurs / Suivi / Moulin de la Brie",
  "title": "Moulin de la Brie",
  "action": [
    "Créer une commande",
    "/commandes/nouvelle"
  ],
  "status": [
    "Actif",
    "Luc Morel · contact@moulindelabrie.fr · 03 20 00 00 00"
  ],
  "stats": [
    [
      "Délai moyen",
      "2,4 jours"
    ],
    [
      "Fiabilité",
      "92 %"
    ],
    [
      "Catalogue négocié",
      "18 articles"
    ]
  ],
  "blocks": [
    [
      "Catalogue négocié / aperçu",
      "Farine T65 : 1,20 € / kg · Farine de seigle : 1,26 € / kg · Source : Supabase"
    ]
  ],
  "table": {
    "columns": [
      "Commande",
      "Réception",
      "Délai réel",
      "Commentaire",
      "Score"
    ],
    "rows": [
      [
        "CMD-0243",
        "21 novembre",
        "2 jours",
        "Conforme",
        "5 / 5"
      ],
      [
        "CMD-0242",
        "18 novembre",
        "3 jours",
        "Un jour de retard",
        "3 / 5"
      ]
    ],
    "title": "Historique et score des livraisons"
  },
  "history": [
    "21 nov. · Léa — Livraison complète, emballages intacts",
    "18 nov. · Martin — Retard signalé ; fournisseur contacté"
  ]
};

export const notifications: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Notifications",
  "title": "Centre d’alertes",
  "action": [
    "Tout marquer comme lu"
  ],
  "fields": [
    [
      "Rechercher",
      "Rechercher une alerte",
      "search"
    ],
    [
      "Type",
      "Tous les types",
      "select"
    ],
    [
      "Lecture",
      "Tous les statuts de lecture",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Alerte",
      "Élément",
      "Détection",
      "Responsable",
      "Statut"
    ],
    "rows": [
      [
        "Stock sous le seuil",
        "Farine T65",
        "10:42",
        "Martin",
        "À traiter"
      ],
      [
        "Retard de livraison",
        "CMD-0246",
        "09:30",
        "Martin",
        "À traiter"
      ],
      [
        "Capteur déconnecté",
        "CAP-01",
        "09:10",
        "Gérant · Admin",
        "À traiter"
      ],
      [
        "Stock sous le seuil",
        "Farine de seigle",
        "08:45",
        "Martin",
        "Lue"
      ],
      [
        "Batterie faible",
        "CAP-05",
        "08:00",
        "Admin",
        "Lue"
      ],
      [
        "Capteur reconnecté",
        "CAP-02",
        "07:40",
        "Gérant · Admin",
        "Lue"
      ]
    ],
    "rowHref": "/notifications/detail"
  },
  "actions": [
    [
      "Exemple : retard de livraison",
      "/notifications/detail/retard"
    ],
    [
      "Exemple : capteur déconnecté",
      "/notifications/detail/capteur-deconnecte"
    ],
    [
      "Exemple : capteur reconnecté",
      "/notifications/detail/capteur-reconnecte"
    ]
  ],
  "pagination": [
    "1–6 sur 6 résultats",
    "1 / 1"
  ],
  "note": "3 alertes à traiter · Les préférences push et email se règlent dans le compte."
};

export const alerteSeuil: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Notifications / Centre d’alertes / Farine T65",
  "title": "Stock sous le seuil",
  "action": [
    "Voir la proposition",
    "/commandes/nouvelle"
  ],
  "status": [
    "À traiter",
    "Farine T65 · Alerte détectée le 25 novembre à 10:42"
  ],
  "stats": [
    [
      "Stock disponible",
      "42 kg"
    ],
    [
      "Seuil minimum",
      "50 kg"
    ],
    [
      "Réappro proposé",
      "300 kg"
    ]
  ],
  "blocks": [
    [
      "Évolution du stock / seuil minimum",
      "Bloc graphique · Données du capteur CAP-04 · Réserve sèche"
    ]
  ],
  "table": {
    "columns": [
      "Élément",
      "Référence",
      "Quantité",
      "Responsable",
      "Statut"
    ],
    "rows": [
      [
        "Proposition de commande",
        "CMD-0248",
        "300 kg",
        "Martin",
        "À valider"
      ],
      [
        "Dernière mesure",
        "CAP-04",
        "42 kg",
        "Capteur",
        "Reçue"
      ]
    ],
    "title": "Actions associées"
  },
  "history": [
    "25 nov. · 10:42 — Seuil de 50 kg franchi · Notification push et email",
    "25 nov. · 10:42 — Proposition CMD-0248 à vérifier par le gérant"
  ]
};

export const alerteRetard: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Notifications / Centre d’alertes / CMD-0246",
  "title": "Retard de livraison",
  "action": [
    "Contacter le fournisseur"
  ],
  "status": [
    "À traiter",
    "CMD-0246 · Moulin de la Brie · Retard détecté le 25 novembre à 09:30"
  ],
  "stats": [
    [
      "Livraison prévue",
      "24 nov."
    ],
    [
      "Retard constaté",
      "+1 jour"
    ],
    [
      "Montant HT",
      "315,00 €"
    ]
  ],
  "blocks": [
    [
      "Chronologie de la commande",
      "Bloc chronologie · Commande, expédition, retard, relances"
    ]
  ],
  "table": {
    "columns": [
      "Élément",
      "Référence",
      "Quantité",
      "Responsable",
      "Statut"
    ],
    "rows": [
      [
        "Contact fournisseur",
        "CMD-0246",
        "315,00 €",
        "Martin",
        "À faire"
      ],
      [
        "Réception attendue",
        "CMD-0246",
        "315,00 €",
        "Employé",
        "En attente"
      ]
    ],
    "title": "Actions associées"
  },
  "history": [
    "25 nov. · 09:30 — Retard détecté (livraison prévue le 24 nov.) · Notification envoyée au gérant"
  ]
};

export const alerteDeconnecte: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Notifications / Centre d’alertes / CAP-01",
  "title": "Capteur déconnecté",
  "action": [
    "Voir le capteur",
    "/capteurs/detail"
  ],
  "status": [
    "À traiter",
    "CAP-01 · Détecté le 25 novembre à 09:10"
  ],
  "stats": [
    [
      "Dernière mesure",
      "08:55"
    ],
    [
      "Batterie",
      "12 %"
    ],
    [
      "Produits exposés",
      "Produits frais"
    ]
  ],
  "blocks": [
    [
      "Dernières mesures avant la coupure",
      "Bloc graphique · Données du capteur CAP-01 · Sonde T° chambre froide"
    ]
  ],
  "table": {
    "columns": [
      "Élément",
      "Référence",
      "Quantité",
      "Responsable",
      "Statut"
    ],
    "rows": [
      [
        "Vérifier le capteur",
        "CAP-01",
        "—",
        "Admin",
        "À faire"
      ],
      [
        "Dernière mesure",
        "CAP-01",
        "3,2 °C",
        "Capteur",
        "Reçue"
      ]
    ],
    "title": "Actions associées"
  },
  "history": [
    "25 nov. · 09:10 — Aucune mesure reçue depuis 15 min · Notification envoyée au gérant et à l’admin"
  ]
};

export const alerteReconnecte: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Notifications / Centre d’alertes / CAP-02",
  "title": "Capteur reconnecté",
  "action": [
    "Voir le capteur",
    "/capteurs/detail"
  ],
  "status": [
    "Résolue",
    "CAP-02 · Reconnecté le 25 novembre à 07:40"
  ],
  "stats": [
    [
      "Dernière mesure",
      "07:40"
    ],
    [
      "Durée de la coupure",
      "2 h 10"
    ],
    [
      "Mesures à vérifier",
      "0"
    ]
  ],
  "blocks": [
    [
      "Mesures après la reconnexion",
      "Bloc graphique · Données du capteur CAP-02 · Sonde T° frigo comptoir"
    ]
  ],
  "table": {
    "columns": [
      "Élément",
      "Référence",
      "Quantité",
      "Responsable",
      "Statut"
    ],
    "rows": [
      [
        "Contrôle des mesures",
        "CAP-02",
        "0 à vérifier",
        "Admin",
        "Terminé"
      ],
      [
        "Dernière mesure",
        "CAP-02",
        "3,6 °C",
        "Capteur",
        "Reçue"
      ]
    ],
    "title": "Actions associées"
  },
  "history": [
    "25 nov. · 07:40 — Communication rétablie · Mesures manquantes rattrapées"
  ]
};

export const depenses: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Dépenses",
  "title": "Dépenses par période",
  "action": [
    "Exporter les dépenses"
  ],
  "status": [
    "Données à jour",
    "Vue : Mensuelle · Novembre 2026 · Atelier Paris"
  ],
  "stats": [
    [
      "Total engagé HT",
      "21 600,00 €"
    ],
    [
      "Déjà réceptionné HT",
      "18 900,00 €"
    ],
    [
      "Écart mois précédent",
      "+4,2 %"
    ]
  ],
  "blocks": [
    [
      "Dépenses / hebdo · mensuel · annuel",
      "Bloc graphique · Répartition par fournisseur et catégorie · Montants HT · Budget mensuel : 24 000 €"
    ]
  ],
  "table": {
    "columns": [
      "Catégorie",
      "Fournisseur",
      "Commandes",
      "Total HT",
      "Part"
    ],
    "rows": [
      [
        "Laitiers, fromages, œufs",
        "Laiterie · Fromagerie · Ferme",
        "18",
        "6 660,00 €",
        "31 %"
      ],
      [
        "Charcuterie et volaille",
        "Salaisons du Perche",
        "8",
        "4 950,00 €",
        "23 %"
      ]
    ],
    "title": "2 premiers postes du mois"
  },
  "history": [
    "25 nov. · 10:42 — Montants actualisés à partir des commandes validées",
    "Les propositions non validées ne sont pas incluses dans les dépenses engagées."
  ]
};

export const previsions: Page = {
  "eyebrow": "Gérant · Atelier Paris",
  "breadcrumb": "Toasterie / Prévisions",
  "title": "Demande et réapprovisionnement",
  "action": [
    "Créer une proposition",
    "/commandes/nouvelle"
  ],
  "status": [
    "Estimation",
    "Produit : Farine T65 · Horizon : 14 jours · Atelier Paris"
  ],
  "stats": [
    [
      "Besoin estimé",
      "280 kg"
    ],
    [
      "Stock disponible",
      "42 kg"
    ],
    [
      "Point de commande",
      "50 kg"
    ]
  ],
  "blocks": [
    [
      "Prévision / historique réel · 12 mois",
      "Bloc graphique · Demande prévue et historique · Zone d’incertitude"
    ]
  ],
  "table": {
    "columns": [
      "Produit",
      "Besoin estimé",
      "Quantité proposée",
      "Délai fournisseur",
      "État"
    ],
    "rows": [
      [
        "Farine T65",
        "280 kg",
        "300 kg",
        "2,4 jours",
        "À vérifier"
      ],
      [
        "Farine de seigle",
        "90 kg",
        "100 kg",
        "2,4 jours",
        "À vérifier"
      ]
    ],
    "title": "Recommandations à valider"
  },
  "history": [
    "25 nov. · 06:00 — Estimation recalculée sur l’historique disponible",
    "Les recommandations restent indicatives ; validation du gérant avant commande."
  ]
};

export const inviter: Page = {
  "eyebrow": "Admin · Atelier Paris",
  "breadcrumb": "Admin / Comptes et rôles / Inviter",
  "title": "Inviter un membre",
  "action": [
    "Envoyer l’invitation"
  ],
  "intro": "Renseignez les champs obligatoires. Les champs marqués * sont requis.",
  "fields": [
    [
      "Nom complet *",
      "Camille Roux"
    ],
    [
      "Adresse email *",
      "camille@toasterie.fr"
    ],
    [
      "Rôle *",
      "Employé",
      "select"
    ],
    [
      "Site *",
      "Atelier Paris",
      "select"
    ],
    [
      "Validité de l’invitation",
      "7 jours"
    ],
    [
      "Droits spécifiques",
      "Aucun",
      "select"
    ]
  ],
  "blocks": [
    [
      "Aperçu des droits",
      "Rôle Employé : consulte et modifie le stock, scanne les livraisons. Pas d’accès aux commandes, aux dépenses ni à l’administration."
    ]
  ],
  "actions": [
    [
      "Annuler",
      "/admin"
    ],
    [
      "Envoyer l’invitation"
    ]
  ],
  "note": "Un email d’invitation est envoyé. Le compte reste « en attente » jusqu’à la première connexion."
};

export const adminCapteurs: Page = {
  "eyebrow": "Admin · Atelier Paris",
  "breadcrumb": "Toasterie / Admin",
  "title": "Gestion des capteurs",
  "action": [
    "Associer un capteur",
    "/capteurs/ajout"
  ],
  "fields": [
    [
      "Rechercher",
      "Identifiant du capteur",
      "search"
    ],
    [
      "Site",
      "Atelier Paris",
      "select"
    ],
    [
      "État",
      "Tous les états",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Identifiant",
      "Affectation",
      "Site",
      "Fréquence",
      "Statut"
    ],
    "rows": [
      [
        "CAP-04",
        "Bac de farine",
        "Paris",
        "5 min",
        "Actif"
      ],
      [
        "CAP-02",
        "Frigo comptoir",
        "Paris",
        "1 min",
        "Actif"
      ],
      [
        "CAP-05",
        "Bac de fromages",
        "Paris",
        "5 min",
        "Actif"
      ],
      [
        "CAP-06",
        "Étagère légumes",
        "Paris",
        "5 min",
        "Actif"
      ],
      [
        "CAP-01",
        "Chambre froide",
        "Paris",
        "1 min",
        "Hors ligne"
      ],
      [
        "CAP-09",
        "Quai de réception",
        "Paris",
        "À la lecture",
        "À vérifier"
      ]
    ]
  },
  "pagination": [
    "1–6 sur 10 capteurs",
    "1 / 2"
  ],
  "note": "Associer, désactiver et réaffecter les capteurs. Les suppressions et accès sont journalisés."
};

export const referentiels: Page = {
  "eyebrow": "Admin · Atelier Paris",
  "breadcrumb": "Toasterie / Admin",
  "title": "Référentiels",
  "action": [
    "Lancer la synchronisation"
  ],
  "fields": [
    [
      "Rechercher",
      "Rechercher une source",
      "search"
    ],
    [
      "Source",
      "Toutes les sources",
      "select"
    ],
    [
      "État",
      "Tous les états",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Référentiel",
      "Source",
      "Mise à jour",
      "Éléments",
      "État"
    ],
    "rows": [
      [
        "Articles",
        "Supabase",
        "10:40",
        "128",
        "À jour"
      ],
      [
        "Fournisseurs",
        "Supabase",
        "10:40",
        "8",
        "À jour"
      ],
      [
        "Tarifs négociés",
        "Supabase",
        "10:40",
        "312",
        "À jour"
      ],
      [
        "Catégories",
        "Toasterie",
        "Hier · 16:00",
        "12",
        "À jour"
      ],
      [
        "Unités de mesure",
        "Toasterie",
        "22 nov.",
        "5",
        "À jour"
      ],
      [
        "Emplacements",
        "Toasterie",
        "22 nov.",
        "8",
        "À jour"
      ]
    ]
  },
  "pagination": [
    "1–6 sur 6 résultats",
    "1 / 1"
  ],
  "note": "Les modifications de catégories, unités et emplacements sont réservées à l’admin."
};

export const audit: Page = {
  "eyebrow": "Admin · Atelier Paris",
  "breadcrumb": "Toasterie / Admin",
  "title": "Journal d’audit",
  "action": [
    "Exporter le journal"
  ],
  "fields": [
    [
      "Rechercher",
      "Action, auteur ou référence",
      "search"
    ],
    [
      "Type",
      "API, accès et synchronisation",
      "select"
    ],
    [
      "Période",
      "Aujourd’hui",
      "select"
    ]
  ],
  "table": {
    "columns": [
      "Horodatage",
      "Événement",
      "Origine",
      "Auteur",
      "État"
    ],
    "rows": [
      [
        "25 nov. · 10:42",
        "Stock synchronisé",
        "Webhook",
        "CAP-04",
        "OK"
      ],
      [
        "25 nov. · 10:40",
        "Catalogue importé",
        "Supabase",
        "Système",
        "OK"
      ],
      [
        "25 nov. · 10:32",
        "Rôle modifié",
        "Administration",
        "Sarah",
        "OK"
      ],
      [
        "25 nov. · 10:15",
        "Connexion refusée",
        "Authentification",
        "Compte inconnu",
        "Erreur"
      ],
      [
        "25 nov. · 10:05",
        "Export RGPD",
        "Compte",
        "Martin",
        "OK"
      ],
      [
        "25 nov. · 09:50",
        "Réessai synchronisation",
        "Centrale d’achat",
        "Système",
        "OK"
      ]
    ]
  },
  "pagination": [
    "1–6 sur 6 résultats",
    "1 / 1"
  ],
  "note": "Traçabilité des accès sensibles, des API et des webhooks. Accès réservé à l’admin."
};
