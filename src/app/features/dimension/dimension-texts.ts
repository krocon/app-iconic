import { translatable } from '../../core/i18n/i18n';

/** Texts of Measure and Dimension (prompt 048). English is the source, German beside it. */
const EN = {
  measure: {
    start: 'Measure: drag between two points',
    value: 'Distance {d} · Angle {a}° · Δx {dx} · Δy {dy}',
  },
  dimension: {
    start: 'Dimension: drag out from an edge, corner or circle – or click two points',
    place: 'Dimension: click to place',
    second: 'Dimension: click the second point',
  },
  escEnds: 'Esc ends',
  addFailed: 'The dimension could not be added.',
} as const;

export const DIMENSION_TEXTS = translatable('dimension', EN, {
  de: {
    measure: {
      start: 'Messen: zwischen zwei Punkten ziehen',
      value: 'Abstand {d} · Winkel {a}° · Δx {dx} · Δy {dy}',
    },
    dimension: {
      start:
        'Bemaßung: von einer Kante, Ecke oder einem Kreis herausziehen – oder zwei Punkte klicken',
      place: 'Bemaßung: zum Platzieren klicken',
      second: 'Bemaßung: zweiten Punkt klicken',
    },
    escEnds: 'Esc beendet',
    addFailed: 'Die Bemaßung kann nicht hinzugefügt werden.',
  },
  fr: {
    measure: {
      start: 'Mesurer : glissez entre deux points',
      value: 'Distance {d} · Angle {a}° · Δx {dx} · Δy {dy}',
    },
    dimension: {
      start: 'Cotation : tirez depuis un bord, un coin ou un cercle – ou cliquez sur deux points',
      place: 'Cotation : cliquez pour placer',
      second: 'Cotation : cliquez sur le second point',
    },
    escEnds: 'Échap termine',
    addFailed: 'Impossible d’ajouter la cote.',
  },
  es: {
    measure: {
      start: 'Medir: arrastra entre dos puntos',
      value: 'Distancia {d} · Ángulo {a}° · Δx {dx} · Δy {dy}',
    },
    dimension: {
      start: 'Cota: arrastra desde un borde, esquina o círculo – o haz clic en dos puntos',
      place: 'Cota: haz clic para colocar',
      second: 'Cota: haz clic en el segundo punto',
    },
    escEnds: 'Esc termina',
    addFailed: 'No se pudo añadir la cota.',
  },
  pl: {
    measure: {
      start: 'Pomiar: przeciągnij między dwoma punktami',
      value: 'Odległość {d} · Kąt {a}° · Δx {dx} · Δy {dy}',
    },
    dimension: {
      start: 'Wymiarowanie: przeciągnij od krawędzi, narożnika lub koła – albo kliknij dwa punkty',
      place: 'Wymiarowanie: kliknij, aby umieścić',
      second: 'Wymiarowanie: kliknij drugi punkt',
    },
    escEnds: 'Esc kończy',
    addFailed: 'Nie można dodać wymiaru.',
  },
  ru: {
    measure: {
      start: 'Измерение: перетащите между двумя точками',
      value: 'Расстояние {d} · Угол {a}° · Δx {dx} · Δy {dy}',
    },
    dimension: {
      start: 'Размер: вытяните от края, угла или круга – либо укажите две точки',
      place: 'Размер: нажмите, чтобы разместить',
      second: 'Размер: укажите вторую точку',
    },
    escEnds: 'Esc — завершить',
    addFailed: 'Не удалось добавить размер.',
  },
});
