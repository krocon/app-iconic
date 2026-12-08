import { phrasebook, translatable, Translation } from '../../core/i18n/i18n';
import { SectionId } from './property-spec';
import { PROPERTIES_ES, PROPERTY_LABELS_ES } from './properties-texts.es';
import { PROPERTIES_FR, PROPERTY_LABELS_FR } from './properties-texts.fr';
import { PROPERTIES_PL, PROPERTY_LABELS_PL } from './properties-texts.pl';
import { PROPERTIES_RU, PROPERTY_LABELS_RU } from './properties-texts.ru';

/** Texts of the properties panel (design 009 E9). English is the source, German beside it (015). */
const EN = {
  nothingSelected: 'Nothing selected',
  nothingSelectedHint: 'Select an element in the hierarchy or on the canvas.',
  iconItems: 'Select a single icon, group or layer to edit its properties.',
  items: (n: number) => `${n} items selected`,
  mixed: 'mixed',
  reset: (label: string) => `Reset ${label}`,
  resetAll: 'Reset All…',
  resetAllTitle: 'Reset all properties?',
  resetAllMessage: (n: number) =>
    n === 1
      ? 'Every property that can be reset is removed from the selected element.'
      : `Every property that can be reset is removed from the ${n} selected elements.`,
  resetAllButton: 'Reset All',
  cancelButton: 'Cancel',
  constrain: 'Constrain proportions',
  inherited: 'inherited',
  hasChildren: 'Contains child elements – edit with “Edit SVG…”',
  sections: {
    geometry: 'Geometry',
    appearance: 'Appearance',
    stroke: 'Stroke',
    text: 'Text',
    transform: 'Transform',
    advanced: 'Advanced',
  } satisfies Record<SectionId, string>,
  // transform list (design 009 E7, legacy TransformSection)
  transformRaw: 'Transform Attribute',
  transformInvalid: 'Not a valid transform list.',
  transformMixed: 'The selected elements have different transforms.',
  transformEmpty: 'No transform applied – use Add to create one.',
  transformAdd: 'Add…',
  transformOrder: 'Drag to reorder (top applies first)',
  usePivot: 'Use pivot',
  keepRatio: 'Keep ratio',
  moveUp: 'Move step up',
  moveDown: 'Move step down',
  removeStep: 'Remove step',
  dragStep: 'Drag to reorder, Alt+↑/↓ to move',
  // the box head (prompt 062)
  box: {
    title: 'Position & Size',
    x: 'X',
    y: 'Y',
    width: 'W',
    height: 'H',
    rotation: 'Rotation',
    rotateBy: 'Rotate by',
    flipH: 'Flip Horizontal',
    flipV: 'Flip Vertical',
    pivot: 'Reference point',
    locked: 'Locked – unlock to change position and size.',
    skewed: 'Skewed: rotation is relative.',
  },
  steps: {
    translate: 'Translate',
    scale: 'Scale',
    rotate: 'Rotate',
    skewX: 'Skew X',
    skewY: 'Skew Y',
    matrix: 'Matrix',
  },
} as const;

export type PropertiesTranslation = Translation<typeof EN>;

export const PROPERTIES_TEXTS = translatable('properties', EN, {
  de: {
    nothingSelected: 'Nichts ausgewählt',
    nothingSelectedHint: 'Wähle ein Element in der Hierarchie oder auf der Arbeitsfläche.',
    iconItems: 'Wähle ein einzelnes Icon, eine Gruppe oder eine Ebene, um sie zu bearbeiten.',
    items: (n: number) => `${n} Elemente ausgewählt`,
    mixed: 'gemischt',
    reset: (label: string) => `${label} zurücksetzen`,
    resetAll: 'Alle zurücksetzen …',
    resetAllTitle: 'Alle Eigenschaften zurücksetzen?',
    resetAllMessage: (n: number) =>
      n === 1
        ? 'Jede zurücksetzbare Eigenschaft wird vom ausgewählten Element entfernt.'
        : `Jede zurücksetzbare Eigenschaft wird von den ${n} ausgewählten Elementen entfernt.`,
    resetAllButton: 'Alle zurücksetzen',
    cancelButton: 'Abbrechen',
    constrain: 'Proportionen beibehalten',
    inherited: 'geerbt',
    hasChildren: 'Enthält Kindelemente – mit „SVG bearbeiten …“ ändern',
    sections: {
      geometry: 'Geometrie',
      appearance: 'Darstellung',
      stroke: 'Kontur',
      text: 'Text',
      transform: 'Transformation',
      advanced: 'Erweitert',
    },
    transformRaw: 'Attribut transform',
    transformInvalid: 'Keine gültige Transformationsliste.',
    transformMixed: 'Die ausgewählten Elemente haben verschiedene Transformationen.',
    transformEmpty: 'Keine Transformation – mit „Hinzufügen“ anlegen.',
    transformAdd: 'Hinzufügen …',
    transformOrder: 'Ziehen zum Umsortieren (oben wirkt zuerst)',
    usePivot: 'Drehpunkt verwenden',
    keepRatio: 'Verhältnis beibehalten',
    moveUp: 'Schritt nach oben',
    moveDown: 'Schritt nach unten',
    removeStep: 'Schritt entfernen',
    dragStep: 'Ziehen zum Umsortieren, Alt+↑/↓ zum Verschieben',
    box: {
      title: 'Position & Größe',
      x: 'X',
      y: 'Y',
      width: 'B',
      height: 'H',
      rotation: 'Drehung',
      rotateBy: 'Drehen um',
      flipH: 'Horizontal spiegeln',
      flipV: 'Vertikal spiegeln',
      pivot: 'Bezugspunkt',
      locked: 'Gesperrt – zum Ändern von Position und Größe entsperren.',
      skewed: 'Geneigt: Drehung wirkt relativ.',
    },
    steps: {
      translate: 'Verschieben',
      scale: 'Skalieren',
      rotate: 'Drehen',
      skewX: 'Neigen X',
      skewY: 'Neigen Y',
      matrix: 'Matrix',
    },
  },
  fr: PROPERTIES_FR,
  es: PROPERTIES_ES,
  pl: PROPERTIES_PL,
  ru: PROPERTIES_RU,
});

const PROPERTY_LABELS_DE = {
  // options of the icon toggles (prompt 073 E2)
  Butt: 'Stumpf',
  Round: 'Rund',
  Square: 'Überstehend',
  Miter: 'Spitz',
  Bevel: 'Abgeschrägt',
  'Non-zero': 'Nicht null',
  'Even-odd': 'Gerade-ungerade',
  Start: 'Anfang',
  'Font Style': 'Schriftstil',
  'Letter Spacing': 'Zeichenabstand',
  Normal: 'Normal',
  Italic: 'Kursiv',
  Middle: 'Mitte',
  End: 'Ende',
  X: 'X',
  Y: 'Y',
  Width: 'Breite',
  Height: 'Höhe',
  'Corner Radius X': 'Eckenradius X',
  'Corner Radius Y': 'Eckenradius Y',
  'Radius X': 'Radius X',
  'Radius Y': 'Radius Y',
  'Center X': 'Mitte X',
  'Center Y': 'Mitte Y',
  Radius: 'Radius',
  'Start X': 'Start X',
  'Start Y': 'Start Y',
  'End X': 'Ende X',
  'End Y': 'Ende Y',
  'Path Data': 'Pfaddaten',
  Points: 'Punkte',
  Reference: 'Verweis',
  'View Box': 'View Box',
  Offset: 'Versatz',
  Fill: 'Füllung',
  'Fill Opacity': 'Deckkraft der Füllung',
  'Fill Rule': 'Füllregel',
  Opacity: 'Deckkraft',
  Display: 'Anzeige',
  Visibility: 'Sichtbarkeit',
  'Stop Color': 'Farbe des Farbstopps',
  'Stop Opacity': 'Deckkraft des Farbstopps',
  Stroke: 'Kontur',
  'Stroke Opacity': 'Deckkraft der Kontur',
  'Stroke Width': 'Konturstärke',
  'Dash Array': 'Strichmuster',
  'Dash Offset': 'Strichversatz',
  'Line Cap': 'Linienende',
  'Line Join': 'Linienecke',
  'Miter Limit': 'Gehrungsgrenze',
  'Non-scaling Stroke': 'Kontur nicht skalieren',
  Content: 'Inhalt',
  'Font Size': 'Schriftgröße',
  'Font Family': 'Schriftart',
  'Font Weight': 'Schriftstärke',
  Anchor: 'Anker',
  Decoration: 'Auszeichnung',
  Transform: 'Transformation',
  ID: 'ID',
  Filter: 'Filter',
  Mask: 'Maske',
  'Aspect Ratio': 'Seitenverhältnis',
  // transform steps (transform-step-row.ts)
  Angle: 'Winkel',
  'Pivot X': 'Drehpunkt X',
  'Pivot Y': 'Drehpunkt Y',
  // symbol variants (lucide-provider.ts)
  Weight: 'Stärke',
} as const;

export type PropertyLabelKey = keyof typeof PROPERTY_LABELS_DE;
export type PropertyLabels = Readonly<Record<PropertyLabelKey, string>>;

/**
 * Names of SVG properties and transform fields (`property-defs.ts`, `transform-step-row.ts`) in
 * the UI language; attribute names themselves (`stroke-linecap`) stay as they are.
 */
export const propertyLabel = phrasebook('properties.labels', {
  de: PROPERTY_LABELS_DE,
  fr: PROPERTY_LABELS_FR,
  es: PROPERTY_LABELS_ES,
  pl: PROPERTY_LABELS_PL,
  ru: PROPERTY_LABELS_RU,
});
