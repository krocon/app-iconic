import type { SketchTranslation } from './sketch-texts';

export const SKETCH_PL: SketchTranslation = {
  fields: {
    length: 'Długość',
    angle: 'Kąt',
    width: 'Szerokość',
    height: 'Wysokość',
    diameter: 'Średnica',
    radius: 'Promień',
    start: 'Kąt początkowy',
    sweep: 'Kąt łuku',
    sides: 'Boki',
  },
  fixed: (label: string) => `${label} (stałe)`,
  fieldsLabel: 'Wymiary',
  fieldsHint: 'Wpisz wartość · Tab następne pole · Enter zatwierdza · Esc anuluje',
  escEnds: 'Esc kończy',
  steps: {
    line: ['Linia: kliknij początek', 'Linia: kliknij koniec lub wpisz długość i kąt'],
    midpointLine: [
      'Linia ze środka: kliknij środek',
      'Linia ze środka: kliknij jeden koniec lub wpisz długość i kąt',
    ],
    rect2p: [
      'Prostokąt przez 2 punkty: kliknij narożnik',
      'Prostokąt przez 2 punkty: kliknij przeciwległy narożnik lub wpisz szerokość i wysokość',
    ],
    rect3p: [
      'Prostokąt przez 3 punkty: kliknij pierwszy narożnik',
      'Prostokąt przez 3 punkty: kliknij drugi narożnik lub wpisz długość i kąt',
      'Prostokąt przez 3 punkty: kliknij bok lub wpisz wysokość',
    ],
    rectCenter: [
      'Prostokąt ze środka: kliknij środek',
      'Prostokąt ze środka: kliknij narożnik lub wpisz szerokość i wysokość',
    ],
    circleCenter: [
      'Okrąg (środek i średnica): kliknij środek',
      'Okrąg (środek i średnica): kliknij punkt na okręgu lub wpisz średnicę',
    ],
    circle2p: [
      'Okrąg przez 2 punkty: kliknij punkt',
      'Okrąg przez 2 punkty: kliknij przeciwległy punkt lub wpisz średnicę',
    ],
    circle3p: [
      'Okrąg przez 3 punkty: kliknij pierwszy punkt',
      'Okrąg przez 3 punkty: kliknij drugi punkt',
      'Okrąg przez 3 punkty: kliknij trzeci punkt',
    ],
    circle2t: [
      'Okrąg styczny do 2: kliknij pierwszą linię lub okrąg',
      'Okrąg styczny do 2: kliknij drugą linię lub okrąg',
      'Okrąg styczny do 2: kliknij punkt na okręgu lub wpisz średnicę',
    ],
    circle3t: [
      'Okrąg styczny do 3: kliknij pierwszą linię lub okrąg',
      'Okrąg styczny do 3: kliknij drugą linię lub okrąg',
      'Okrąg styczny do 3: kliknij trzecią linię lub okrąg',
      'Okrąg styczny do 3: wskaż wybrany okrąg i kliknij',
    ],
    arc3p: [
      'Łuk przez 3 punkty: kliknij początek',
      'Łuk przez 3 punkty: kliknij koniec',
      'Łuk przez 3 punkty: kliknij punkt na łuku lub wpisz promień',
    ],
    arcCenter: [
      'Łuk ze środka: kliknij środek',
      'Łuk ze środka: kliknij początek lub wpisz promień i kąt początkowy',
      'Łuk ze środka: kliknij koniec lub wpisz kąt łuku',
    ],
    arcTangent: [
      'Łuk styczny: kliknij koniec linii lub łuku',
      'Łuk styczny: kliknij koniec lub wpisz promień i kąt łuku',
    ],
    polygonCircumscribed: [
      'Wielokąt opisany: kliknij środek',
      'Wielokąt opisany: kliknij środek krawędzi lub wpisz boki, średnicę i kąt',
    ],
    polygonInscribed: [
      'Wielokąt wpisany: kliknij środek',
      'Wielokąt wpisany: kliknij wierzchołek lub wpisz boki, średnicę i kąt',
    ],
    polygonEdge: [
      'Wielokąt z krawędzi: kliknij pierwszy wierzchołek',
      'Wielokąt z krawędzi: kliknij drugi wierzchołek lub wpisz boki, długość i kąt',
      'Wielokąt z krawędzi: kliknij stronę wielokąta',
    ],
    dragRect: [
      'Prostokąt: przeciągnij od narożnika lub kliknij, aby podać rozmiar',
      'Prostokąt: przeciągnij · Shift kwadrat · Alt od środka · Spacja przesuwa',
    ],
    dragEllipse: [
      'Elipsa: przeciągnij od narożnika lub kliknij, aby podać rozmiar',
      'Elipsa: przeciągnij · Shift okrąg · Alt od środka · Spacja przesuwa',
    ],
    dragPolygon: [
      'Wielokąt: przeciągnij od środka lub kliknij, aby podać rozmiar',
      'Wielokąt: przeciągnij · ↑/↓ boki · Shift pionowo · Spacja przesuwa',
    ],
    dragLine: [
      'Odcinek: przeciągnij od początku lub kliknij, aby podać rozmiar',
      'Odcinek: przeciągnij · Shift 45° · Alt od środka · Spacja przesuwa',
    ],
    dragRoundRect: [
      'Zaokrąglony prostokąt: przeciągnij od narożnika lub kliknij, aby podać rozmiar',
      'Zaokrąglony prostokąt: przeciągnij · ↑/↓ promień narożnika · Shift kwadrat · Alt od środka',
    ],
    dragStar: [
      'Gwiazda: przeciągnij od środka lub kliknij, aby podać rozmiar',
      'Gwiazda: przeciągnij · ↑/↓ ramiona · Shift pionowo · Alt proste ramiona',
    ],
    dragSpiral: [
      'Spirala: przeciągnij od środka lub kliknij, aby podać rozmiar',
      'Spirala: przeciągnij · ↑/↓ zwoje · Alt w drugą stronę',
    ],
    dragRectGrid: [
      'Siatka prostokątna: przeciągnij od narożnika lub kliknij, aby podać rozmiar',
      'Siatka prostokątna: przeciągnij · ↑/↓ podziały · Shift kwadrat · Alt od środka',
    ],
    dragPolarGrid: [
      'Siatka biegunowa: przeciągnij od narożnika lub kliknij, aby podać rozmiar',
      'Siatka biegunowa: przeciągnij · ↑/↓ podziały · Shift okrąg · Alt od środka',
    ],
    dragArc: [
      'Łuk: przeciągnij od początku lub kliknij, aby podać rozmiar',
      'Łuk: przeciągnij · Shift kwadrat · Alt wklęsły',
    ],
  },
  size: {
    title: {
      dragRect: 'Prostokąt',
      dragEllipse: 'Elipsa',
      dragPolygon: 'Wielokąt',
      dragLine: 'Odcinek',
      dragRoundRect: 'Zaokrąglony prostokąt',
      dragStar: 'Gwiazda',
      dragSpiral: 'Spirala',
      dragRectGrid: 'Siatka prostokątna',
      dragPolarGrid: 'Siatka biegunowa',
      dragArc: 'Łuk',
    },
    width: 'Szerokość',
    height: 'Wysokość',
    radius: 'Promień',
    sides: 'Boki',
    length: 'Długość',
    angle: 'Kąt',
    ok: 'OK',
    cancel: 'Anuluj',
    invalid: 'Wpisz wymiary większe od 0 oraz od 3 do 64 boków.',
  },
  failed: 'Nie udało się narysować kształtu.',
  noTarget: 'W tym miejscu nie ma krawędzi, okręgu ani końca linii.',
  noSolution: 'Żaden okrąg nie jest styczny do tych elementów.',
};
