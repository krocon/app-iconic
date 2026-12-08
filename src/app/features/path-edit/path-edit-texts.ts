import { translatable } from '../../core/i18n/i18n';

/** Texts of the path tools (prompt 046). English is the source, German beside it. */
const EN = {
  hints: {
    addAnchor: 'Add Anchor Point: click a selected path',
    deleteAnchor: 'Delete Anchor Point: click a point of a selected path',
    anchorPoint:
      'Anchor Point: click a smooth point → corner (a corner → smooth), drag a point → new handles',
    scissors: 'Scissors: click a selected path to cut it there',
    smooth: 'Smooth: drag over a selected path to smooth its points',
    eraser: 'Path Eraser: drag over a selected path to erase that part',
  },
  noPath: 'Select a path or shape first.',
  escEnds: 'Esc ends',
} as const;

export const PATH_EDIT_TEXTS = translatable('pathEdit', EN, {
  de: {
    hints: {
      addAnchor: 'Ankerpunkt hinzufügen: ausgewählten Pfad klicken',
      deleteAnchor: 'Ankerpunkt löschen: Punkt eines ausgewählten Pfads klicken',
      anchorPoint:
        'Ankerpunkt umwandeln: glatten Punkt klicken → Ecke (Ecke → glatt), Punkt ziehen → neue Griffe',
      scissors: 'Schere: ausgewählten Pfad dort klicken, wo er geteilt wird',
      smooth: 'Glätten: über einen ausgewählten Pfad ziehen, um seine Punkte zu glätten',
      eraser: 'Pfad-Radiergummi: über einen ausgewählten Pfad ziehen, um diesen Teil zu löschen',
    },
    noPath: 'Zuerst einen Pfad oder eine Form auswählen.',
    escEnds: 'Esc beendet',
  },
  fr: {
    hints: {
      addAnchor: 'Ajout de point d’ancrage : cliquez sur un tracé sélectionné',
      deleteAnchor: 'Suppression de point d’ancrage : cliquez sur un point d’un tracé sélectionné',
      anchorPoint:
        'Point d’ancrage : cliquez sur un point lisse → sommet (sommet → lisse), faites glisser un point → nouvelles poignées',
      scissors: 'Ciseaux : cliquez sur un tracé sélectionné pour le couper à cet endroit',
      smooth: 'Lissage : faites glisser sur un tracé sélectionné pour lisser ses points',
      eraser: 'Gomme à tracé : faites glisser sur un tracé sélectionné pour effacer cette partie',
    },
    noPath: 'Sélectionnez d’abord un tracé ou une forme.',
    escEnds: 'Échap termine',
  },
  es: {
    hints: {
      addAnchor: 'Añadir punto de ancla: haga clic en un trazado seleccionado',
      deleteAnchor: 'Eliminar punto de ancla: haga clic en un punto de un trazado seleccionado',
      anchorPoint:
        'Punto de ancla: clic en un punto suave → vértice (vértice → suave), arrastre un punto → nuevos manejadores',
      scissors: 'Tijeras: haga clic en un trazado seleccionado para cortarlo ahí',
      smooth: 'Suavizar: arrastre sobre un trazado seleccionado para suavizar sus puntos',
      eraser: 'Borrador de trazados: arrastre sobre un trazado seleccionado para borrar esa parte',
    },
    noPath: 'Seleccione primero un trazado o una forma.',
    escEnds: 'Esc finaliza',
  },
  pl: {
    hints: {
      addAnchor: 'Dodaj punkt zakotwiczenia: kliknij zaznaczoną ścieżkę',
      deleteAnchor: 'Usuń punkt zakotwiczenia: kliknij punkt na zaznaczonej ścieżce',
      anchorPoint:
        'Punkt zakotwiczenia: kliknij punkt gładki → narożny (narożny → gładki), przeciągnij punkt → nowe uchwyty',
      scissors: 'Nożyczki: kliknij zaznaczoną ścieżkę, aby przeciąć ją w tym miejscu',
      smooth: 'Wygładzanie: przeciągnij po zaznaczonej ścieżce, aby wygładzić jej punkty',
      eraser: 'Gumka ścieżki: przeciągnij po zaznaczonej ścieżce, aby wymazać ten fragment',
    },
    noPath: 'Najpierw zaznacz ścieżkę lub kształt.',
    escEnds: 'Esc kończy',
  },
  ru: {
    hints: {
      addAnchor: 'Добавить опорную точку: нажмите на выделенный контур',
      deleteAnchor: 'Удалить опорную точку: нажмите на точку выделенного контура',
      anchorPoint:
        'Опорная точка: нажмите на сглаженную точку → угол (угол → сглаженная), перетащите точку → новые направляющие',
      scissors: 'Ножницы: нажмите на выделенный контур, чтобы разрезать его в этом месте',
      smooth: 'Сглаживание: проведите по выделенному контуру, чтобы сгладить его точки',
      eraser: 'Ластик контура: проведите по выделенному контуру, чтобы стереть этот участок',
    },
    noPath: 'Сначала выберите контур или фигуру.',
    escEnds: 'Esc завершает',
  },
});
