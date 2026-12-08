import { plural } from '../../core/i18n/i18n';
import type { ToolsTranslation } from './tools-texts';

export const TOOLS_RU: ToolsTranslation = {
  freehand: {
    toolbar: 'Параметры рисования от руки',
    title: 'От руки',
    hint: 'От руки: тяните, чтобы рисовать · C разомкнутый/замкнутый · Esc завершает',
    smoothing: 'Сглаживание',
    strokeWidth: 'Толщина обводки',
    closed: 'Замкнутый',
    done: 'Готово',
    failed: 'Не удалось добавить контур от руки.',
  },
  textPath: {
    title: 'Текст в контур',
    text: 'Текст',
    textPlaceholder: 'Текст',
    family: 'Шрифт',
    familySearch: 'Поиск шрифтов',
    style: 'Начертание',
    size: 'Размер',
    letterSpacing: 'Межбуквенный интервал',
    preview: 'Предпросмотр',
    previewEmpty: 'Введите текст, чтобы увидеть контуры.',
    loading: 'Загрузка шрифтов…',
    noFonts: 'Шрифты не найдены.',
    add: 'Добавить',
    cancel: 'Отмена',
    failed: 'Не удалось преобразовать текст в контур.',
    unknownFont: 'Шрифт не установлен.',
    count: (n: number, max: number) => `${n}/${max}`,
  },
  symbol: {
    title: 'Символ',
    set: 'Набор символов',
    search: 'Поиск символов',
    searchPlaceholder: 'Поиск…',
    grid: 'Символы',
    weight: 'Толщина',
    size: 'Размер',
    add: 'Добавить',
    cancel: 'Отмена',
    loading: 'Загрузка символов…',
    loadFailed: 'Не удалось загрузить символы.',
    none: 'Подходящих символов нет.',
    more: (shown: number, total: number) => `Показано ${shown} из ${total} — уточните запрос.`,
    license: (set: string, license: string) => `${set} · ${license}`,
    unknown: 'Такого символа не существует.',
    allSets: 'Все наборы',
    recent: 'Недавно использованные',
    noRecent: 'Символы ещё не использовались.',
    mine: 'Мои символы',
    noMine: 'Собственных символов пока нет — выберите фигуры и нажмите «Сохранить как символ…».',
    ownLicense: 'Ваши собственные символы',
    rename: 'Переименовать…',
    delete: 'Удалить',
    confirmDelete: (name: string) => `Удалить «${name}» навсегда?`,
    yesDelete: 'Удалить',
    importFolder: 'Импортировать папку…',
    exportFolder: 'Экспортировать папку…',
    saveTitle: 'Сохранить как символ',
    renameTitle: 'Переименовать символ',
    name: 'Название',
    tags: 'Теги',
    tagsHint: 'Через запятую',
    save: 'Сохранить',
    nothingToSave: 'Выберите фигуры, чтобы сохранить их как символ.',
    saveHint:
      'Фигуры и контуры сохраняются со своими цветами; текст, изображения, градиенты и фильтры не сохраняются.',
    saved: (name: string) => `«${name}» сохранён в «Мои символы».`,
    imported: (n: number, skipped: number, full: boolean) => {
      const nCat = plural(n, 'ru');
      const sCat = plural(skipped, 'ru');
      const imp =
        nCat === 'one'
          ? `Импортирован ${n} символ`
          : `Импортировано ${n} ${nCat === 'few' ? 'символа' : 'символов'}`;
      const skip = skipped
        ? `, ${
            sCat === 'one'
              ? `пропущен ${skipped} файл`
              : `пропущено ${skipped} ${sCat === 'few' ? 'файла' : 'файлов'}`
          }`
        : '';
      return imp + skip + (full ? ' — библиотека заполнена.' : '.');
    },
    exported: (n: number, folder: string) => {
      const cat = plural(n, 'ru');
      const exp =
        cat === 'one'
          ? `Экспортирован ${n} символ`
          : `Экспортировано ${n} ${cat === 'few' ? 'символа' : 'символов'}`;
      return `${exp} в ${folder}.`;
    },
    libraryFailed: (why: string) => `Мои символы: ${why}`,
    setOf: (set: string) => `Набор: ${set}`,
  },
};
