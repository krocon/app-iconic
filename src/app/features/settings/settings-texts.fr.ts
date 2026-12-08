import { plural } from '../../core/i18n/i18n';
import type { SettingsTexts } from './settings-texts';

export const SETTINGS_TEXTS_FR: SettingsTexts = {
  title: 'Paramètres',
  sections: {
    general: 'Général',
    canvas: 'Canevas',
    snapping: 'Magnétisme',
    export: 'Export',
    ai: 'Contrôle IA',
    advanced: 'Avancé',
  },
  theme: 'Apparence de l’application',
  themes: { system: 'Comme le système', light: 'Clair', dark: 'Sombre' },
  language: 'Langue',
  languages: {
    system: 'System',
    de: 'Deutsch',
    en: 'English',
    fr: 'Français',
    es: 'Español',
    pl: 'Polski',
    ru: 'Русский',
  },
  startup: 'Au démarrage',
  startups: { startScreen: 'Écran de démarrage', emptyDocument: 'Document vide' },
  recoveryInterval: 'Copie de récupération après modification (secondes)',
  recoveryHint:
    '0 = désactivé. Les modifications non enregistrées sont conservées en cas de plantage ; le fichier d’origine n’est pas touché.',
  panels: 'Panneaux latéraux',
  panelWidth: (name: string) => `Largeur de ${name}`,
  px: 'px',
  canvasShow: 'Afficher',
  preview: 'Apparence de l’aperçu',
  previewChoices: { system: 'Comme le système au démarrage', light: 'Clair', dark: 'Sombre' },
  mask: 'Masque de plateforme',
  masks: { squircle: 'iOS / macOS', circle: 'watchOS', none: 'Aucun' },
  startZoom: 'Zoom des nouvelles fenêtres',
  zoomFit: 'Ajuster (100 % max.)',
  gridSize: 'Pas de la grille',
  gridOrigin: 'Origine de la grille',
  gridOrigins: { worldZero: 'Origine du monde', svgCenter: 'Centre du SVG' },
  selectionMode: 'Mode de sélection',
  selectionModes: { point: 'Point', boxed: 'Cadre', none: 'Aucun' },
  exportHint: 'Valeurs par défaut de la boîte d’export ; votre dernier choix y est mémorisé.',
  exportFormat: 'Format',
  exportAppearances: 'Apparences',
  exportSizes: 'Tailles PNG',
  exportMask: 'Masque de plateforme',
  exportMasks: { none: 'Aucun (App Store)', squircle: 'Squircle', circle: 'Cercle' },
  exportEffects: 'Ombres et effets (approximation)',
  exportFolder: 'Dossier',
  exportNoFolder: 'Pas encore choisi',
  exportForget: 'Oublier',
  light: 'Clair',
  dark: 'Sombre',
  freehand: 'Main levée',
  freehandSmoothing: 'Lissage',
  freehandWidth: 'Épaisseur du contour',
  freehandClosed: 'Tracés fermés',
  mcpEnabled: 'Autoriser le contrôle IA (MCP)',
  mcpHint:
    'Un assistant IA comme Claude Code ou Claude Desktop peut alors ouvrir, lire, modifier et exporter des documents – via les mêmes actions que les menus et le clavier. Chaque étape IA correspond à une étape d’annulation.',
  mcpConfirm: 'Demander avant que l’IA n’enregistre à un nouvel emplacement ou n’exporte',
  mcpCommand: 'Configurer Claude Code',
  mcpCopy: 'Copier',
  mcpCopied: 'Copié',
  mcpOff: 'Désactivé – aucune connexion possible.',
  mcpListening: 'Activé – aucune IA connectée.',
  mcpConnected: (n: number) =>
    n === 1
      ? 'IA connectée.'
      : plural(n, 'fr') === 'one'
        ? `${n} client IA connecté.`
        : `${n} clients IA connectés.`,
  autoSolve: 'Résoudre les contraintes après les modifications libres',
  autoSolveHint:
    'Déplacer ou redimensionner des éléments contraints avec la sélection conserve leurs relations et cotes pilotes.',
  logUndo: 'Journaliser le regroupement d’annulations',
  logUndoHint:
    'Inscrit dans la console développeur comment les modifications sont regroupées en étapes d’annulation.',
  reset: 'Réinitialiser par défaut…',
  resetTitle: 'Réinitialiser par défaut ?',
  resetMessage:
    'Tous les paramètres enregistrés de l’espace de travail reviendront à leurs valeurs par défaut.',
  resetButton: 'Réinitialiser',
  cancel: 'Annuler',
  close: 'Fermer',
  savedHint:
    'Les modifications s’appliquent immédiatement et sont enregistrées pour toutes les fenêtres.',
  broken: (path: string | null) =>
    path
      ? `Impossible de lire settings.json ; il a été conservé sous ${path} et les valeurs par défaut s’appliquent.`
      : 'Impossible de lire settings.json ; les valeurs par défaut s’appliquent.',
  unreadable:
    'Impossible de lire settings.json ; les paramètres ne s’appliquent que jusqu’à la fermeture de l’application.',
};
