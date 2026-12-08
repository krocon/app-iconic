import { translatable, Translation } from '../../core/i18n/i18n';
import { SKETCH_ES } from './sketch-texts.es';
import { SKETCH_FR } from './sketch-texts.fr';
import { SKETCH_PL } from './sketch-texts.pl';
import { SKETCH_RU } from './sketch-texts.ru';

/**
 * Texts of the sketch tools (prompt 019): status hints per step, the dimension fields, notices.
 * English is the source, German beside it (015). Tool names come from the action catalogue.
 */
const EN = {
  fields: {
    length: 'Length',
    angle: 'Angle',
    width: 'Width',
    height: 'Height',
    diameter: 'Diameter',
    radius: 'Radius',
    start: 'Start angle',
    sweep: 'Sweep',
    sides: 'Sides',
  },
  fixed: (label: string) => `${label} (fixed)`,
  fieldsLabel: 'Dimensions',
  fieldsHint: 'Type a value · Tab next field · Enter places · Esc cancels',
  escEnds: 'Esc ends',
  steps: {
    line: ['Line: click the start', 'Line: click the end or type length and angle'],
    midpointLine: [
      'Midpoint Line: click the middle',
      'Midpoint Line: click an end or type length and angle',
    ],
    rect2p: [
      '2-Point Rectangle: click a corner',
      '2-Point Rectangle: click the opposite corner or type width and height',
    ],
    rect3p: [
      '3-Point Rectangle: click the first corner',
      '3-Point Rectangle: click the second corner or type length and angle',
      '3-Point Rectangle: click the side or type the height',
    ],
    rectCenter: [
      'Center Rectangle: click the centre',
      'Center Rectangle: click a corner or type width and height',
    ],
    circleCenter: [
      'Center Diameter Circle: click the centre',
      'Center Diameter Circle: click a point on the circle or type the diameter',
    ],
    circle2p: [
      '2-Point Circle: click a point',
      '2-Point Circle: click the opposite point or type the diameter',
    ],
    circle3p: [
      '3-Point Circle: click the first point',
      '3-Point Circle: click the second point',
      '3-Point Circle: click the third point',
    ],
    circle2t: [
      '2-Tangent Circle: click the first line or circle',
      '2-Tangent Circle: click the second line or circle',
      '2-Tangent Circle: click a point of the circle or type the diameter',
    ],
    circle3t: [
      '3-Tangent Circle: click the first line or circle',
      '3-Tangent Circle: click the second line or circle',
      '3-Tangent Circle: click the third line or circle',
      '3-Tangent Circle: move into the circle you want and click',
    ],
    arc3p: [
      '3-Point Arc: click the start',
      '3-Point Arc: click the end',
      '3-Point Arc: click a point on the arc or type the radius',
    ],
    arcCenter: [
      'Center Point Arc: click the centre',
      'Center Point Arc: click the start or type radius and start angle',
      'Center Point Arc: click the end or type the sweep',
    ],
    arcTangent: [
      'Tangent Arc: click the end of a line or arc',
      'Tangent Arc: click the end or type radius and sweep',
    ],
    polygonCircumscribed: [
      'Circumscribed Polygon: click the centre',
      'Circumscribed Polygon: click the middle of an edge or type sides, diameter and angle',
    ],
    polygonInscribed: [
      'Inscribed Polygon: click the centre',
      'Inscribed Polygon: click a corner or type sides, diameter and angle',
    ],
    polygonEdge: [
      'Edge Polygon: click the first corner',
      'Edge Polygon: click the second corner or type sides, length and angle',
      'Edge Polygon: click the side of the polygon',
    ],
    dragRect: [
      'Rectangle: drag from a corner, or click for a size',
      'Rectangle: drag · Shift square · Alt from the centre · Space moves',
    ],
    dragEllipse: [
      'Ellipse: drag from a corner, or click for a size',
      'Ellipse: drag · Shift circle · Alt from the centre · Space moves',
    ],
    dragPolygon: [
      'Polygon: drag from the centre, or click for a size',
      'Polygon: drag · ↑/↓ sides · Shift upright · Space moves',
    ],
    dragLine: [
      'Line Segment: drag from the start, or click for a size',
      'Line Segment: drag · Shift 45° · Alt from the centre · Space moves',
    ],
    dragRoundRect: [
      'Rounded Rectangle: drag from a corner, or click for a size',
      'Rounded Rectangle: drag · ↑/↓ corner radius · Shift square · Alt from the centre',
    ],
    dragStar: [
      'Star: drag from the centre, or click for a size',
      'Star: drag · ↑/↓ points · Shift upright · Alt straight shoulders',
    ],
    dragSpiral: [
      'Spiral: drag from the centre, or click for a size',
      'Spiral: drag · ↑/↓ turns · Alt the other way',
    ],
    dragRectGrid: [
      'Rectangular Grid: drag from a corner, or click for a size',
      'Rectangular Grid: drag · ↑/↓ dividers · Shift square · Alt from the centre',
    ],
    dragPolarGrid: [
      'Polar Grid: drag from a corner, or click for a size',
      'Polar Grid: drag · ↑/↓ dividers · Shift circle · Alt from the centre',
    ],
    dragArc: [
      'Arc: drag from the start, or click for a size',
      'Arc: drag · Shift square · Alt concave',
    ],
  },
  size: {
    title: {
      dragRect: 'Rectangle',
      dragEllipse: 'Ellipse',
      dragPolygon: 'Polygon',
      dragLine: 'Line Segment',
      dragRoundRect: 'Rounded Rectangle',
      dragStar: 'Star',
      dragSpiral: 'Spiral',
      dragRectGrid: 'Rectangular Grid',
      dragPolarGrid: 'Polar Grid',
      dragArc: 'Arc',
    },
    width: 'Width',
    height: 'Height',
    radius: 'Radius',
    sides: 'Sides',
    length: 'Length',
    angle: 'Angle',
    ok: 'OK',
    cancel: 'Cancel',
    invalid: 'Enter sizes greater than 0 and 3 to 64 sides.',
  },
  failed: 'The shape could not be drawn.',
  noTarget: 'There is no edge, circle or line end at that point.',
  noSolution: 'No circle touches these.',
} as const;

export type SketchTranslation = Translation<typeof EN>;

export const SKETCH_TEXTS = translatable('sketch', EN, {
  de: {
    fields: {
      length: 'Länge',
      angle: 'Winkel',
      width: 'Breite',
      height: 'Höhe',
      diameter: 'Durchmesser',
      radius: 'Radius',
      start: 'Startwinkel',
      sweep: 'Bogenwinkel',
      sides: 'Ecken',
    },
    fixed: (label: string) => `${label} (fest)`,
    fieldsLabel: 'Maße',
    fieldsHint: 'Wert tippen · Tab nächstes Feld · Enter setzt · Esc bricht ab',
    escEnds: 'Esc beendet',
    steps: {
      line: ['Linie: Start klicken', 'Linie: Ende klicken oder Länge und Winkel tippen'],
      midpointLine: [
        'Mittelpunktlinie: Mitte klicken',
        'Mittelpunktlinie: ein Ende klicken oder Länge und Winkel tippen',
      ],
      rect2p: [
        'Rechteck über 2 Punkte: Ecke klicken',
        'Rechteck über 2 Punkte: Gegenecke klicken oder Breite und Höhe tippen',
      ],
      rect3p: [
        'Rechteck über 3 Punkte: erste Ecke klicken',
        'Rechteck über 3 Punkte: zweite Ecke klicken oder Länge und Winkel tippen',
        'Rechteck über 3 Punkte: Seite klicken oder Höhe tippen',
      ],
      rectCenter: [
        'Rechteck vom Mittelpunkt: Mitte klicken',
        'Rechteck vom Mittelpunkt: Ecke klicken oder Breite und Höhe tippen',
      ],
      circleCenter: [
        'Kreis Mittelpunkt + Durchmesser: Mitte klicken',
        'Kreis Mittelpunkt + Durchmesser: Punkt auf dem Kreis klicken oder Durchmesser tippen',
      ],
      circle2p: [
        'Kreis über 2 Punkte: Punkt klicken',
        'Kreis über 2 Punkte: gegenüberliegenden Punkt klicken oder Durchmesser tippen',
      ],
      circle3p: [
        'Kreis über 3 Punkte: ersten Punkt klicken',
        'Kreis über 3 Punkte: zweiten Punkt klicken',
        'Kreis über 3 Punkte: dritten Punkt klicken',
      ],
      circle2t: [
        'Kreis tangential an 2: erste Linie oder ersten Kreis klicken',
        'Kreis tangential an 2: zweite Linie oder zweiten Kreis klicken',
        'Kreis tangential an 2: Punkt des Kreises klicken oder Durchmesser tippen',
      ],
      circle3t: [
        'Kreis tangential an 3: erste Linie oder ersten Kreis klicken',
        'Kreis tangential an 3: zweite Linie oder zweiten Kreis klicken',
        'Kreis tangential an 3: dritte Linie oder dritten Kreis klicken',
        'Kreis tangential an 3: in den gewünschten Kreis zeigen und klicken',
      ],
      arc3p: [
        'Bogen über 3 Punkte: Start klicken',
        'Bogen über 3 Punkte: Ende klicken',
        'Bogen über 3 Punkte: Punkt auf dem Bogen klicken oder Radius tippen',
      ],
      arcCenter: [
        'Bogen vom Mittelpunkt: Mitte klicken',
        'Bogen vom Mittelpunkt: Start klicken oder Radius und Startwinkel tippen',
        'Bogen vom Mittelpunkt: Ende klicken oder Bogenwinkel tippen',
      ],
      arcTangent: [
        'Tangentialer Bogen: Ende einer Linie oder eines Bogens klicken',
        'Tangentialer Bogen: Ende klicken oder Radius und Bogenwinkel tippen',
      ],
      polygonCircumscribed: [
        'Umschriebenes Polygon: Mitte klicken',
        'Umschriebenes Polygon: Kantenmitte klicken oder Ecken, Durchmesser und Winkel tippen',
      ],
      polygonInscribed: [
        'Einbeschriebenes Polygon: Mitte klicken',
        'Einbeschriebenes Polygon: Ecke klicken oder Ecken, Durchmesser und Winkel tippen',
      ],
      polygonEdge: [
        'Polygon über Kante: erste Ecke klicken',
        'Polygon über Kante: zweite Ecke klicken oder Ecken, Länge und Winkel tippen',
        'Polygon über Kante: Seite des Polygons klicken',
      ],
      dragRect: [
        'Rechteck: von einer Ecke aus ziehen oder für eine Größe klicken',
        'Rechteck: ziehen · Shift Quadrat · Alt von der Mitte · Leertaste verschiebt',
      ],
      dragEllipse: [
        'Ellipse: von einer Ecke aus ziehen oder für eine Größe klicken',
        'Ellipse: ziehen · Shift Kreis · Alt von der Mitte · Leertaste verschiebt',
      ],
      dragPolygon: [
        'Polygon: von der Mitte aus ziehen oder für eine Größe klicken',
        'Polygon: ziehen · ↑/↓ Ecken · Shift aufrecht · Leertaste verschiebt',
      ],
      dragLine: [
        'Linie: vom Start aus ziehen oder für eine Größe klicken',
        'Linie: ziehen · Shift 45° · Alt von der Mitte · Leertaste verschiebt',
      ],
      dragRoundRect: [
        'Abgerundetes Rechteck: von einer Ecke aus ziehen oder für eine Größe klicken',
        'Abgerundetes Rechteck: ziehen · ↑/↓ Eckenradius · Shift Quadrat · Alt von der Mitte',
      ],
      dragStar: [
        'Stern: von der Mitte aus ziehen oder für eine Größe klicken',
        'Stern: ziehen · ↑/↓ Zacken · Shift aufrecht · Alt gerade Schultern',
      ],
      dragSpiral: [
        'Spirale: von der Mitte aus ziehen oder für eine Größe klicken',
        'Spirale: ziehen · ↑/↓ Windungen · Alt andersherum',
      ],
      dragRectGrid: [
        'Rechteckiges Raster: von einer Ecke aus ziehen oder für eine Größe klicken',
        'Rechteckiges Raster: ziehen · ↑/↓ Teiler · Shift Quadrat · Alt von der Mitte',
      ],
      dragPolarGrid: [
        'Polarraster: von einer Ecke aus ziehen oder für eine Größe klicken',
        'Polarraster: ziehen · ↑/↓ Teiler · Shift Kreis · Alt von der Mitte',
      ],
      dragArc: [
        'Bogen: vom Start aus ziehen oder für eine Größe klicken',
        'Bogen: ziehen · Shift Quadrat · Alt nach innen',
      ],
    },
    size: {
      title: {
        dragRect: 'Rechteck',
        dragEllipse: 'Ellipse',
        dragPolygon: 'Polygon',
        dragLine: 'Linie',
        dragRoundRect: 'Abgerundetes Rechteck',
        dragStar: 'Stern',
        dragSpiral: 'Spirale',
        dragRectGrid: 'Rechteckiges Raster',
        dragPolarGrid: 'Polarraster',
        dragArc: 'Bogen',
      },
      width: 'Breite',
      height: 'Höhe',
      radius: 'Radius',
      sides: 'Ecken',
      length: 'Länge',
      angle: 'Winkel',
      ok: 'OK',
      cancel: 'Abbrechen',
      invalid: 'Größen über 0 und 3 bis 64 Ecken eingeben.',
    },
    failed: 'Die Form konnte nicht gezeichnet werden.',
    noTarget: 'An dieser Stelle ist keine Kante, kein Kreis und kein Linienende.',
    noSolution: 'Kein Kreis berührt diese.',
  },
  fr: SKETCH_FR,
  es: SKETCH_ES,
  pl: SKETCH_PL,
  ru: SKETCH_RU,
});
