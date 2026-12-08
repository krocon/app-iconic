import { plural } from '../../core/i18n/i18n';
import type { TraceTranslation } from './trace-texts';

function ruForm(n: number, one: string, few: string, many: string): string {
  const cat = plural(n, 'ru');
  return cat === 'one' ? one : cat === 'few' ? few : many;
}

export const TRACE_RU: TraceTranslation = {
  title: 'Трассировка изображения',
  source: 'Изображение',
  sources: {
    layer: 'Выбранный слой',
    template: 'Шаблон',
    clipboard: 'Буфер обмена',
    file: 'Файл…',
  },
  size: (w: number, h: number) => `${w} × ${h} px`,
  preset: 'Стиль',
  presets: {
    shapes: 'Как от руки',
    detail: 'Детальный',
    flat: 'Плоский',
    pixel: 'Пиксель-арт',
    mono: 'Чёрно-белый',
  },
  presetHints: {
    shapes:
      'Прямоугольники, круги и градиенты там, где они есть на изображении — как нарисовано вручную.',
    detail: 'Много цветов и кривых, максимально близко к изображению.',
    flat: 'Мало цветов, крупные области.',
    pixel: 'Точные пиксельные ступени, без кривых.',
    mono: 'Только тёмные участки, чёрным цветом.',
  },
  details: 'Подробности',
  curves: 'Контуры',
  curveModes: { spline: 'Кривые', polygon: 'Прямые рёбра', pixel: 'Пиксельные ступени' },
  colorPrecision: 'Точность цвета',
  layerDifference: 'Шаги цвета',
  speckle: 'Минимальная область (px)',
  threshold: 'Порог',
  shapes: 'Распознавать фигуры',
  gradients: 'Градиенты',
  harmonize: 'Одинаковые размеры и цвета',
  dropBackground: 'Исключить фон',
  original: 'Оригинал',
  result: 'Результат',
  tracing: 'Трассировка…',
  stats: (s) =>
    `${s.elements} ${ruForm(s.elements, 'элемент', 'элемента', 'элементов')}: ` +
    `${s.rects} ${ruForm(s.rects, 'прямоугольник', 'прямоугольника', 'прямоугольников')}, ` +
    `${s.ellipses} ${ruForm(s.ellipses, 'эллипс', 'эллипса', 'эллипсов')}, ` +
    `${s.paths} ${ruForm(s.paths, 'контур', 'контура', 'контуров')}, ` +
    `${s.gradients} ${ruForm(s.gradients, 'градиент', 'градиента', 'градиентов')}, ` +
    `${s.colors} ${ruForm(s.colors, 'цвет', 'цвета', 'цветов')} · ` +
    `${(s.ms / 1000).toFixed(1).replace('.', ',')} с`,
  cancel: 'Отмена',
  insert: 'Вставить как слой',
  inserted: (name: string, n: number) =>
    `Трассировано в новый слой «${name}» (${n} ${ruForm(n, 'элемент', 'элемента', 'элементов')}).`,
  failed: 'Не удалось выполнить трассировку изображения.',
  noImage: 'Нечего трассировать.',
  noRasterLayer: 'Выберите слой с изображением PNG.',
  noTemplate: 'Шаблон не задан (Вид › Шаблон).',
  noClipboardImage: 'В буфере обмена нет изображения.',
  notDecodable: 'Не удалось прочитать изображение.',
};
