import { plural } from '../../core/i18n/i18n';
import type { McpTexts } from './mcp-texts';

export const MCP_TEXTS_PL: McpTexts = {
  badge: 'AI',
  badgeTitle: (n: number) =>
    n === 1 ? 'Połączono asystenta AI (MCP)' : `Połączono ${n} asystentów AI (MCP)`,
  askTitle: 'Zezwolić AI?',
  askOpen: (path: string) => `AI chce otworzyć\n${path}`,
  askTemplate: (path: string) => `AI chce wyświetlić ten obraz jako szablon:\n${path}`,
  askSave: (path: string) => `AI chce zapisać ten dokument w\n${path}`,
  askExport: (kind: string, dir: string) => `AI chce wyeksportować ${kind} do\n${dir}`,
  allow: 'Zezwól',
  deny: 'Odmów',
  historyTitle: 'Historia AI',
  historyEmpty: 'Brak wywołań AI w tym oknie.',
  historyHint: 'Ostatnie wywołania w tym oknie – przechowywane tylko do jego zamknięcia.',
  historyOk: 'gotowe',
  historyUndo: 'Cofnij',
  historyUndoLabel: (tool: string) => `Cofnij wywołanie AI ${tool}`,
  historyClear: 'Wyczyść',
  historyMs: (ms: number) => `${ms} ms`,
  setupTitle: 'Połącz aplikację AI',
  targets: { claudeDesktop: 'Claude Desktop', cursor: 'Cursor' },
  target: 'Aplikacja',
  state: {
    absent: 'Nieskonfigurowano – plik konfiguracyjny jeszcze nie istnieje.',
    missing: 'Nieskonfigurowano.',
    installed: 'Skonfigurowano dla tej kopii AppIconic.',
    other: 'Skonfigurowano dla innej kopii AppIconic (inna ścieżka programu).',
    invalid: 'Plik konfiguracyjny nie jest zwykłym JSON-em – AppIconic go nie zmienia.',
  },
  file: 'Plik konfiguracyjny',
  install: 'Skonfiguruj…',
  update: 'Aktualizuj…',
  remove: 'Usuń…',
  previewInstall: 'Zostanie zapisana następująca zmiana:',
  previewRemove: 'Zostanie usunięty następujący wpis:',
  nothing: 'Brak zmian – plik już tak wygląda.',
  backupHint: 'Kopia zapasowa starego pliku zostanie zachowana obok.',
  apply: 'Zastosuj',
  cancel: 'Anuluj',
  installed: (app: string) => `Gotowe. Zamknij i uruchom ponownie ${app}, aby załadować AppIconic.`,
  removed: (app: string) => `Usunięto. ${app} nie uruchomi już AppIconic po ponownym starcie.`,
  backup: (path: string) => `Kopia zapasowa: ${path}`,
  noSidecar:
    'Brak programu pomocniczego app-iconic-mcp obok aplikacji – zainstaluj ponownie AppIconic.',
  noSidecarDev:
    'Brak programu pomocniczego app-iconic-mcp obok aplikacji debugowej – zbuduj go poleceniem „pnpm mcp:sidecar:dev”.',
  testTitle: 'Test połączenia',
  test: 'Testuj połączenie',
  testing: 'Testowanie…',
  probeOk: (server: string, version: string, tools: number, docs: number) => {
    const tp = plural(tools, 'pl');
    const dp = plural(docs, 'pl');
    const toolsText = `${tools} ${tp === 'one' ? 'narzędzie' : tp === 'few' ? 'narzędzia' : 'narzędzi'}`;
    const docsText = `${docs} ${dp === 'one' ? 'dokument' : dp === 'few' ? 'dokumenty' : 'dokumentów'}`;
    return `Połączenie działa: ${server} ${version}, ${toolsText}, ${docsText}.`;
  },
  probeOff:
    'Program pomocniczy działa, ale AppIconic nie odpowiada – włącz opcję „Zezwól na sterowanie przez AI (MCP)”.',
  probeStart: 'Nie udało się uruchomić programu pomocniczego.',
  probeTimeout: 'Program pomocniczy nie odpowiedział na czas.',
  probeBad: 'Program pomocniczy nie odpowiedział jak serwer MCP.',
  probeFailed: (code: string) => `Test połączenia nie powiódł się (${code}).`,
};
