import { plural } from '../../core/i18n/i18n';
import type { ExportTexts } from './export-texts';

const filesRu = (n: number) => {
  const p = plural(n, 'ru');
  return `${n} ${p === 'one' ? 'файл' : p === 'few' ? 'файла' : 'файлов'}`;
};

export const EXPORT_TEXTS_RU: ExportTexts = {
  title: 'Экспорт',
  format: 'Формат',
  formats: {
    svg: 'SVG',
    png: 'PNG',
    appiconset: 'Набор значков Xcode',
    icns: 'macOS .icns',
    ico: 'Windows .ico',
    android: 'Android',
    web: 'Веб / PWA',
  },
  platforms: 'Платформы',
  platformNames: { ios: 'iOS / iPadOS', macos: 'macOS', watchos: 'watchOS' },
  formatHints: {
    appiconset:
      'AppIcon.appiconset с Contents.json: iOS 1024 (значок для App Store без прозрачности; ' +
      'Тёмное и Тонированное по выбору, Тонированное в оттенках серого), macOS 16–512 @1x/@2x с маской и отступом. ' +
      'Xcode 26 также принимает файл .icon напрямую.',
    icns: 'Файл значка macOS, 16–1024 px, с маской, отступом и тенью (Светлое).',
    ico: 'Файл значка Windows, 16, 24, 32, 48, 64 и 256 px в формате PNG (Светлое).',
    android:
      'Папка android/ для app/src/main: адаптивный значок (передний план, фон, монохромный; ' +
      '108 dp, значок заполняет видимую область 72 dp) в mipmap-mdpi … xxxhdpi, классические значки ' +
      '48 dp и значок для Google Play 512 px.',
    web:
      'Папка web/ для корня сайта: favicon.ico (16, 32, 48), favicon.svg (светлая и тёмная), ' +
      'apple-touch-icon.png (180), icon-192/512 и маскируемый 512 для PWA, манифест и ссылки.',
  },
  monochrome: 'Монохромный слой (тематические значки, Android 13+)',
  layers: 'Слои адаптивного значка',
  layerNames: { foreground: 'Передний план', background: 'Фон' },
  layersHint: 'Слой фона всегда содержит заливку значка.',
  noGroups: 'В документе нет групп.',
  snippet: 'HTML для <head>',
  manifest: 'Веб-манифест (значки)',
  copy: 'Копировать',
  copyLabel: (what: string) => `Копировать: ${what}`,
  textCopied: 'Скопировано в буфер обмена.',
  textCopyFailed: 'Не удалось скопировать в буфер обмена.',
  appearancesIos: 'Оформление (iOS)',
  appearances: 'Оформление',
  light: 'Светлое',
  dark: 'Тёмное',
  appearanceNames: {
    light: 'Светлое',
    dark: 'Тёмное',
    tinted: 'Тонированное (приближение)',
  },
  tint: 'Оттенок',
  sizes: 'Размеры (px)',
  mask: 'Маска платформы',
  masks: {
    none: 'Без маски (App Store)',
    squircle: 'Суперэллипс (iOS, macOS)',
    circle: 'Круг (watchOS)',
  },
  effects: 'Приближать эффекты (тень, стекло)',
  dimensions: 'Размеры',
  target: 'Папка',
  noTarget: 'Папка не выбрана',
  choose: 'Выбрать…',
  files: filesRu,
  untitled: 'Без названия',
  cancel: 'Отмена',
  close: 'Закрыть',
  export: 'Экспортировать',
  stop: 'Остановить',
  progress: (done: number, total: number) => `${done} из ${total}`,
  exists: 'В этой папке уже есть файлы с такими именами. Заменить их?',
  replace: 'Заменить',
  done: (n: number) =>
    plural(n, 'ru') === 'one' ? `Экспортирован ${filesRu(n)}.` : `Экспортировано ${filesRu(n)}.`,
  cancelled: (n: number) =>
    `Экспорт остановлен после ${plural(n, 'ru') === 'one' ? `${n} файла` : `${n} файлов`}.`,
  failed: (reason: string) => `Сбой экспорта: ${reason}`,
  reveal: 'Показать в папке',
  revealFailed: (reason: string) => `Не удалось показать файл: ${reason}`,
  noDocument: 'Нет документа для экспорта.',
  busy: 'Экспорт уже выполняется.',
  againTitle: 'Экспортировать снова',
  copied: (size: number) => `PNG (${size} px) скопирован в буфер обмена.`,
  copyFailed: (reason: string) => `Не удалось скопировать PNG: ${reason}`,
  badArguments: 'неизвестное оформление, размер или оттенок',
  transparentWarning:
    'Некоторые файлы PNG содержат прозрачные пиксели. Apple требует значки приложений без прозрачности — ' +
    'заполните фон или экспортируйте с маской платформы.',
};
