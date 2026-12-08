import { plural } from '../../core/i18n/i18n';
import type { SettingsTexts } from './settings-texts';

export const SETTINGS_TEXTS_PL: SettingsTexts = {
  title: 'Ustawienia',
  sections: {
    general: 'Ogólne',
    canvas: 'Płótno',
    snapping: 'Przyciąganie',
    export: 'Eksport',
    ai: 'Sterowanie AI',
    advanced: 'Zaawansowane',
  },
  theme: 'Wygląd aplikacji',
  themes: { system: 'Jak w systemie', light: 'Jasny', dark: 'Ciemny' },
  language: 'Język',
  languages: {
    system: 'System',
    de: 'Deutsch',
    en: 'English',
    fr: 'Français',
    es: 'Español',
    pl: 'Polski',
    ru: 'Русский',
  },
  startup: 'Po uruchomieniu',
  startups: { startScreen: 'Ekran startowy', emptyDocument: 'Pusty dokument' },
  recoveryInterval: 'Kopia odzyskiwania po zmianach (sekundy)',
  recoveryHint:
    '0 = wyłączone. Niezapisane zmiany są chronione na wypadek awarii; sam plik pozostaje nietknięty.',
  panels: 'Panele boczne',
  panelWidth: (name: string) => `Szerokość: ${name}`,
  px: 'px',
  canvasShow: 'Pokaż',
  preview: 'Wygląd podglądu',
  previewChoices: { system: 'Jak w systemie przy starcie', light: 'Jasny', dark: 'Ciemny' },
  mask: 'Maska platformy',
  masks: { squircle: 'iOS / macOS', circle: 'watchOS', none: 'Brak' },
  startZoom: 'Powiększenie nowych okien',
  zoomFit: 'Dopasuj (maks. 100 %)',
  gridSize: 'Odstęp siatki',
  gridOrigin: 'Punkt początkowy siatki',
  gridOrigins: { worldZero: 'Zero świata', svgCenter: 'Środek SVG' },
  selectionMode: 'Tryb zaznaczania',
  selectionModes: { point: 'Punkt', boxed: 'Ramka', none: 'Brak' },
  exportHint: 'Domyślne opcje okna eksportu; zapamiętuje ono tutaj ostatni wybór.',
  exportFormat: 'Format',
  exportAppearances: 'Wyglądy',
  exportSizes: 'Rozmiary PNG',
  exportMask: 'Maska platformy',
  exportMasks: { none: 'Brak (App Store)', squircle: 'Squircle', circle: 'Koło' },
  exportEffects: 'Cienie i efekty (przybliżenie)',
  exportFolder: 'Folder',
  exportNoFolder: 'Jeszcze nie wybrano',
  exportForget: 'Zapomnij',
  light: 'Jasny',
  dark: 'Ciemny',
  freehand: 'Odręcznie',
  freehandSmoothing: 'Wygładzanie',
  freehandWidth: 'Grubość obrysu',
  freehandClosed: 'Zamknięte ścieżki',
  mcpEnabled: 'Zezwól na sterowanie AI (MCP)',
  mcpHint:
    'Asystent AI, taki jak Claude Code lub Claude Desktop, może wtedy otwierać, czytać, zmieniać i eksportować dokumenty za pomocą tych samych akcji co menu i klawiatura. Każdy krok AI to jeden krok cofania.',
  mcpConfirm: 'Pytaj, zanim AI zapisze w nowej lokalizacji lub wyeksportuje',
  mcpCommand: 'Konfiguruj Claude Code',
  mcpCopy: 'Kopiuj',
  mcpCopied: 'Skopiowano',
  mcpOff: 'Wyłączone – połączenie nie jest możliwe.',
  mcpListening: 'Włączone – brak połączonego AI.',
  mcpConnected: (n: number) => {
    if (n === 1) return 'Połączono z AI.';
    return plural(n, 'pl') === 'few'
      ? `Połączono (${n} połączenia AI).`
      : `Połączono (${n} połączeń AI).`;
  },
  autoSolve: 'Rozwiązuj wiązania po swobodnych zmianach',
  autoSolveHint:
    'Przesuwanie lub skalowanie powiązanych elementów zaznaczeniem zachowuje ich relacje i wymiary sterujące.',
  logUndo: 'Rejestruj grupowanie cofania',
  logUndoHint: 'Zapisuje w konsoli programistycznej sposób grupowania zmian w kroki cofania.',
  reset: 'Przywróć domyślne…',
  resetTitle: 'Przywrócić ustawienia domyślne?',
  resetMessage: 'Wszystkie zapisane ustawienia obszaru roboczego wrócą do wartości domyślnych.',
  resetButton: 'Przywróć',
  cancel: 'Anuluj',
  close: 'Zamknij',
  savedHint: 'Zmiany działają natychmiast i są zapisywane dla każdego okna.',
  broken: (path: string | null) =>
    path
      ? `Nie udało się odczytać pliku settings.json; zachowano go jako ${path}, obowiązują wartości domyślne.`
      : 'Nie udało się odczytać pliku settings.json; obowiązują wartości domyślne.',
  unreadable:
    'Nie można odczytać pliku settings.json; ustawienia obowiązują tylko do zamknięcia aplikacji.',
};
