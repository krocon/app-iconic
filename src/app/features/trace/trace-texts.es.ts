import type { TraceTranslation } from './trace-texts';

function esForm(n: number, one: string, other: string): string {
  return n === 1 ? one : other;
}

export const TRACE_ES: TraceTranslation = {
  title: 'Vectorizar imagen',
  source: 'Imagen',
  sources: {
    layer: 'Capa seleccionada',
    template: 'Plantilla',
    clipboard: 'Portapapeles',
    file: 'Archivo…',
  },
  size: (w: number, h: number) => `${w} × ${h} px`,
  preset: 'Estilo',
  presets: {
    shapes: 'Como a mano',
    detail: 'Detallado',
    flat: 'Plano',
    pixel: 'Pixel art',
    mono: 'Blanco y negro',
  },
  presetHints: {
    shapes: 'Rectángulos, círculos y degradados donde la imagen los tiene, como dibujado a mano.',
    detail: 'Muchos colores y curvas, fiel a la imagen.',
    flat: 'Pocos colores, áreas grandes.',
    pixel: 'Pasos de píxel exactos, sin curvas.',
    mono: 'Solo las zonas oscuras, en negro.',
  },
  details: 'Detalles',
  curves: 'Contornos',
  curveModes: { spline: 'Curvas', polygon: 'Bordes rectos', pixel: 'Pasos de píxel' },
  colorPrecision: 'Precisión del color',
  layerDifference: 'Niveles de color',
  speckle: 'Área mínima (px)',
  threshold: 'Umbral',
  shapes: 'Reconocer formas',
  gradients: 'Degradados',
  harmonize: 'Tamaños y colores iguales',
  dropBackground: 'Omitir el fondo',
  original: 'Original',
  result: 'Resultado',
  tracing: 'Vectorizando…',
  stats: (s) =>
    `${s.elements} ${esForm(s.elements, 'elemento', 'elementos')}: ` +
    `${s.rects} ${esForm(s.rects, 'rectángulo', 'rectángulos')}, ` +
    `${s.ellipses} ${esForm(s.ellipses, 'elipse', 'elipses')}, ` +
    `${s.paths} ${esForm(s.paths, 'trazado', 'trazados')}, ` +
    `${s.gradients} ${esForm(s.gradients, 'degradado', 'degradados')}, ` +
    `${s.colors} ${esForm(s.colors, 'color', 'colores')} · ` +
    `${(s.ms / 1000).toFixed(1).replace('.', ',')} s`,
  cancel: 'Cancelar',
  insert: 'Insertar como capa',
  inserted: (name: string, n: number) =>
    `Vectorizado en la nueva capa «${name}» (${n} ${esForm(n, 'elemento', 'elementos')}).`,
  failed: 'No se pudo vectorizar la imagen.',
  noImage: 'No hay nada que vectorizar.',
  noRasterLayer: 'Selecciona una capa que muestre una imagen PNG.',
  noTemplate: 'No hay ninguna plantilla (Ver › Plantilla).',
  noClipboardImage: 'El portapapeles no contiene ninguna imagen.',
  notDecodable: 'No se pudo leer la imagen.',
};
