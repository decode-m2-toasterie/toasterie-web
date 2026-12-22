# Squelette du back-office web

## Intention
Poser les routes et la navigation des 27 écrans web de l'arborescence des maquettes (tableau « group_pages »), avant les fonctionnalités. Les 4 écrans mobiles sont hors de ce repo.

## Hors périmètre
Intégration visuelle des maquettes (non consultées), Firebase, authentification et redirection vers la connexion, contrôle d'accès effectif, données, lecture du paramètre `?id=`, configuration de déploiement.

## Approches
| Approche | Compromis |
|---|---|
| A. Next avec serveur | URL `/commandes/123`, mais serveur Node à héberger (coût et compatibilité Firebase non vérifiés) |
| **B. Next en export statique (choisie)** | Compatible avec un hébergement de fichiers statiques ; URL `/commandes/detail?id=123` |
| C. Vite + React Router | Statique avec URL propres, mais starter Next à jeter |

B : choisie par Avidan le 2026-11-27. Un back-office derrière connexion a peu besoin du rendu serveur, et le sujet impose Firebase Hosting.

## Conception
- `next.config.ts` : ajouter `output: "export"`, retirer `cacheComponents` et `partialPrefetching`. Le reste ne change pas.
- `app/layout.tsx` : `lang="fr"`, titre et description du projet.
- `app/(app)/layout.tsx` : lien d'évitement, `<nav>` avec des `<Link>`, `<main>`.
- `app/(auth)/connexion` : sans menu.
- Un seul composant partagé : titre `<h1>`, rôles autorisés et liste du contenu attendu, repris du tableau.
- Une seule source pour les routes, leurs libellés et leurs rôles (`lib/routes.ts`), lue par le menu et par les pages.
- Chaque `page.tsx` utilise ce composant et exporte son propre titre (`metadata`).
- Supprimer la page de démonstration et les SVG du starter dans `public/`.
- Aucune dépendance ajoutée.

### Routes
| Section | Routes |
|---|---|
| Hors menu | `/connexion` |
| Générales | `/`, `/compte`, `/rgpd`, `/depenses`, `/previsions`, `/audit` |
| Commandes | `/commandes`, `/commandes/nouvelle`, `/commandes/detail` |
| Stock | `/stock`, `/stock/mouvements`, `/stock/inventaire`, `/stock/seuils` |
| Produits | `/produits`, `/produits/detail` |
| Capteurs | `/capteurs`, `/capteurs/ajout`, `/capteurs/detail` |
| Fournisseurs | `/fournisseurs`, `/fournisseurs/performance`, `/fournisseurs/detail` |
| Notifications | `/notifications`, `/notifications/detail` |
| Admin | `/admin/comptes`, `/admin/capteurs`, `/admin/referentiels` |

Le menu liste les sections et leurs écrans, sauf les pages de détail.

## Rôles (RBAC)
Trois rôles : gérant (G), employé (E), administrateur (A). « Utilisateur » désigne toute personne connectée. « Story » : accès tiré d'une user story. « Proposé » : aucune story, à valider.

| Routes | Accès | Source |
|---|---|---|
| `/connexion` (dont mot de passe oublié) | public | Story |
| `/compte`, `/rgpd` | G, E, A | Proposé |
| `/stock` (consultation, recherche) | E | Story |
| `/stock` | G | Proposé |
| `/stock/inventaire` | E | Story |
| `/stock/mouvements` | A | Story |
| `/stock/seuils` | G | Story |
| `/commandes`, `/commandes/nouvelle` | G | Story |
| `/commandes/detail` | G | Proposé |
| `/notifications` | G | Story |
| `/notifications/detail` | G | Proposé |
| `/capteurs` | G | Story |
| `/capteurs/detail` | G | Proposé |
| `/capteurs/ajout`, `/admin/comptes` | A | Story |
| `/admin/capteurs`, `/admin/referentiels`, `/audit` | A | Proposé |
| `/`, `/depenses`, `/previsions`, `/produits`, `/produits/detail`, `/fournisseurs`, `/fournisseurs/performance`, `/fournisseurs/detail` | G | Proposé |

- Rôles non cumulatifs (moindre privilège) : l'administrateur n'hérite pas des écrans du gérant ni de l'employé. **À valider.**
- Page d'arrivée à prévoir avec l'authentification : gérant `/`, employé `/stock`, administrateur `/admin/comptes`.
- « Seuils & paramètres de réappro » passe de Admin à `/stock/seuils`, car la story l'attribue au gérant.
- La réception par QR code est une fonction mobile : aucune route web.
- À cette étape, les rôles sont déclarés et affichés, sans filtrage. Plus tard, le filtrage côté web servira au confort : les droits devront être appliqués par les règles Firestore et l'API, avec tests automatisés (B1).

## Vérification
`npm run lint` et `npm run build` réussissent, et `out/` contient une page HTML pour chacune des 27 routes. Pas de framework de test à cette étape : il n'y a aucune logique.

## À confirmer plus tard
- `debut-architecture.md` cite les rôles gérant, employé, acheteur : à aligner sur gérant, employé, administrateur.
- Hors-ligne et conflits de modification : hors de ce lot, à traiter dans un ADR.
- Doublon possible entre `/capteurs/ajout` et `/admin/capteurs` (NoCode).
- `/rgpd` devra sans doute être accessible sans connexion : à régler avec l'authentification.
- ADR à rédiger : choix de Next.js et export statique.

## Git
Travail sur une branche dédiée. Aucun commit sans demande.

## Mise à jour du 2026-12-08 (remplace ce qui précède en cas d'écart)
- Maquettes Figma consultées et intégrées en statique (données fictives), à la demande d'Avidan.
- Authentification existante conservée : `/login`, `/login/forgot` (inclut « lien envoyé »), `/admin` (comptes). Ajout de `/login/reset` (maquette non branchée).
- Hébergement : Firebase Hosting, export statique (`out/`). `firebase.json` d'hébergement à écrire.
- Journal d'audit : `/admin/audit`. Trois variantes d'alerte sous `/notifications/detail/…`.
- Dossiers : `components/` et `lib/` existants, au lieu de `shared/` et `core/`.
- Rôles : seul `/admin/*` est filtré (comportement existant). Le reste demande une session.
- Contenu des pages : `lib/mockups.ts`. Couleurs : `app/globals.css`.
