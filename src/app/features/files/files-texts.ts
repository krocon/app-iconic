import { plural, translatable } from '../../core/i18n/i18n';
import { DocumentNotice } from '../document/icon-document';

/**
 * Texts of the file actions (design 003). English is the source, German beside it (015).
 * Menu texts and shortcuts come from the action catalogue (design 005).
 */
const EN = {
  untitled: 'Untitled',
  edited: 'Edited',
  saveChangesTitle: (name: string) => `Do you want to save the changes to “${name}”?`,
  saveChangesMessage: 'Your changes will be lost if you don’t save them.',
  saveButton: 'Save',
  dontSaveButton: 'Don’t Save',
  cancelButton: 'Cancel',
  formatTitle: 'Save As',
  formatMessage:
    'Save the icon as a bundle folder (what Icon Composer writes) or as a single ZIP file?',
  formatBundle: 'Bundle',
  formatZip: 'ZIP',
  okButton: 'OK',
  openFailed: (name: string) => `“${name}” could not be opened.`,
  saveFailed: 'The icon could not be saved.',
  recoverFailed: 'The document could not be recovered.',
  windowFailed: 'No new window could be opened.',
  importFailed: 'The SVG could not be imported.',
  invalidSvg: 'The file is not a valid SVG.',
  dismiss: 'Dismiss',
  dropHint: {
    insert: 'Insert here',
    layer: 'Add as new layer',
    open: 'Open',
    none: 'Only .icon, .svg, .png, .jpg and .webp files',
  },
  dropUnsupported: (n: number) =>
    n === 1
      ? 'One file was not added: only .icon, .svg, .png, .jpg and .webp are supported.'
      : `${n} files were not added: only .icon, .svg, .png, .jpg and .webp are supported.`,
  notices: {
    missing_asset: 'missing image',
    ignored_entry: 'ignored entry',
    unreadable_asset: 'unreadable image',
    unparsable_svg: 'SVG that cannot be edited',
    script: 'removed scripts',
    handler: 'removed event handlers',
    foreign_object: 'removed embedded HTML',
    external_ref: 'removed external references',
    style: 'removed external styles',
  } satisfies Record<DocumentNotice['code'], string>,
} as const;

export const FILES_TEXTS = translatable('files', EN, {
  de: {
    untitled: 'Unbenannt',
    edited: 'Geändert',
    saveChangesTitle: (name: string) => `Sollen die Änderungen an „${name}“ gespeichert werden?`,
    saveChangesMessage: 'Deine Änderungen gehen verloren, wenn du sie nicht speicherst.',
    saveButton: 'Speichern',
    dontSaveButton: 'Nicht speichern',
    cancelButton: 'Abbrechen',
    formatTitle: 'Speichern unter',
    formatMessage:
      'Das Icon als Bundle-Ordner speichern (wie Icon Composer) oder als einzelne ZIP-Datei?',
    formatBundle: 'Bundle',
    formatZip: 'ZIP',
    okButton: 'OK',
    openFailed: (name: string) => `„${name}“ konnte nicht geöffnet werden.`,
    saveFailed: 'Das Icon konnte nicht gespeichert werden.',
    recoverFailed: 'Das Dokument konnte nicht wiederhergestellt werden.',
    windowFailed: 'Es konnte kein neues Fenster geöffnet werden.',
    importFailed: 'Das SVG konnte nicht importiert werden.',
    invalidSvg: 'Die Datei ist kein gültiges SVG.',
    dismiss: 'Ausblenden',
    dropHint: {
      insert: 'Hier einfügen',
      layer: 'Als neue Ebene hinzufügen',
      open: 'Öffnen',
      none: 'Nur .icon-, .svg-, .png-, .jpg- und .webp-Dateien',
    },
    dropUnsupported: (n: number) =>
      n === 1
        ? 'Eine Datei wurde nicht hinzugefügt: nur .icon, .svg, .png, .jpg und .webp werden unterstützt.'
        : `${n} Dateien wurden nicht hinzugefügt: nur .icon, .svg, .png, .jpg und .webp werden unterstützt.`,
    notices: {
      missing_asset: 'Bild fehlt',
      ignored_entry: 'Eintrag ignoriert',
      unreadable_asset: 'Bild nicht lesbar',
      unparsable_svg: 'SVG nicht bearbeitbar',
      script: 'Skripte entfernt',
      handler: 'Event-Handler entfernt',
      foreign_object: 'eingebettetes HTML entfernt',
      external_ref: 'externe Verweise entfernt',
      style: 'externe Styles entfernt',
    },
  },
  fr: {
    untitled: 'Sans titre',
    edited: 'Modifié',
    saveChangesTitle: (name: string) =>
      `Voulez-vous enregistrer les modifications apportées à « ${name} » ?`,
    saveChangesMessage: 'Vos modifications seront perdues si vous ne les enregistrez pas.',
    saveButton: 'Enregistrer',
    dontSaveButton: 'Ne pas enregistrer',
    cancelButton: 'Annuler',
    formatTitle: 'Enregistrer sous',
    formatMessage:
      'Enregistrer l’icône comme dossier bundle (format d’Icon Composer) ou comme fichier ZIP unique ?',
    formatBundle: 'Bundle',
    formatZip: 'ZIP',
    okButton: 'OK',
    openFailed: (name: string) => `Impossible d’ouvrir « ${name} ».`,
    saveFailed: 'L’icône n’a pas pu être enregistrée.',
    recoverFailed: 'Le document n’a pas pu être récupéré.',
    windowFailed: 'Impossible d’ouvrir une nouvelle fenêtre.',
    importFailed: 'Le SVG n’a pas pu être importé.',
    invalidSvg: 'Le fichier n’est pas un SVG valide.',
    dismiss: 'Fermer',
    dropHint: {
      insert: 'Insérer ici',
      layer: 'Ajouter comme nouveau calque',
      open: 'Ouvrir',
      none: 'Uniquement les fichiers .icon, .svg, .png, .jpg et .webp',
    },
    dropUnsupported: (n: number) =>
      n === 1
        ? 'Un fichier n’a pas été ajouté : seuls les fichiers .icon, .svg, .png, .jpg et .webp sont pris en charge.'
        : `${n} fichiers n’ont pas été ajoutés : seuls les fichiers .icon, .svg, .png, .jpg et .webp sont pris en charge.`,
    notices: {
      missing_asset: 'image manquante',
      ignored_entry: 'entrée ignorée',
      unreadable_asset: 'image illisible',
      unparsable_svg: 'SVG non modifiable',
      script: 'scripts supprimés',
      handler: 'gestionnaires d’événements supprimés',
      foreign_object: 'HTML intégré supprimé',
      external_ref: 'références externes supprimées',
      style: 'styles externes supprimés',
    },
  },
  es: {
    untitled: 'Sin título',
    edited: 'Editado',
    saveChangesTitle: (name: string) => `¿Deseas guardar los cambios en «${name}»?`,
    saveChangesMessage: 'Tus cambios se perderán si no los guardas.',
    saveButton: 'Guardar',
    dontSaveButton: 'No guardar',
    cancelButton: 'Cancelar',
    formatTitle: 'Guardar como',
    formatMessage:
      '¿Guardar el icono como carpeta bundle (como escribe Icon Composer) o como un único archivo ZIP?',
    formatBundle: 'Bundle',
    formatZip: 'ZIP',
    okButton: 'Aceptar',
    openFailed: (name: string) => `No se pudo abrir «${name}».`,
    saveFailed: 'No se pudo guardar el icono.',
    recoverFailed: 'No se pudo recuperar el documento.',
    windowFailed: 'No se pudo abrir una nueva ventana.',
    importFailed: 'No se pudo importar el SVG.',
    invalidSvg: 'El archivo no es un SVG válido.',
    dismiss: 'Descartar',
    dropHint: {
      insert: 'Insertar aquí',
      layer: 'Añadir como nueva capa',
      open: 'Abrir',
      none: 'Solo archivos .icon, .svg, .png, .jpg y .webp',
    },
    dropUnsupported: (n: number) =>
      n === 1
        ? 'No se añadió 1 archivo: solo se admiten .icon, .svg, .png, .jpg y .webp.'
        : `No se añadieron ${n} archivos: solo se admiten .icon, .svg, .png, .jpg y .webp.`,
    notices: {
      missing_asset: 'imagen faltante',
      ignored_entry: 'entrada ignorada',
      unreadable_asset: 'imagen ilegible',
      unparsable_svg: 'SVG no editable',
      script: 'scripts eliminados',
      handler: 'manejadores de eventos eliminados',
      foreign_object: 'HTML incrustado eliminado',
      external_ref: 'referencias externas eliminadas',
      style: 'estilos externos eliminados',
    },
  },
  pl: {
    untitled: 'Bez nazwy',
    edited: 'Zmieniono',
    saveChangesTitle: (name: string) => `Czy zapisać zmiany w pliku „${name}”?`,
    saveChangesMessage: 'Twoje zmiany zostaną utracone, jeśli ich nie zapiszesz.',
    saveButton: 'Zapisz',
    dontSaveButton: 'Nie zapisuj',
    cancelButton: 'Anuluj',
    formatTitle: 'Zapisz jako',
    formatMessage:
      'Zapisać ikonę jako folder pakietu (format Icon Composer) czy jako pojedynczy plik ZIP?',
    formatBundle: 'Pakiet',
    formatZip: 'ZIP',
    okButton: 'OK',
    openFailed: (name: string) => `Nie udało się otworzyć pliku „${name}”.`,
    saveFailed: 'Nie udało się zapisać ikony.',
    recoverFailed: 'Nie udało się odzyskać dokumentu.',
    windowFailed: 'Nie udało się otworzyć nowego okna.',
    importFailed: 'Nie udało się zaimportować pliku SVG.',
    invalidSvg: 'Plik nie jest prawidłowym dokumentem SVG.',
    dismiss: 'Zamknij',
    dropHint: {
      insert: 'Wstaw tutaj',
      layer: 'Dodaj jako nową warstwę',
      open: 'Otwórz',
      none: 'Tylko pliki .icon, .svg, .png, .jpg i .webp',
    },
    dropUnsupported: (n: number) => {
      const p = plural(n, 'pl');
      const head =
        p === 'one'
          ? 'Jeden plik nie został dodany'
          : p === 'few'
            ? `${n} pliki nie zostały dodane`
            : `${n} plików nie zostało dodanych`;
      return `${head}: obsługiwane są tylko pliki .icon, .svg, .png, .jpg i .webp.`;
    },
    notices: {
      missing_asset: 'brakujący obraz',
      ignored_entry: 'zignorowany wpis',
      unreadable_asset: 'nieczytelny obraz',
      unparsable_svg: 'SVG nie do edycji',
      script: 'usunięte skrypty',
      handler: 'usunięte procedury obsługi zdarzeń',
      foreign_object: 'usunięty osadzony HTML',
      external_ref: 'usunięte odwołania zewnętrzne',
      style: 'usunięte style zewnętrzne',
    },
  },
  ru: {
    untitled: 'Без названия',
    edited: 'Изменён',
    saveChangesTitle: (name: string) => `Сохранить изменения в «${name}»?`,
    saveChangesMessage: 'Если не сохранить изменения, они будут потеряны.',
    saveButton: 'Сохранить',
    dontSaveButton: 'Не сохранять',
    cancelButton: 'Отмена',
    formatTitle: 'Сохранить как',
    formatMessage: 'Сохранить значок как папку пакета (как в Icon Composer) или как один ZIP-файл?',
    formatBundle: 'Пакет',
    formatZip: 'ZIP',
    okButton: 'ОК',
    openFailed: (name: string) => `Не удалось открыть «${name}».`,
    saveFailed: 'Не удалось сохранить значок.',
    recoverFailed: 'Не удалось восстановить документ.',
    windowFailed: 'Не удалось открыть новое окно.',
    importFailed: 'Не удалось импортировать SVG.',
    invalidSvg: 'Файл не является корректным SVG.',
    dismiss: 'Скрыть',
    dropHint: {
      insert: 'Вставить сюда',
      layer: 'Добавить как новый слой',
      open: 'Открыть',
      none: 'Только файлы .icon, .svg, .png, .jpg и .webp',
    },
    dropUnsupported: (n: number) => {
      const p = plural(n, 'ru');
      const head =
        n === 1
          ? 'Один файл не был добавлен'
          : p === 'one'
            ? `${n} файл не был добавлен`
            : p === 'few'
              ? `${n} файла не были добавлены`
              : `${n} файлов не было добавлено`;
      return `${head}: поддерживаются только .icon, .svg, .png, .jpg и .webp.`;
    },
    notices: {
      missing_asset: 'изображение отсутствует',
      ignored_entry: 'запись пропущена',
      unreadable_asset: 'нечитаемое изображение',
      unparsable_svg: 'нередактируемый SVG',
      script: 'скрипты удалены',
      handler: 'обработчики событий удалены',
      foreign_object: 'встроенный HTML удалён',
      external_ref: 'внешние ссылки удалены',
      style: 'внешние стили удалены',
    },
  },
});

/** One line for the status bar: "logo.svg: removed scripts · gone.svg: missing image". */
export function describeNotices(notices: readonly DocumentNotice[]): string | null {
  if (!notices.length) return null;
  return notices.map((n) => `${n.name}: ${FILES_TEXTS.notices[n.code]}`).join(' · ');
}
