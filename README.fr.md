# PicoDex

<img src="docs/logo.png" width="96" align="right" alt="" />

[![CI](https://github.com/rasalopa/picodex/actions/workflows/ci.yml/badge.svg)](https://github.com/rasalopa/picodex/actions/workflows/ci.yml)
[![Deploy](https://github.com/rasalopa/picodex/actions/workflows/deploy.yml/badge.svg)](https://rasalopa.github.io/picodex/)
[![Release](https://img.shields.io/github/v/release/rasalopa/picodex?color=e04b62)](https://github.com/rasalopa/picodex/releases)
[![License](https://img.shields.io/github/license/rasalopa/picodex)](LICENSE)

[English](README.md) | [Deutsch](README.de.md) | [Español](README.es.md) | Français | [Italiano](README.it.md) | [Русский](README.ru.md)

> Gérez la carte SD de [Pico Launcher](https://github.com/LNH-team/pico-launcher) depuis votre navigateur, sur le [DSpico](https://github.com/LNH-team/dspico) ou tout autre linker qui le fait tourner. Jaquettes, organisation de la bibliothèque, favoris et statistiques de jeu. Rien à installer, aucun serveur, vos fichiers ne quittent jamais votre ordinateur.

![Aperçu de la bibliothèque avec la couverture en jaquettes de chaque système](docs/screenshots/library.png)

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/gallery.jpg" alt="Galerie de jaquettes avec favoris et badges de jeu" /></td>
    <td width="50%"><img src="docs/screenshots/cover-picker.jpg" alt="Choix manuel de la jaquette avec recherche dans le catalogue" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/stats.png" alt="Statistiques de jeu de Pico Launcher Enhanced" /></td>
    <td width="50%"><img src="docs/screenshots/health.png" alt="Diagnostic de la carte indiquant quelle version de Pico Loader elle utilise" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/compat.jpg" alt="Compatibilité du loader par jeu : correctif anti-piratage, type et taille de sauvegarde, patchs du jeu" /></td>
    <td width="50%"><img src="docs/screenshots/landing.png" alt="Page d'accueil de PicoDex avec ses fonctionnalités" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/screenshots.jpg" alt="Galerie de captures d'écran : toutes les captures de la carte, les deux écrans de la DS réunis en une seule image" /></td>
  </tr>
</table>

## Ce que fait PicoDex

- 📂 **Ouvrez votre carte SD** directement dans le navigateur (File System Access API) et voyez toute votre bibliothèque d'un coup d'œil : les jeux par système, la part qui a une jaquette et, si vous utilisez [Pico Launcher Enhanced](https://github.com/rasalopa/pico-launcher-enhanced), vos favoris, vos jeux complétés et vos statistiques de jeu (que vous pouvez aussi corriger à la main).
- 🖼 **Gestion des jaquettes** : trouve les jeux sans jaquette, les compare aux catalogues de [libretro-thumbnails](https://github.com/libretro-thumbnails) (noms No-Intro, en tenant compte de la région), affiche un aperçu du résultat et écrit dans `/_pico/covers/` des BMP prêts pour le launcher.
- 🎮 **Organisation de la bibliothèque** : déposez des fichiers ROM sur la page, PicoDex détecte le système, les range dans `Games/` et récupère leurs jaquettes.
- 📁 **Bannières de dossier** : donnez à chaque dossier de système une vraie icône et un nom d'affichage (`banner.bnr`), générés dans le navigateur.
- 🔗 **Éditeur d'associations de fichiers** : associez chaque extension de ROM à son émulateur sans modifier `settings.json` à la main.
- 🩺 **Diagnostic de la carte** : trouve les fichiers indésirables de macOS, les fichiers du loader manquants et les sauvegardes ou jaquettes orphelines. Rien n'est supprimé sans confirmation. Il indique aussi quelle version de [Pico Loader](https://github.com/LNH-team/pico-loader) tourne sur votre carte, et repère une carte dont les fichiers du loader viennent de versions différentes.
- 📸 **Galerie de captures d'écran** : toutes les captures que [Pico Launcher Enhanced](https://github.com/rasalopa/pico-launcher-enhanced) enregistre quand vous maintenez START, les deux écrans de la DS réunis en une seule image. Affichez-en une en taille réelle, enregistrez-la en PNG ou supprimez-la de la carte.
- 🎮 **Compatibilité du loader par jeu** : pour n'importe quel jeu NDS, ce que le loader fera pour lui au démarrage (correctif anti-piratage, type et taille de sauvegarde, patchs spécifiques au jeu), selon la révision exacte de votre ROM.

Tout s'exécute dans le navigateur. PicoDex n'a ni serveur, ni comptes, ni télémétrie.

## Prérequis

- Un navigateur basé sur Chromium (Chrome, Edge, Brave, Opera). Firefox et Safari ne proposent pas encore l'écriture dans les dossiers de la File System Access API.
- Une carte SD avec Pico Launcher : n'importe quel linker avec un dossier `/_pico`, que ce soit le DSpico, ou un R4, un DSTT, un Acekard, etc. qui fait tourner Pico Launcher.

## Utilisation

**Utilisez-le tout de suite : https://rasalopa.github.io/picodex/**. Rien à installer.

Ou lancez-le en local :

```bash
git clone https://github.com/rasalopa/picodex.git
cd picodex
npm install
npm run dev
```

Ouvrez l'URL affichée, cliquez sur **Ouvrir la carte SD** et choisissez votre carte SD montée.

PicoDex s'ouvre avec son thème sombre. Le bouton à côté de la langue, en bas de page, passe au thème
clair ou suit celui de votre système.

## Développement

```bash
npm run dev          # serveur de développement
npm test             # tests unitaires (vitest)
npm run lint         # oxlint
npm run format:check # prettier
npm run build        # build de production
```

La logique intéressante se trouve dans [`src/lib/`](src/lib/), en TypeScript pur et sans dépendances : lecture des en-têtes NDS/GBA, encodage des BMP au format du launcher, construction de `banner.bnr`, correspondance des titres avec les visuels, et les formats `gamedata.json`/`settings.json` de Pico Launcher. L'application React n'est qu'une fine couche par-dessus.

Consultez [CONTRIBUTING.md](CONTRIBUTING.md) si vous voulez participer, et [CHANGELOG.md](CHANGELOG.md) pour ce
qu'a apporté chaque version.

## Remerciements

- La [LNH team](https://github.com/LNH-team) pour le DSpico, le linker open source qui rend tout cela amusant, et pour Pico Launcher.
- [libretro-thumbnails](https://github.com/libretro-thumbnails) pour les collections de visuels.

## Licence

[MIT](LICENSE)
