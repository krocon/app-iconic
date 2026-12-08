import { translatable } from '../../core/i18n/i18n';

/** Texts of the recovery offer (prompt 083). English is the source, German beside it. */
const EN = {
  title: 'Recover Unsaved Documents',
  intro:
    'AppIconic did not quit normally. These documents had unsaved changes – restore them to keep working, or discard them.',
  none: 'There are no unsaved documents to recover.',
  untitled: 'Untitled',
  unsavedLocation: 'Never saved',
  savedAt: (when: string) => `Last copy ${when}`,
  restore: 'Restore',
  restoreLabel: (name: string) => `Restore ${name}`,
  discard: 'Discard',
  discardLabel: (name: string) => `Discard ${name}`,
  later: 'Later',
  laterHint: 'Later: they stay for the next start and in File › Recover Unsaved Documents…',
  oneWindow: 'A restored document opens in this window. For another one, open a new window first.',
} as const;

export const RECOVERY_TEXTS = translatable('recovery', EN, {
  de: {
    title: 'Ungesicherte Dokumente wiederherstellen',
    intro:
      'AppIconic wurde nicht normal beendet. Diese Dokumente hatten ungesicherte Änderungen – stellen Sie sie wieder her, um weiterzuarbeiten, oder verwerfen Sie sie.',
    none: 'Es gibt keine ungesicherten Dokumente zum Wiederherstellen.',
    untitled: 'Unbenannt',
    unsavedLocation: 'Nie gesichert',
    savedAt: (when: string) => `Letzte Kopie ${when}`,
    restore: 'Wiederherstellen',
    restoreLabel: (name: string) => `${name} wiederherstellen`,
    discard: 'Verwerfen',
    discardLabel: (name: string) => `${name} verwerfen`,
    later: 'Später',
    laterHint:
      'Später: Sie bleiben für den nächsten Start und unter Ablage › Ungesicherte Dokumente wiederherstellen…',
    oneWindow:
      'Ein wiederhergestelltes Dokument öffnet sich in diesem Fenster. Für ein weiteres zuerst ein neues Fenster öffnen.',
  },
  fr: {
    title: 'Récupérer les documents non enregistrés',
    intro:
      'AppIconic ne s’est pas fermé normalement. Ces documents contenaient des modifications non enregistrées – restaurez-les pour continuer à travailler, ou rejetez-les.',
    none: 'Il n’y a aucun document non enregistré à récupérer.',
    untitled: 'Sans titre',
    unsavedLocation: 'Jamais enregistré',
    savedAt: (when: string) => `Dernière copie ${when}`,
    restore: 'Restaurer',
    restoreLabel: (name: string) => `Restaurer ${name}`,
    discard: 'Rejeter',
    discardLabel: (name: string) => `Rejeter ${name}`,
    later: 'Plus tard',
    laterHint:
      'Plus tard : ils restent disponibles au prochain démarrage et dans Fichier › Récupérer les documents non enregistrés…',
    oneWindow:
      'Un document restauré s’ouvre dans cette fenêtre. Pour un autre, ouvrez d’abord une nouvelle fenêtre.',
  },
  es: {
    title: 'Recuperar documentos no guardados',
    intro:
      'AppIconic no se cerró con normalidad. Estos documentos tenían cambios sin guardar: restáurelos para seguir trabajando o descártelos.',
    none: 'No hay documentos sin guardar para recuperar.',
    untitled: 'Sin título',
    unsavedLocation: 'Nunca guardado',
    savedAt: (when: string) => `Última copia ${when}`,
    restore: 'Restaurar',
    restoreLabel: (name: string) => `Restaurar ${name}`,
    discard: 'Descartar',
    discardLabel: (name: string) => `Descartar ${name}`,
    later: 'Más tarde',
    laterHint:
      'Más tarde: permanecerán para el próximo inicio y en Archivo › Recuperar documentos no guardados…',
    oneWindow:
      'Un documento restaurado se abre en esta ventana. Para otro, abra primero una nueva ventana.',
  },
  pl: {
    title: 'Odzyskaj niezapisane dokumenty',
    intro:
      'AppIconic nie zamknął się prawidłowo. Te dokumenty zawierały niezapisane zmiany – przywróć je, aby kontynuować pracę, lub odrzuć.',
    none: 'Brak niezapisanych dokumentów do odzyskania.',
    untitled: 'Bez tytułu',
    unsavedLocation: 'Nigdy nie zapisano',
    savedAt: (when: string) => `Ostatnia kopia: ${when}`,
    restore: 'Przywróć',
    restoreLabel: (name: string) => `Przywróć ${name}`,
    discard: 'Odrzuć',
    discardLabel: (name: string) => `Odrzuć ${name}`,
    later: 'Później',
    laterHint:
      'Później: pozostaną do następnego uruchomienia oraz w Plik › Odzyskaj niezapisane dokumenty…',
    oneWindow:
      'Przywrócony dokument otwiera się w tym oknie. Dla kolejnego najpierw otwórz nowe okno.',
  },
  ru: {
    title: 'Восстановить несохранённые документы',
    intro:
      'AppIconic завершил работу некорректно. В этих документах остались несохранённые изменения — восстановите их, чтобы продолжить работу, или отбросьте.',
    none: 'Нет несохранённых документов для восстановления.',
    untitled: 'Без названия',
    unsavedLocation: 'Никогда не сохранялся',
    savedAt: (when: string) => `Последняя копия: ${when}`,
    restore: 'Восстановить',
    restoreLabel: (name: string) => `Восстановить ${name}`,
    discard: 'Отбросить',
    discardLabel: (name: string) => `Отбросить ${name}`,
    later: 'Позже',
    laterHint:
      'Позже: они сохранятся до следующего запуска и в меню Файл › Восстановить несохранённые документы…',
    oneWindow:
      'Восстановленный документ откроется в этом окне. Для другого сначала откройте новое окно.',
  },
});
