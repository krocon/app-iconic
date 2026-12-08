import { plural } from '../../core/i18n/i18n';
import type { ExportTexts } from './export-texts';

const filesPl = (n: number) => {
  const p = plural(n, 'pl');
  return `${n} ${p === 'one' ? 'plik' : p === 'few' ? 'pliki' : 'plików'}`;
};

export const EXPORT_TEXTS_PL: ExportTexts = {
  title: 'Eksportuj',
  format: 'Format',
  formats: {
    svg: 'SVG',
    png: 'PNG',
    appiconset: 'Zestaw ikon Xcode',
    icns: 'macOS .icns',
    ico: 'Windows .ico',
    android: 'Android',
    web: 'Web / PWA',
  },
  platforms: 'Platformy',
  platformNames: { ios: 'iOS / iPadOS', macos: 'macOS', watchos: 'watchOS' },
  formatHints: {
    appiconset:
      'AppIcon.appiconset z Contents.json: iOS 1024 (ikona App Store bez przezroczystości; ' +
      'Ciemny i Barwiony zgodnie z wyborem, Barwiony w odcieniach szarości), macOS 16–512 @1x/@2x z maską i marginesem. ' +
      'Xcode 26 obsługuje też bezpośrednio plik .icon.',
    icns: 'Plik ikony macOS, 16–1024 px, z maską, marginesem i cieniem (Jasny).',
    ico: 'Plik ikony Windows, 16, 24, 32, 48, 64 i 256 px jako PNG (Jasny).',
    android:
      'Folder android/ dla app/src/main: ikona adaptacyjna (pierwszy plan, tło, monochromatyczna; ' +
      '108 dp, ikona wypełnia obszar widoczny 72 dp) w mipmap-mdpi … xxxhdpi, starsze ikony ' +
      '48 dp oraz ikona Google Play 512 px.',
    web:
      'Folder web/ dla katalogu głównego witryny: favicon.ico (16, 32, 48), favicon.svg (jasna i ciemna), ' +
      'apple-touch-icon.png (180), icon-192/512 oraz maskowalna 512 dla PWA, manifest i linki.',
  },
  monochrome: 'Warstwa monochromatyczna (ikony tematyczne, Android 13+)',
  layers: 'Warstwy ikony adaptacyjnej',
  layerNames: { foreground: 'Pierwszy plan', background: 'Tło' },
  layersHint: 'Warstwa tła zawsze zawiera wypełnienie ikony.',
  noGroups: 'Dokument nie zawiera żadnych grup.',
  snippet: 'HTML dla <head>',
  manifest: 'Manifest WWW (ikony)',
  copy: 'Kopiuj',
  copyLabel: (what: string) => `Kopiuj: ${what}`,
  textCopied: 'Skopiowano do schowka.',
  textCopyFailed: 'Nie udało się skopiować do schowka.',
  appearancesIos: 'Wygląd (iOS)',
  appearances: 'Wygląd',
  light: 'Jasny',
  dark: 'Ciemny',
  appearanceNames: { light: 'Jasny', dark: 'Ciemny', tinted: 'Barwiony (przybliżenie)' },
  tint: 'Odcień',
  sizes: 'Rozmiary (px)',
  mask: 'Maska platformy',
  masks: {
    none: 'Brak (App Store)',
    squircle: 'Squircle (iOS, macOS)',
    circle: 'Koło (watchOS)',
  },
  effects: 'Przybliżaj efekty (cień, szkło)',
  dimensions: 'Wymiary',
  target: 'Folder',
  noTarget: 'Nie wybrano folderu',
  choose: 'Wybierz…',
  files: filesPl,
  untitled: 'Bez nazwy',
  cancel: 'Anuluj',
  close: 'Zamknij',
  export: 'Eksportuj',
  stop: 'Zatrzymaj',
  progress: (done: number, total: number) => `${done} z ${total}`,
  exists: 'W tym folderze istnieją już pliki o tych nazwach. Zastąpić je?',
  replace: 'Zastąp',
  done: (n: number) => `Wyeksportowano ${filesPl(n)}.`,
  cancelled: (n: number) =>
    n === 1 ? 'Eksport zatrzymany po 1 pliku.' : `Eksport zatrzymany po ${n} plikach.`,
  failed: (reason: string) => `Eksport nie powiódł się: ${reason}`,
  reveal: 'Pokaż w folderze',
  revealFailed: (reason: string) => `Nie udało się pokazać pliku: ${reason}`,
  noDocument: 'Brak dokumentu do wyeksportowania.',
  busy: 'Eksport jest już w toku.',
  againTitle: 'Eksportuj ponownie',
  copied: (size: number) => `PNG (${size} px) skopiowano do schowka.`,
  copyFailed: (reason: string) => `Nie udało się skopiować PNG: ${reason}`,
  badArguments: 'nieznany wygląd, rozmiar lub odcień',
  transparentWarning:
    'Niektóre pliki PNG zawierają przezroczyste piksele. Apple wymaga ikon aplikacji bez przezroczystości – ' +
    'wypełnij tło lub wyeksportuj z maską platformy.',
};
