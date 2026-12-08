import { translatable } from '../../core/i18n/i18n';

/** Texts of Pathfinder, Shape Builder and the cuts (prompt 047). English is the source. */
const EN = {
  empty: 'Nothing is left of the shapes.',
  needTwo: 'Select at least two shapes.',
  needOne: 'Select a shape first.',
  loading: 'Preparing the shapes…',
  hints: {
    shapeBuilder: 'Shape Builder: drag across regions to merge them, Alt + drag deletes them',
    knife: 'Knife: drag through the selected shapes to cut them',
    lineCut: 'Line Cut: drag a straight line through the selected shapes',
    rectCut: 'Rectangle Cut: drag a rectangle that splits the selected shapes',
  },
  escEnds: 'Esc ends',
} as const;

export const PATHFINDER_TEXTS = translatable('pathfinder', EN, {
  de: {
    empty: 'Von den Formen bleibt nichts übrig.',
    needTwo: 'Mindestens zwei Formen auswählen.',
    needOne: 'Zuerst eine Form auswählen.',
    loading: 'Formen werden vorbereitet …',
    hints: {
      shapeBuilder:
        'Formerstellung: über Teilflächen ziehen vereinigt sie, Alt + Ziehen löscht sie',
      knife: 'Messer: durch die ausgewählten Formen ziehen, um sie zu schneiden',
      lineCut: 'Linienschnitt: eine gerade Linie durch die ausgewählten Formen ziehen',
      rectCut: 'Rechteckschnitt: ein Rechteck aufziehen, das die ausgewählten Formen teilt',
    },
    escEnds: 'Esc beendet',
  },
  fr: {
    empty: 'Il ne reste rien des formes.',
    needTwo: 'Sélectionnez au moins deux formes.',
    needOne: 'Sélectionnez d’abord une forme.',
    loading: 'Préparation des formes…',
    hints: {
      shapeBuilder:
        'Concepteur de forme : faites glisser sur les zones pour les fusionner, Alt + glisser les supprime',
      knife: 'Couteau : faites glisser à travers les formes sélectionnées pour les découper',
      lineCut: 'Coupe linéaire : tracez une ligne droite à travers les formes sélectionnées',
      rectCut: 'Coupe rectangulaire : tracez un rectangle qui divise les formes sélectionnées',
    },
    escEnds: 'Échap termine',
  },
  es: {
    empty: 'No queda nada de las formas.',
    needTwo: 'Seleccione al menos dos formas.',
    needOne: 'Seleccione primero una forma.',
    loading: 'Preparando las formas…',
    hints: {
      shapeBuilder:
        'Creador de formas: arrastre sobre las regiones para fusionarlas, Alt + arrastrar las elimina',
      knife: 'Cuchilla: arrastre a través de las formas seleccionadas para cortarlas',
      lineCut: 'Corte lineal: trace una línea recta a través de las formas seleccionadas',
      rectCut: 'Corte rectangular: trace un rectángulo que divida las formas seleccionadas',
    },
    escEnds: 'Esc finaliza',
  },
  pl: {
    empty: 'Z kształtów nic nie pozostało.',
    needTwo: 'Zaznacz co najmniej dwa kształty.',
    needOne: 'Najpierw zaznacz kształt.',
    loading: 'Przygotowywanie kształtów…',
    hints: {
      shapeBuilder:
        'Generator kształtów: przeciągnij po obszarach, aby je połączyć; Alt + przeciągnięcie je usuwa',
      knife: 'Nóż: przeciągnij przez zaznaczone kształty, aby je przeciąć',
      lineCut: 'Cięcie linią: przeciągnij prostą linię przez zaznaczone kształty',
      rectCut: 'Cięcie prostokątem: narysuj prostokąt dzielący zaznaczone kształty',
    },
    escEnds: 'Esc kończy',
  },
  ru: {
    empty: 'От фигур ничего не осталось.',
    needTwo: 'Выберите как минимум две фигуры.',
    needOne: 'Сначала выберите фигуру.',
    loading: 'Подготовка фигур…',
    hints: {
      shapeBuilder:
        'Создание фигур: проведите по областям для объединения, Alt + перетаскивание удаляет их',
      knife: 'Нож: проведите через выделенные фигуры, чтобы разрезать их',
      lineCut: 'Линейный разрез: проведите прямую линию через выделенные фигуры',
      rectCut: 'Прямоугольный разрез: нарисуйте прямоугольник, разделяющий выделенные фигуры',
    },
    escEnds: 'Esc завершает',
  },
});
