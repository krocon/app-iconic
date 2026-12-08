import type { ExportTexts } from './export-texts';

export const EXPORT_TEXTS_ES: ExportTexts = {
  title: 'Exportar',
  format: 'Formato',
  formats: {
    svg: 'SVG',
    png: 'PNG',
    appiconset: 'Conjunto de iconos de Xcode',
    icns: 'macOS .icns',
    ico: 'Windows .ico',
    android: 'Android',
    web: 'Web / PWA',
  },
  platforms: 'Plataformas',
  platformNames: { ios: 'iOS / iPadOS', macos: 'macOS', watchos: 'watchOS' },
  formatHints: {
    appiconset:
      'AppIcon.appiconset con Contents.json: iOS 1024 (icono de App Store sin transparencia; ' +
      'Oscuro y Teñido según selección, Teñido en gris), macOS 16–512 @1x/@2x con máscara y margen. ' +
      'Xcode 26 también acepta el archivo .icon directamente.',
    icns: 'Archivo de icono para macOS, 16–1024 px, con máscara, margen y sombra (Claro).',
    ico: 'Archivo de icono para Windows, 16, 24, 32, 48, 64 y 256 px en PNG (Claro).',
    android:
      'Carpeta android/ para app/src/main: icono adaptable (primer plano, fondo, monocromo; ' +
      '108 dp, el icono ocupa el área visible de 72 dp) en mipmap-mdpi … xxxhdpi, iconos heredados ' +
      'de 48 dp y el icono de Google Play de 512 px.',
    web:
      'Carpeta web/ para la raíz del sitio: favicon.ico (16, 32, 48), favicon.svg (claro y oscuro), ' +
      'apple-touch-icon.png (180), icon-192/512 y uno enmascarable de 512 para PWA, manifiesto y enlaces.',
  },
  monochrome: 'Capa monocroma (iconos temáticos, Android 13+)',
  layers: 'Capas del icono adaptable',
  layerNames: { foreground: 'Primer plano', background: 'Fondo' },
  layersHint: 'La capa de fondo siempre contiene el relleno del icono.',
  noGroups: 'El documento no tiene grupos.',
  snippet: 'HTML para <head>',
  manifest: 'Manifiesto web (iconos)',
  copy: 'Copiar',
  copyLabel: (what: string) => `Copiar ${what}`,
  textCopied: 'Copiado al portapapeles.',
  textCopyFailed: 'No se pudo copiar al portapapeles.',
  appearancesIos: 'Apariencias (iOS)',
  appearances: 'Apariencias',
  light: 'Claro',
  dark: 'Oscuro',
  appearanceNames: { light: 'Claro', dark: 'Oscuro', tinted: 'Teñido (aproximación)' },
  tint: 'Tinte',
  sizes: 'Tamaños (px)',
  mask: 'Máscara de plataforma',
  masks: {
    none: 'Ninguna (App Store)',
    squircle: 'Squircle (iOS, macOS)',
    circle: 'Círculo (watchOS)',
  },
  effects: 'Aproximar efectos (sombra, vidrio)',
  dimensions: 'Cotas',
  target: 'Carpeta',
  noTarget: 'Ninguna carpeta elegida',
  choose: 'Elegir…',
  files: (n: number) => (n === 1 ? '1 archivo' : `${n} archivos`),
  untitled: 'Sin título',
  cancel: 'Cancelar',
  close: 'Cerrar',
  export: 'Exportar',
  stop: 'Detener',
  progress: (done: number, total: number) => `${done} de ${total}`,
  exists: 'Ya existen archivos con estos nombres en esta carpeta. ¿Reemplazarlos?',
  replace: 'Reemplazar',
  done: (n: number) => (n === 1 ? 'Se exportó 1 archivo.' : `Se exportaron ${n} archivos.`),
  cancelled: (n: number) => `Exportación detenida tras ${n === 1 ? '1 archivo' : `${n} archivos`}.`,
  failed: (reason: string) => `Error al exportar: ${reason}`,
  reveal: 'Mostrar en la carpeta',
  revealFailed: (reason: string) => `No se pudo mostrar el archivo: ${reason}`,
  noDocument: 'No hay ningún documento para exportar.',
  busy: 'Ya hay una exportación en curso.',
  againTitle: 'Exportar de nuevo',
  copied: (size: number) => `PNG (${size} px) copiado al portapapeles.`,
  copyFailed: (reason: string) => `No se pudo copiar el PNG: ${reason}`,
  badArguments: 'apariencia, tamaño o tinte desconocido',
  transparentWarning:
    'Algunos PNG contienen píxeles transparentes. Apple espera iconos de app sin transparencia: ' +
    'rellena el fondo o exporta con una máscara de plataforma.',
};
