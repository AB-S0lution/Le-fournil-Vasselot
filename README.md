# Le Fournil Vasselot

Site vitrine de démonstration pour la boulangerie Le Fournil Vasselot, 13 rue Vasselot à Rennes.
React, TypeScript et Vite. Le site est entièrement statique : aucun serveur, aucune commande transmise.

## Lancer le projet

Node 22 ou plus récent.

```bash
npm install
npm run dev
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | serveur de développement |
| `npm run build` | version de production dans `dist/`, page pré-rendue comprise |
| `npm run preview` | sert `dist/` en local |
| `npm run check` | types, lint et tests |

## Organisation

- `src/data` : cookies, produits, horaires, fournées, avis. C'est ici que l'on change le contenu.
- `src/features` : une section de la page par dossier.
- `src/components` : boutons, champs, en-tête, pied de page.
- `src/lib` : règles sans interface (horaires, retrait, boîtes, commandes) et leurs tests.
- `src/stores` : panier et cookie choisi.

## Mettre en ligne avec GitHub Pages

1. Dans le dépôt GitHub : Settings, Pages, Source, choisir « GitHub Actions ». À faire une seule fois.
2. Pousser sur `main`. Le workflow `.github/workflows/deploy.yml` vérifie, construit et publie le site.

Une pull request lance les mêmes vérifications sans publier.

## Contenu à valider avec la boulangerie

Ces éléments sont des exemples : recettes, prix, allergènes, poids, fournées, affluence, citations d'avis,
et les cookies chocolat, pistache et sarrasin. Les horaires viennent d'annuaires publics.
Les images des produits sont des rendus 3D, à remplacer par des photos si la boulangerie en a.

Pour activer le bouton d'envoi par e-mail du formulaire, renseigner `contactEmail` dans `src/data/shop.ts`.
