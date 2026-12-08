import { plural } from '../../core/i18n/i18n';
import type { ConstraintTexts } from './constraint-texts';

export const CONSTRAINT_PL: ConstraintTexts = {
  types: {
    coincident: 'Zbieżne',
    horizontal: 'Poziomo',
    vertical: 'Pionowo',
    parallel: 'Równolegle',
    perpendicular: 'Prostopadle',
    tangent: 'Stycznie',
    equal: 'Równe',
    concentric: 'Współśrodkowe',
    midpoint: 'Punkt środkowy',
    symmetric: 'Symetrycznie',
    fix: 'Zablokuj',
    distance: 'Odległość',
    length: 'Długość',
    radius: 'Promień',
    diameter: 'Średnica',
    angle: 'Kąt',
  },
  picks: {
    coincident: 'dwa punkty albo punkt i linię lub koło',
    horizontal: 'linię lub dwa punkty',
    vertical: 'linię lub dwa punkty',
    parallel: 'dwie linie',
    perpendicular: 'dwie linie',
    tangent: 'linię i koło lub dwa koła',
    equal: 'dwie linie lub dwa koła',
    concentric: 'dwa koła',
    midpoint: 'punkt i linię',
    symmetric: 'dwa punkty, a potem oś symetrii',
    fix: 'punkt',
    distance: 'dwa punkty albo punkt i linię',
    length: 'linię',
    radius: 'koło',
    diameter: 'koło',
    angle: 'dwie linie',
  },
  hint: (type: string, what: string) => `${type}: wybierz ${what} · przeciągnij punkt · Esc kończy`,
  toolbar: 'Wiązania',
  errors: {
    conflict: 'To jest sprzeczne z innymi wiązaniami – nic nie zmieniono.',
    invalid: 'Nie można dodać takiego wiązania.',
    full: 'Zbyt wiele wiązań w tym zasobie.',
    noDocument: 'Brak dokumentu.',
    unknown: 'Nic nie zmieniono.',
  },
  editValue: (name: string) => `${name} – wartość`,
  remove: 'Usuń wiązanie',
  notHolding: 'Wiązania nie są spełnione – „Rozwiąż wiązania” przywraca geometrię.',
  broken: (n: number) => {
    const p = plural(n, 'pl');
    if (p === 'one') return `${n} wiązanie nie jest spełnione.`;
    if (p === 'few') return `${n} wiązania nie są spełnione.`;
    return `${n} wiązań nie jest spełnionych.`;
  },
  solveNow: 'Rozwiąż teraz',
  valueHint: 'Dwuklik lub Enter: zmień wartość · Delete: usuń',
  removedOrphans: (n: number) => {
    const p = plural(n, 'pl');
    if (p === 'one') {
      return `Usunięto ${n} wiązanie – jego element nie istnieje lub nie jest już linią, prostokątem, kołem ani wielokątem.`;
    }
    if (p === 'few') {
      return `Usunięto ${n} wiązania – ich elementy nie istnieją lub nie są już liniami, prostokątami, kołami ani wielokątami.`;
    }
    return `Usunięto ${n} wiązań – ich elementy nie istnieją lub nie są już liniami, prostokątami, kołami ani wielokątami.`;
  },
  section: 'Wiązania',
  selectPartner: 'Zaznacz drugi element',
  none: 'Brak wiązań na tym elemencie.',
  with: 'z',
};
