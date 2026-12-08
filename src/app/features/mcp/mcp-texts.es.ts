import type { McpTexts } from './mcp-texts';

export const MCP_TEXTS_ES: McpTexts = {
  badge: 'IA',
  badgeTitle: (n: number) =>
    n === 1
      ? 'Hay un asistente de IA conectado (MCP)'
      : `Hay ${n} asistentes de IA conectados (MCP)`,
  askTitle: '¿Permitir a la IA?',
  askOpen: (path: string) => `La IA quiere abrir\n${path}`,
  askTemplate: (path: string) => `La IA quiere mostrar esta imagen como plantilla:\n${path}`,
  askSave: (path: string) => `La IA quiere guardar este documento en\n${path}`,
  askExport: (kind: string, dir: string) => `La IA quiere exportar ${kind} en\n${dir}`,
  allow: 'Permitir',
  deny: 'Denegar',
  historyTitle: 'Historial de IA',
  historyEmpty: 'Todavía no hay llamadas de IA en esta ventana.',
  historyHint: 'Las últimas llamadas de esta ventana: se conservan solo mientras está abierta.',
  historyOk: 'hecho',
  historyUndo: 'Deshacer',
  historyUndoLabel: (tool: string) => `Deshacer la llamada de IA ${tool}`,
  historyClear: 'Limpiar',
  historyMs: (ms: number) => `${ms} ms`,
  setupTitle: 'Conectar una app de IA',
  targets: { claudeDesktop: 'Claude Desktop', cursor: 'Cursor' },
  target: 'App',
  state: {
    absent: 'No configurado: el archivo de configuración aún no existe.',
    missing: 'No configurado.',
    installed: 'Configurado para este AppIconic.',
    other: 'Configurado para otra copia de AppIconic (ruta del programa distinta).',
    invalid: 'El archivo de configuración no es JSON estándar: AppIconic no lo modifica.',
  },
  file: 'Archivo de configuración',
  install: 'Configurar…',
  update: 'Actualizar…',
  remove: 'Eliminar…',
  previewInstall: 'Se escribirá este cambio:',
  previewRemove: 'Se eliminará esta entrada:',
  nothing: 'Nada que cambiar: el archivo ya está así.',
  backupHint: 'Se guarda una copia de seguridad del archivo anterior junto a él.',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  installed: (app: string) => `Listo. Cierra y reinicia ${app} para cargar AppIconic.`,
  removed: (app: string) => `Eliminado. ${app} ya no iniciará AppIconic tras reiniciar.`,
  backup: (path: string) => `Copia de seguridad: ${path}`,
  noSidecar:
    'Falta el programa auxiliar app-iconic-mcp junto a la aplicación: reinstala AppIconic.',
  noSidecarDev:
    'Falta el programa auxiliar app-iconic-mcp junto a la app de depuración: compílalo con «pnpm mcp:sidecar:dev».',
  testTitle: 'Prueba de conexión',
  test: 'Probar conexión',
  testing: 'Probando…',
  probeOk: (server: string, version: string, tools: number, docs: number) =>
    `La conexión funciona: ${server} ${version}, ${tools === 1 ? '1 herramienta' : `${tools} herramientas`}, ${docs === 1 ? '1 documento' : `${docs} documentos`}.`,
  probeOff:
    'El programa auxiliar funciona, pero AppIconic no responde: activa «Permitir el control de la IA (MCP)».',
  probeStart: 'No se pudo iniciar el programa auxiliar.',
  probeTimeout: 'El programa auxiliar no respondió a tiempo.',
  probeBad: 'El programa auxiliar no respondió como un servidor MCP.',
  probeFailed: (code: string) => `La prueba de conexión falló (${code}).`,
};
