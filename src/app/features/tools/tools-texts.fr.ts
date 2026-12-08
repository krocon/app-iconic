import { plural } from '../../core/i18n/i18n';
import type { ToolsTranslation } from './tools-texts';

export const TOOLS_FR: ToolsTranslation = {
  freehand: {
    toolbar: 'Options de main levée',
    title: 'Main levée',
    hint: 'Main levée : faire glisser pour dessiner · C ouvert/fermé · Échap termine',
    smoothing: 'Lissage',
    strokeWidth: 'Épaisseur du contour',
    closed: 'Fermé',
    done: 'Terminé',
    failed: 'Impossible d’ajouter le tracé à main levée.',
  },
  textPath: {
    title: 'Texte en tracé',
    text: 'Texte',
    textPlaceholder: 'Texte',
    family: 'Police',
    familySearch: 'Rechercher des polices',
    style: 'Style',
    size: 'Taille',
    letterSpacing: 'Espacement des lettres',
    preview: 'Aperçu',
    previewEmpty: 'Saisissez du texte pour voir les contours.',
    loading: 'Chargement des polices…',
    noFonts: 'Aucune police trouvée.',
    add: 'Ajouter',
    cancel: 'Annuler',
    failed: 'Impossible de convertir le texte en tracé.',
    unknownFont: 'La police n’est pas installée.',
    count: (n: number, max: number) => `${n}/${max}`,
  },
  symbol: {
    title: 'Symbole',
    set: 'Jeu de symboles',
    search: 'Rechercher des symboles',
    searchPlaceholder: 'Rechercher…',
    grid: 'Symboles',
    weight: 'Graisse',
    size: 'Taille',
    add: 'Ajouter',
    cancel: 'Annuler',
    loading: 'Chargement des symboles…',
    loadFailed: 'Impossible de charger les symboles.',
    none: 'Aucun symbole ne correspond.',
    more: (shown: number, total: number) =>
      `${shown} sur ${total} affichés – affinez la recherche.`,
    license: (set: string, license: string) => `${set} · ${license}`,
    unknown: 'Ce symbole n’existe pas.',
    allSets: 'Tous les jeux',
    recent: 'Récemment utilisés',
    noRecent: 'Aucun symbole utilisé pour l’instant.',
    mine: 'Mes symboles',
    noMine:
      'Aucun symbole personnel pour l’instant – sélectionnez des formes et choisissez « Enregistrer comme symbole… ».',
    ownLicense: 'Vos propres symboles',
    rename: 'Renommer…',
    delete: 'Supprimer',
    confirmDelete: (name: string) => `Supprimer « ${name} » définitivement ?`,
    yesDelete: 'Supprimer',
    importFolder: 'Importer un dossier…',
    exportFolder: 'Exporter le dossier…',
    saveTitle: 'Enregistrer comme symbole',
    renameTitle: 'Renommer le symbole',
    name: 'Nom',
    tags: 'Mots-clés',
    tagsHint: 'Séparés par des virgules',
    save: 'Enregistrer',
    nothingToSave: 'Sélectionnez des formes pour les enregistrer comme symbole.',
    saveHint:
      'Les formes et les tracés sont conservés avec leurs couleurs ; le texte, les images, les dégradés et les filtres ne le sont pas.',
    saved: (name: string) => `« ${name} » enregistré dans Mes symboles.`,
    imported: (n: number, skipped: number, full: boolean) =>
      `${n} ${plural(n, 'fr') === 'one' ? 'symbole importé' : 'symboles importés'}` +
      (skipped
        ? `, ${skipped} ${plural(skipped, 'fr') === 'one' ? 'fichier ignoré' : 'fichiers ignorés'}`
        : '') +
      (full ? ' – la bibliothèque est pleine.' : '.'),
    exported: (n: number, folder: string) =>
      `${n} ${plural(n, 'fr') === 'one' ? 'symbole exporté' : 'symboles exportés'} vers ${folder}.`,
    libraryFailed: (why: string) => `Mes symboles : ${why}`,
    setOf: (set: string) => `Jeu : ${set}`,
  },
};
