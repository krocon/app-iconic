import { plural } from '../../core/i18n/i18n';
import type { TraceTranslation } from './trace-texts';

function plForm(n: number, one: string, few: string, many: string): string {
  const cat = plural(n, 'pl');
  return cat === 'one' ? one : cat === 'few' ? few : many;
}

export const TRACE_PL: TraceTranslation = {
  title: 'Wektoryzuj obraz',
  source: 'Obraz',
  sources: {
    layer: 'Zaznaczona warstwa',
    template: 'Szablon',
    clipboard: 'Schowek',
    file: 'Plik…',
  },
  size: (w: number, h: number) => `${w} × ${h} px`,
  preset: 'Styl',
  presets: {
    shapes: 'Jak ręcznie',
    detail: 'Szczegółowy',
    flat: 'Płaski',
    pixel: 'Pixel art',
    mono: 'Czarno-biały',
  },
  presetHints: {
    shapes: 'Prostokąty, okręgi i gradienty tam, gdzie są na obrazie – jak narysowane ręcznie.',
    detail: 'Wiele kolorów i krzywych, wiernie względem obrazu.',
    flat: 'Niewiele kolorów, duże powierzchnie.',
    pixel: 'Dokładne schodki pikseli, bez krzywych.',
    mono: 'Tylko ciemne fragmenty, na czarno.',
  },
  details: 'Szczegóły',
  curves: 'Kontury',
  curveModes: { spline: 'Krzywe', polygon: 'Proste krawędzie', pixel: 'Schodki pikseli' },
  colorPrecision: 'Dokładność kolorów',
  layerDifference: 'Progi kolorów',
  speckle: 'Najmniejszy obszar (px)',
  threshold: 'Próg',
  shapes: 'Rozpoznawaj kształty',
  gradients: 'Gradienty',
  harmonize: 'Jednakowe rozmiary i kolory',
  dropBackground: 'Pomiń tło',
  original: 'Oryginał',
  result: 'Wynik',
  tracing: 'Wektoryzacja…',
  stats: (s) =>
    `${s.elements} ${plForm(s.elements, 'element', 'elementy', 'elementów')}: ` +
    `${s.rects} ${plForm(s.rects, 'prostokąt', 'prostokąty', 'prostokątów')}, ` +
    `${s.ellipses} ${plForm(s.ellipses, 'elipsa', 'elipsy', 'elips')}, ` +
    `${s.paths} ${plForm(s.paths, 'ścieżka', 'ścieżki', 'ścieżek')}, ` +
    `${s.gradients} ${plForm(s.gradients, 'gradient', 'gradienty', 'gradientów')}, ` +
    `${s.colors} ${plForm(s.colors, 'kolor', 'kolory', 'kolorów')} · ` +
    `${(s.ms / 1000).toFixed(1).replace('.', ',')} s`,
  cancel: 'Anuluj',
  insert: 'Wstaw jako warstwę',
  inserted: (name: string, n: number) =>
    `Wektoryzowano do nowej warstwy „${name}” (${n} ${plForm(n, 'element', 'elementy', 'elementów')}).`,
  failed: 'Nie udało się zwektoryzować obrazu.',
  noImage: 'Brak obrazu do wektoryzacji.',
  noRasterLayer: 'Zaznacz warstwę wyświetlającą obraz PNG.',
  noTemplate: 'Brak szablonu (Widok › Szablon).',
  noClipboardImage: 'Schowek nie zawiera obrazu.',
  notDecodable: 'Nie udało się odczytać obrazu.',
};
