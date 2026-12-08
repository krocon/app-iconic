import type { SketchTranslation } from './sketch-texts';

export const SKETCH_ES: SketchTranslation = {
  fields: {
    length: 'Longitud',
    angle: 'Ángulo',
    width: 'Ancho',
    height: 'Alto',
    diameter: 'Diámetro',
    radius: 'Radio',
    start: 'Ángulo inicial',
    sweep: 'Barrido',
    sides: 'Lados',
  },
  fixed: (label: string) => `${label} (fijo)`,
  fieldsLabel: 'Dimensiones',
  fieldsHint: 'Escribe un valor · Tab siguiente campo · Intro coloca · Esc cancela',
  escEnds: 'Esc termina',
  steps: {
    line: [
      'Línea: haz clic en el inicio',
      'Línea: haz clic en el final o escribe la longitud y el ángulo',
    ],
    midpointLine: [
      'Línea desde punto medio: haz clic en el punto medio',
      'Línea desde punto medio: haz clic en un extremo o escribe la longitud y el ángulo',
    ],
    rect2p: [
      'Rectángulo de 2 puntos: haz clic en una esquina',
      'Rectángulo de 2 puntos: haz clic en la esquina opuesta o escribe el ancho y el alto',
    ],
    rect3p: [
      'Rectángulo de 3 puntos: haz clic en la primera esquina',
      'Rectángulo de 3 puntos: haz clic en la segunda esquina o escribe la longitud y el ángulo',
      'Rectángulo de 3 puntos: haz clic en el lado o escribe el alto',
    ],
    rectCenter: [
      'Rectángulo desde el centro: haz clic en el centro',
      'Rectángulo desde el centro: haz clic en una esquina o escribe el ancho y el alto',
    ],
    circleCenter: [
      'Círculo centro y diámetro: haz clic en el centro',
      'Círculo centro y diámetro: haz clic en un punto del círculo o escribe el diámetro',
    ],
    circle2p: [
      'Círculo de 2 puntos: haz clic en un punto',
      'Círculo de 2 puntos: haz clic en el punto opuesto o escribe el diámetro',
    ],
    circle3p: [
      'Círculo de 3 puntos: haz clic en el primer punto',
      'Círculo de 3 puntos: haz clic en el segundo punto',
      'Círculo de 3 puntos: haz clic en el tercer punto',
    ],
    circle2t: [
      'Círculo tangente a 2: haz clic en la primera línea o círculo',
      'Círculo tangente a 2: haz clic en la segunda línea o círculo',
      'Círculo tangente a 2: haz clic en un punto del círculo o escribe el diámetro',
    ],
    circle3t: [
      'Círculo tangente a 3: haz clic en la primera línea o círculo',
      'Círculo tangente a 3: haz clic en la segunda línea o círculo',
      'Círculo tangente a 3: haz clic en la tercera línea o círculo',
      'Círculo tangente a 3: mueve el cursor al círculo deseado y haz clic',
    ],
    arc3p: [
      'Arco de 3 puntos: haz clic en el inicio',
      'Arco de 3 puntos: haz clic en el final',
      'Arco de 3 puntos: haz clic en un punto del arco o escribe el radio',
    ],
    arcCenter: [
      'Arco desde el centro: haz clic en el centro',
      'Arco desde el centro: haz clic en el inicio o escribe el radio y el ángulo inicial',
      'Arco desde el centro: haz clic en el final o escribe el barrido',
    ],
    arcTangent: [
      'Arco tangente: haz clic en el extremo de una línea o arco',
      'Arco tangente: haz clic en el final o escribe el radio y el barrido',
    ],
    polygonCircumscribed: [
      'Polígono circunscrito: haz clic en el centro',
      'Polígono circunscrito: haz clic en el punto medio de un lado o escribe lados, diámetro y ángulo',
    ],
    polygonInscribed: [
      'Polígono inscrito: haz clic en el centro',
      'Polígono inscrito: haz clic en un vértice o escribe lados, diámetro y ángulo',
    ],
    polygonEdge: [
      'Polígono por lado: haz clic en el primer vértice',
      'Polígono por lado: haz clic en el segundo vértice o escribe lados, longitud y ángulo',
      'Polígono por lado: haz clic en el lado del polígono',
    ],
    dragRect: [
      'Rectángulo: arrastra desde una esquina o haz clic para indicar un tamaño',
      'Rectángulo: arrastra · Mayús cuadrado · Alt desde el centro · Espacio mueve',
    ],
    dragEllipse: [
      'Elipse: arrastra desde una esquina o haz clic para indicar un tamaño',
      'Elipse: arrastra · Mayús círculo · Alt desde el centro · Espacio mueve',
    ],
    dragPolygon: [
      'Polígono: arrastra desde el centro o haz clic para indicar un tamaño',
      'Polígono: arrastra · ↑/↓ lados · Mayús recto · Espacio mueve',
    ],
    dragLine: [
      'Segmento de línea: arrastra desde el inicio o haz clic para indicar un tamaño',
      'Segmento de línea: arrastra · Mayús 45° · Alt desde el centro · Espacio mueve',
    ],
    dragRoundRect: [
      'Rectángulo redondeado: arrastra desde una esquina o haz clic para indicar un tamaño',
      'Rectángulo redondeado: arrastra · ↑/↓ radio de esquina · Mayús cuadrado · Alt desde el centro',
    ],
    dragStar: [
      'Estrella: arrastra desde el centro o haz clic para indicar un tamaño',
      'Estrella: arrastra · ↑/↓ puntas · Mayús recta · Alt hombros rectos',
    ],
    dragSpiral: [
      'Espiral: arrastra desde el centro o haz clic para indicar un tamaño',
      'Espiral: arrastra · ↑/↓ vueltas · Alt sentido contrario',
    ],
    dragRectGrid: [
      'Cuadrícula rectangular: arrastra desde una esquina o haz clic para indicar un tamaño',
      'Cuadrícula rectangular: arrastra · ↑/↓ divisiones · Mayús cuadrado · Alt desde el centro',
    ],
    dragPolarGrid: [
      'Cuadrícula polar: arrastra desde una esquina o haz clic para indicar un tamaño',
      'Cuadrícula polar: arrastra · ↑/↓ divisiones · Mayús círculo · Alt desde el centro',
    ],
    dragArc: [
      'Arco: arrastra desde el inicio o haz clic para indicar un tamaño',
      'Arco: arrastra · Mayús cuadrado · Alt cóncavo',
    ],
  },
  size: {
    title: {
      dragRect: 'Rectángulo',
      dragEllipse: 'Elipse',
      dragPolygon: 'Polígono',
      dragLine: 'Segmento de línea',
      dragRoundRect: 'Rectángulo redondeado',
      dragStar: 'Estrella',
      dragSpiral: 'Espiral',
      dragRectGrid: 'Cuadrícula rectangular',
      dragPolarGrid: 'Cuadrícula polar',
      dragArc: 'Arco',
    },
    width: 'Ancho',
    height: 'Alto',
    radius: 'Radio',
    sides: 'Lados',
    length: 'Longitud',
    angle: 'Ángulo',
    ok: 'Aceptar',
    cancel: 'Cancelar',
    invalid: 'Introduce medidas mayores que 0 y entre 3 y 64 lados.',
  },
  failed: 'No se pudo dibujar la forma.',
  noTarget: 'No hay ningún borde, círculo ni extremo de línea en ese punto.',
  noSolution: 'Ningún círculo es tangente a estos elementos.',
};
