import { plural } from '../../core/i18n/i18n';
import type { McpTexts } from './mcp-texts';

export const MCP_TEXTS_FR: McpTexts = {
  badge: 'IA',
  badgeTitle: (n: number) =>
    n === 1 ? 'Un assistant IA est connecté (MCP)' : `${n} assistants IA sont connectés (MCP)`,
  askTitle: 'Autoriser l’IA ?',
  askOpen: (path: string) => `L’IA souhaite ouvrir\n${path}`,
  askTemplate: (path: string) => `L’IA souhaite afficher cette image comme modèle :\n${path}`,
  askSave: (path: string) => `L’IA souhaite enregistrer ce document sous\n${path}`,
  askExport: (kind: string, dir: string) => `L’IA souhaite exporter ${kind} vers\n${dir}`,
  allow: 'Autoriser',
  deny: 'Refuser',
  historyTitle: 'Historique IA',
  historyEmpty: 'Aucun appel IA dans cette fenêtre pour le moment.',
  historyHint:
    'Les derniers appels de cette fenêtre – conservés uniquement tant qu’elle reste ouverte.',
  historyOk: 'terminé',
  historyUndo: 'Annuler',
  historyUndoLabel: (tool: string) => `Annuler l’appel IA ${tool}`,
  historyClear: 'Effacer',
  historyMs: (ms: number) => `${ms} ms`,
  setupTitle: 'Connecter une application IA',
  targets: { claudeDesktop: 'Claude Desktop', cursor: 'Cursor' },
  target: 'Application',
  state: {
    absent: 'Non configuré – le fichier de configuration n’existe pas encore.',
    missing: 'Non configuré.',
    installed: 'Configuré pour cet AppIconic.',
    other: 'Configuré pour une autre copie d’AppIconic (chemin du programme différent).',
    invalid: 'Le fichier de configuration n’est pas du JSON simple – AppIconic ne le modifie pas.',
  },
  file: 'Fichier de configuration',
  install: 'Configurer…',
  update: 'Mettre à jour…',
  remove: 'Supprimer…',
  previewInstall: 'Cette modification sera écrite :',
  previewRemove: 'Cette entrée sera supprimée :',
  nothing: 'Rien à modifier – le fichier est déjà dans cet état.',
  backupHint: 'Une copie de sauvegarde de l’ancien fichier est conservée à côté.',
  apply: 'Appliquer',
  cancel: 'Annuler',
  installed: (app: string) => `Terminé. Quittez puis relancez ${app} pour charger AppIconic.`,
  removed: (app: string) => `Supprimé. ${app} ne lancera plus AppIconic après un redémarrage.`,
  backup: (path: string) => `Sauvegarde : ${path}`,
  noSidecar:
    'Le programme auxiliaire app-iconic-mcp manque à côté de l’application – réinstallez AppIconic.',
  noSidecarDev:
    'Le programme auxiliaire app-iconic-mcp manque à côté de l’application de débogage – compilez-le avec « pnpm mcp:sidecar:dev ».',
  testTitle: 'Test de connexion',
  test: 'Tester la connexion',
  testing: 'Test en cours…',
  probeOk: (server: string, version: string, tools: number, docs: number) =>
    `La connexion fonctionne : ${server} ${version}, ${tools} ${plural(tools, 'fr') === 'one' ? 'outil' : 'outils'}, ${docs} ${plural(docs, 'fr') === 'one' ? 'document' : 'documents'}.`,
  probeOff:
    'Le programme auxiliaire fonctionne, mais AppIconic ne répond pas – activez « Autoriser le contrôle par l’IA (MCP) ».',
  probeStart: 'Impossible de démarrer le programme auxiliaire.',
  probeTimeout: 'Le programme auxiliaire n’a pas répondu à temps.',
  probeBad: 'Le programme auxiliaire n’a pas répondu comme un serveur MCP.',
  probeFailed: (code: string) => `Le test de connexion a échoué (${code}).`,
};
