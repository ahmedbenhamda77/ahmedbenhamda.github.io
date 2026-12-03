# Portfolio · Ahmed Ben Hamda

Site statique (HTML, CSS, JavaScript, sans outil de build) qui présente trois projets :

| Projet | Type | Dans le portfolio |
| --- | --- | --- |
| Velmora Motor House | Site 3D (React + Three.js) | Démo en ligne dans `projets/velmora/` + captures |
| Maison Lune | WordPress, thème sur mesure | Captures (le site tourne en local avec Local) |
| Freelance Pro | WordPress, thème portfolio | Captures (le site tourne en local avec Local) |

## À modifier avant la mise en ligne

- **Adresse e-mail** (pour la changer) : ligne 2 de `assets/main.js` (`const EMAIL = ...`), et la même adresse dans `index.html` (section Contact) pour les visiteurs sans JavaScript.

## Voir le site en local

Ouvrez `index.html` dans le navigateur, ou servez le dossier :

```powershell
npx serve .
```

## Publier sur GitHub Pages (https://VOTRE-NOM.github.io)

1. Créez un compte sur https://github.com (gratuit). Votre nom d'utilisateur donnera l'adresse du site.
2. Créez un dépôt **public** nommé exactement `VOTRE-NOM.github.io` (sans README).
3. Dans ce dossier, lancez :

```powershell
git init -b main
```

```powershell
git add .
```

```powershell
git commit -m "Portfolio"
```

```powershell
git remote add origin https://github.com/VOTRE-NOM/VOTRE-NOM.github.io.git
```

```powershell
git push -u origin main
```

4. Sur GitHub : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`. Le site est en ligne après une ou deux minutes.

## Mettre à jour la démo 3D

Après une modification de `../car-showroom`, reconstruisez la démo dans ce dossier :

```powershell
cd ..\car-showroom; npx vite build --base=./ --outDir ../portfolio/projets/velmora --emptyOutDir
```

## Refaire les captures

Les captures sont dans `assets/img/` (WebP, 1440×900 pour le bureau, 390×844 en ×2 pour le mobile). Démarrez les sites dans Local avant de les refaire.
