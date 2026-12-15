/**
 * French strings for PicoDex, mirroring `en.ts` key by key.
 *
 * Wording conventions:
 * - The reader is addressed as "vous".
 * - "jaquette" is a cover saved on the card; "visuel" is box art from the
 *   libretro-thumbnails catalogue ("visuel de boîte" where it could be read
 *   as something else).
 * - "linker" is what French players call a flashcart.
 * - Launcher, loader, build, homebrew, DSiWare and ROM stay in English, as
 *   French players say them. "build" and "ROM" are feminine; "ROMs",
 *   "homebrews" and "patchs" take an s.
 * - An ordinary space goes before ; : ! ? and inside « », never a no-break
 *   space. Straight quotes only around text shown as it is stored (a
 *   settings.json value, the console's "...").
 */
import type { Dict } from './en';
import type { Translation } from './languages';

export const fr: Translation<Dict> = {
  app: {
    tabs: {
      library: 'Bibliothèque',
      covers: 'Jaquettes',
      stats: 'Pico Enhanced',
      associations: 'Paramètres',
      screenshots: "Captures d'écran",
      health: 'Diagnostic',
    },
    sections: 'Sections',
    openSdFolder: 'La carte SD ouverte',
    reload: 'Actualiser',
    reloading: 'Actualisation…',
    whatsNew: 'Nouveautés',
    footerLicense: 'Open source (MIT) · aucun pistage',
    language: 'Langue',
    /** Label and tooltip of the repository card in the header. */
    repoCard: (slug: string) => `${slug} sur GitHub`,
    repoCardStats: (slug: string, stars: string, forks: string) =>
      `${slug} sur GitHub. Étoiles : ${stars}. Forks : ${forks}.`,
    themeDark: 'Sombre',
    themeLight: 'Clair',
    themeSystem: 'Système',
    /** Label and tooltip of the footer theme button: the pick now, then what a click picks. */
    themeButton: (current: string, next: string) =>
      `Thème : ${current}. Cliquez pour passer au thème ${next}.`,
  },
  welcome: {
    tagline:
      'Gérez la carte SD de Pico Launcher depuis votre navigateur — sur le DSpico ou tout autre linker qui le fait tourner. Vos fichiers ne quittent jamais votre ordinateur.',
    openSd: 'Ouvrir la carte SD',
    opening: 'Ouverture…',
    openLast: (name: string) => `Ouvrir ${name}`,
    lastCardReady: 'La carte que vous aviez ouverte la dernière fois.',
    lastCardAskAgain:
      "La carte que vous aviez ouverte la dernière fois. Votre navigateur vous redemandera l'accès.",
    pickDifferent: 'Choisir une autre carte',
    unsupported:
      'Votre navigateur ne peut pas ouvrir les dossiers de votre ordinateur, et PicoDex en a besoin pour lire votre carte SD. Ouvrez cette page dans Chrome, Edge ou Opera sur un ordinateur de bureau ou un portable.',
    waitingForFolder: 'En attente du dossier…',
    whatsNewButton: 'Nouveautés de PicoDex',
    features: {
      boxArtTitle: 'Jaquettes',
      boxArtBody:
        'Trouve les jeux sans jaquette et récupère des visuels de boîte prêts pour le launcher.',
      libraryTitle: 'Votre bibliothèque',
      libraryBody:
        "Tous les systèmes de votre carte en un coup d'œil, et combien de leurs jeux ont une jaquette.",
      statsTitle: 'Statistiques de jeu',
      statsBody:
        'Favoris, jeux les plus joués et joués récemment, si vous utilisez Pico Launcher Enhanced.',
      healthTitle: 'Diagnostic de la carte',
      healthBody:
        'Repère les fichiers indésirables de macOS, les sauvegardes orphelines et un loader dont les fichiers viennent de versions différentes.',
      bannersTitle: 'Bannières de dossier',
      bannersBody:
        "Donnez à chaque dossier de système une vraie icône et un nom d'affichage. Nécessite un Pico Launcher plus récent que la v1.3.0.",
      associationsTitle: 'Associations de fichiers',
      associationsBody:
        "Choisissez l'émulateur qui ouvre chaque type de ROM, sans modifier de fichiers à la main.",
    },
  },
  sd: {
    scanningLibrary: 'Analyse de la bibliothèque…',
    scanningLibraryCount: (count: number) => `Analyse de la bibliothèque… ${count} fichiers`,
    readingCovers: 'Lecture des jaquettes…',
    readingLauncherData: 'Lecture des données du launcher…',
    waitingAccess: "En attente de l'accès à la carte…",
    needsAccess: (name: string) =>
      `PicoDex a besoin de votre autorisation pour ouvrir ${name}. Appuyez de nouveau sur Ouvrir ${name} et autorisez l'accès quand votre navigateur le demande.`,
    noPicoAnymore:
      "PicoDex ne trouve pas le dossier /_pico sur cette carte. Si la carte n'est pas connectée, connectez-la d'abord. Appuyez ensuite sur Ouvrir la carte SD et choisissez-la.",
    noPicoPickRoot:
      "PicoDex ne trouve pas de dossier /_pico à cet endroit. Choisissez la racine de la carte SD, pas un dossier à l'intérieur. Si c'est déjà le cas, Pico Launcher n'est pas encore installé sur cette carte.",
    noPicoOnCard:
      "PicoDex n'a pas pu enregistrer votre modification, car il ne trouve plus le dossier /_pico sur la carte. Vérifiez que la carte est toujours connectée, puis appuyez sur Actualiser.",
    fsDenied:
      "Votre ordinateur a empêché PicoDex d'accéder à un fichier ou à un dossier de la carte. En général, cela signifie que la carte est verrouillée ou en lecture seule. Vérifiez le bouton de verrouillage sur le côté de la carte SD ou de son adaptateur, déverrouillez-la si besoin, puis reconnectez la carte et appuyez sur Actualiser.",
    fsNotFound:
      "PicoDex ne trouve plus la carte, ou un fichier qu'elle contient. Vérifiez que la carte est toujours connectée, puis appuyez sur Actualiser.",
  },
  errors: {
    rateLimited:
      'GitHub limite les recherches de visuels pour le moment. Réessayez dans une heure.',
    rateLimitedUntil: (time: string) =>
      `GitHub limite les recherches de visuels jusqu'à ${time}. Réessayez après cette heure-là.`,
    catalogFailed: (status: number) =>
      `GitHub n'a pas pu envoyer la liste des visuels (erreur ${status}). Réessayez dans quelques minutes.`,
    catalogUnreadable:
      'La réponse de GitHub ne contenait pas la liste des visuels. Réessayez dans quelques minutes.',
    imageDownloadFailed: (status: number): string =>
      status === 404
        ? "Ce visuel n'est plus disponible."
        : `Le visuel n'a pas pu être téléchargé (erreur ${status}). Réessayez dans quelques minutes.`,
    imageUnreadable: 'PicoDex ne peut pas lire cette image.',
    canvasFailed: "Votre navigateur n'a pas pu dessiner l'image. Rechargez la page et réessayez.",
    offline: "PicoDex n'a pas pu joindre GitHub. Vérifiez votre connexion Internet et réessayez.",
  },
  associations: {
    title: 'Associations de fichiers',
    openCard: 'Ouvrez une carte SD pour modifier les associations de fichiers.',
    // Sentences that wrap a <code> element are split in parts; the JSX joins them.
    noSettings1: 'Aucun fichier ',
    noSettings2: " trouvé — lancez une fois Pico Launcher sur votre linker pour qu'il crée ",
    noSettings3: ', puis appuyez sur Actualiser.',
    settingsInvalid1: 'PicoDex a trouvé ',
    settingsInvalid2:
      " mais ne peut pas le lire : ce n'est pas un fichier de paramètres valide. Ne lancez pas Pico Launcher tant qu'il n'est pas corrigé : si le launcher ne peut pas le lire non plus, il le remplace par un fichier par défaut et vous perdriez vos associations de fichiers. Ouvrez-le dans un éditeur de texte et cherchez s'il manque une virgule, un guillemet ou un crochet près de l'endroit indiqué ci-dessous, ou remettez une copie que vous aviez gardée. Appuyez ensuite sur Actualiser.",
    settingsBom1: 'PicoDex a trouvé ',
    settingsBom2:
      ", mais il commence par une marque d'ordre des octets (BOM), une marque invisible que certains éditeurs ajoutent à l'enregistrement. Le launcher ne peut pas lire un fichier qui commence ainsi et le remplacerait par un fichier par défaut : vous perdriez vos associations de fichiers. Ne lancez pas encore Pico Launcher : ouvrez le fichier dans un éditeur de texte, enregistrez-le en UTF-8 sans BOM, puis appuyez sur Actualiser.",
    settingsNotObject1: 'PicoDex a trouvé ',
    settingsNotObject2:
      ", mais il ne contient pas de paramètres : son contenu n'est pas un objet JSON, il n'y a donc aucune association de fichiers à afficher. Remplacez son contenu par {} ou supprimez le fichier, puis appuyez sur Actualiser.",
    settingsUnreadable1: 'PicoDex a trouvé ',
    settingsUnreadable2:
      " mais n'a pas pu l'ouvrir. Un autre programme l'utilise peut-être, ou la carte a un problème. Ne lancez pas Pico Launcher tant que PicoDex ne peut pas l'ouvrir : si le launcher ne peut pas le lire non plus, il le remplace par un fichier par défaut et vous perdriez vos associations de fichiers. Fermez les programmes qui utilisent la carte, puis appuyez sur Actualiser.",
    settingsDetail: 'Détails : ',
    notRead:
      "PicoDex n'a pas pu terminer la lecture de cette carte, il ne peut donc pas savoir si settings.json s'y trouve. Corrigez le problème indiqué ci-dessus, puis appuyez sur Actualiser.",
    intro1:
      "Choisissez l'application que le launcher ouvre pour chaque extension de fichier. Les associations sont enregistrées dans ",
    intro2: '.',
    emptyList: 'Aucune association de fichiers pour le moment — ajoutez-en une ci-dessous.',
    extension: 'Extension',
    appPath: "Chemin de l'application",
    actions: 'Actions',
    pathFor: (ext: string) => `Chemin de l'application pour les fichiers .${ext}`,
    removeFor: (ext: string) => `Supprimer l'association .${ext}`,
    remove: 'Supprimer',
    add: 'Ajouter',
    invalidExt: "Saisissez les lettres de l'extension, par exemple nes.",
    hint: "Saisissez l'extension sans le point. Chemins d'émulateurs courants : ",
    picoMissing:
      "Rien n'a été enregistré : PicoDex ne trouve plus le dossier /_pico sur la carte. Vérifiez que la carte est toujours connectée, appuyez sur Actualiser et enregistrez à nouveau.",
    restartWarning:
      "Une fois enregistrées, vos modifications s'appliquent au prochain démarrage de Pico Launcher sur votre DS.",
    emptyPaths:
      "Les chemins d'application ne peuvent pas être vides. Remplissez ou supprimez les lignes vides.",
    discard: 'Annuler les modifications',
    saveToSd: 'Enregistrer sur la SD',
    saving: 'Enregistrement…',
  },
  exitCombo: {
    title: 'Touches pour quitter le jeu',
    intro:
      'Les touches à maintenir dans un jeu DS pour revenir à Pico Launcher. PicoDex les enregistre sous exitCombo dans /_pico/settings.json.',
    keys: 'Touches de sortie',
    keyNames: {
      L: 'L',
      R: 'R',
      Up: 'Haut',
      Down: 'Bas',
      Left: 'Gauche',
      Right: 'Droite',
      Start: 'Start',
      Select: 'Select',
    },
    useDefault: 'Rétablir par défaut',
    problems: {
      otherKeys:
        'Seules les touches L, R, Start, Select et la croix directionnelle sont utilisables.',
      tooFew: 'Choisissez au moins trois touches.',
      noStartOrSelect: 'Choisissez aussi Start ou Select.',
      leftAndRight: 'Gauche et Droite ne peuvent pas être maintenues en même temps.',
      upAndDown: 'Haut et Bas ne peuvent pas être maintenues en même temps.',
      resetKeys:
        'Beaucoup de jeux redémarrent quand L, R, Start et Select sont maintenues ensemble, avant que la sortie puisse agir.',
    },
    storedIgnored: (text: string) =>
      `settings.json contient "${text}", qui n'est pas une combinaison valide : la sortie reste donc sur L+R+Droite+Select.`,
    oldLoader:
      'Le Pico Loader de cette carte ne lit pas ces touches : la sortie reste donc sur L+R+Droite+Select. Il faut un Pico Loader Enhanced plus récent que la v1.0.1.',
    launcher:
      "Pour parvenir jusqu'au loader, ces touches nécessitent un Pico Launcher Enhanced plus récent que la v1.11.0. Les versions antérieures et le launcher officiel suppriment exitCombo de settings.json dès leur premier enregistrement.",
  },
  statsEditor: {
    dialogLabel: (game: string) => `Modifier les statistiques de jeu de ${game}`,
    title: (game: string) => `Modifier les statistiques — ${game}`,
    close: 'Fermer',
    launches: 'Lancements',
    playTime: 'Temps de jeu',
    hours: 'Heures',
    minutes: 'Minutes',
    cancel: 'Annuler',
    save: 'Enregistrer',
    saving: 'Enregistrement…',
  },
  saveNames: {
    dialogLabel: (game: string) => `Nommer les sauvegardes de ${game}`,
    title: (game: string) => `Noms des sauvegardes : ${game}`,
    close: 'Fermer',
    hint: 'La console affiche environ 13 caractères ; pour les noms plus longs, elle montre le début et la fin avec "..." au milieu.',
    mainSave: 'Sauvegarde principale',
    slotName: (slot: number) => `Sauvegarde ${slot}`,
    lastPlayed: (date: string) => `Dernière partie : ${date}`,
    cannotDraw: (char: string) => `La console ne peut pas afficher ${char}`,
    tooLong: (max: number) => `${max} caractères au maximum`,
    cancel: 'Annuler',
    save: 'Enregistrer',
    saving: 'Enregistrement…',
  },
  changelog: {
    dialogLabel: 'Nouveautés de PicoDex',
    title: 'Nouveautés',
    close: 'Fermer',
    fullNotes: 'Notes de version complètes sur GitHub',
  },
  dropImport: {
    // Row status labels, one per import phase.
    queued: 'En attente',
    copying: 'Copie…',
    added: 'Ajoutée',
    addedCover: 'Ajoutée, jaquette récupérée',
    addedNoCover: 'Ajoutée, aucune jaquette trouvée',
    duplicate: 'Ignorée (déjà sur la carte ou déposée deux fois)',
    skipped: 'Ignorée (déjà sur la carte)',
    unknownType: "Ignorée (ce n'est pas un fichier ROM pris en charge)",
    failed: 'Échec',
    failedWith: (message: string) => `Échec (${message})`,
    gamesDirError: "Impossible d'ouvrir le dossier Games de la carte",
    overlayBusy: 'Importation en cours…',
    overlayDrop: 'Déposez des ROMs pour les ajouter à votre carte',
    resultsLabel: "Résultats de l'importation des ROMs",
    importing: 'Importation des ROMs…',
    finished: 'Importation terminée',
    addedCount: (count: number) => (count === 1 ? '1 ajoutée' : `${String(count)} ajoutées`),
    dismissLabel: "Fermer les résultats de l'importation",
    busyTitle: 'Importation en cours',
    dismiss: 'Fermer',
  },
  stats: {
    // Minutes rendered as a play-time string (125 → "2h 5min"); each language owns its unit abbreviations.
    duration: (minutes: number) => `${Math.floor(minutes / 60)}h ${minutes % 60}min`,
    favorite: 'Favori',
    noStatsTitle: 'Pas encore de statistiques de jeu',
    // Rendered right after the "Pico Launcher Enhanced" link, which the JSX places first.
    noStatsBody:
      'enregistre le nombre de lancements, le temps de jeu et les favoris de chaque jeu. Lancez un jeu depuis le launcher et il apparaîtra ici.',
    gamesPlayed: 'Jeux joués',
    favorites: 'Favoris',
    completed: 'Complétés',
    totalLaunches: 'Lancements au total',
    totalPlayTime: 'Temps de jeu total',
    mostPlayed: 'Les plus joués',
    recentlyPlayed: 'Joués récemment',
    game: 'Jeu',
    launches: 'Lancements',
    playTime: 'Temps de jeu',
    noneLaunched: "Aucun jeu n'a encore été lancé.",
    noFavorites:
      'Pas encore de favoris — appuyez sur X sur un jeu dans le launcher pour en ajouter un.',
  },
  covers: {
    regionLabel: 'Jaquettes',
    title: 'Jaquettes',
    openCard: 'Ouvrez une carte SD pour gérer les jaquettes.',
    intro:
      "Trouve les jeux de votre carte qui n'ont pas de jaquette et télécharge pour eux des visuels de boîte depuis libretro-thumbnails. Les jaquettes sont enregistrées directement sur votre carte, prêtes pour le launcher.",
    scanFailed: (message: string) => `Échec de l'analyse : ${message}`,
    scanning: (done: number, total: number) => `Analyse ${done}/${total}…`,
    fetchResults: 'Résultats de la récupération',
    fetchingCounter: (done: number, total: number) =>
      `Récupération des jaquettes — ${done}/${total} terminées`,
    batchFinished: (written: number, noMatch: number, failed: number) =>
      `Terminé : ${written} enregistrées · ${noMatch} introuvables · ${failed} en échec`,
    writtenCoverAlt: (fileName: string) => `Jaquette enregistrée pour ${fileName}`,
    jobStatus: {
      pending: 'En attente',
      matched: 'Téléchargement…',
      written: 'Enregistrée',
      'no-match': 'Aucune correspondance',
      error: 'Échec',
    },
    viaBannerTitle: 'trouvé grâce au nom enregistré dans le jeu',
    noBoxartFound:
      'Aucun visuel trouvé. Vous pouvez en choisir un à la main avec le crayon sur la jaquette du jeu, dans la Bibliothèque.',
    unknownError: 'Erreur inconnue',
    catalogUnavailable:
      'Impossible de télécharger la liste des visuels. Vérifiez votre connexion Internet et réessayez.',
    coversDirFailed:
      "Impossible d'ouvrir le dossier _pico/covers de votre carte. Vérifiez que la carte est toujours connectée et réessayez.",
    noGames: 'Aucun jeu trouvé sur cette carte SD.',
    allCovered: (count: number) =>
      count === 1 ? 'Votre jeu a déjà une jaquette.' : `Les ${count} jeux ont déjà une jaquette.`,
    missingRegionLabel: 'Jeux sans jaquette',
    missingTitle: 'Jaquettes manquantes',
    selectAll: 'Tout sélectionner',
    selectNone: 'Tout désélectionner',
    fetching: 'Récupération…',
    fetchCount: (count: number) =>
      count === 1 ? 'Récupérer 1 jaquette' : `Récupérer ${count} jaquettes`,
    noGamecode:
      'pas de code du jeu : la jaquette dépend donc du nom du fichier (renommer le fichier la fait perdre)',
  },
  coverPicker: {
    dialogLabel: (game: string) => `Changer la jaquette de ${game}`,
    title: (game: string) => `Changer la jaquette — ${game}`,
    close: 'Fermer',
    searchPlaceholder: (system: string) => `Rechercher des visuels ${system}…`,
    searchLabel: 'Rechercher des visuels',
    ownImageHint:
      "N'importe quel PNG ou JPG convient. Il est étiré pour remplir la jaquette, comme les visuels téléchargés.",
    catalogFailed: (message: string) =>
      `Impossible de télécharger la liste des visuels. Vous pouvez appuyer sur Réessayer, ou utiliser une image de votre ordinateur dans l'onglet suivant. Détails : ${message}`,
    retry: 'Réessayer',
    loadingCatalog: 'Chargement du catalogue de visuels…',
    noMatches: (query: string) => `Aucun visuel ne correspond à « ${query} ».`,
    current: 'Actuelle',
    currentAlt: (game: string) => `Jaquette actuelle de ${game}`,
    newCover: 'Nouvelle',
    composingPreview: "Préparation de l'aperçu…",
    newAlt: (game: string) => `Aperçu de la nouvelle jaquette de ${game}`,
    previewFailed: (message: string) =>
      `Impossible de préparer cette image. Réessayez ou choisissez-en une autre. Détails : ${message}`,
    writeFailed: (message: string) => `Impossible d'enregistrer sur la carte. ${message}`,
    // Rendered before a <code> path; the JSX adds the space and the path.
    writes: 'Enregistre dans',
    writing: 'Écriture…',
    coversDirMissing: "Impossible d'ouvrir le dossier _pico/covers de votre carte.",
    iconHint:
      "La petite image à côté du nom du jeu dans la liste du launcher. Les jeux DS ont généralement la leur, et celle-ci la remplace. Les autres systèmes n'en ont pas, celle-ci en ajoute donc une. Votre image est ajustée en 32×32 sans être déformée, et les parties transparentes restent transparentes.",
    iconNone: "Pas d'icône personnalisée",
    iconNeedsNewer:
      "Les icônes personnalisées nécessitent un Pico Launcher plus récent que la v1.3.0. Avec la version v1.3.0, l'icône est enregistrée sur la carte, mais la console continue d'afficher celle du jeu.",
    iconInvalidOnCard:
      "Le fichier d'icône sur la carte n'est pas au format que lit le launcher, la console affiche donc une icône vide. En enregistrer une nouvelle le remplace.",
    iconBannerNote:
      "Ce jeu a son propre fichier de bannière dans _pico/banners, et le launcher prend l'icône dans ce fichier. Une icône enregistrée ici ne s'afficherait pas. Pour utiliser votre propre icône, sortez d'abord ce fichier de bannière de _pico/banners.",
    iconCurrentAlt: (game: string) => `Icône actuelle de ${game}`,
    iconNewAlt: (game: string) => `Aperçu de la nouvelle icône de ${game}`,
    iconsDirMissing: "Impossible d'ouvrir le dossier _pico/icons de votre carte.",
    tabBoxArt: 'Visuels',
    tabCoverFile: 'Jaquette depuis votre ordinateur',
    tabIconFile: 'Icône depuis votre ordinateur',
    topScreen: 'Écran supérieur',
    bottomScreen: 'Écran inférieur',
    save: 'Enregistrer',
    nothingToSave: "Choisissez d'abord une jaquette ou une icône",
    builtInIconAlt: (game: string) => `Icône intégrée à ${game}`,
    bannerIconAlt: (game: string) => `Icône du fichier de bannière de ${game}`,
  },
  library: {
    overviewLabel: 'Aperçu de la bibliothèque',
    games: 'Jeux',
    systems: 'Systèmes',
    favorites: 'Favoris',
    playTime: 'Temps de jeu',
    // Formats a minute total as "Xh Ymin" (e.g. 125 → "2h 5min").
    playTimeValue: (totalMinutes: number) => {
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return `${String(hours)}h ${String(minutes)}min`;
    },
    // Sentence around three <code> elements (/_pico, Games/nds, roms/); the JSX joins the parts.
    noGames1: 'Aucun jeu trouvé sur la carte. PicoDex cherche dans tous les dossiers sauf ',
    noGames2: ', vos jeux peuvent donc se trouver dans ',
    noGames3: ', dans un dossier ',
    noGames4: ' ou ailleurs. Copiez vos jeux sur la carte et appuyez sur Actualiser.',
    gameCount: (count: number) => (count === 1 ? '1 jeu' : `${String(count)} jeux`),
    covers: (covered: number, count: number, approximate: boolean) =>
      `${String(covered)}/${String(count)} jaquettes${approximate ? ' (approx.)' : ''}`,
    approxTitle: (systemLabel: string) =>
      `Estimation. Pour ${systemLabel}, PicoDex compte les fichiers de jaquettes sur votre carte au lieu de vérifier chaque jeu, le résultat peut donc être inexact. L'onglet Jaquettes indique précisément quels jeux n'ont pas de jaquette.`,
    viewGames: 'Voir les jeux →',
    editBannerFor: (systemLabel: string) => `Modifier la bannière du dossier ${systemLabel}`,
    editBannerTitle: (systemLabel: string) =>
      `Modifier la bannière du dossier ${systemLabel} (icône et nom affichés dans le launcher)`,
    cardComponentsLabel: 'Composants de la carte',
    onThisCard: 'Sur cette carte',
    launcher: 'Launcher',
    picoLoader: 'Pico Loader',
    notFound: 'Introuvable',
    enhancedChip: 'Pico Enhanced',
    updatedOn: (date: string) => `· mis à jour le ${date}`,
    apiVersion: (version: number) => `Installé (API v${String(version)})`,
    // Labels for the loader's API capabilities, shown next to the version.
    // Keyed to match loaderApiCapabilities()'s return values.
    capabilities: {
      gameLoading: 'Chargement des jeux',
      returnToLauncher: 'Retour au launcher',
      cheats: 'Codes de triche',
    },
  },
  compat: {
    dialogLabel: (title: string) => `Compatibilité du loader pour ${title}`,
    kicker: 'Compatibilité du loader',
    close: 'Fermer',
    noHeader:
      "PicoDex n'a pas pu lire ce fichier de jeu, il ne peut donc pas indiquer ce que le loader en fait. Le fichier est peut-être endommagé ou copié en partie seulement : essayez de le copier à nouveau sur la carte.",
    noGameCode:
      "Ce fichier de jeu n'a pas de code du jeu lisible, ce qui est courant avec les homebrews. PicoDex a besoin de ce code pour vérifier le jeu, il n'y a donc rien à afficher ici. Si le jeu démarre, il n'y a rien à faire.",
    noLists:
      "Les fichiers du loader dont cette vérification a besoin (aplist.bin, savelist.bin, patchlist.bin) ne sont pas dans /_pico. L'onglet Diagnostic indique quels fichiers du loader manquent.",
    revisionUnreadable: 'révision inconnue (le loader la traite comme la révision 0)',
    revision: (n: number) => `révision ${String(n)}`,
    apLabel: 'Correctif anti-piratage',
    saveLabel: 'Sauvegarde',
    patchLabel: 'Patch spécifique au jeu',
    // Display labels for the loader's save memory types.
    saveTypes: {
      none: 'Aucun',
      eeprom: 'EEPROM',
      flash: 'Flash',
      nand: 'NAND',
      unknown: 'Inconnu',
    },
    // Amber-warning sentence for a version mismatch: entries exist for this
    // game but none for the ROM's revision. When the header revision was
    // unreadable the loader assumed revision 0, so the wording softens.
    mismatch: (kind: 'fix' | 'patch', entryVersions: number[], romVersion: number | null) => {
      const thing = kind === 'fix' ? 'un correctif' : 'un patch';
      const noun = entryVersions.length === 1 ? 'la révision' : 'les révisions';
      const revs = entryVersions.join(', ');
      const romPart =
        romVersion === null
          ? "la révision de votre copie n'a pas pu être lue (le loader suppose alors la révision 0)"
          : `votre copie est la révision ${String(romVersion)}`;
      return `Le loader a ${thing} pour ${noun} ${revs} de ce jeu, mais ${romPart}, il n'est donc pas utilisé. Si le jeu se fige ou se comporte mal, cela peut venir de là.`;
    },
    ap: {
      notListed: "Absent d'aplist.bin. La plupart des jeux n'ont pas besoin de ce correctif.",
      skipped: 'Inutile. Le loader saute cette étape pour les homebrews et le DSiWare.',
      applies: (dsProtectVersion: string | null) =>
        `Corrigé au démarrage par le loader (DS Protect ${dsProtectVersion ?? 'inconnu'}).`,
      listUnavailable:
        "aplist.bin est absent de /_pico ou illisible, ce point ne peut donc pas être vérifié. Le loader a besoin de ce fichier : consultez l'onglet Diagnostic.",
    },
    save: {
      homebrewNone: 'Le loader ne crée aucun fichier de sauvegarde pour les homebrews.',
      dsiWareNone: 'Ce jeu DSiWare ne sauvegarde pas.',
      dsiWare: (pubSize: string, prvSize: string | null) =>
        `Sauvegarde dans un .pub de ${pubSize}${prvSize ? ` et un .prv de ${prvSize}` : ''} à côté du jeu.`,
      nandHeader: (size: string) => `NAND, ${size}`,
      defaultSize:
        'Absent de savelist.bin, le loader crée donc un fichier de sauvegarde de 512 Ko.',
      none: 'Aucune — ce jeu ne sauvegarde pas.',
      listed: (type: string, size: string) => `${type}, ${size}`,
    },
    patch: {
      notListed: "Absent de patchlist.bin. La plupart des jeux n'ont pas besoin de patch.",
      skipped: 'Inutile. Le loader ne patche pas les homebrews.',
      applied: (count: number) =>
        count === 1
          ? '1 patch appliqué au démarrage.'
          : `${String(count)} patchs appliqués au démarrage.`,
      listUnavailable:
        "patchlist.bin est absent de /_pico ou illisible, ce point ne peut donc pas être vérifié. Les anciennes versions de pico-loader n'ont pas ce fichier, et mettre à jour le loader l'ajoute.",
    },
    // Explanatory hints, per row and per ROM kind. They cannot be fixed
    // strings: the retail wording talks about the list this row reads, which
    // is meaningless for a ROM whose kind means the loader never reaches that
    // step, and the save hint describes recreating a cartridge chip, which
    // flatly contradicts "creates no save file for homebrew" sitting right
    // above it.
    hints: {
      ap: {
        retail:
          "Certains jeux se figent volontairement quand ils détectent un linker. Le loader l'empêche au démarrage, grâce à aplist.bin et à quelques correctifs intégrés au loader lui-même. PicoDex ne peut vérifier qu'aplist.bin.",
        dsiware:
          "La protection anti-piratage concerne les cartouches. Les titres DSiWare n'ont jamais été sur cartouche, le loader n'exécute donc pas du tout cette étape pour eux.",
        homebrew:
          "La protection anti-piratage est propre aux jeux officiels. Le loader n'applique rien de ce mécanisme aux homebrews, il n'y a donc rien à vérifier.",
      },
      save: {
        retail:
          "Les cartouches d'origine contiennent une puce de sauvegarde. Le loader la remplace par un fichier de sauvegarde sur votre carte SD.",
        dsiware:
          'Les jeux DSiWare sauvegardent dans des fichiers, pas sur une puce de cartouche. Le loader crée ces fichiers à côté du jeu, aux tailles demandées par le jeu.',
        homebrew:
          'Les homebrews gèrent leurs propres fichiers sur la carte SD, le loader ne leur crée donc pas de sauvegarde. Tout ce que cette ROM sauvegarde, elle le sauvegarde elle-même.',
      },
      patch: {
        retail:
          "Quelques jeux ont besoin d'un petit correctif pour fonctionner correctement depuis un linker. Le loader l'applique au démarrage, depuis patchlist.bin ou depuis des correctifs intégrés au loader lui-même. PicoDex ne peut vérifier que patchlist.bin.",
        dsiware:
          "Quelques jeux ont besoin d'un petit correctif pour fonctionner correctement depuis un linker, et les jeux DSiWare peuvent aussi en recevoir un. Le loader l'applique au démarrage, depuis patchlist.bin ou depuis des correctifs intégrés au loader lui-même. PicoDex ne peut vérifier que patchlist.bin.",
        homebrew:
          "Ces correctifs sont destinés aux jeux officiels. Le loader n'en applique aucun aux homebrews, qui fonctionnent tels quels.",
      },
    },
  },
  banner: {
    dialogLabel: (system: string) => `Modifier la bannière de dossier de ${system}`,
    heading: (path: string) => `Bannière de dossier — ${path}/`,
    close: 'Fermer',
    sharedNote: (others: string, last: string) =>
      `Ce dossier contient ${others} et ${last}. Ils partagent une seule bannière : enregistrer ici change l'icône et le nom de tous.`,
    loadFailed: (detail: string) => `Impossible de lire la bannière actuelle : ${detail}`,
    readingCurrent: 'Lecture de la bannière actuelle…',
    previewLabel: 'Aperçu de la bannière',
    titleLabel: 'Titre',
    titlePlaceholder: 'Titre du dossier affiché par le launcher',
    iconLegend: 'Icône',
    iconSource: "Source de l'icône",
    keepCurrent: "Garder l'actuelle",
    fromImage: 'Depuis une image',
    fromGame: 'Depuis un jeu',
    imageFileLabel: "Fichier image de l'icône",
    needsNewer:
      "Les bannières de dossier nécessitent un Pico Launcher plus récent que la v1.3.0. Avec la version v1.3.0, la console garde le nom et l'icône ordinaires du dossier.",
    imageHint:
      "Votre image est redimensionnée en 32×32 et réduite à 15 couleurs. L'aperçu ci-dessus montre exactement son rendu sur la DS.",
    imageFailed: (detail: string) => `Impossible de lire l'image : ${detail}`,
    gamePicker: "Jeu dont prendre l'icône",
    chooseGame: 'Choisissez un jeu…',
    readingRom: 'Lecture de la bannière de la ROM…',
    noRomBanner: "Cette ROM n'a pas d'icône de bannière.",
    cannotOpen: (path: string) => `Impossible d'ouvrir ${path}`,
    removeConfirm: (file: string) => `Supprimer ${file} ?`,
    remove: 'Supprimer',
    removing: 'Suppression…',
    cancel: 'Annuler',
    removeBanner: 'Supprimer la bannière',
    writes: 'Écrit dans ',
    writing: 'Écriture…',
    saveBanner: 'Enregistrer la bannière',
    writeFailed: (detail: string) => `Échec de l'écriture : ${detail}`,
    removeFailed: (detail: string) => `Échec de la suppression : ${detail}`,
  },
  gallery: {
    sectionLabel: (system: string) => `Jeux ${system}`,
    back: '← Bibliothèque',
    shownOf: (shown: number, total: number) => `${shown} sur ${total}`,
    gameCount: (count: number) => (count === 1 ? '1 jeu' : `${count} jeux`),
    searchPlaceholder: (system: string) => `Rechercher dans ${system}…`,
    searchLabel: (system: string) => `Rechercher des jeux ${system}`,
    filters: 'Filtres',
    favorites: 'Favoris',
    completed: 'Complétés',
    loadError: (message: string) => `Impossible de charger les jaquettes : ${message}`,
    loadingCovers: (done: number, total: number) => `Chargement des jaquettes ${done}/${total}…`,
    noGames: (system: string) => `Aucun jeu ${system} sur cette carte SD.`,
    noMatches: 'Aucun jeu ne correspond à votre recherche.',
    playTime: (hours: number, minutes: number) => `${hours}h ${minutes}min`,
    launches: (count: number) => `${count}x`,
    coverAlt: (title: string) => `Jaquette de ${title}`,
    changeCover: (title: string) => `Changer la jaquette de ${title}`,
    resolving: 'Lecture du jeu…',
    pickBoxArt: 'Choisir le bon visuel',
    toggleFavorite: (title: string) => `Ajouter ou retirer ${title} des favoris`,
    removeFavorite: 'Retirer des favoris',
    markFavorite: 'Ajouter aux favoris',
    toggleCompleted: (title: string) => `Marquer ${title} comme complété ou non`,
    unmarkCompleted: 'Ne plus marquer comme complété',
    markCompleted: 'Marquer comme complété',
    editStats: (title: string) => `Modifier les statistiques de jeu de ${title}`,
    correctStats: 'Corriger le nombre de lancements et le temps de jeu',
    nameSaves: (title: string, count: number) => `Nommer les ${count} sauvegardes de ${title}`,
    nameSavesHint: (count: number) =>
      `${count} sauvegardes : nommez-les pour le sélecteur de sauvegardes`,
    loaderCompat: (title: string) => `Compatibilité du loader pour ${title}`,
    loaderCompatHint: 'Ce que le loader fait pour ce jeu',
  },
  health: {
    title: 'Diagnostic de la carte',
    openCard: 'Ouvrez une carte SD pour lancer un diagnostic.',
    intro:
      "Recherche sur la carte les fichiers indésirables de macOS, les fichiers du loader manquants, les sauvegardes orphelines et les jaquettes orphelines. Rien n'est supprimé sans confirmation.",
    scanCard: 'Analyser la carte',
    scanning: 'Analyse…',
    scanningCount: (count: number) =>
      count === 1 ? 'Analyse… 1 fichier' : `Analyse… ${count} fichiers`,
    libraryRereadFailed:
      "PicoDex n'a pas pu lire les jeux de votre carte (voir l'erreur ci-dessus), il a donc arrêté l'analyse. Vérifiez que la carte est toujours connectée, puis appuyez de nouveau sur Analyser la carte.",
    scannedFiles: (count: number) =>
      count === 1 ? '1 fichier analysé.' : `${count} fichiers analysés.`,
    skippedFolders: (count: number) =>
      count === 1
        ? "1 dossier ignoré, que votre ordinateur n'a pas laissé PicoDex ouvrir (normal pour les dossiers système) :"
        : `${count} dossiers ignorés, que votre ordinateur n'a pas laissé PicoDex ouvrir (normal pour les dossiers système) :`,
    // ConfirmDelete's two-step prompt
    deleting: 'Suppression…',
    yesDelete: 'Oui, supprimer',
    no: 'Non',
    junkTitle: 'Fichiers indésirables de macOS',
    junkNone: 'Aucun fichier indésirable de macOS trouvé.',
    junkCount: (count: number, size: string) =>
      count === 1 ? `1 fichier indésirable (${size})` : `${count} fichiers indésirables (${size})`,
    // Sentences that wrap <code>/<a>/<strong> elements are split in parts; the JSX joins them.
    // junkKinds1 follows junkCount whatever the count, so it must not agree with it.
    junkKinds1: 'que macOS laisse derrière lui : fichiers ',
    junkKinds2: ' et ',
    junkKinds3: '. Vous pouvez les supprimer sans risque.',
    showJunk: 'Afficher les fichiers indésirables',
    junkCleanLabel: (count: number) =>
      count === 1 ? 'Supprimer 1 fichier' : `Supprimer ${count} fichiers`,
    junkConfirmLabel: (count: number) =>
      count === 1
        ? 'Confirmer la suppression de 1 fichier ?'
        : `Confirmer la suppression de ${count} fichiers ?`,
    junkDeleteFailed: (files: string) =>
      `Impossible de supprimer : ${files}. Ils n'affectent pas le launcher, vous pouvez donc les laisser.`,
    macosKeeps1: 'macOS garde ',
    macosKeeps2:
      " sur la carte et les recrée chaque fois que vous la branchez sur un Mac. Ils n'affectent pas le launcher, vous pouvez donc les laisser.",
    fsevents1: " ne contient qu'un fichier ",
    fsevents2:
      ', qui empêche macOS de tenir un journal des modifications de fichiers sur la carte. Laissez-le tel quel.',
    loaderTitle: 'Fichiers du loader',
    loaderAllPresent: 'Tous les fichiers requis du loader sont présents.',
    loaderMissing1: 'Il manque ',
    loaderMissing2: ' — le loader en a besoin pour lancer les jeux.',
    downloadFrom1: 'Téléchargez-les depuis les ',
    downloadReleases: 'versions de pico-loader',
    downloadFrom2: ' et copiez les fichiers dans ',
    downloadFrom3: '.',
    loaderIs: 'Loader ',
    orJoiner: ' ou ',
    loaderBuild1: ', build ',
    loaderBuild2: '.',
    loaderEnd: '.',
    ambiguityIdentical:
      ' Ces versions ont exactement les mêmes fichiers, peu importe donc laquelle vous avez.',
    ambiguityIncomplete:
      " PicoDex ne peut pas savoir laquelle, car les fichiers qui les distinguent sont absents ou non reconnus. Si vos jeux démarrent, il n'y a rien à faire.",
    releasesBehind1: (count: number, atLeast: boolean) =>
      `${atLeast ? 'Au moins ' : ''}${count} ${count === 1 ? 'version' : 'versions'} de retard sur la `,
    releasesBehind2:
      '. Pour mettre à jour, téléchargez-la depuis les versions de pico-loader et copiez tous ses fichiers dans /_pico.',
    newestKnownCandidate: (tag: string) =>
      `L'une d'elles est la ${tag}, la version la plus récente que PicoDex connaisse : vous êtes donc peut-être déjà à jour.`,
    newestKnownMaybe:
      "C'est la version la plus récente que PicoDex connaisse. Il en existe peut-être une plus récente.",
    newestRelease: "C'est la version la plus récente.",
    mixed1: (agreeing: number) =>
      agreeing === 1
        ? "Votre loader n'est qu'à moitié à jour : 1 de ses fichiers vient de la "
        : `Votre loader n'est qu'à moitié à jour : ${agreeing} de ses fichiers viennent de la `,
    mixed2: ', mais ',
    andJoiner: ' et ',
    mixed3: (count: number) =>
      `${count === 1 ? "n'en vient pas" : "n'en viennent pas"}. Cela arrive généralement quand on copie une partie des fichiers sans le reste.`,
    copyAgain1: 'Copiez-les tous à nouveau depuis une seule ',
    copyAgainRelease: 'version de pico-loader',
    copyAgainOverwrites:
      ". Cela remplace aussi les fichiers que PicoDex ne reconnaît pas (listés ci-dessous) : si vous en avez modifié à la main, gardez-en d'abord une copie.",
    copyAgainEnd: '.',
    unrecognisedAll:
      "PicoDex ne reconnaît aucun de ces fichiers, il ne peut donc pas savoir quelle version du loader vous avez. Cela arrive quand ils viennent d'une version plus récente que PicoDex ou qu'ils ont été modifiés à la main. Si vos jeux démarrent, il n'y a rien à faire.",
    unrecognisedListed1:
      'PicoDex ne reconnaît pas ces fichiers, il les a donc écartés pour déterminer la version : ',
    unrecognisedListed2: '. Cela arrive quand ils ont été modifiés à la main (courant avec ',
    unrecognisedListed3:
      "), quand ils viennent d'une version du loader plus récente que PicoDex ou de votre propre build.",
    unrecognisedFine: "Si vos jeux démarrent, il n'y a rien à faire.",
    githubNewer1: 'La version la plus récente de pico-loader sur GitHub est la ',
    githubNewer2: (tag: string) =>
      `. PicoDex ne connaît pas encore la ${tag}, il ne peut donc pas savoir si votre carte l'a déjà. Si vous la voulez, téléchargez-la depuis les versions de pico-loader et copiez tous ses fichiers dans /_pico.`,
    unreadable:
      "PicoDex n'a pas pu ouvrir certains fichiers du loader, il ne les a donc pas vérifiés. Relancez l'analyse et, si le problème persiste, copiez-les à nouveau depuis la version de pico-loader. Fichiers : ",
    optional1: 'Fichiers facultatifs absents de la carte : ',
    optional2: ' — vous pouvez vous en passer.',
    savesTitle: 'Sauvegardes orphelines',
    savesSkipped:
      "Non vérifié : PicoDex n'a trouvé aucun jeu sur la carte, il ne peut donc pas savoir quelles sauvegardes appartiennent à un jeu.",
    savesAllOk: 'Chaque fichier de sauvegarde appartient à un jeu de la carte.',
    savesOrphans: (count: number) =>
      count === 1
        ? "1 fichier de sauvegarde n'appartient à aucun jeu : aucun jeu du même nom ne se trouve dans son dossier, ni dans le dossier parent quand la sauvegarde est dans un dossier saves. Le launcher ne l'utilisera pas. Si vous avez déplacé ou renommé un jeu, déplacez ou renommez sa sauvegarde de la même façon pour conserver votre progression. La suppression est définitive : ne cochez que les sauvegardes dont vous êtes sûr de ne pas avoir besoin."
        : `${count} fichiers de sauvegarde n'appartiennent à aucun jeu : aucun jeu du même nom ne se trouve dans leur dossier, ni dans le dossier parent quand la sauvegarde est dans un dossier saves. Le launcher ne les utilisera pas. Si vous avez déplacé ou renommé un jeu, déplacez ou renommez sa sauvegarde de la même façon pour conserver votre progression. La suppression est définitive : ne cochez que les sauvegardes dont vous êtes sûr de ne pas avoir besoin.`,
    savesDeleteLabel: (count: number) => `Supprimer la sélection (${count})`,
    savesDuplicates: (count: number) =>
      count === 1
        ? "1 jeu a son fichier de sauvegarde en double : un à côté du jeu et un dans le dossier saves. Pico Launcher utilise celui à côté du jeu et TWiLight Menu++ celui du dossier saves, la progression faite dans l'un n'apparaîtra donc pas dans l'autre. PicoDex ne peut pas savoir quelle copie contient votre progression la plus récente, il ne touche donc à aucune des deux. Si vous n'utilisez qu'un seul launcher, l'autre copie est inutile ; si vous utilisez les deux, gardez la copie qui contient votre progression et supprimez l'autre."
        : `${count} jeux ont leur fichier de sauvegarde en double : un à côté du jeu et un dans le dossier saves. Pico Launcher utilise celui à côté du jeu et TWiLight Menu++ celui du dossier saves, la progression faite dans l'un n'apparaîtra donc pas dans l'autre. PicoDex ne peut pas savoir quelle copie contient votre progression la plus récente, il ne touche donc à aucune des deux. Si vous n'utilisez qu'un seul launcher, l'autre copie est inutile ; si vous utilisez les deux, gardez la copie qui contient votre progression et supprimez l'autre.`,
    savesDuplicateBeside: 'à côté du jeu : ',
    savesDuplicateInFolder: 'dans le dossier saves : ',
    savesConfirmLabel: (count: number) =>
      count === 1
        ? 'Confirmer la suppression définitive de 1 fichier de sauvegarde ?'
        : `Confirmer la suppression définitive de ${count} fichiers de sauvegarde ?`,
    coversTitle: 'Jaquettes utilisateur orphelines',
    coversSkipped:
      "Non vérifié : PicoDex n'a trouvé aucun jeu sur la carte, il ne peut donc pas savoir quelles jaquettes appartiennent à un jeu.",
    coversAllOk: 'Chaque jaquette utilisateur appartient à un jeu de la carte.',
    coversOrphans1: (count: number) =>
      count === 1 ? '1 jaquette dans ' : `${count} jaquettes dans `,
    coversOrphans2: (count: number): string =>
      count === 1
        ? " ne correspond à aucun jeu de la carte, généralement parce que le jeu a été renommé ou supprimé. Elle est cochée pour suppression : décochez-la si vous voulez la garder. Vous pouvez récupérer à nouveau des jaquettes depuis l'onglet Jaquettes."
        : " ne correspondent à aucun jeu de la carte, généralement parce que les jeux ont été renommés ou supprimés. Elles sont cochées pour suppression : décochez celles que vous voulez garder. Vous pouvez récupérer à nouveau des jaquettes depuis l'onglet Jaquettes.",
    coversCleanLabel: (count: number) => `Supprimer la sélection (${count})`,
    badCoversTitle: 'Jaquettes que le launcher ne peut pas afficher',
    badCoversAllOk: 'Toutes les jaquettes de la carte sont au format que lit le launcher.',
    badCovers: (count: number) =>
      count === 1
        ? "1 jaquette n'est pas au format que lit le launcher : sur la console, elle s'affiche comme du bruit ou pas du tout. Cela vient généralement d'une image enregistrée avec un éditeur d'images. Ouvrez le jeu dans l'onglet Jaquettes et enregistrez de nouveau la jaquette : PicoDex l'écrit au bon format."
        : `${count} jaquettes ne sont pas au format que lit le launcher : sur la console, elles s'affichent comme du bruit ou pas du tout. Cela vient généralement d'images enregistrées avec un éditeur d'images. Ouvrez chaque jeu dans l'onglet Jaquettes et enregistrez de nouveau sa jaquette : PicoDex l'écrit au bon format.`,
    coversConfirmLabel: (count: number) =>
      count === 1
        ? 'Confirmer la suppression de 1 jaquette ?'
        : `Confirmer la suppression de ${count} jaquettes ?`,
  },
  screenshots: {
    regionLabel: "Captures d'écran",
    title: "Captures d'écran",
    intro:
      "Toutes les captures de la carte, avec les deux écrans d'un même instant réunis en une seule image.",
    openCard: "Ouvrez une carte SD pour voir ses captures d'écran.",
    // Sentence around a <kbd> element; the JSX puts the key between the halves.
    empty1: "Cette carte n'a pas encore de captures d'écran. Dans le launcher, maintenez ",
    empty2: ' environ une demi-seconde pour enregistrer les deux écrans.',
    listing: 'Lecture du dossier des captures…',
    loading: (done: number, total: number) => `Lecture des captures ${done}/${total}…`,
    loadError: (message: string) => `Impossible de lire les captures : ${message}`,
    count: (count: number) => (count === 1 ? '1 capture' : `${String(count)} captures`),
    captureAlt: (id: string) => `Capture ${id}`,
    topOnly: 'écran supérieur uniquement',
    bottomOnly: 'écran inférieur uniquement',
    unreadable: 'Illisible',
    open: 'Voir en taille réelle',
    close: 'Fermer',
    download: 'Enregistrer en PNG',
    previous: 'Capture précédente',
    next: 'Capture suivante',
    deleteCapture: 'Supprimer',
    confirmDelete: 'Supprimer cette capture de la carte ?',
    yesDelete: 'Oui, supprimer',
    no: 'Non',
    deleting: 'Suppression…',
    folderGone: "Le dossier des captures d'écran n'est plus sur la carte.",
    deleteError: (message: string) => `Impossible de la supprimer : ${message}`,
    deleted: (name: string) => `${name} supprimée de la carte.`,
  },
  units: {
    bytes: 'o',
    kilobytes: 'Ko',
    megabytes: 'Mo',
  },
};
