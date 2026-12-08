import { plural } from '../../core/i18n/i18n';
import type { TraceTranslation } from './trace-texts';

function frForm(n: number, one: string, other: string): string {
  return plural(n, 'fr') === 'one' ? one : other;
}

export const TRACE_FR: TraceTranslation = {
  title: 'Vectoriser l’image',
  source: 'Image',
  sources: {
    layer: 'Calque sélectionné',
    template: 'Modèle',
    clipboard: 'Presse-papiers',
    file: 'Fichier…',
  },
  size: (w: number, h: number) => `${w} × ${h} px`,
  preset: 'Style',
  presets: {
    shapes: 'Comme à la main',
    detail: 'Détaillé',
    flat: 'Plat',
    pixel: 'Pixel art',
    mono: 'Noir et blanc',
  },
  presetHints: {
    shapes: 'Rectangles, cercles et dégradés là où l’image en comporte – comme dessiné à la main.',
    detail: 'Nombreuses couleurs et courbes, proche de l’image.',
    flat: 'Peu de couleurs, grandes surfaces.',
    pixel: 'Pas de pixels exacts, sans courbes.',
    mono: 'Uniquement les zones sombres, en noir.',
  },
  details: 'Détails',
  curves: 'Contours',
  curveModes: { spline: 'Courbes', polygon: 'Bords droits', pixel: 'Pas de pixels' },
  colorPrecision: 'Précision des couleurs',
  layerDifference: 'Niveaux de couleur',
  speckle: 'Plus petite surface (px)',
  threshold: 'Seuil',
  shapes: 'Reconnaître les formes',
  gradients: 'Dégradés',
  harmonize: 'Tailles et couleurs uniformes',
  dropBackground: 'Ignorer l’arrière-plan',
  original: 'Original',
  result: 'Résultat',
  tracing: 'Vectorisation…',
  stats: (s) =>
    `${s.elements} ${frForm(s.elements, 'élément', 'éléments')} : ` +
    `${s.rects} ${frForm(s.rects, 'rectangle', 'rectangles')}, ` +
    `${s.ellipses} ${frForm(s.ellipses, 'ellipse', 'ellipses')}, ` +
    `${s.paths} ${frForm(s.paths, 'tracé', 'tracés')}, ` +
    `${s.gradients} ${frForm(s.gradients, 'dégradé', 'dégradés')}, ` +
    `${s.colors} ${frForm(s.colors, 'couleur', 'couleurs')} · ` +
    `${(s.ms / 1000).toFixed(1).replace('.', ',')} s`,
  cancel: 'Annuler',
  insert: 'Insérer comme calque',
  inserted: (name: string, n: number) =>
    `Vectorisé dans le nouveau calque « ${name} » (${n} ${frForm(n, 'élément', 'éléments')}).`,
  failed: 'Impossible de vectoriser l’image.',
  noImage: 'Rien à vectoriser.',
  noRasterLayer: 'Sélectionnez un calque contenant une image PNG.',
  noTemplate: 'Il n’y a aucun modèle (Affichage › Modèle).',
  noClipboardImage: 'Le presse-papiers ne contient aucune image.',
  notDecodable: 'Impossible de lire l’image.',
};
