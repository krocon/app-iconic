import type { SketchTranslation } from './sketch-texts';

export const SKETCH_FR: SketchTranslation = {
  fields: {
    length: 'Longueur',
    angle: 'Angle',
    width: 'Largeur',
    height: 'Hauteur',
    diameter: 'Diamètre',
    radius: 'Rayon',
    start: 'Angle de départ',
    sweep: 'Amplitude',
    sides: 'Côtés',
  },
  fixed: (label: string) => `${label} (fixe)`,
  fieldsLabel: 'Dimensions',
  fieldsHint: 'Saisir une valeur · Tab champ suivant · Entrée valide · Échap annule',
  escEnds: 'Échap termine',
  steps: {
    line: [
      'Ligne : cliquer sur le début',
      'Ligne : cliquer sur la fin ou saisir la longueur et l’angle',
    ],
    midpointLine: [
      'Ligne par le milieu : cliquer sur le milieu',
      'Ligne par le milieu : cliquer sur une extrémité ou saisir la longueur et l’angle',
    ],
    rect2p: [
      'Rectangle par 2 points : cliquer sur un coin',
      'Rectangle par 2 points : cliquer sur le coin opposé ou saisir la largeur et la hauteur',
    ],
    rect3p: [
      'Rectangle par 3 points : cliquer sur le premier coin',
      'Rectangle par 3 points : cliquer sur le deuxième coin ou saisir la longueur et l’angle',
      'Rectangle par 3 points : cliquer sur le côté ou saisir la hauteur',
    ],
    rectCenter: [
      'Rectangle par le centre : cliquer sur le centre',
      'Rectangle par le centre : cliquer sur un coin ou saisir la largeur et la hauteur',
    ],
    circleCenter: [
      'Cercle centre et diamètre : cliquer sur le centre',
      'Cercle centre et diamètre : cliquer sur un point du cercle ou saisir le diamètre',
    ],
    circle2p: [
      'Cercle par 2 points : cliquer sur un point',
      'Cercle par 2 points : cliquer sur le point opposé ou saisir le diamètre',
    ],
    circle3p: [
      'Cercle par 3 points : cliquer sur le premier point',
      'Cercle par 3 points : cliquer sur le deuxième point',
      'Cercle par 3 points : cliquer sur le troisième point',
    ],
    circle2t: [
      'Cercle tangent à 2 éléments : cliquer sur la première ligne ou le premier cercle',
      'Cercle tangent à 2 éléments : cliquer sur la deuxième ligne ou le deuxième cercle',
      'Cercle tangent à 2 éléments : cliquer sur un point du cercle ou saisir le diamètre',
    ],
    circle3t: [
      'Cercle tangent à 3 éléments : cliquer sur la première ligne ou le premier cercle',
      'Cercle tangent à 3 éléments : cliquer sur la deuxième ligne ou le deuxième cercle',
      'Cercle tangent à 3 éléments : cliquer sur la troisième ligne ou le troisième cercle',
      'Cercle tangent à 3 éléments : pointer dans le cercle souhaité et cliquer',
    ],
    arc3p: [
      'Arc par 3 points : cliquer sur le début',
      'Arc par 3 points : cliquer sur la fin',
      'Arc par 3 points : cliquer sur un point de l’arc ou saisir le rayon',
    ],
    arcCenter: [
      'Arc par le centre : cliquer sur le centre',
      'Arc par le centre : cliquer sur le début ou saisir le rayon et l’angle de départ',
      'Arc par le centre : cliquer sur la fin ou saisir l’amplitude',
    ],
    arcTangent: [
      'Arc tangent : cliquer sur l’extrémité d’une ligne ou d’un arc',
      'Arc tangent : cliquer sur la fin ou saisir le rayon et l’amplitude',
    ],
    polygonCircumscribed: [
      'Polygone circonscrit : cliquer sur le centre',
      'Polygone circonscrit : cliquer sur le milieu d’un côté ou saisir les côtés, le diamètre et l’angle',
    ],
    polygonInscribed: [
      'Polygone inscrit : cliquer sur le centre',
      'Polygone inscrit : cliquer sur un sommet ou saisir les côtés, le diamètre et l’angle',
    ],
    polygonEdge: [
      'Polygone par arête : cliquer sur le premier sommet',
      'Polygone par arête : cliquer sur le deuxième sommet ou saisir les côtés, la longueur et l’angle',
      'Polygone par arête : cliquer sur le côté du polygone',
    ],
    dragRect: [
      'Rectangle : faire glisser depuis un coin, ou cliquer pour saisir la taille',
      'Rectangle : glisser · Maj carré · Alt depuis le centre · Espace déplace',
    ],
    dragEllipse: [
      'Ellipse : faire glisser depuis un coin, ou cliquer pour saisir la taille',
      'Ellipse : glisser · Maj cercle · Alt depuis le centre · Espace déplace',
    ],
    dragPolygon: [
      'Polygone : faire glisser depuis le centre, ou cliquer pour saisir la taille',
      'Polygone : glisser · ↑/↓ côtés · Maj droit · Espace déplace',
    ],
    dragLine: [
      'Segment de ligne : faire glisser depuis le début, ou cliquer pour saisir la taille',
      'Segment de ligne : glisser · Maj 45° · Alt depuis le centre · Espace déplace',
    ],
    dragRoundRect: [
      'Rectangle arrondi : faire glisser depuis un coin, ou cliquer pour saisir la taille',
      'Rectangle arrondi : glisser · ↑/↓ rayon des coins · Maj carré · Alt depuis le centre',
    ],
    dragStar: [
      'Étoile : faire glisser depuis le centre, ou cliquer pour saisir la taille',
      'Étoile : glisser · ↑/↓ pointes · Maj droite · Alt branches droites',
    ],
    dragSpiral: [
      'Spirale : faire glisser depuis le centre, ou cliquer pour saisir la taille',
      'Spirale : glisser · ↑/↓ tours · Alt sens inverse',
    ],
    dragRectGrid: [
      'Grille rectangulaire : faire glisser depuis un coin, ou cliquer pour saisir la taille',
      'Grille rectangulaire : glisser · ↑/↓ divisions · Maj carré · Alt depuis le centre',
    ],
    dragPolarGrid: [
      'Grille polaire : faire glisser depuis un coin, ou cliquer pour saisir la taille',
      'Grille polaire : glisser · ↑/↓ divisions · Maj cercle · Alt depuis le centre',
    ],
    dragArc: [
      'Arc : faire glisser depuis le début, ou cliquer pour saisir la taille',
      'Arc : glisser · Maj carré · Alt concave',
    ],
  },
  size: {
    title: {
      dragRect: 'Rectangle',
      dragEllipse: 'Ellipse',
      dragPolygon: 'Polygone',
      dragLine: 'Segment de ligne',
      dragRoundRect: 'Rectangle arrondi',
      dragStar: 'Étoile',
      dragSpiral: 'Spirale',
      dragRectGrid: 'Grille rectangulaire',
      dragPolarGrid: 'Grille polaire',
      dragArc: 'Arc',
    },
    width: 'Largeur',
    height: 'Hauteur',
    radius: 'Rayon',
    sides: 'Côtés',
    length: 'Longueur',
    angle: 'Angle',
    ok: 'OK',
    cancel: 'Annuler',
    invalid: 'Saisissez des dimensions supérieures à 0 et de 3 à 64 côtés.',
  },
  failed: 'Impossible de tracer la forme.',
  noTarget: 'Il n’y a aucune arête, aucun cercle ni aucune extrémité de ligne à cet endroit.',
  noSolution: 'Aucun cercle n’est tangent à ces éléments.',
};
