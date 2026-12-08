import { plural } from '../../core/i18n/i18n';
import type { SettingsTexts } from './settings-texts';

export const SETTINGS_TEXTS_RU: SettingsTexts = {
  title: 'Настройки',
  sections: {
    general: 'Общие',
    canvas: 'Холст',
    snapping: 'Привязка',
    export: 'Экспорт',
    ai: 'Управление ИИ',
    advanced: 'Дополнительно',
  },
  theme: 'Оформление приложения',
  themes: { system: 'Как в системе', light: 'Светлое', dark: 'Тёмное' },
  language: 'Язык',
  languages: {
    system: 'System',
    de: 'Deutsch',
    en: 'English',
    fr: 'Français',
    es: 'Español',
    pl: 'Polski',
    ru: 'Русский',
  },
  startup: 'При запуске',
  startups: { startScreen: 'Стартовый экран', emptyDocument: 'Пустой документ' },
  recoveryInterval: 'Копия восстановления после изменений (секунды)',
  recoveryHint:
    '0 = выкл. Несохранённые изменения сохраняются на случай сбоя; сам файл не затрагивается.',
  panels: 'Боковые панели',
  panelWidth: (name: string) => `Ширина панели «${name}»`,
  px: 'px',
  canvasShow: 'Показывать',
  preview: 'Оформление предпросмотра',
  previewChoices: { system: 'Как в системе при запуске', light: 'Светлое', dark: 'Тёмное' },
  mask: 'Маска платформы',
  masks: { squircle: 'iOS / macOS', circle: 'watchOS', none: 'Нет' },
  startZoom: 'Масштаб новых окон',
  zoomFit: 'Подогнать (не более 100 %)',
  gridSize: 'Шаг сетки',
  gridOrigin: 'Начало сетки',
  gridOrigins: { worldZero: 'Начало координат', svgCenter: 'Центр SVG' },
  selectionMode: 'Режим выделения',
  selectionModes: { point: 'Точка', boxed: 'Рамка', none: 'Нет' },
  exportHint: 'Параметры диалога экспорта по умолчанию; здесь запоминается последний выбор.',
  exportFormat: 'Формат',
  exportAppearances: 'Оформления',
  exportSizes: 'Размеры PNG',
  exportMask: 'Маска платформы',
  exportMasks: { none: 'Нет (App Store)', squircle: 'Сквиркл', circle: 'Круг' },
  exportEffects: 'Тени и эффекты (приближение)',
  exportFolder: 'Папка',
  exportNoFolder: 'Ещё не выбрана',
  exportForget: 'Забыть',
  light: 'Светлое',
  dark: 'Тёмное',
  freehand: 'От руки',
  freehandSmoothing: 'Сглаживание',
  freehandWidth: 'Толщина обводки',
  freehandClosed: 'Замкнутые контуры',
  mcpEnabled: 'Разрешить управление ИИ (MCP)',
  mcpHint:
    'ИИ-ассистент, такой как Claude Code или Claude Desktop, сможет открывать, читать, изменять и экспортировать документы через те же действия, что и меню с клавиатурой. Каждый шаг ИИ — один шаг отмены.',
  mcpConfirm: 'Спрашивать, прежде чем ИИ сохранит файл по новому пути или выполнит экспорт',
  mcpCommand: 'Настроить Claude Code',
  mcpCopy: 'Копировать',
  mcpCopied: 'Скопировано',
  mcpOff: 'Выкл. – подключение невозможно.',
  mcpListening: 'Вкл. – ИИ не подключён.',
  mcpConnected: (n: number) => {
    if (n === 1) return 'ИИ подключён.';
    const cat = plural(n, 'ru');
    if (cat === 'one') return `Подключён ${n} клиент ИИ.`;
    if (cat === 'few') return `Подключено ${n} клиента ИИ.`;
    return `Подключено ${n} клиентов ИИ.`;
  },
  autoSolve: 'Решать ограничения после свободных изменений',
  autoSolveHint:
    'Перемещение или масштабирование связанных элементов выделением сохраняет их связи и управляющие размеры.',
  logUndo: 'Логировать группировку отмены',
  logUndoHint: 'Выводит в консоль разработчика, как изменения группируются в шаги отмены.',
  reset: 'Сбросить по умолчанию…',
  resetTitle: 'Сбросить настройки по умолчанию?',
  resetMessage: 'Все сохранённые настройки рабочей области вернутся к значениям по умолчанию.',
  resetButton: 'Сбросить',
  cancel: 'Отмена',
  close: 'Закрыть',
  savedHint: 'Изменения применяются сразу и сохраняются для всех окон.',
  broken: (path: string | null) =>
    path
      ? `Не удалось прочитать settings.json; копия сохранена как ${path}, применяются значения по умолчанию.`
      : 'Не удалось прочитать settings.json; применяются значения по умолчанию.',
  unreadable:
    'Не удаётся прочитать settings.json; настройки действуют только до выхода из приложения.',
};
