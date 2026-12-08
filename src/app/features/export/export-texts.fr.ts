import { plural } from '../../core/i18n/i18n';
import type { ExportTexts } from './export-texts';

const filesFr = (n: number) => (plural(n, 'fr') === 'one' ? `${n} fichier` : `${n} fichiers`);

export const EXPORT_TEXTS_FR: ExportTexts = {
  title: 'Exporter',
  format: 'Format',
  formats: {
    svg: 'SVG',
    png: 'PNG',
    appiconset: 'Jeu d’icônes Xcode',
    icns: 'macOS .icns',
    ico: 'Windows .ico',
    android: 'Android',
    web: 'Web / PWA',
  },
  platforms: 'Plateformes',
  platformNames: { ios: 'iOS / iPadOS', macos: 'macOS', watchos: 'watchOS' },
  formatHints: {
    appiconset:
      'AppIcon.appiconset avec Contents.json : iOS 1024 (icône App Store sans transparence ; ' +
      'Sombre et Teinté au choix, Teinté en gris), macOS 16–512 @1x/@2x avec masque et marge. ' +
      'Xcode 26 accepte aussi directement le fichier .icon.',
    icns: 'Fichier d’icône macOS, 16–1024 px, avec masque, marge et ombre (Clair).',
    ico: 'Fichier d’icône Windows, 16, 24, 32, 48, 64 et 256 px en PNG (Clair).',
    android:
      'Dossier android/ pour app/src/main : icône adaptative (premier plan, arrière-plan, monochrome ; ' +
      '108 dp, l’icône remplit la zone visible de 72 dp) dans mipmap-mdpi … xxxhdpi, anciennes icônes ' +
      '48 dp et l’icône Google Play 512 px.',
    web:
      'Dossier web/ pour la racine du site : favicon.ico (16, 32, 48), favicon.svg (clair et sombre), ' +
      'apple-touch-icon.png (180), icon-192/512 et une icône masquable 512 pour les PWA, manifeste et liens.',
  },
  monochrome: 'Calque monochrome (icônes thématiques, Android 13+)',
  layers: 'Calques de l’icône adaptative',
  layerNames: { foreground: 'Premier plan', background: 'Arrière-plan' },
  layersHint: 'Le calque d’arrière-plan contient toujours le remplissage de l’icône.',
  noGroups: 'Le document ne contient aucun groupe.',
  snippet: 'HTML pour <head>',
  manifest: 'Manifeste Web (icônes)',
  copy: 'Copier',
  copyLabel: (what: string) => `Copier ${what}`,
  textCopied: 'Copié dans le presse-papiers.',
  textCopyFailed: 'Impossible de copier dans le presse-papiers.',
  appearancesIos: 'Apparences (iOS)',
  appearances: 'Apparences',
  light: 'Clair',
  dark: 'Sombre',
  appearanceNames: { light: 'Clair', dark: 'Sombre', tinted: 'Teinté (approximation)' },
  tint: 'Teinte',
  sizes: 'Tailles (px)',
  mask: 'Masque de plateforme',
  masks: {
    none: 'Aucun (App Store)',
    squircle: 'Squircle (iOS, macOS)',
    circle: 'Cercle (watchOS)',
  },
  effects: 'Approximer les effets (ombre, verre)',
  dimensions: 'Cotes',
  target: 'Dossier',
  noTarget: 'Aucun dossier choisi',
  choose: 'Choisir…',
  files: filesFr,
  untitled: 'Sans titre',
  cancel: 'Annuler',
  close: 'Fermer',
  export: 'Exporter',
  stop: 'Arrêter',
  progress: (done: number, total: number) => `${done} sur ${total}`,
  exists: 'Des fichiers portant ces noms existent déjà dans ce dossier. Les remplacer ?',
  replace: 'Remplacer',
  done: (n: number) =>
    plural(n, 'fr') === 'one' ? `${n} fichier exporté.` : `${n} fichiers exportés.`,
  cancelled: (n: number) => `Exportation arrêtée après ${filesFr(n)}.`,
  failed: (reason: string) => `Échec de l’exportation : ${reason}`,
  reveal: 'Afficher dans le dossier',
  revealFailed: (reason: string) => `Impossible d’afficher le fichier : ${reason}`,
  noDocument: 'Aucun document à exporter.',
  busy: 'Une exportation est déjà en cours.',
  againTitle: 'Exporter à nouveau',
  copied: (size: number) => `PNG (${size} px) copié dans le presse-papiers.`,
  copyFailed: (reason: string) => `Impossible de copier le PNG : ${reason}`,
  badArguments: 'apparence, taille ou teinte inconnue',
  transparentWarning:
    'Certains PNG contiennent des pixels transparents. Apple attend des icônes d’application sans transparence – ' +
    'remplissez l’arrière-plan ou exportez avec un masque de plateforme.',
};
