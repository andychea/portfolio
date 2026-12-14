# Andy Chea — Portfolio

Portfolio de Product Designer. Site statique en HTML, CSS et JavaScript, sans build : il suffit de servir le dossier.

## Structure

- `index.html` : page unique
- `style.css` : styles
- `script.js` : contenu des projets et navigation (ancres `#about`, `#projects`, `#sides`, `#<projet>`)
- `lqip.js` : aperçus flous des images pendant le chargement (généré)
- `assets/` : images (WebP 700/1400 px) et vidéos (MP4), un dossier par projet

## Police

Police système (Helvetica Neue sur Mac et iOS, Helvetica ou Arial ailleurs) : aucun fichier de police n'est chargé.

## Adresses des pages

Chaque page a sa propre URL (`/about`, `/projects`, `/projects/<slug>`, `/sides/<slug>`). Après avoir ajouté, renommé ou supprimé un projet dans `script.js`, lancer `python3 scripts/build-pages.py` pour régénérer les dossiers correspondants.

## Mise en ligne

GitHub Pages (branche `main`, dossier racine), domaine `www.andychea.com` déclaré dans `CNAME`. Domaine enregistré chez OVH : la zone DNS pointe vers GitHub Pages. Chaque push sur `main` met le site à jour.
