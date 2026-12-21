# PicoDex

<img src="docs/logo.png" width="96" align="right" alt="" />

[![CI](https://github.com/rasalopa/picodex/actions/workflows/ci.yml/badge.svg)](https://github.com/rasalopa/picodex/actions/workflows/ci.yml)
[![Deploy](https://github.com/rasalopa/picodex/actions/workflows/deploy.yml/badge.svg)](https://rasalopa.github.io/picodex/)
[![Release](https://img.shields.io/github/v/release/rasalopa/picodex?color=e04b62)](https://github.com/rasalopa/picodex/releases)
[![License](https://img.shields.io/github/license/rasalopa/picodex)](LICENSE)

[English](README.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | **Русский**

> Управляйте SD-картой [Pico Launcher](https://github.com/LNH-team/pico-launcher) прямо из браузера — на [DSpico](https://github.com/LNH-team/dspico) или любом другом флеш-картридже, поддерживающем Pico Launcher. Обложки игр, организация библиотеки, избранное и статистика игрового времени. Установка не требуется, сервер не нужен, ваши файлы никогда не покидают ваш компьютер.

![Обзор библиотеки с отображением покрытия обложками для каждой системы](docs/screenshots/library.png)

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/gallery.jpg" alt="Галерея обложек с отметками избранного и игрового времени" /></td>
    <td width="50%"><img src="docs/screenshots/cover-picker.jpg" alt="Ручной выбор обложек с поиском по каталогу" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/stats.png" alt="Игровая статистика из Pico Launcher Enhanced" /></td>
    <td width="50%"><img src="docs/screenshots/health.png" alt="Проверка состояния карты с определением используемой версии Pico Loader" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/compat.jpg" alt="Совместимость загрузчика с каждой игрой: защита от пиратства, тип и размер сохранения, игровые патчи" /></td>
    <td width="50%"><img src="docs/screenshots/landing.png" alt="Главная страница PicoDex с карточками возможностей" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/screenshots.jpg" alt="Галерея скриншотов: все снимки с карты, оба экрана DS объединены в одно изображение" /></td>
  </tr>
</table>

## Возможности

- 📂 **Открытие SD-карты** непосредственно в браузере (File System Access API). Вы можете сразу увидеть всю свою библиотеку: игры по системам, наличие обложек, а при использовании [Pico Launcher Enhanced](https://github.com/rasalopa/pico-launcher-enhanced) — избранное, пройденные игры и игровую статистику. Статистику также можно редактировать вручную, например для исправления ошибок.
- 🖼 **Менеджер обложек**: находит игры без обложек, сопоставляет их с каталогами [libretro-thumbnails](https://github.com/libretro-thumbnails) (именование No-Intro с учётом региона), показывает предварительный просмотр и сохраняет готовые BMP-файлы для загрузчика в папку `/_pico/covers/`.
- 🎮 **Организатор библиотеки**: просто перетащите ROM-файлы на страницу. PicoDex определит систему, переместит файлы в соответствующую папку `Games/` и загрузит обложки.
- 📁 **Баннеры папок**: позволяет назначить каждой папке системы собственную иконку и отображаемое название (`banner.bnr`). Файлы создаются непосредственно в браузере.
- 🔗 **Редактор ассоциаций файлов**: позволяет назначить эмулятор для каждого расширения ROM-файлов без ручного редактирования `settings.json`.
- 🩺 **Проверка состояния SD-карты**: обнаруживает мусорные файлы macOS, отсутствующие файлы загрузчика, а также сохранения и обложки, на которые больше нет ссылок. Ничего не удаляется без подтверждения. Также определяет используемую версию [Pico Loader](https://github.com/LNH-team/pico-loader) и обнаруживает ситуации, когда файлы загрузчика на карте взяты из разных версий.
- 📸 **Галерея скриншотов**: показывает все снимки экрана, которые [Pico Launcher Enhanced](https://github.com/rasalopa/pico-launcher-enhanced) сохраняет при удержании кнопки START. Оба экрана DS объединяются в одно изображение. Вы можете просмотреть снимок в полном размере, сохранить его в PNG или удалить с карты.
- 🎮 **Совместимость загрузчика для каждой игры**: для любой игры NDS показывает, что именно загрузчик сделает при запуске: исправления защиты от пиратства, тип и размер сохранения, специальные игровые патчи. Информация сопоставляется с точной ревизией вашего ROM-файла.

Вся обработка выполняется локально, непосредственно в браузере. У PicoDex нет сервера, учётных записей и телеметрии.

## Требования

- Браузер на базе Chromium (Chrome, Edge, Brave, Opera). Firefox и Safari пока не поддерживают File System Access API с возможностью записи в каталоги.
- SD-карта с Pico Launcher: любой флеш-картридж с папкой `/_pico`, например DSpico, R4, DSTT, Acekard и другие устройства, на которых работает Pico Launcher.

## Использование

**Начать работу: [https://rasalopa.github.io/picodex/](https://rasalopa.github.io/picodex/)**. Установка не требуется.

Или запустите приложение локально:

```bash
git clone https://github.com/rasalopa/picodex.git
cd picodex
npm install
npm run dev
```

Откройте URL, который появится в терминале, нажмите **Open SD card** и выберите подключённую SD-карту.

По умолчанию PicoDex использует тёмную тему. Кнопка рядом с переключателем языка в нижней части страницы позволяет включить светлую тему или настроить автоматическое следование системной теме.

## Разработка

```bash
npm run dev          # сервер разработки
npm test             # модульные тесты (vitest)
npm run lint         # проверка кода (oxlint)
npm run format:check # проверка форматирования (prettier)
npm run build        # production-сборка
```

Основная логика проекта находится в [ `src/lib/`](src/lib/) и реализована на TypeScript без дополнительных зависимостей. Она включает:

- Чтение заголовков NDS/GBA.
- Кодирование BMP-изображений в формате, совместимом с загрузчиком.
- Создание файлов `banner.bnr`.
- Сопоставление названий игр с каталогами обложек.
- Обработку форматов `gamedata.json` и `settings.json` Pico Launcher.

Приложение на React представляет собой лёгкую оболочку над этой логикой.

Если хотите помочь проекту, ознакомьтесь с [CONTRIBUTING.md](CONTRIBUTING.md). Историю изменений каждого релиза можно посмотреть в [CHANGELOG.md](CHANGELOG.md).

## Благодарности

- [Команде LNH](https://github.com/LNH-team) — за DSpico, открытый флеш-картридж, благодаря которому этот проект стал возможен, а также за Pico Launcher.
- [libretro-thumbnails](https://github.com/libretro-thumbnails) — за коллекции обложек игр.

## Лицензия

[MIT](LICENSE)
