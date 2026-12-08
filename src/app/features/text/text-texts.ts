import { translatable } from '../../core/i18n/i18n';

/** Texts of live typography (prompt 075). English is the source, German beside it. */
const EN = {
  editor: 'Edit text – ⌘/Ctrl+Enter or click outside to finish, Esc to cancel',
  toolHint: 'Click to place text, then type',
  noText: 'Select a text element first.',
  missingTitle: (font: string) => `“${font}” is not installed.`,
  missingMessage: (fallback: string) =>
    `The outlines need the font itself. Convert with “${fallback}” instead?`,
  useFallback: 'Use it',
  cancel: 'Cancel',
  failed: 'The text could not be converted.',
} as const;

export const TEXT_TEXTS = translatable('text', EN, {
  de: {
    editor: 'Text bearbeiten – ⌘/Strg+Enter oder Klick daneben beendet, Esc bricht ab',
    toolHint: 'Klicken, um Text zu setzen, dann tippen',
    noText: 'Zuerst ein Textelement auswählen.',
    missingTitle: (font: string) => `„${font}“ ist nicht installiert.`,
    missingMessage: (fallback: string) =>
      `Für die Umrisse wird die Schrift selbst gebraucht. Stattdessen mit „${fallback}“ umwandeln?`,
    useFallback: 'Verwenden',
    cancel: 'Abbrechen',
    failed: 'Der Text konnte nicht umgewandelt werden.',
  },
  fr: {
    editor:
      'Modifier le texte – ⌘/Ctrl+Entrée ou cliquer à l’extérieur pour terminer, Échap pour annuler',
    toolHint: 'Cliquer pour placer du texte, puis saisir',
    noText: 'Sélectionnez d’abord un élément de texte.',
    missingTitle: (font: string) => `« ${font} » n’est pas installée.`,
    missingMessage: (fallback: string) =>
      `Les contours nécessitent la police elle-même. Convertir plutôt avec « ${fallback} » ?`,
    useFallback: 'L’utiliser',
    cancel: 'Annuler',
    failed: 'Impossible de convertir le texte.',
  },
  es: {
    editor: 'Editar texto – ⌘/Ctrl+Intro o clic fuera para terminar, Esc para cancelar',
    toolHint: 'Haz clic para colocar texto y escribe',
    noText: 'Selecciona primero un elemento de texto.',
    missingTitle: (font: string) => `«${font}» no está instalada.`,
    missingMessage: (fallback: string) =>
      `Los contornos requieren la propia fuente. ¿Convertir en su lugar con «${fallback}»?`,
    useFallback: 'Usarla',
    cancel: 'Cancelar',
    failed: 'No se pudo convertir el texto.',
  },
  pl: {
    editor: 'Edytuj tekst – ⌘/Ctrl+Enter lub kliknięcie poza kończy, Esc anuluje',
    toolHint: 'Kliknij, aby umieścić tekst, a potem wpisz treść',
    noText: 'Najpierw zaznacz element tekstowy.',
    missingTitle: (font: string) => `Czcionka „${font}” nie jest zainstalowana.`,
    missingMessage: (fallback: string) =>
      `Do utworzenia konturów potrzebna jest sama czcionka. Przekonwertować zamiast tego przy użyciu „${fallback}”?`,
    useFallback: 'Użyj jej',
    cancel: 'Anuluj',
    failed: 'Nie udało się przekonwertować tekstu.',
  },
  ru: {
    editor: 'Редактировать текст – ⌘/Ctrl+Enter или клик снаружи завершает, Esc отменяет',
    toolHint: 'Кликните, чтобы разместить текст, затем введите его',
    noText: 'Сначала выберите текстовый элемент.',
    missingTitle: (font: string) => `Шрифт «${font}» не установлен.`,
    missingMessage: (fallback: string) =>
      `Для создания контуров нужен сам шрифт. Преобразовать вместо него с помощью «${fallback}»?`,
    useFallback: 'Использовать',
    cancel: 'Отмена',
    failed: 'Не удалось преобразовать текст.',
  },
});
