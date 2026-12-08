import { translatable } from '../../core/i18n/i18n';

/** Texts of the pen and curvature tools (prompts 042, 043). English is the source, German beside it. */
const EN = {
  pen: {
    start: 'Pen: click a corner, drag a smooth point · click the end of the selected path to go on',
    drawing:
      'Pen: click / drag the next point · first point closes · last point: corner · Alt breaks handles · Shift 45° · Enter ends',
  },
  curvature: {
    start:
      'Curvature: click points, the path curves through them · click a selected path to edit it',
    drawing:
      'Curvature: click the next point · Alt-click / double-click: corner ↔ smooth · first point closes · Backspace removes · Enter ends',
    editing:
      'Curvature: drag a point · click the path to add one · Alt-click / double-click: corner ↔ smooth · Backspace removes · Esc ends',
  },
  failed: 'The path could not be drawn.',
  escEnds: 'Esc ends',
} as const;

export const PEN_TEXTS = translatable('pen', EN, {
  de: {
    pen: {
      start:
        'Zeichenstift: Ecke klicken, glatten Punkt ziehen · Ende des ausgewählten Pfads klicken, um ihn fortzusetzen',
      drawing:
        'Zeichenstift: nächsten Punkt klicken / ziehen · erster Punkt schließt · letzter Punkt: Ecke · Alt bricht Griffe · Shift 45° · Enter beendet',
    },
    curvature: {
      start:
        'Kurvenzeichner: Punkte klicken, der Pfad krümmt sich hindurch · ausgewählten Pfad klicken, um ihn zu bearbeiten',
      drawing:
        'Kurvenzeichner: nächsten Punkt klicken · Alt-Klick / Doppelklick: Ecke ↔ glatt · erster Punkt schließt · Rücktaste entfernt · Enter beendet',
      editing:
        'Kurvenzeichner: Punkt ziehen · Pfad klicken fügt einen hinzu · Alt-Klick / Doppelklick: Ecke ↔ glatt · Rücktaste entfernt · Esc beendet',
    },
    failed: 'Der Pfad konnte nicht gezeichnet werden.',
    escEnds: 'Esc beendet',
  },
  fr: {
    pen: {
      start:
        'Plume : cliquez pour un sommet, faites glisser pour un point lisse · cliquez sur l’extrémité du tracé sélectionné pour continuer',
      drawing:
        'Plume : cliquez / faites glisser le point suivant · premier point ferme · dernier point : sommet · Alt dissocie les poignées · Maj 45° · Entrée termine',
    },
    curvature: {
      start:
        'Courbure : cliquez pour placer des points, le tracé s’incurve à travers eux · cliquez sur un tracé sélectionné pour le modifier',
      drawing:
        'Courbure : cliquez sur le point suivant · Alt-clic / double-clic : sommet ↔ lisse · premier point ferme · Retour arrière supprime · Entrée termine',
      editing:
        'Courbure : faites glisser un point · cliquez sur le tracé pour en ajouter un · Alt-clic / double-clic : sommet ↔ lisse · Retour arrière supprime · Échap termine',
    },
    failed: 'Impossible de dessiner le tracé.',
    escEnds: 'Échap termine',
  },
  es: {
    pen: {
      start:
        'Pluma: clic para vértice, arrastre para punto suave · clic en el extremo del trazado seleccionado para continuar',
      drawing:
        'Pluma: clic / arrastre el siguiente punto · primer punto cierra · último punto: vértice · Alt separa manejadores · Mayús 45° · Intro finaliza',
    },
    curvature: {
      start:
        'Curvatura: haga clic en puntos y el trazado se curvará por ellos · clic en un trazado seleccionado para editarlo',
      drawing:
        'Curvatura: clic en el siguiente punto · Alt-clic / doble clic: vértice ↔ suave · primer punto cierra · Retroceso elimina · Intro finaliza',
      editing:
        'Curvatura: arrastre un punto · clic en el trazado para añadir uno · Alt-clic / doble clic: vértice ↔ suave · Retroceso elimina · Esc finaliza',
    },
    failed: 'No se pudo dibujar el trazado.',
    escEnds: 'Esc finaliza',
  },
  pl: {
    pen: {
      start:
        'Pióro: kliknij punkt narożny, przeciągnij gładki · kliknij koniec zaznaczonej ścieżki, aby kontynuować',
      drawing:
        'Pióro: kliknij / przeciągnij kolejny punkt · pierwszy punkt zamyka · ostatni punkt: narożnik · Alt łamie uchwyty · Shift 45° · Enter kończy',
    },
    curvature: {
      start:
        'Krzywizna: klikaj punkty, a ścieżka wygnie się przez nie · kliknij zaznaczoną ścieżkę, aby ją edytować',
      drawing:
        'Krzywizna: kliknij kolejny punkt · Alt + klik / dwuklik: narożny ↔ gładki · pierwszy punkt zamyka · Backspace usuwa · Enter kończy',
      editing:
        'Krzywizna: przeciągnij punkt · kliknij ścieżkę, aby dodać punkt · Alt + klik / dwuklik: narożny ↔ gładki · Backspace usuwa · Esc kończy',
    },
    failed: 'Nie udało się narysować ścieżki.',
    escEnds: 'Esc kończy',
  },
  ru: {
    pen: {
      start:
        'Перо: клик — угол, перетаскивание — сглаженная точка · клик по концу выделенного контура продолжит его',
      drawing:
        'Перо: клик / перетаскивание следующей точки · первая точка замыкает · последняя точка: угол · Alt ломает направляющие · Shift 45° · Enter завершает',
    },
    curvature: {
      start:
        'Кривизна: расставляйте точки, контур плавно пройдёт через них · нажмите на выделенный контур для редактирования',
      drawing:
        'Кривизна: клик — следующая точка · Alt + клик / двойной клик: угол ↔ сглаженная · первая точка замыкает · Backspace удаляет · Enter завершает',
      editing:
        'Кривизна: перетащите точку · клик по контуру добавит точку · Alt + клик / двойной клик: угол ↔ сглаженная · Backspace удаляет · Esc завершает',
    },
    failed: 'Не удалось нарисовать контур.',
    escEnds: 'Esc завершает',
  },
});
