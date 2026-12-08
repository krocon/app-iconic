import { translatable } from '../i18n/i18n';

/**
 * Errors from the backend: `FsError { code, message, path }` (Rust `error.rs`). New codes go
 * into both files and into `describeFsError()`. The UI never shows Rust's `message`.
 */
export type FsErrorCode =
  | 'not_found'
  | 'permission_denied'
  | 'not_a_directory'
  | 'is_a_directory'
  | 'invalid_path'
  | 'io'
  /** No or broken `icon.json`, unsafe entry names (prompt 002). */
  | 'invalid_icon'
  /** E.g. an encrypted ZIP or unknown compression (prompt 002). */
  | 'unsupported_icon'
  /** Over the limits for files, entries or the whole archive (prompt 002). */
  | 'too_large'
  /** Saving: an asset marked unchanged is not known to the backend (prompt 002). */
  | 'missing_asset'
  /** An SVG file that is not UTF-8 text (prompt 002). */
  | 'invalid_svg'
  /** A menu spec the backend refused (prompt 005). */
  | 'invalid_menu'
  /** No PNG, JPEG, WebP or SVG image (prompt 008). */
  | 'invalid_image'
  /** An export target exists and overwriting was not confirmed (prompt 012). */
  | 'already_exists'
  /** Text to path: empty text, a line break, size or spacing out of range (prompt 013). */
  | 'invalid_text'
  /** Text to path: the font has no glyph for some characters, e.g. emoji (prompt 013). */
  | 'missing_glyphs'
  /** AI control (prompt 018): the document changed since the revision the AI expected. */
  | 'revision_conflict'
  /** AI control: no open document (window) with this id. */
  | 'unknown_document'
  /** AI control: missing, wrong or too large arguments of a tool. */
  | 'invalid_request'
  /** AI control: the window did not answer in time. */
  | 'timeout'
  /** AI control: the user did not allow it (save to a new path, export). */
  | 'denied'
  /** AI control: the action is not allowed for the AI, not enabled, or its arguments do not fit. */
  | 'unavailable'
  /**
   * A path from no trusted source (dialog, Open Recent, the system, a drop, the AI bridge, an
   * internal folder) – prompt 033 E1.
   */
  | 'not_allowed'
  /** A recovery snapshot that is gone, taken elsewhere or still in use by a running app (083). */
  | 'recovery_unavailable'
  /** Shortcut changes the backend refused: bad action ids, chords or too many (prompt 085). */
  | 'invalid_keymap'
  /** An AI client configuration with comments, a syntax error or another shape (prompt 086). */
  | 'invalid_config'
  /** The AI client configuration changed between preview and “Apply” (prompt 086). */
  | 'config_changed'
  /** The helper program `app-iconic-mcp` is not next to the app (prompt 086). */
  | 'sidecar_missing'
  /** Frontend only: no Tauri backend (e.g. `pnpm start` in a browser). */
  | 'backend_unavailable'
  /** Frontend only: something that is no `FsError` was thrown. */
  | 'unknown';

export interface FsError {
  code: FsErrorCode;
  message: string;
  path?: string | null;
}

const KNOWN: readonly FsErrorCode[] = [
  'not_found',
  'permission_denied',
  'not_a_directory',
  'is_a_directory',
  'invalid_path',
  'io',
  'invalid_icon',
  'unsupported_icon',
  'too_large',
  'missing_asset',
  'invalid_svg',
  'invalid_menu',
  'invalid_image',
  'already_exists',
  'invalid_text',
  'missing_glyphs',
  'revision_conflict',
  'unknown_document',
  'invalid_request',
  'timeout',
  'denied',
  'unavailable',
  'not_allowed',
  'recovery_unavailable',
  'invalid_keymap',
  'invalid_config',
  'config_changed',
  'sidecar_missing',
  'backend_unavailable',
  'unknown',
];

export function isFsError(value: unknown): value is FsError {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Partial<FsError>;
  return typeof v.code === 'string' && typeof v.message === 'string';
}

/** Whatever was thrown → an `FsError` (unknown codes become `unknown`). */
export function toFsError(value: unknown): FsError {
  if (isFsError(value)) {
    return KNOWN.includes(value.code) ? value : { ...value, code: 'unknown' };
  }
  const message = value instanceof Error ? value.message : String(value);
  return { code: 'unknown', message };
}

const EN = {
  not_found: 'The file does not exist.',
  permission_denied: 'Access denied.',
  not_a_directory: 'This is not a folder.',
  is_a_directory: 'This is a folder, not a file.',
  invalid_path: 'The path is not valid.',
  io: 'The file could not be read or written.',
  invalid_icon: 'This is not a valid .icon file.',
  unsupported_icon: 'This .icon file uses a format that is not supported (e.g. an encrypted ZIP).',
  too_large: 'The file is too large.',
  missing_asset: 'An image of the document is missing.',
  invalid_svg: 'The SVG file could not be read as text.',
  invalid_menu: 'The menu could not be built.',
  invalid_image: 'The file is not a PNG, JPEG, WebP or SVG image.',
  already_exists: 'A file with this name already exists.',
  invalid_text: 'Enter one line of text (size and spacing within their ranges).',
  missing_glyphs: 'The font has no shapes for some characters (e.g. emoji). Choose another font.',
  revision_conflict: 'The document changed in the meantime.',
  unknown_document: 'This document is not open.',
  invalid_request: 'The request was not valid.',
  timeout: 'The window did not answer in time.',
  denied: 'Not allowed.',
  unavailable: 'This function is not available now.',
  not_allowed:
    'The app may not use this file. Choose it with Open or Import, or drop it on the window.',
  recovery_unavailable:
    'This recovered document is no longer available. Another window may have restored it.',
  invalid_keymap: 'The shortcuts could not be saved.',
  invalid_config:
    'The configuration file is not plain JSON (comments or a syntax error) – nothing was changed. Fix or remove it by hand.',
  config_changed: 'The configuration file changed in the meantime. Look at the new preview.',
  sidecar_missing: 'The helper program app-iconic-mcp is missing next to the app.',
  backend_unavailable: 'The desktop backend is not available (running in a browser?).',
  unknown: 'Something went wrong.',
} as const satisfies Record<FsErrorCode, string>;

const TEXTS = translatable('errors', EN, {
  de: {
    not_found: 'Die Datei gibt es nicht.',
    permission_denied: 'Zugriff verweigert.',
    not_a_directory: 'Das ist kein Ordner.',
    is_a_directory: 'Das ist ein Ordner, keine Datei.',
    invalid_path: 'Der Pfad ist ungültig.',
    io: 'Die Datei konnte nicht gelesen oder geschrieben werden.',
    invalid_icon: 'Das ist keine gültige .icon-Datei.',
    unsupported_icon:
      'Diese .icon-Datei hat ein Format, das nicht unterstützt wird (z. B. ein verschlüsseltes ZIP).',
    too_large: 'Die Datei ist zu groß.',
    missing_asset: 'Ein Bild des Dokuments fehlt.',
    invalid_svg: 'Die SVG-Datei konnte nicht als Text gelesen werden.',
    invalid_menu: 'Das Menü konnte nicht gebaut werden.',
    invalid_image: 'Die Datei ist kein PNG-, JPEG-, WebP- oder SVG-Bild.',
    already_exists: 'Eine Datei mit diesem Namen gibt es schon.',
    invalid_text: 'Gib eine Zeile Text ein (Größe und Abstand in ihren Bereichen).',
    missing_glyphs:
      'Die Schrift hat für einige Zeichen keine Formen (z. B. Emoji). Wähle eine andere Schrift.',
    revision_conflict: 'Das Dokument hat sich inzwischen geändert.',
    unknown_document: 'Dieses Dokument ist nicht geöffnet.',
    invalid_request: 'Die Anfrage war ungültig.',
    timeout: 'Das Fenster hat nicht rechtzeitig geantwortet.',
    denied: 'Nicht erlaubt.',
    unavailable: 'Diese Funktion ist gerade nicht verfügbar.',
    not_allowed:
      'Die App darf diese Datei nicht verwenden. Wähle sie mit Öffnen oder Importieren oder lege sie auf dem Fenster ab.',
    recovery_unavailable:
      'Dieses wiederhergestellte Dokument ist nicht mehr verfügbar. Vielleicht hat ein anderes Fenster es schon wiederhergestellt.',
    invalid_keymap: 'Die Tastenkürzel konnten nicht gesichert werden.',
    invalid_config:
      'Die Konfigurationsdatei ist kein reines JSON (Kommentare oder ein Syntaxfehler) – nichts wurde geändert. Bitte von Hand korrigieren oder entfernen.',
    config_changed:
      'Die Konfigurationsdatei hat sich inzwischen geändert. Bitte die neue Vorschau ansehen.',
    sidecar_missing: 'Das Hilfsprogramm app-iconic-mcp fehlt neben der App.',
    backend_unavailable: 'Das Desktop-Backend ist nicht verfügbar (läuft es im Browser?).',
    unknown: 'Etwas ist schiefgegangen.',
  },
  fr: {
    not_found: 'Le fichier n’existe pas.',
    permission_denied: 'Accès refusé.',
    not_a_directory: 'Ce n’est pas un dossier.',
    is_a_directory: 'C’est un dossier, pas un fichier.',
    invalid_path: 'Le chemin n’est pas valide.',
    io: 'Impossible de lire ou d’écrire le fichier.',
    invalid_icon: 'Ce n’est pas un fichier .icon valide.',
    unsupported_icon:
      'Ce fichier .icon utilise un format non pris en charge (p. ex. un ZIP chiffré).',
    too_large: 'Le fichier est trop volumineux.',
    missing_asset: 'Une image du document est manquante.',
    invalid_svg: 'Le fichier SVG n’a pas pu être lu comme texte.',
    invalid_menu: 'Le menu n’a pas pu être construit.',
    invalid_image: 'Le fichier n’est pas une image PNG, JPEG, WebP ou SVG.',
    already_exists: 'Un fichier portant ce nom existe déjà.',
    invalid_text: 'Saisissez une ligne de texte (taille et espacement dans leurs limites).',
    missing_glyphs:
      'La police ne contient pas de glyphes pour certains caractères (p. ex. des émojis). Choisissez une autre police.',
    revision_conflict: 'Le document a été modifié entre-temps.',
    unknown_document: 'Ce document n’est pas ouvert.',
    invalid_request: 'La requête n’est pas valide.',
    timeout: 'La fenêtre n’a pas répondu à temps.',
    denied: 'Non autorisé.',
    unavailable: 'Cette fonction n’est pas disponible actuellement.',
    not_allowed:
      'L’application ne peut pas utiliser ce fichier. Choisissez-le via Ouvrir ou Importer, ou déposez-le sur la fenêtre.',
    recovery_unavailable:
      'Ce document récupéré n’est plus disponible. Une autre fenêtre l’a peut-être déjà restauré.',
    invalid_keymap: 'Les raccourcis clavier n’ont pas pu être enregistrés.',
    invalid_config:
      'Le fichier de configuration n’est pas du JSON pur (commentaires ou erreur de syntaxe) – rien n’a été modifié. Corrigez-le ou supprimez-le manuellement.',
    config_changed: 'Le fichier de configuration a changé entre-temps. Consultez le nouvel aperçu.',
    sidecar_missing: 'Le programme auxiliaire app-iconic-mcp est absent à côté de l’application.',
    backend_unavailable:
      'Le backend de bureau n’est pas disponible (exécution dans un navigateur ?).',
    unknown: 'Une erreur s’est produite.',
  },
  es: {
    not_found: 'El archivo no existe.',
    permission_denied: 'Acceso denegado.',
    not_a_directory: 'Esto no es una carpeta.',
    is_a_directory: 'Esto es una carpeta, no un archivo.',
    invalid_path: 'La ruta no es válida.',
    io: 'No se pudo leer ni escribir el archivo.',
    invalid_icon: 'Este no es un archivo .icon válido.',
    unsupported_icon: 'Este archivo .icon usa un formato no compatible (p. ej., un ZIP cifrado).',
    too_large: 'El archivo es demasiado grande.',
    missing_asset: 'Falta una imagen del documento.',
    invalid_svg: 'No se pudo leer el archivo SVG como texto.',
    invalid_menu: 'No se pudo construir el menú.',
    invalid_image: 'El archivo no es una imagen PNG, JPEG, WebP ni SVG.',
    already_exists: 'Ya existe un archivo con este nombre.',
    invalid_text: 'Introduce una línea de texto (tamaño y espaciado dentro de sus límites).',
    missing_glyphs:
      'La fuente no tiene glifos para algunos caracteres (p. ej., emojis). Elige otra fuente.',
    revision_conflict: 'El documento cambió mientras tanto.',
    unknown_document: 'Este documento no está abierto.',
    invalid_request: 'La solicitud no es válida.',
    timeout: 'La ventana no respondió a tiempo.',
    denied: 'No permitido.',
    unavailable: 'Esta función no está disponible ahora.',
    not_allowed:
      'La aplicación no puede usar este archivo. Elígelo con Abrir o Importar, o suéltalo en la ventana.',
    recovery_unavailable:
      'Este documento recuperado ya no está disponible. Es posible que otra ventana lo haya restaurado.',
    invalid_keymap: 'No se pudieron guardar los atajos de teclado.',
    invalid_config:
      'El archivo de configuración no es JSON puro (comentarios o error de sintaxis) – no se cambió nada. Corrígelo o elimínalo manualmente.',
    config_changed:
      'El archivo de configuración cambió mientras tanto. Revisa la nueva vista previa.',
    sidecar_missing: 'Falta el programa auxiliar app-iconic-mcp junto a la aplicación.',
    backend_unavailable:
      'El backend de escritorio no está disponible (¿se ejecuta en un navegador?).',
    unknown: 'Algo salió mal.',
  },
  pl: {
    not_found: 'Plik nie istnieje.',
    permission_denied: 'Odmowa dostępu.',
    not_a_directory: 'To nie jest folder.',
    is_a_directory: 'To jest folder, a nie plik.',
    invalid_path: 'Ścieżka jest nieprawidłowa.',
    io: 'Nie udało się odczytać ani zapisać pliku.',
    invalid_icon: 'To nie jest prawidłowy plik .icon.',
    unsupported_icon:
      'Ten plik .icon używa nieobsługiwanego formatu (np. zaszyfrowanego archiwum ZIP).',
    too_large: 'Plik jest za duży.',
    missing_asset: 'Brakuje obrazu w dokumencie.',
    invalid_svg: 'Nie udało się odczytać pliku SVG jako tekstu.',
    invalid_menu: 'Nie udało się zbudować menu.',
    invalid_image: 'Plik nie jest obrazem PNG, JPEG, WebP ani SVG.',
    already_exists: 'Plik o tej nazwie już istnieje.',
    invalid_text: 'Wpisz jeden wiersz tekstu (rozmiar i odstęp w dozwolonych granicach).',
    missing_glyphs:
      'Czcionka nie ma glifów dla niektórych znaków (np. emoji). Wybierz inną czcionkę.',
    revision_conflict: 'Dokument zmienił się w międzyczasie.',
    unknown_document: 'Ten dokument nie jest otwarty.',
    invalid_request: 'Żądanie było nieprawidłowe.',
    timeout: 'Okno nie odpowiedziało na czas.',
    denied: 'Niedozwolone.',
    unavailable: 'Ta funkcja jest teraz niedostępna.',
    not_allowed:
      'Aplikacja nie może użyć tego pliku. Wybierz go przez Otwórz lub Importuj albo upuść na okno.',
    recovery_unavailable:
      'Ten odzyskany dokument nie jest już dostępny. Być może inne okno już go przywróciło.',
    invalid_keymap: 'Nie udało się zapisać skrótów klawiszowych.',
    invalid_config:
      'Plik konfiguracyjny nie jest czystym JSON-em (komentarze lub błąd składni) – nic nie zmieniono. Popraw go lub usuń ręcznie.',
    config_changed: 'Plik konfiguracyjny zmienił się w międzyczasie. Sprawdź nowy podgląd.',
    sidecar_missing: 'Brak programu pomocniczego app-iconic-mcp obok aplikacji.',
    backend_unavailable: 'Backend pulpitu jest niedostępny (uruchomiono w przeglądarce?).',
    unknown: 'Coś poszło nie tak.',
  },
  ru: {
    not_found: 'Файл не существует.',
    permission_denied: 'Доступ запрещён.',
    not_a_directory: 'Это не папка.',
    is_a_directory: 'Это папка, а не файл.',
    invalid_path: 'Недопустимый путь.',
    io: 'Не удалось прочитать или записать файл.',
    invalid_icon: 'Это недействительный файл .icon.',
    unsupported_icon:
      'Этот файл .icon использует неподдерживаемый формат (например, зашифрованный ZIP).',
    too_large: 'Файл слишком большой.',
    missing_asset: 'Отсутствует изображение документа.',
    invalid_svg: 'Не удалось прочитать файл SVG как текст.',
    invalid_menu: 'Не удалось построить меню.',
    invalid_image: 'Файл не является изображением PNG, JPEG, WebP или SVG.',
    already_exists: 'Файл с таким именем уже существует.',
    invalid_text: 'Введите одну строку текста (размер и интервал в допустимых пределах).',
    missing_glyphs:
      'В шрифте нет глифов для некоторых символов (например, эмодзи). Выберите другой шрифт.',
    revision_conflict: 'Документ изменился за это время.',
    unknown_document: 'Этот документ не открыт.',
    invalid_request: 'Недопустимый запрос.',
    timeout: 'Окно не ответило вовремя.',
    denied: 'Запрещено.',
    unavailable: 'Эта функция сейчас недоступна.',
    not_allowed:
      'Приложению запрещено использовать этот файл. Выберите его через «Открыть» или «Импортировать», либо перетащите в окно.',
    recovery_unavailable:
      'Этот восстановленный документ больше недоступен. Возможно, его уже восстановило другое окно.',
    invalid_keymap: 'Не удалось сохранить сочетания клавиш.',
    invalid_config:
      'Файл конфигурации не является чистым JSON (комментарии или синтаксическая ошибка) – ничего не изменено. Исправьте или удалите его вручную.',
    config_changed: 'Файл конфигурации изменился за это время. Проверьте новый предпросмотр.',
    sidecar_missing: 'Вспомогательная программа app-iconic-mcp отсутствует рядом с приложением.',
    backend_unavailable: 'Десктопный бэкенд недоступен (запущено в браузере?).',
    unknown: 'Что-то пошло не так.',
  },
});

/** User-facing text for an error, in the UI language (design 015 E13). */
export function describeFsError(error: FsError): string {
  return TEXTS[error.code] ?? TEXTS.unknown;
}
