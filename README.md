# Portfolio — Garance Récalde

Site statique (HTML + CSS, sans framework ni dépendance) reproduit depuis le prototype Figma « Portfolio 2025 ».

## Voir le site en local

Double-cliquer sur `index.html`. Tout fonctionne hors ligne : les polices (Manrope, Mulish, Open Sans, Outfit) sont incluses dans `fonts/`.

## Structure

```
index.html              Page d'accueil (Main Layout - Product Designer)
projects/
  messagerie.html       How to simplify the creation and follow-up of requests?
  salaries.html         How to balance functionality and aesthetics?
  services.html         How to improve the discoverability of services?
  zenchef.html          How to implement a scalable user research repository?
  sparklee.html         How to share places you love in an organized way?
css/
  style.css             Polices, couleurs (tokens Figma), typographies, tags, boutons, barre du haut
  home.css              Page d'accueil
  case.css              Styles communs aux études de cas
  optisantis.css        Études de cas Optisantis
  canvas.css            Pages Salariés et Messagerie (blocs placés aux coordonnées Figma)
images/                 Une sous-dossier par page
images/manifest.json    Pour chaque image : le calque Figma d'origine
```

## Mettre le site sur GitHub

```bash
cd ~/DEV/Portfolio
git init
git add .
git commit -m "Portfolio HTML"
git branch -M main
git remote add origin https://github.com/<ton-compte>/<ton-repo>.git
git push -u origin main
```

## Mettre le site en ligne

- **Netlify / Vercel / Cloudflare Pages** : connecter le repo (même privé), aucune commande de build, dossier de publication = racine du repo. Gratuit.
- **GitHub Pages** : gratuit pour un repo public ; pour un repo privé, il faut GitHub Pro.

## Bon à savoir

- Le design Figma fait 1416 px de large. Sur un écran plus étroit, les pages d'études de cas sont mises à l'échelle automatiquement (petit script en bas de chaque page) ; la page d'accueil et Zenchef se réorganisent en colonne.
- Les images sont exportées depuis Figma en 2x pour les écrans Retina, et affichées à leur taille Figma via les attributs `width` / `height`. Pour remplacer une image, la ré-exporter en 2x en gardant le même nom de fichier (voir `images/manifest.json` pour retrouver chaque calque). Exception : trois écrans Sparklee (`phone-guide-lyon.png`, `phone-explore.png`, `phone-guide-lyon-mint.png`) sont encore en 1x.
- Les vidéos du prototype (onboarding desktop, page Garanties mobile) sont des images fixes : remplacer par une balise `<video>` si besoin.
- Dans les pages Salariés et Messagerie, les textes sont en HTML (sélectionnables, lisibles par Google), placés aux coordonnées Figma à côté des images. Pour modifier un texte, éditer directement le HTML.
