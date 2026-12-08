import { translatable } from '../../core/i18n/i18n';

/** Texts of live fills (prompt 060). English is the source, German beside it. */
const EN = {
  // properties panel (prompt 066)
  section: 'Live fill',
  computed:
    'Computed from the outlines around it – it follows when they change. Edit them, not the path.',
  stale: 'The area is open: the fill keeps its last shape until the outlines close it again.',
  detach: 'Detach Fill',
  staleShort: 'open area',
  detachHint: 'The fill becomes an ordinary path that no longer follows.',
  hint: 'Fill: click an enclosed area · drag across several · Alt + click removes · Esc ends',
  loading: 'Fill: preparing…',
  noFace: 'There is no closed area here – the outlines must enclose it.',
  color: 'Fill colour',
  toolbar: 'Fill',
  live: 'Live – follows the outlines',
} as const;

export const LIVE_FILL_TEXTS = translatable('liveFill', EN, {
  de: {
    section: 'Live-Füllung',
    computed:
      'Aus den Umrissen ringsum berechnet – folgt, wenn sie sich ändern. Die Umrisse bearbeiten, nicht den Pfad.',
    stale:
      'Die Fläche ist offen: Die Füllung behält ihre letzte Form, bis die Umrisse sie wieder schließen.',
    detach: 'Füllung lösen',
    staleShort: 'offene Fläche',
    detachHint: 'Die Füllung wird ein gewöhnlicher Pfad, der nicht mehr folgt.',
    hint: 'Füllen: in eine umschlossene Fläche klicken · über mehrere ziehen · Alt + Klick entfernt · Esc beendet',
    loading: 'Füllen: wird vorbereitet …',
    noFace: 'Hier ist keine geschlossene Fläche – die Umrisse müssen sie umschließen.',
    color: 'Füllfarbe',
    toolbar: 'Füllen',
    live: 'Live – folgt den Umrissen',
  },
  fr: {
    section: 'Remplissage dynamique',
    computed:
      'Calculé à partir des contours alentour – suit leurs modifications. Modifiez les contours, pas le tracé.',
    stale:
      'La zone est ouverte : le remplissage garde sa dernière forme jusqu’à ce que les contours la referment.',
    detach: 'Détacher le remplissage',
    staleShort: 'zone ouverte',
    detachHint: 'Le remplissage devient un tracé ordinaire qui ne suit plus les contours.',
    hint: 'Remplir : cliquez dans une zone fermée · glissez sur plusieurs · Alt + clic supprime · Échap termine',
    loading: 'Remplissage : préparation…',
    noFace: 'Aucune zone fermée ici – les contours doivent l’entourer.',
    color: 'Couleur de remplissage',
    toolbar: 'Remplir',
    live: 'Dynamique – suit les contours',
  },
  es: {
    section: 'Relleno dinámico',
    computed:
      'Calculado a partir de los contornos circundantes: se adapta cuando cambian. Edita los contornos, no el trazado.',
    stale:
      'El área está abierta: el relleno conserva su última forma hasta que los contornos vuelvan a cerrarla.',
    detach: 'Separar relleno',
    staleShort: 'área abierta',
    detachHint: 'El relleno se convierte en un trazado normal que ya no se adapta.',
    hint: 'Rellenar: haz clic en un área cerrada · arrastra por varias · Alt + clic elimina · Esc finaliza',
    loading: 'Relleno: preparando…',
    noFace: 'Aquí no hay ningún área cerrada: los contornos deben rodearla.',
    color: 'Color de relleno',
    toolbar: 'Rellenar',
    live: 'Dinámico: sigue los contornos',
  },
  pl: {
    section: 'Wypełnienie dynamiczne',
    computed:
      'Obliczane na podstawie otaczających konturów – dopasowuje się do ich zmian. Edytuj kontury, nie ścieżkę.',
    stale:
      'Obszar jest otwarty: wypełnienie zachowuje ostatni kształt, dopóki kontury znów go nie zamkną.',
    detach: 'Odłącz wypełnienie',
    staleShort: 'otwarty obszar',
    detachHint: 'Wypełnienie staje się zwykłą ścieżką, która nie dopasowuje się już do konturów.',
    hint: 'Wypełnianie: kliknij zamknięty obszar · przeciągnij po kilku · Alt + klik usuwa · Esc kończy',
    loading: 'Wypełnianie: przygotowywanie…',
    noFace: 'Nie ma tu zamkniętego obszaru – kontury muszą go otaczać.',
    color: 'Kolor wypełnienia',
    toolbar: 'Wypełnij',
    live: 'Dynamiczne – podąża za konturami',
  },
  ru: {
    section: 'Динамическая заливка',
    computed:
      'Вычисляется по окружающим контурам и меняется вместе с ними. Редактируйте контуры, а не сам путь.',
    stale:
      'Область разомкнута: заливка сохраняет последнюю форму, пока контуры снова не замкнут её.',
    detach: 'Отсоединить заливку',
    staleShort: 'разомкнутая область',
    detachHint: 'Заливка станет обычным контуром и перестанет следовать за изменениями.',
    hint: 'Заливка: нажмите на замкнутую область · проведите по нескольким · Alt + клик удаляет · Esc завершает',
    loading: 'Заливка: подготовка…',
    noFace: 'Здесь нет замкнутой области — контуры должны окружать её.',
    color: 'Цвет заливки',
    toolbar: 'Заливка',
    live: 'Динамическая — следует за контурами',
  },
});
