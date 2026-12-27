# Aphtazia

Site vitrine d'Aphtazia (forme, bien-être, cosmétiques), en français et en anglais.
Site statique, sans étape de construction : GitHub Pages publie la branche `main` telle quelle.

- `index.html` : version française ; `en/index.html` : version anglaise. Toute modification de texte se fait dans les deux.
- `config.js` : WhatsApp, téléphone, réseaux sociaux. Ce qui reste vide n'apparaît pas sur le site.
- `styles/` : les trois styles au choix du visiteur (`jardin`, `affiche`, `pop`).
- `images/SOURCES.txt` : origine des photos.

Après une modification de `config.js`, d'un fichier `.js` ou `.css`, augmentez le numéro `?v=` dans les deux pages, sinon les navigateurs gardent l'ancienne version.

Pour voir le site en local : `python3 -m http.server`
