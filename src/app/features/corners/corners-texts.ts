import { translatable } from '../../core/i18n/i18n';

/** Texts of Live Corners (prompt 045). English is the source, German beside it. */
const EN = {
  widget:
    'Drag: round the corners · Alt-click: round / inverted / chamfer · double-click: Corners…',
  title: 'Corners',
  radius: 'Radius',
  kind: 'Corner',
  kinds: { round: 'Round', inverted: 'Inverted round', chamfer: 'Chamfer' },
  ok: 'OK',
  cancel: 'Cancel',
  none: 'The selection has no corners to round.',
} as const;

export const CORNERS_TEXTS = translatable('corners', EN, {
  de: {
    widget: 'Ziehen: Ecken abrunden · Alt-Klick: rund / invers rund / Fase · Doppelklick: Ecken…',
    title: 'Ecken',
    radius: 'Radius',
    kind: 'Ecke',
    kinds: { round: 'Rund', inverted: 'Invers rund', chamfer: 'Fase' },
    ok: 'OK',
    cancel: 'Abbrechen',
    none: 'Die Auswahl hat keine Ecken zum Abrunden.',
  },
  fr: {
    widget:
      'Glisser : arrondir les coins · Alt-clic : arrondi / inversé / chanfrein · double-clic : Coins…',
    title: 'Coins',
    radius: 'Rayon',
    kind: 'Coin',
    kinds: { round: 'Arrondi', inverted: 'Arrondi inversé', chamfer: 'Chanfrein' },
    ok: 'OK',
    cancel: 'Annuler',
    none: 'La sélection n’a aucun coin à arrondir.',
  },
  es: {
    widget:
      'Arrastrar: redondear esquinas · Alt-clic: redondeo / invertido / chaflán · doble clic: Esquinas…',
    title: 'Esquinas',
    radius: 'Radio',
    kind: 'Esquina',
    kinds: { round: 'Redondeo', inverted: 'Redondeo invertido', chamfer: 'Chaflán' },
    ok: 'Aceptar',
    cancel: 'Cancelar',
    none: 'La selección no tiene esquinas para redondear.',
  },
  pl: {
    widget:
      'Przeciągnij: zaokrąglij narożniki · Alt+klik: zaokrąglony / wklęsły / faza · dwuklik: Narożniki…',
    title: 'Narożniki',
    radius: 'Promień',
    kind: 'Narożnik',
    kinds: { round: 'Zaokrąglony', inverted: 'Zaokrąglony wklęsły', chamfer: 'Faza' },
    ok: 'OK',
    cancel: 'Anuluj',
    none: 'Zaznaczenie nie ma narożników do zaokrąglenia.',
  },
  ru: {
    widget:
      'Перетаскивание: скруглить углы · Alt+клик: скругление / обратное / фаска · двойной клик: Углы…',
    title: 'Углы',
    radius: 'Радиус',
    kind: 'Угол',
    kinds: { round: 'Скругление', inverted: 'Обратное скругление', chamfer: 'Фаска' },
    ok: 'ОК',
    cancel: 'Отмена',
    none: 'У выделенных объектов нет углов для скругления.',
  },
});
