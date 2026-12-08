import { translatable } from '../../core/i18n/i18n';

/** Texts of Trim and Extend (prompt 050). English is the source, German beside it. */
const EN = {
  hints: {
    trim: 'Trim: click (or drag across) the piece of a line or curve to cut away',
    extend: 'Extend: click near the end of a line or arc to lengthen it to the next edge',
  },
  escEnds: 'Esc ends',
  nothing: 'Nothing to extend to in that direction.',
} as const;

export const TRIM_TEXTS = translatable('trim', EN, {
  de: {
    hints: {
      trim: 'Trimmen: das Stück einer Linie oder Kurve anklicken (oder überstreichen), das wegfällt',
      extend:
        'Verlängern: nahe dem Ende einer Linie oder eines Bogens klicken – sie läuft bis zur nächsten Kante',
    },
    escEnds: 'Esc beendet',
    nothing: 'In dieser Richtung liegt nichts, bis wohin verlängert werden kann.',
  },
  fr: {
    hints: {
      trim: 'Rogner : cliquer sur (ou glisser à travers) le segment de ligne ou de courbe à couper',
      extend:
        'Prolonger : cliquer près de l’extrémité d’une ligne ou d’un arc pour l’allonger jusqu’au bord suivant',
    },
    escEnds: 'Échap termine',
    nothing: 'Rien vers quoi prolonger dans cette direction.',
  },
  es: {
    hints: {
      trim: 'Recortar: haz clic (o arrastra) sobre el tramo de línea o curva que quieras cortar',
      extend:
        'Extender: haz clic cerca del extremo de una línea o arco para alargarlo hasta el siguiente borde',
    },
    escEnds: 'Esc termina',
    nothing: 'No hay nada hasta donde extender en esa dirección.',
  },
  pl: {
    hints: {
      trim: 'Przytnij: kliknij (lub przeciągnij przez) fragment linii lub krzywej do odcięcia',
      extend:
        'Przedłuż: kliknij blisko końca linii lub łuku, aby wydłużyć je do najbliższej krawędzi',
    },
    escEnds: 'Esc kończy',
    nothing: 'W tym kierunku nie ma niczego, do czego można przedłużyć.',
  },
  ru: {
    hints: {
      trim: 'Обрезка: кликните (или проведите через) участок линии или кривой, который нужно удалить',
      extend:
        'Продление: кликните рядом с концом линии или дуги, чтобы продлить её до ближайшей границы',
    },
    escEnds: 'Esc завершает',
    nothing: 'В этом направлении нет границы, до которой можно продлить.',
  },
});
