# Changelog

Curated highlights, newest first. The in-app "What's new" panel shows the same list, in the
reader's language, sourced from [`src/lib/changelog.ts`](src/lib/changelog.ts) — an entry here has
a counterpart there. The [Releases](https://github.com/rasalopa/picodex/releases) carry the full
notes for each version.

## 0.13.0 (2026-11-28)

PicoDex names the saves of a DS game and picks the keys of the in-game exit, and it speaks Italian.

- **PicoDex is in Italian.** [@mrCabez](https://github.com/mrCabez) translated it and the readme
  too, which is now [README.it.md](README.it.md). IT is in the footer.
- **The saves of a DS game can have names.** A DS game with extra saves gets a button in the
  gallery to name them. Pico Launcher Enhanced 1.12.0 shows each name in its save picker in place
  of Main save or Save N, with the day the save was last played. The console fits about 13
  characters, and PicoDex points out a character the console can't draw.
- **The keys of the in-game exit, in the Settings tab.** The Associations tab is now Settings.
  Above the file associations it picks the keys you hold in a DS game to go back to the launcher,
  and saves them as `exitCombo` in `settings.json`. It shows only with Pico Launcher Enhanced on
  the card, won't save keys the loader would refuse, and says so when the card's Pico Loader
  doesn't read them. Smealm proposed the keys.
- **Play time in seconds.** Pico Launcher Enhanced 1.12.0 measures play time with its loader and
  stores it as `playSeconds`. PicoDex shows and edits that. The old `playMinutes` stays in the
  file but is not shown.
- **What the launcher stores stays.** Marking a game or editing its stats keeps the language the
  game starts in and the names and dates of its saves. 0.12.0 dropped them.
- **The header stays at the top.** With a card open, the logo and the repository link scrolled
  away and only the tabs stayed. Now all of it stays in view.
- **The stats editor sticks to its game.** From the keyboard, another game's stats button could
  be reached behind the open editor, which then saved the first game's numbers to the second. It
  starts over for each game now.

## 0.12.0 (2026-11-06)

PicoDex speaks German, and it no longer forgets the save each game was last launched on.

- **PicoDex is in German.** [@andeyp](https://github.com/andeyp) translated it and the readme too,
  which is now [README.de.md](README.de.md) next to the English one. DE is in the footer.
- **The launcher's list of saves still opens on the last one used.** The next Pico Launcher
  Enhanced lets a DS game keep up to nine extra saves and remembers which one each game was last
  launched on. PicoDex now keeps that when you mark a game as a favorite or completed, or edit its
  stats; 0.11.0 dropped it. Added by [@BigBrainAFK](https://github.com/BigBrainAFK).
- **A game and its hack keep their own marks.** PicoDex looked a game up by its game code first,
  and a hack shares the original's code, so the hack showed the original's favorite and play time,
  and marking it moved the original's entry over to it. It goes by file name now, like the launcher
  since 1.5.0.
- **The logo reads PicoDex.** The gap after the cartridge icon also went between "Pico" and "Dex".
- **The readme can be translated too.** [CONTRIBUTING.md](CONTRIBUTING.md#translations) explains
  how.

## 0.11.0 (2026-10-25)

PicoDex has a light theme now, and a pattern of consoles behind every screen.

- **A light theme, and a button for it.** The button next to the language in the footer moves
  between dark, light and system, which follows your computer's setting and changes with it. Dark
  stays the default, and PicoDex remembers your pick. Box art and screenshots keep a dark
  background in both themes.
- **Consoles behind the page.** A faint pattern of handhelds, pads, cartridges and game motifs,
  drawn for PicoDex, sits behind every screen. It fades in the middle of the window, where the
  text is, and goes away when your system asks for more contrast.
- **PicoDex on GitHub, with its stars and forks.** A link in the top right corner goes to the code
  and shows both numbers. They are read when the site is published, so opening PicoDex does not
  contact GitHub for them.
- **Raspberry text is easier to read.** Links, the active tab, error messages and the white labels
  on raspberry buttons now reach the 4.5:1 contrast that WCAG asks of reading text. The color
  moved only slightly.
- **Marking a favorite no longer dims the gallery.** While the card saved the change, every heart
  and check in the grid faded out and back. Now the others stay as they are.
- **The edit buttons show a pencil on macOS.** They used a character that many system fonts lack,
  so they showed a striped box. They draw their own icon now.
- **Tabs line up, and a few details are tidier.** Every tab starts at the same edge, so the content
  no longer jumps when you switch, and the gallery fits two columns on a phone. Checkboxes on the
  Covers tab are raspberry instead of the browser's blue, the Reload button is a slim pill like the
  tabs, the banner edit button on each system card stays faint until you point at the card, and
  long titles break into lines of even length.

## 0.10.3 — 2026-09-28

Ready for the launcher you actually have.

- **Covers the launcher can't show are listed.** The Health tab now checks every cover on the card
  against what Pico Launcher reads and lists the ones it would draw as noise or skip, with the
  reason. They usually come from saving a picture with an image editor; saving the cover again from
  the Covers tab fixes it.
- **Custom icons and folder banners say what they need.** The v1.3.0 release of Pico Launcher
  ignores both files. PicoDex now says so where you make them, so a card that never shows them is
  not a mystery. Newer builds and Pico Launcher Enhanced show them.
- **Emulator examples match the setup guide.** The file association examples use the emulator names
  from the community guide, and only emulators that take the game from the launcher. Mega Drive
  games with the `.smd` extension are now listed.

## 0.10.2 — 2026-09-27

Saves in a `saves` folder are no longer strangers.

- **The health check understands saves folders.** TWiLight Menu++ keeps each game's save in a
  `saves` folder next to the games, and Pico Launcher Enhanced can do the same. Those saves used to
  show up as orphaned, with a button offering to delete them all. Now the check looks for the game in
  the folder above too.
- **A game with two saves is pointed out.** When a game has a save next to it and another in the
  saves folder, the check lists both, says which launcher reads which, and leaves them alone: the card
  carries no dates, so it can't tell which one has your latest progress.

## 0.10.1 — 2026-09-26

Words, mostly. Every text in PicoDex now talks to the person holding the card, not to whoever
wrote the program.

- **A settings file PicoDex can't read is no longer mistaken for a missing one.** It used to say
  "run Pico Launcher once so it creates settings.json", and doing that makes the launcher replace
  the file with a default one. Now it says what is wrong (not valid JSON, a byte order mark, not a
  settings object, or a file that can't be opened) and to fix it before starting the launcher.
- **Errors in your language, with something to do about them.** No connection, GitHub limiting the
  box art searches, a picture the browser can't read, a card pulled out mid-read: each one says
  what happened and what to do next, in English or Spanish, instead of the browser's own message.
- **Every text rewritten to speak plainly.** The card health check, the cover dialog, the
  compatibility sheet and the messages around the card were explaining how PicoDex works inside;
  now they say what you are looking at and whether you need to do anything. PicoDex works with any
  flashcart that runs Pico Launcher, and the page title and texts no longer suggest otherwise.
- **What's new entries of past releases corrected.** Three promised more than PicoDex does.
- **For translators:** `npm run i18n:outdated` lists the strings whose English changed after they
  were translated, so a translation can catch up without re-reading everything.

## 0.10.0 — 2026-09-16

The release that closes the list. Everything people asked for since v0.9.0 is in here.

- **Your own cover art, and your own icons.** Point the cover dialog at any image on your computer
  and PicoDex converts it to what the launcher expects — 128x96 for a cover, 32x32 at 4 bits for an
  icon, validated the same way the launcher validates it, so a file it would refuse never reaches
  your card. Icons work on every system, GBA included: those games carry no icon of their own and
  the launcher drew them all the same, which is what people kept asking about.
  ([#5](https://github.com/rasalopa/picodex/issues/5))
- **The cover dialog is laid out like the console.** The game's cover and title on the top screen,
  the browser row among its real neighbours on the bottom one, so you can see what it will look like
  before you save. Cover and icon save together.
- **Your screenshots, on a screen you can see.** Pico Launcher Enhanced saves both DS screens when
  you hold START; PicoDex now shows every capture on the card, stacked the way the console had them.
  Open one full size, save it as a PNG under the launcher's own numbering, or delete it from the
  card — both halves go together.
- **Covers for games whose file names are not Latin.** A Chinese, Japanese, Korean or Cyrillic name
  left nothing to match on, so a DS game either got no cover or got someone else's. PicoDex now
  reads the title the ROM carries inside itself and matches on that. And when there is nothing to go
  on it leaves the cover empty rather than guessing: better none than the wrong one.
  ([#6](https://github.com/rasalopa/picodex/issues/6))
- **No more kiosk demos where the real cover should be.** The catalogs file demo and beta builds
  under the same name as the game, and the pick was whichever came first — Mario Kart DS ended up
  with a kiosk build's box. On the DS catalog that went from 137 games to one.
- **The cover batch stopped racing itself.** On a card without a `covers/nds` folder yet, four
  workers created it and wrote at the same time and most of the batch failed. Reported from a real
  card where 25 of 36 covers came back as errors.
- **Russian follows the changelog now**, thanks to [@BrooksPMA](https://github.com/BrooksPMA) again.

## 0.9.0 — 2026-08-31

- **PicoDex speaks Russian, and it came from the community.** [@BrooksPMA](https://github.com/BrooksPMA)
  claimed Russian in the translations issue and had all 397 strings in a pull request the same day.
  Every view, every dialog and every card message, not a partial pass.
- **The open-translations model paid off on its first try.** v0.8.1 made every key optional so a
  language could ship half finished and never hold up a release. This one did not need that safety
  net, but it is what made saying yes easy: read it, run the gate, merge.

## 0.8.1 — 2026-08-26

- **Anyone can translate PicoDex now, and a translation does not have to be finished.** Every key in
  a language file is optional and anything left out reads in English, so thirty strings translated is
  a real contribution rather than a draft. A language that had to be complete before it shipped would
  have blocked every release after it.
- **One registry decides which languages exist.** The footer switch, the date formats, the language
  the page reports and the browser detection all read from it, so adding a language is its own file
  plus two lines. [CONTRIBUTING.md](CONTRIBUTING.md#translations) has the six steps.

## 0.8.0 — 2026-08-26

- **PicoDex speaks Spanish.** The switch is in the footer and it remembers your choice; on a first
  visit it follows your browser. Every view, every dialog and every message, including the ones
  about what is wrong with your card. No i18n library: two typed dictionaries and a hook, and the
  type system refuses a dictionary with a key missing.
- **The "What's new" panel is translated too**, and dates are formatted for the active language
  instead of being written in English.
- **A long game name no longer gets cut short** when you edit its play stats: the title wraps to a
  second line instead of truncating.

## 0.7.0 — 2026-08-14

- **Works with any flashcart that runs Pico Launcher**, not just the DSpico. An R4, a DSTT, an
  Acekard — if the card has a `/_pico` folder, PicoDex understands it.
- **The health check recognises the loader files of every flashcart build** and says which one your
  card carries, like "Loader v1.7.1, the R4 build". A card that used to show unrecognised files
  just because it was not a DSpico now identifies cleanly.
- **The play-stats tab and the Pico Enhanced badge appear only when the card runs the Enhanced
  launcher**, detected from the launcher itself.

## 0.6.0 — 2026-08-10

- **PicoDex remembers the card you had open last time** and offers to reopen it with one click,
  without going through the folder picker again.
- **Cover galleries open from memory.** The covers a system showed once are kept decoded, so
  reopening it, even after a reload, no longer reads and redraws every image off the card.
- **The Covers tab keeps the list of available box art for a week** instead of downloading it on
  every visit, so it still finds covers when GitHub limits how often it can be asked. When that
  happens, the message tells you when to try again.
- **Scanning a large library for missing covers is quicker:** ROM headers are read a few at a time
  instead of one after another.

## 0.5.0 — 2026-08-05

- **The health check works out which Pico Loader release your card is running**, and warns when its
  files came from different releases — a half-finished update the launcher gives no sign of.
- **A compatibility sheet for every NDS game:** what the loader does for it at boot, the save type
  and size it will create, and whether an anti-piracy fix or a game patch applies to your exact ROM
  revision.
- **Clearer warning in the folder banner editor when two systems share a folder:** it says that
  saving changes the icon and name of both, instead of only mentioning that they share one.

## 0.4.0 — 2026-07-26

- **Search and filter the cover gallery:** find games by name (accents ignored) and narrow the grid
  to favorites or completed games.
- **Play stats got box art:** most played, recently played and favorites show each game's cover
  thumbnail.
- **A fresh landing page with feature cards**, plus the in-app "What's new" panel.

## 0.3.1 — 2026-07-22

- **Edit play stats by hand.** Click the play badge on a cover to correct a game's launch count and
  play time. ([#2](https://github.com/rasalopa/picodex/issues/2))

## 0.3.0 — 2026-07-22

- **Homebrew ROMs sharing the `####` placeholder game code no longer bleed** favorites, completed
  marks and stats into each other.
- **The health check stopped offering to clean up the macOS system folders it can never remove.**
  They are shown as an informational note instead.

## 0.2.0 — 2026-07-19

- **Completed-game marks.** A green check on each cover toggles the completed flag, byte-compatible
  with the launcher.
- **The SD health check works on macOS-protected cards** instead of aborting on a `.Trashes` folder.

## 0.1.0 — 2026-07-19

- **First release.** Library overview, per-system cover galleries, a missing-cover scanner with
  automatic box art fetch, and a manual cover picker.
- **Drag-and-drop ROM import**, favorites and play stats, a file-association editor, a folder-banner
  editor and an SD health check.
