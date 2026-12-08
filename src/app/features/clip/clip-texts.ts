import { plural, translatable } from '../../core/i18n/i18n';

/** Texts of the clip path functions (design 014). English is the source, German beside it. */
const EN = {
  section: 'Clip Path',
  clip: 'Clip',
  layerClip: 'Layer clip',
  none: 'None',
  inherit: 'Inherit from Layer',
  other: (v: string) => `Other: ${v}`,
  units: 'Units',
  unitLabels: { userSpaceOnUse: 'User space', objectBoundingBox: 'Bounding box' } as Record<
    string,
    string
  >,
  create: 'Create Clip Path',
  edit: 'Edit Clip Path',
  remove: 'Remove…',
  done: 'Done',
  editing: (id: string) => `Editing clip path #${id}`,
  editingHint: 'Esc or Done to finish',
  inheritedFrom: (id: string) => `Clipped by the layer clip #${id}`,
  inheritedGroup: (id: string) => `Clipped by a group with #${id}`,
  alsoClipped: (id: string) => `Also clipped by #${id} (they intersect)`,
  noneBlocked: 'Inside a clipped group – move it to the layer level to remove the clip.',
  users: (n: number) => (n === 1 ? 'Used by 1 element' : `Used by ${n} elements`),
  unused: 'Not used',
  obbShared: 'Bounding box units follow each element that uses the clip.',
  deleteTitle: (id: string) => `Delete Clip Path “${id}”?`,
  deleteMessage: (n: number) =>
    n === 1
      ? '1 element uses it. Its clipping is removed.'
      : `${n} elements use it. Their clipping is removed.`,
  deleteMany: (n: number) => `${n} clip paths are used. Their references are removed.`,
  deleteButton: 'Delete',
  cancelButton: 'Cancel',
  failed: 'The clip path could not be changed.',
  treeBadge: (id: string) => `Clipped by #${id}`,
  layerClipGroup: 'Layer Clip',
} as const;

export const CLIP_TEXTS = translatable('clip', EN, {
  de: {
    section: 'Beschneidungspfad',
    clip: 'Beschneidung',
    layerClip: 'Beschneidung der Ebene',
    none: 'Keine',
    inherit: 'Von der Ebene erben',
    other: (v: string) => `Andere: ${v}`,
    units: 'Einheiten',
    unitLabels: { userSpaceOnUse: 'Nutzerraum', objectBoundingBox: 'Begrenzungsrahmen' },
    create: 'Beschneidungspfad anlegen',
    edit: 'Beschneidungspfad bearbeiten',
    remove: 'Entfernen …',
    done: 'Fertig',
    editing: (id: string) => `Beschneidungspfad #${id} wird bearbeitet`,
    editingHint: 'Esc oder „Fertig“ beendet',
    inheritedFrom: (id: string) => `Beschnitten durch die Ebenen-Beschneidung #${id}`,
    inheritedGroup: (id: string) => `Beschnitten durch eine Gruppe mit #${id}`,
    alsoClipped: (id: string) => `Zusätzlich beschnitten durch #${id} (Schnittmenge)`,
    noneBlocked:
      'Liegt in einer beschnittenen Gruppe – auf die Ebene verschieben, um die Beschneidung zu entfernen.',
    users: (n: number) => (n === 1 ? 'Von 1 Element benutzt' : `Von ${n} Elementen benutzt`),
    unused: 'Nicht benutzt',
    obbShared: 'Einheiten des Begrenzungsrahmens folgen jedem Element, das die Beschneidung nutzt.',
    deleteTitle: (id: string) => `Beschneidungspfad „${id}“ löschen?`,
    deleteMessage: (n: number) =>
      n === 1
        ? '1 Element benutzt ihn. Seine Beschneidung wird entfernt.'
        : `${n} Elemente benutzen ihn. Ihre Beschneidung wird entfernt.`,
    deleteMany: (n: number) =>
      `${n} Beschneidungspfade werden benutzt. Die Verweise werden entfernt.`,
    deleteButton: 'Löschen',
    cancelButton: 'Abbrechen',
    failed: 'Der Beschneidungspfad konnte nicht geändert werden.',
    treeBadge: (id: string) => `Beschnitten durch #${id}`,
    layerClipGroup: 'Ebenen-Beschneidung',
  },
  fr: {
    section: 'Tracé de découpe',
    clip: 'Découpe',
    layerClip: 'Découpe du calque',
    none: 'Aucun',
    inherit: 'Hériter du calque',
    other: (v: string) => `Autre : ${v}`,
    units: 'Unités',
    unitLabels: { userSpaceOnUse: 'Espace utilisateur', objectBoundingBox: 'Cadre englobant' },
    create: 'Créer un tracé de découpe',
    edit: 'Modifier le tracé de découpe',
    remove: 'Supprimer…',
    done: 'Terminé',
    editing: (id: string) => `Modification du tracé de découpe #${id}`,
    editingHint: 'Échap ou « Terminé » pour finir',
    inheritedFrom: (id: string) => `Découpé par la découpe du calque #${id}`,
    inheritedGroup: (id: string) => `Découpé par un groupe avec #${id}`,
    alsoClipped: (id: string) => `Également découpé par #${id} (intersection)`,
    noneBlocked:
      'Dans un groupe découpé – déplacez-le au niveau du calque pour retirer la découpe.',
    users: (n: number) => (n === 1 ? 'Utilisé par 1 élément' : `Utilisé par ${n} éléments`),
    unused: 'Non utilisé',
    obbShared: 'Les unités du cadre englobant s’adaptent à chaque élément utilisant la découpe.',
    deleteTitle: (id: string) => `Supprimer le tracé de découpe « ${id} » ?`,
    deleteMessage: (n: number) =>
      n === 1
        ? '1 élément l’utilise. Sa découpe sera supprimée.'
        : `${n} éléments l’utilisent. Leur découpe sera supprimée.`,
    deleteMany: (n: number) =>
      n === 1
        ? '1 tracé de découpe est utilisé. Sa référence sera supprimée.'
        : `${n} tracés de découpe sont utilisés. Leurs références seront supprimées.`,
    deleteButton: 'Supprimer',
    cancelButton: 'Annuler',
    failed: 'Impossible de modifier le tracé de découpe.',
    treeBadge: (id: string) => `Découpé par #${id}`,
    layerClipGroup: 'Découpe du calque',
  },
  es: {
    section: 'Trazado de recorte',
    clip: 'Recorte',
    layerClip: 'Recorte de capa',
    none: 'Ninguno',
    inherit: 'Heredar de la capa',
    other: (v: string) => `Otro: ${v}`,
    units: 'Unidades',
    unitLabels: { userSpaceOnUse: 'Espacio de usuario', objectBoundingBox: 'Cuadro delimitador' },
    create: 'Crear trazado de recorte',
    edit: 'Editar trazado de recorte',
    remove: 'Eliminar…',
    done: 'Listo',
    editing: (id: string) => `Editando el trazado de recorte #${id}`,
    editingHint: 'Esc o «Listo» para terminar',
    inheritedFrom: (id: string) => `Recortado por el recorte de capa #${id}`,
    inheritedGroup: (id: string) => `Recortado por un grupo con #${id}`,
    alsoClipped: (id: string) => `También recortado por #${id} (se intersecan)`,
    noneBlocked:
      'Dentro de un grupo recortado – muévelo al nivel de la capa para quitar el recorte.',
    users: (n: number) => (n === 1 ? 'Usado por 1 elemento' : `Usado por ${n} elementos`),
    unused: 'Sin usar',
    obbShared: 'Las unidades del cuadro delimitador se adaptan a cada elemento que usa el recorte.',
    deleteTitle: (id: string) => `¿Eliminar el trazado de recorte «${id}»?`,
    deleteMessage: (n: number) =>
      n === 1
        ? '1 elemento lo usa. Se eliminará su recorte.'
        : `${n} elementos lo usan. Se eliminará su recorte.`,
    deleteMany: (n: number) =>
      n === 1
        ? '1 trazado de recorte está en uso. Se eliminará su referencia.'
        : `${n} trazados de recorte están en uso. Se eliminarán sus referencias.`,
    deleteButton: 'Eliminar',
    cancelButton: 'Cancelar',
    failed: 'No se pudo modificar el trazado de recorte.',
    treeBadge: (id: string) => `Recortado por #${id}`,
    layerClipGroup: 'Recorte de capa',
  },
  pl: {
    section: 'Ścieżka przycinająca',
    clip: 'Przycinanie',
    layerClip: 'Przycinanie warstwy',
    none: 'Brak',
    inherit: 'Dziedzicz z warstwy',
    other: (v: string) => `Inne: ${v}`,
    units: 'Jednostki',
    unitLabels: {
      userSpaceOnUse: 'Przestrzeń użytkownika',
      objectBoundingBox: 'Ramka ograniczająca',
    },
    create: 'Utwórz ścieżkę przycinającą',
    edit: 'Edytuj ścieżkę przycinającą',
    remove: 'Usuń…',
    done: 'Gotowe',
    editing: (id: string) => `Edycja ścieżki przycinającej #${id}`,
    editingHint: 'Esc lub „Gotowe”, aby zakończyć',
    inheritedFrom: (id: string) => `Przycięty przez przycinanie warstwy #${id}`,
    inheritedGroup: (id: string) => `Przycięty przez grupę z #${id}`,
    alsoClipped: (id: string) => `Przycięty również przez #${id} (część wspólna)`,
    noneBlocked: 'Wewnątrz przyciętej grupy – przenieś na poziom warstwy, aby usunąć przycinanie.',
    users: (n: number) => {
      const p = plural(n, 'pl');
      if (p === 'one') return `Używana przez ${n} element`;
      if (p === 'few') return `Używana przez ${n} elementy`;
      return `Używana przez ${n} elementów`;
    },
    unused: 'Nieużywana',
    obbShared:
      'Jednostki ramki ograniczającej dopasowują się do każdego elementu używającego przycinania.',
    deleteTitle: (id: string) => `Usunąć ścieżkę przycinającą „${id}”?`,
    deleteMessage: (n: number) => {
      const p = plural(n, 'pl');
      if (p === 'one') return `${n} element jej używa. Jego przycinanie zostanie usunięte.`;
      if (p === 'few') return `${n} elementy jej używają. Ich przycinanie zostanie usunięte.`;
      return `${n} elementów jej używa. Ich przycinanie zostanie usunięte.`;
    },
    deleteMany: (n: number) => {
      const p = plural(n, 'pl');
      if (p === 'one') {
        return `${n} ścieżka przycinająca jest używana. Jej odniesienia zostaną usunięte.`;
      }
      if (p === 'few') {
        return `${n} ścieżki przycinające są używane. Ich odniesienia zostaną usunięte.`;
      }
      return `${n} ścieżek przycinających jest używanych. Ich odniesienia zostaną usunięte.`;
    },
    deleteButton: 'Usuń',
    cancelButton: 'Anuluj',
    failed: 'Nie można zmienić ścieżki przycinającej.',
    treeBadge: (id: string) => `Przycięty przez #${id}`,
    layerClipGroup: 'Przycinanie warstwy',
  },
  ru: {
    section: 'Контур обрезки',
    clip: 'Обрезка',
    layerClip: 'Обрезка слоя',
    none: 'Нет',
    inherit: 'Наследовать от слоя',
    other: (v: string) => `Другое: ${v}`,
    units: 'Единицы',
    unitLabels: {
      userSpaceOnUse: 'Пространство пользователя',
      objectBoundingBox: 'Ограничивающий прямоугольник',
    },
    create: 'Создать контур обрезки',
    edit: 'Редактировать контур обрезки',
    remove: 'Удалить…',
    done: 'Готово',
    editing: (id: string) => `Редактирование контура обрезки #${id}`,
    editingHint: 'Esc или «Готово» для завершения',
    inheritedFrom: (id: string) => `Обрезано обрезкой слоя #${id}`,
    inheritedGroup: (id: string) => `Обрезано группой с #${id}`,
    alsoClipped: (id: string) => `Также обрезано контуром #${id} (пересечение)`,
    noneBlocked: 'Внутри обрезанной группы – переместите на уровень слоя, чтобы убрать обрезку.',
    users: (n: number) =>
      plural(n, 'ru') === 'one' ? `Используется ${n} элементом` : `Используется ${n} элементами`,
    unused: 'Не используется',
    obbShared:
      'Единицы ограничивающего прямоугольника подстраиваются под каждый элемент с этой обрезкой.',
    deleteTitle: (id: string) => `Удалить контур обрезки «${id}»?`,
    deleteMessage: (n: number) => {
      const p = plural(n, 'ru');
      if (p === 'one') return `${n} элемент использует его. Обрезка будет удалена.`;
      if (p === 'few') return `${n} элемента используют его. Их обрезка будет удалена.`;
      return `${n} элементов используют его. Их обрезка будет удалена.`;
    },
    deleteMany: (n: number) => {
      const p = plural(n, 'ru');
      if (p === 'one') {
        const ref = n === 1 ? 'на него' : 'на них';
        return `${n} контур обрезки используется. Ссылки ${ref} будут удалены.`;
      }
      if (p === 'few') return `${n} контура обрезки используются. Ссылки на них будут удалены.`;
      return `${n} контуров обрезки используются. Ссылки на них будут удалены.`;
    },
    deleteButton: 'Удалить',
    cancelButton: 'Отмена',
    failed: 'Не удалось изменить контур обрезки.',
    treeBadge: (id: string) => `Обрезано #${id}`,
    layerClipGroup: 'Обрезка слоя',
  },
});
