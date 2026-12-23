# jimogit.github.io

Portfolio de Jean-Marc Aoun, publié par GitHub Pages : https://jimogit.github.io/

Site statique, en anglais par défaut et en français, avec un mode clair et un mode sombre.

- `index.html` : l'accueil (compétences, projets, parcours) ;
- `allied-health-professional-ai.html`, `tmocare.html`, `replai.html`, `fanunit.html` : une page par projet ;
- `replai-demo.html` : la démo interactive de ReplAI stats, en français ;
- `sante.html` : renvoi vers la page du projet d'IA, pour les anciens liens.

Pour partager directement la version française : ajouter `?lang=fr` à l'adresse.

## Modifier le site

Les pages sont générées. Ne pas les modifier à la main :

- `source/contenu-accueil-et-ia.json` : textes de l'accueil et du projet d'IA, en anglais (`en`) et en français (`fr`) ;
- `source/projets.mjs` : textes de TMO Care, ReplAI stats et Fanunit, sous la forme `[anglais, français]` ;
- `source/base.css`, `source/site.css`, `source/site.js`, `source/terrain.svg` : style, interactions et terrain.

Puis lancer `node source/build.mjs` (Node 18 ou plus, aucune dépendance).

Polices auto-hébergées dans `fonts/`, images dans `img/`, images de partage dans `og/`.
