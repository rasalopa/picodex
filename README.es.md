# PicoDex

<img src="docs/logo.png" width="96" align="right" alt="" />

[![CI](https://github.com/rasalopa/picodex/actions/workflows/ci.yml/badge.svg)](https://github.com/rasalopa/picodex/actions/workflows/ci.yml)
[![Deploy](https://github.com/rasalopa/picodex/actions/workflows/deploy.yml/badge.svg)](https://rasalopa.github.io/picodex/)
[![Release](https://img.shields.io/github/v/release/rasalopa/picodex?color=e04b62)](https://github.com/rasalopa/picodex/releases)
[![License](https://img.shields.io/github/license/rasalopa/picodex)](LICENSE)

[English](README.md) | [Deutsch](README.de.md) | Español | [Français](README.fr.md) | [Italiano](README.it.md) | [Русский](README.ru.md)

> Administra desde el navegador la tarjeta SD de tu [Pico Launcher](https://github.com/LNH-team/pico-launcher), en el [DSpico](https://github.com/LNH-team/dspico) o en cualquier flashcart que lo use. Carátulas, organización de la biblioteca, favoritos y estadísticas de juego. No hay que instalar nada ni hay servidor, y tus archivos no salen de tu computadora.

![Resumen de la biblioteca con las carátulas que hay por sistema](docs/screenshots/library.png)

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/gallery.jpg" alt="Galería de carátulas con favoritos y las marcas de lo jugado" /></td>
    <td width="50%"><img src="docs/screenshots/cover-picker.jpg" alt="Elegir una carátula a mano buscando en el catálogo" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/stats.png" alt="Estadísticas de juego de Pico Launcher Enhanced" /></td>
    <td width="50%"><img src="docs/screenshots/health.png" alt="Revisión de la tarjeta que dice qué versión de Pico Loader tiene" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/compat.jpg" alt="Compatibilidad del loader por juego: arreglo antipiratería, tipo y tamaño de partida, parches del juego" /></td>
    <td width="50%"><img src="docs/screenshots/landing.png" alt="Página de inicio de PicoDex con sus tarjetas de funciones" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/screenshots.jpg" alt="Galería de capturas: cada captura de la tarjeta, con las dos pantallas de la DS en una sola imagen" /></td>
  </tr>
</table>

## Qué hace

- Abre tu tarjeta SD directo en el navegador (File System Access API) y te muestra toda tu biblioteca: juegos por sistema, cuántos tienen carátula y, si usas [Pico Launcher Enhanced](https://github.com/rasalopa/pico-launcher-enhanced), tus favoritos, los juegos completados y las estadísticas de juego, que también puedes corregir a mano.
- Busca los juegos sin carátula y los empareja con los catálogos de [libretro-thumbnails](https://github.com/libretro-thumbnails) (nombres de No-Intro, según la región). Te muestra cómo quedan y guarda en `/_pico/covers/` los BMP que lee el launcher.
- Organiza la biblioteca: arrastras tus ROMs a la página y PicoDex detecta el sistema, las pone en `Games/` y busca sus carátulas.
- Le da a cada carpeta de sistema su icono y su nombre en pantalla (`banner.bnr`), hechos en el navegador.
- Edita las asociaciones de archivos: a cada extensión de ROM le dices qué emulador la abre, sin tocar `settings.json` a mano.
- Revisa la tarjeta: encuentra archivos basura de macOS, archivos del loader que faltan y partidas o carátulas huérfanas. No borra nada sin preguntarte. También dice qué versión de [Pico Loader](https://github.com/LNH-team/pico-loader) tiene tu tarjeta, y avisa si sus archivos del loader vienen de versiones distintas.
- Muestra las capturas que guarda [Pico Launcher Enhanced](https://github.com/rasalopa/pico-launcher-enhanced) cuando mantienes presionado START, con las dos pantallas de la DS en una sola imagen. Puedes verlas a tamaño completo, guardarlas como PNG o borrarlas de la tarjeta.
- Para cualquier juego de NDS dice qué hará el loader con él al arrancar (arreglo antipiratería, tipo y tamaño de partida, parches para ese juego), según la revisión exacta de tu ROM.

Todo corre en tu navegador. PicoDex no tiene servidor, ni cuentas, ni telemetría.

## Requisitos

- Un navegador basado en Chromium (Chrome, Edge, Brave, Opera). Firefox y Safari todavía no traen la parte de la File System Access API que escribe en carpetas.
- Una tarjeta SD de Pico Launcher, o sea cualquier flashcart con una carpeta `/_pico`: el DSpico, o una R4, DSTT, Acekard, etc. con Pico Launcher.

## Cómo usarlo

Está en https://rasalopa.github.io/picodex/ y no hay que instalar nada.

También puedes correrlo en tu computadora:

```bash
git clone https://github.com/rasalopa/picodex.git
cd picodex
npm install
npm run dev
```

Abre la URL que aparece, haz clic en **Abrir tarjeta SD** y elige tu SD montada.

PicoDex abre con su tema oscuro. El botón junto al idioma, abajo de la página, lo cambia a claro o hace que
siga el de tu sistema.

## Desarrollo

```bash
npm run dev          # servidor de desarrollo
npm test             # pruebas unitarias (vitest)
npm run lint         # oxlint
npm run format:check # prettier
npm run build        # build de producción
```

La lógica interesante está en [`src/lib/`](src/lib/), en TypeScript puro y sin dependencias: leer las cabeceras de NDS y GBA, codificar BMP en el formato del launcher, armar `banner.bnr`, emparejar títulos con carátulas y los formatos `gamedata.json` y `settings.json` de Pico Launcher. La app de React es una capa delgada encima.

Si quieres ayudar, lee [CONTRIBUTING.md](CONTRIBUTING.md) (en inglés). En [CHANGELOG.md](CHANGELOG.md) está lo que
trajo cada versión.

## Agradecimientos

- Al [equipo LNH](https://github.com/LNH-team), por el DSpico, el flashcart abierto con el que todo esto es divertido, y por Pico Launcher.
- A [libretro-thumbnails](https://github.com/libretro-thumbnails), por las colecciones de carátulas.

## Licencia

[MIT](LICENSE)
