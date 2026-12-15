# Atlas Warrior – site officiel

Site de l'événement Atlas Warrior, course d'obstacles à Casablanca, ouverte aux hommes et aux femmes (édition 2027 : 15-18 octobre 2027, Place Nevada).

- Site statique : `index.html`, `assets/css/style.css`, `assets/js/main.js`
- Hébergement : Cloudflare Pages, déployé automatiquement à chaque modification de la branche `main`
- Charte graphique : Rouge Atlas #D71920, Vert Maroc #006233, Noir Volcan #0B0B0B, Blanc Neige #F5F5F5 ; Bebas Neue (titres) et Montserrat (textes)

Les textes entre crochets ([PRIX], [HEURE], [XX]…) sont à remplacer par les informations définitives.

## Pages

Accueil (`/`), Le concept (`/concept`), Programme (`/programme`), Formules (`/formules`), Accès (`/acces`), Sponsors (`/sponsors`), Inscription (`/inscription`), Devenir sponsor (`/devenir-sponsor`), back-office (`/admin`).

Les pages publiques sont générées par `outils/generer_pages.py` (gabarit commun), puis `node outils/bake.mjs *.html` y inscrit le contenu par défaut. En ligne, le contenu vient du back-office.
