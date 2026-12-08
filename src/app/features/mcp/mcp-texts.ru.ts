import { plural } from '../../core/i18n/i18n';
import type { McpTexts } from './mcp-texts';

export const MCP_TEXTS_RU: McpTexts = {
  badge: 'ИИ',
  badgeTitle: (n: number) => {
    if (n === 1) return 'Подключён ИИ-ассистент (MCP)';
    const p = plural(n, 'ru');
    if (p === 'one') return `Подключён ${n} ИИ-ассистент (MCP)`;
    return `Подключено ${n} ${p === 'few' ? 'ИИ-ассистента' : 'ИИ-ассистентов'} (MCP)`;
  },
  askTitle: 'Разрешить ИИ?',
  askOpen: (path: string) => `ИИ хочет открыть\n${path}`,
  askTemplate: (path: string) => `ИИ хочет показать это изображение как шаблон:\n${path}`,
  askSave: (path: string) => `ИИ хочет сохранить этот документ в\n${path}`,
  askExport: (kind: string, dir: string) => `ИИ хочет экспортировать ${kind} в\n${dir}`,
  allow: 'Разрешить',
  deny: 'Отклонить',
  historyTitle: 'История ИИ',
  historyEmpty: 'В этом окне ещё не было вызовов ИИ.',
  historyHint: 'Последние вызовы в этом окне — хранятся только пока оно открыто.',
  historyOk: 'готово',
  historyUndo: 'Отменить',
  historyUndoLabel: (tool: string) => `Отменить вызов ИИ ${tool}`,
  historyClear: 'Очистить',
  historyMs: (ms: number) => `${ms} мс`,
  setupTitle: 'Подключить ИИ-приложение',
  targets: { claudeDesktop: 'Claude Desktop', cursor: 'Cursor' },
  target: 'Приложение',
  state: {
    absent: 'Не настроено — файл конфигурации ещё не существует.',
    missing: 'Не настроено.',
    installed: 'Настроено для этого AppIconic.',
    other: 'Настроено для другой копии AppIconic (другой путь к программе).',
    invalid: 'Файл конфигурации не является обычным JSON — AppIconic не изменяет его.',
  },
  file: 'Файл конфигурации',
  install: 'Настроить…',
  update: 'Обновить…',
  remove: 'Удалить…',
  previewInstall: 'Будет записано следующее изменение:',
  previewRemove: 'Будет удалена следующая запись:',
  nothing: 'Менять нечего — файл уже в нужном состоянии.',
  backupHint: 'Резервная копия старого файла сохраняется рядом.',
  apply: 'Применить',
  cancel: 'Отмена',
  installed: (app: string) => `Готово. Закройте и перезапустите ${app}, чтобы загрузить AppIconic.`,
  removed: (app: string) =>
    `Удалено. После перезапуска ${app} больше не будет запускать AppIconic.`,
  backup: (path: string) => `Резервная копия: ${path}`,
  noSidecar:
    'Рядом с приложением отсутствует вспомогательная программа app-iconic-mcp — переустановите AppIconic.',
  noSidecarDev:
    'Рядом с отладочной сборкой отсутствует app-iconic-mcp — соберите её командой «pnpm mcp:sidecar:dev».',
  testTitle: 'Проверка соединения',
  test: 'Проверить соединение',
  testing: 'Проверка…',
  probeOk: (server: string, version: string, tools: number, docs: number) => {
    const tp = plural(tools, 'ru');
    const dp = plural(docs, 'ru');
    const toolsText = `${tools} ${tp === 'one' ? 'инструмент' : tp === 'few' ? 'инструмента' : 'инструментов'}`;
    const docsText = `${docs} ${dp === 'one' ? 'документ' : dp === 'few' ? 'документа' : 'документов'}`;
    return `Соединение работает: ${server} ${version}, ${toolsText}, ${docsText}.`;
  },
  probeOff:
    'Вспомогательная программа работает, но AppIconic не отвечает — включите «Разрешить управление ИИ (MCP)».',
  probeStart: 'Не удалось запустить вспомогательную программу.',
  probeTimeout: 'Вспомогательная программа не ответила вовремя.',
  probeBad: 'Вспомогательная программа ответила не как MCP-сервер.',
  probeFailed: (code: string) => `Проверка соединения не удалась (${code}).`,
};
