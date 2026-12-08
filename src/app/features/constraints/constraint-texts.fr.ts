import type { ConstraintTexts } from './constraint-texts';

export const CONSTRAINT_FR: ConstraintTexts = {
  types: {
    coincident: 'Coïncident',
    horizontal: 'Horizontal',
    vertical: 'Vertical',
    parallel: 'Parallèle',
    perpendicular: 'Perpendiculaire',
    tangent: 'Tangent',
    equal: 'Égal',
    concentric: 'Concentrique',
    midpoint: 'Point milieu',
    symmetric: 'Symétrique',
    fix: 'Fixer',
    distance: 'Distance',
    length: 'Longueur',
    radius: 'Rayon',
    diameter: 'Diamètre',
    angle: 'Angle',
  },
  picks: {
    coincident: 'deux points, ou un point et une ligne ou un cercle',
    horizontal: 'une ligne ou deux points',
    vertical: 'une ligne ou deux points',
    parallel: 'deux lignes',
    perpendicular: 'deux lignes',
    tangent: 'une ligne et un cercle, ou deux cercles',
    equal: 'deux lignes ou deux cercles',
    concentric: 'deux cercles',
    midpoint: 'un point et une ligne',
    symmetric: 'deux points, puis l’axe de symétrie',
    fix: 'un point',
    distance: 'deux points, ou un point et une ligne',
    length: 'une ligne',
    radius: 'un cercle',
    diameter: 'un cercle',
    angle: 'deux lignes',
  },
  hint: (type: string, what: string) =>
    `${type} : choisissez ${what} · glissez un point · Échap termine`,
  toolbar: 'Contraintes',
  errors: {
    conflict: 'Cela contredit les autres contraintes – rien n’a été modifié.',
    invalid: 'Impossible d’appliquer cette contrainte ici.',
    full: 'Trop de contraintes dans cette ressource.',
    noDocument: 'Aucun document.',
    unknown: 'Rien n’a été modifié.',
  },
  editValue: (name: string) => `${name} – valeur`,
  remove: 'Supprimer la contrainte',
  notHolding:
    'Les contraintes ne sont plus respectées – « Résoudre les contraintes » rétablit la géométrie.',
  broken: (n: number) =>
    n === 1 ? '1 contrainte n’est pas respectée.' : `${n} contraintes ne sont pas respectées.`,
  solveNow: 'Résoudre maintenant',
  valueHint: 'Double-clic ou Entrée : modifier la valeur · Suppr : supprimer',
  removedOrphans: (n: number) =>
    n === 1
      ? '1 contrainte a été supprimée – son élément n’existe plus ou n’est plus une ligne, un rectangle, un cercle ou un polygone.'
      : `${n} contraintes ont été supprimées – leurs éléments n’existent plus ou ne sont plus des lignes, rectangles, cercles ou polygones.`,
  section: 'Contraintes',
  selectPartner: 'Sélectionner l’autre élément',
  none: 'Aucune contrainte sur cet élément.',
  with: 'avec',
};
