import { plural } from '../../core/i18n/i18n';
import type { ToolsTranslation } from './tools-texts';

function plForm(n: number, one: string, few: string, many: string): string {
  const cat = plural(n, 'pl');
  return cat === 'one' ? one : cat === 'few' ? few : many;
}

export const TOOLS_PL: ToolsTranslation = {
  freehand: {
    toolbar: 'Opcje rysowania odręcznego',
    title: 'Odręcznie',
    hint: 'Odręcznie: przeciągnij, aby rysować · C otwarta/zamknięta · Esc kończy',
    smoothing: 'Wygładzanie',
    strokeWidth: 'Grubość obrysu',
    closed: 'Zamknięta',
    done: 'Gotowe',
    failed: 'Nie udało się dodać ścieżki odręcznej.',
  },
  textPath: {
    title: 'Tekst na ścieżkę',
    text: 'Tekst',
    textPlaceholder: 'Tekst',
    family: 'Czcionka',
    familySearch: 'Szukaj czcionek',
    style: 'Styl',
    size: 'Rozmiar',
    letterSpacing: 'Odstępy między literami',
    preview: 'Podgląd',
    previewEmpty: 'Wpisz tekst, aby zobaczyć kontury.',
    loading: 'Wczytywanie czcionek…',
    noFonts: 'Nie znaleziono czcionek.',
    add: 'Dodaj',
    cancel: 'Anuluj',
    failed: 'Nie udało się zamienić tekstu na ścieżkę.',
    unknownFont: 'Czcionka nie jest zainstalowana.',
    count: (n: number, max: number) => `${n}/${max}`,
  },
  symbol: {
    title: 'Symbol',
    set: 'Zestaw symboli',
    search: 'Szukaj symboli',
    searchPlaceholder: 'Szukaj…',
    grid: 'Symbole',
    weight: 'Grubość',
    size: 'Rozmiar',
    add: 'Dodaj',
    cancel: 'Anuluj',
    loading: 'Wczytywanie symboli…',
    loadFailed: 'Nie udało się wczytać symboli.',
    none: 'Brak pasujących symboli.',
    more: (shown: number, total: number) => `Wyświetlono ${shown} z ${total} – zawęź wyszukiwanie.`,
    license: (set: string, license: string) => `${set} · ${license}`,
    unknown: 'Taki symbol nie istnieje.',
    allSets: 'Wszystkie zestawy',
    recent: 'Ostatnio używane',
    noRecent: 'Nie użyto jeszcze żadnego symbolu.',
    mine: 'Moje symbole',
    noMine: 'Brak własnych symboli – zaznacz kształty i wybierz „Zapisz jako symbol…”.',
    ownLicense: 'Twoje własne symbole',
    rename: 'Zmień nazwę…',
    delete: 'Usuń',
    confirmDelete: (name: string) => `Usunąć „${name}” na stałe?`,
    yesDelete: 'Usuń',
    importFolder: 'Importuj folder…',
    exportFolder: 'Eksportuj folder…',
    saveTitle: 'Zapisz jako symbol',
    renameTitle: 'Zmień nazwę symbolu',
    name: 'Nazwa',
    tags: 'Tagi',
    tagsHint: 'Oddzielone przecinkami',
    save: 'Zapisz',
    nothingToSave: 'Zaznacz kształty, aby zapisać je jako symbol.',
    saveHint:
      'Kształty i ścieżki zachowują swoje kolory; tekst, obrazy, gradienty i filtry nie są zachowywane.',
    saved: (name: string) => `Zapisano „${name}” w „Moje symbole”.`,
    imported: (n: number, skipped: number, full: boolean) =>
      `Zaimportowano ${n} ${plForm(n, 'symbol', 'symbole', 'symboli')}` +
      (skipped ? `, pominięto ${skipped} ${plForm(skipped, 'plik', 'pliki', 'plików')}` : '') +
      (full ? ' – biblioteka jest pełna.' : '.'),
    exported: (n: number, folder: string) =>
      `Wyeksportowano ${n} ${plForm(n, 'symbol', 'symbole', 'symboli')} do ${folder}.`,
    libraryFailed: (why: string) => `Moje symbole: ${why}`,
    setOf: (set: string) => `Zestaw: ${set}`,
  },
};
