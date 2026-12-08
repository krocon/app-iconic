import { translatable } from '../../core/i18n/i18n';

/** Texts of the Align section (prompt 054). English is the source, German beside it. */
const EN = {
  section: 'Align',
  alignTo: 'Align to',
  to: { selection: 'Selection', canvas: 'Canvas', key: 'Key object' },
  distribute: 'Distribute',
  spacing: 'Spacing',
  spaceH: 'Distribute horizontally at this spacing',
  spaceV: 'Distribute vertically at this spacing',
  keyHint: 'Key object: the element selected last.',
} as const;

export const ALIGN_TEXTS = translatable('align', EN, {
  de: {
    section: 'Ausrichten',
    alignTo: 'Ausrichten an',
    to: { selection: 'Auswahl', canvas: 'Leinwand', key: 'Basisobjekt' },
    distribute: 'Verteilen',
    spacing: 'Abstand',
    spaceH: 'Horizontal mit diesem Abstand verteilen',
    spaceV: 'Vertikal mit diesem Abstand verteilen',
    keyHint: 'Basisobjekt: das zuletzt ausgewählte Element.',
  },
  fr: {
    section: 'Aligner',
    alignTo: 'Aligner sur',
    to: { selection: 'Sélection', canvas: 'Canevas', key: 'Objet clé' },
    distribute: 'Répartir',
    spacing: 'Espacement',
    spaceH: 'Répartir horizontalement avec cet espacement',
    spaceV: 'Répartir verticalement avec cet espacement',
    keyHint: 'Objet clé : le dernier élément sélectionné.',
  },
  es: {
    section: 'Alinear',
    alignTo: 'Alinear con',
    to: { selection: 'Selección', canvas: 'Lienzo', key: 'Objeto clave' },
    distribute: 'Distribuir',
    spacing: 'Espaciado',
    spaceH: 'Distribuir horizontalmente con este espaciado',
    spaceV: 'Distribuir verticalmente con este espaciado',
    keyHint: 'Objeto clave: el último elemento seleccionado.',
  },
  pl: {
    section: 'Wyrównaj',
    alignTo: 'Wyrównaj do',
    to: { selection: 'Zaznaczenie', canvas: 'Płótno', key: 'Obiekt kluczowy' },
    distribute: 'Rozmieść',
    spacing: 'Odstęp',
    spaceH: 'Rozmieść poziomo z tym odstępem',
    spaceV: 'Rozmieść pionowo z tym odstępem',
    keyHint: 'Obiekt kluczowy: ostatnio zaznaczony element.',
  },
  ru: {
    section: 'Выравнивание',
    alignTo: 'Выровнять по',
    to: { selection: 'Выделение', canvas: 'Холст', key: 'Ключевой объект' },
    distribute: 'Распределить',
    spacing: 'Интервал',
    spaceH: 'Распределить по горизонтали с этим интервалом',
    spaceV: 'Распределить по вертикали с этим интервалом',
    keyHint: 'Ключевой объект: элемент, выделенный последним.',
  },
});
