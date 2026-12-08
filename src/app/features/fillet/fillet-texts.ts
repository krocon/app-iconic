import { translatable } from '../../core/i18n/i18n';

/** Texts of Fillet and Chamfer (prompt 051). English is the source, German beside it. */
const EN = {
  hints: {
    fillet: 'Fillet: click a corner, or the first and then the second line or curve',
    chamfer: 'Chamfer: click a corner, or the first and then the second line or curve',
    second: 'click the second line or curve',
  },
  escEnds: 'Esc ends',
  titles: { fillet: 'Fillet', chamfer: 'Chamfer' },
  radius: 'Radius',
  distance: 'Distance',
  errors: {
    noSide: 'Click on a line or curve.',
    noCorner: 'These two do not meet in a corner.',
    tooLarge: 'The radius is too large for this corner.',
  },
  ok: 'OK',
  cancel: 'Cancel',
} as const;

export const FILLET_TEXTS = translatable('fillet', EN, {
  de: {
    hints: {
      fillet:
        'Verrunden: eine Ecke anklicken, oder erst die eine, dann die andere Linie oder Kurve',
      chamfer: 'Fasen: eine Ecke anklicken, oder erst die eine, dann die andere Linie oder Kurve',
      second: 'zweite Linie oder Kurve anklicken',
    },
    escEnds: 'Esc beendet',
    titles: { fillet: 'Verrunden', chamfer: 'Fasen' },
    radius: 'Radius',
    distance: 'Abstand',
    errors: {
      noSide: 'Auf eine Linie oder Kurve klicken.',
      noCorner: 'Die beiden treffen sich nicht in einer Ecke.',
      tooLarge: 'Der Radius ist zu groß für diese Ecke.',
    },
    ok: 'OK',
    cancel: 'Abbrechen',
  },
  fr: {
    hints: {
      fillet: 'Congé : cliquez sur un coin, ou sur la première puis la seconde ligne ou courbe',
      chamfer:
        'Chanfrein : cliquez sur un coin, ou sur la première puis la seconde ligne ou courbe',
      second: 'cliquez sur la seconde ligne ou courbe',
    },
    escEnds: 'Échap termine',
    titles: { fillet: 'Congé', chamfer: 'Chanfrein' },
    radius: 'Rayon',
    distance: 'Distance',
    errors: {
      noSide: 'Cliquez sur une ligne ou une courbe.',
      noCorner: 'Ces deux éléments ne se rejoignent pas en un coin.',
      tooLarge: 'Le rayon est trop grand pour ce coin.',
    },
    ok: 'OK',
    cancel: 'Annuler',
  },
  es: {
    hints: {
      fillet: 'Redondeo: haz clic en una esquina, o en la primera y luego la segunda línea o curva',
      chamfer: 'Chaflán: haz clic en una esquina, o en la primera y luego la segunda línea o curva',
      second: 'haz clic en la segunda línea o curva',
    },
    escEnds: 'Esc finaliza',
    titles: { fillet: 'Redondeo', chamfer: 'Chaflán' },
    radius: 'Radio',
    distance: 'Distancia',
    errors: {
      noSide: 'Haz clic en una línea o curva.',
      noCorner: 'Estos dos elementos no se encuentran en una esquina.',
      tooLarge: 'El radio es demasiado grande para esta esquina.',
    },
    ok: 'Aceptar',
    cancel: 'Cancelar',
  },
  pl: {
    hints: {
      fillet:
        'Zaokrąglenie: kliknij narożnik lub najpierw pierwszą, a potem drugą linię albo krzywą',
      chamfer: 'Fazowanie: kliknij narożnik lub najpierw pierwszą, a potem drugą linię albo krzywą',
      second: 'kliknij drugą linię lub krzywą',
    },
    escEnds: 'Esc kończy',
    titles: { fillet: 'Zaokrąglenie', chamfer: 'Fazowanie' },
    radius: 'Promień',
    distance: 'Odległość',
    errors: {
      noSide: 'Kliknij linię lub krzywą.',
      noCorner: 'Te dwa elementy nie stykają się w narożniku.',
      tooLarge: 'Promień jest zbyt duży dla tego narożnika.',
    },
    ok: 'OK',
    cancel: 'Anuluj',
  },
  ru: {
    hints: {
      fillet:
        'Скругление: нажмите на угол или сначала на первую, а затем на вторую линию или кривую',
      chamfer: 'Фаска: нажмите на угол или сначала на первую, а затем на вторую линию или кривую',
      second: 'нажмите на вторую линию или кривую',
    },
    escEnds: 'Esc завершает',
    titles: { fillet: 'Скругление', chamfer: 'Фаска' },
    radius: 'Радиус',
    distance: 'Расстояние',
    errors: {
      noSide: 'Нажмите на линию или кривую.',
      noCorner: 'Эти два элемента не образуют угол.',
      tooLarge: 'Радиус слишком велик для этого угла.',
    },
    ok: 'ОК',
    cancel: 'Отмена',
  },
});
