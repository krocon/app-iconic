import { translatable, type Translation } from '../../core/i18n/i18n';
import { CONSTRAINT_ES } from './constraint-texts.es';
import { CONSTRAINT_FR } from './constraint-texts.fr';
import { CONSTRAINT_PL } from './constraint-texts.pl';
import { CONSTRAINT_RU } from './constraint-texts.ru';

/** Texts of constraints and driving dimensions (prompt 059). English is the source, German beside it. */
const EN = {
  types: {
    coincident: 'Coincident',
    horizontal: 'Horizontal',
    vertical: 'Vertical',
    parallel: 'Parallel',
    perpendicular: 'Perpendicular',
    tangent: 'Tangent',
    equal: 'Equal',
    concentric: 'Concentric',
    midpoint: 'Midpoint',
    symmetric: 'Symmetric',
    fix: 'Fix',
    distance: 'Distance',
    length: 'Length',
    radius: 'Radius',
    diameter: 'Diameter',
    angle: 'Angle',
  },
  picks: {
    coincident: 'two points, or a point and a line or circle',
    horizontal: 'a line, or two points',
    vertical: 'a line, or two points',
    parallel: 'two lines',
    perpendicular: 'two lines',
    tangent: 'a line and a circle, or two circles',
    equal: 'two lines or two circles',
    concentric: 'two circles',
    midpoint: 'a point and a line',
    symmetric: 'two points, then the mirror line',
    fix: 'a point',
    distance: 'two points, or a point and a line',
    length: 'a line',
    radius: 'a circle',
    diameter: 'a circle',
    angle: 'two lines',
  },
  hint: (type: string, what: string) => `${type}: pick ${what} · drag a point · Esc ends`,
  toolbar: 'Constraints',
  errors: {
    conflict: 'That contradicts the other constraints – nothing was changed.',
    invalid: 'That cannot be constrained this way.',
    full: 'Too many constraints in this asset.',
    noDocument: 'No document.',
    unknown: 'Nothing changed.',
  },
  editValue: (name: string) => `${name} – value`,
  remove: 'Remove constraint',
  notHolding: 'The constraints do not hold – “Solve Constraints” brings the geometry back.',
  // prompt 065
  broken: (n: number) =>
    n === 1 ? '1 constraint does not hold.' : `${n} constraints do not hold.`,
  solveNow: 'Solve now',
  valueHint: 'Double-click or Enter: change the value · Delete: remove',
  removedOrphans: (n: number) =>
    n === 1
      ? '1 constraint was removed – its element is gone or no longer a line, rectangle, circle or polygon.'
      : `${n} constraints were removed – their elements are gone or no longer lines, rectangles, circles or polygons.`,
  section: 'Constraints',
  selectPartner: 'Select the other element',
  none: 'No constraints on this element.',
  with: 'with',
} as const;

export type ConstraintTexts = Translation<typeof EN>;

export const CONSTRAINT_TEXTS = translatable('constraints', EN, {
  de: {
    types: {
      coincident: 'Deckungsgleich',
      horizontal: 'Horizontal',
      vertical: 'Vertikal',
      parallel: 'Parallel',
      perpendicular: 'Senkrecht',
      tangent: 'Tangential',
      equal: 'Gleich',
      concentric: 'Konzentrisch',
      midpoint: 'Mittelpunkt',
      symmetric: 'Symmetrisch',
      fix: 'Fixieren',
      distance: 'Abstand',
      length: 'Länge',
      radius: 'Radius',
      diameter: 'Durchmesser',
      angle: 'Winkel',
    },
    picks: {
      coincident: 'zwei Punkte oder einen Punkt und eine Linie bzw. einen Kreis',
      horizontal: 'eine Linie oder zwei Punkte',
      vertical: 'eine Linie oder zwei Punkte',
      parallel: 'zwei Linien',
      perpendicular: 'zwei Linien',
      tangent: 'eine Linie und einen Kreis oder zwei Kreise',
      equal: 'zwei Linien oder zwei Kreise',
      concentric: 'zwei Kreise',
      midpoint: 'einen Punkt und eine Linie',
      symmetric: 'zwei Punkte, dann die Spiegelachse',
      fix: 'einen Punkt',
      distance: 'zwei Punkte oder einen Punkt und eine Linie',
      length: 'eine Linie',
      radius: 'einen Kreis',
      diameter: 'einen Kreis',
      angle: 'zwei Linien',
    },
    hint: (type: string, what: string) => `${type}: ${what} wählen · Punkt ziehen · Esc beendet`,
    toolbar: 'Abhängigkeiten',
    errors: {
      conflict: 'Das widerspricht den anderen Abhängigkeiten – nichts wurde geändert.',
      invalid: 'Das lässt sich so nicht binden.',
      full: 'Zu viele Abhängigkeiten in diesem Asset.',
      noDocument: 'Kein Dokument.',
      unknown: 'Nichts geändert.',
    },
    editValue: (name: string) => `${name} – Wert`,
    remove: 'Abhängigkeit entfernen',
    notHolding:
      'Die Abhängigkeiten gelten nicht mehr – „Abhängigkeiten anwenden“ bringt die Geometrie zurück.',
    broken: (n: number) =>
      n === 1 ? '1 Abhängigkeit gilt nicht.' : `${n} Abhängigkeiten gelten nicht.`,
    solveNow: 'Jetzt lösen',
    valueHint: 'Doppelklick oder Enter: Wert ändern · Entf: entfernen',
    removedOrphans: (n: number) =>
      n === 1
        ? '1 Abhängigkeit wurde entfernt – ihr Element fehlt oder ist keine Linie, kein Rechteck, Kreis oder Polygon mehr.'
        : `${n} Abhängigkeiten wurden entfernt – ihre Elemente fehlen oder sind keine Linien, Rechtecke, Kreise oder Polygone mehr.`,
    section: 'Abhängigkeiten',
    selectPartner: 'Das andere Element auswählen',
    none: 'Keine Abhängigkeiten an diesem Element.',
    with: 'mit',
  },
  fr: CONSTRAINT_FR,
  es: CONSTRAINT_ES,
  pl: CONSTRAINT_PL,
  ru: CONSTRAINT_RU,
});
