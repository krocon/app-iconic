> [English](../mcp.md) · [Deutsch](../de/mcp.md) · **[Français](mcp.md)** · [Español](../es/mcp.md) · [Polski](../pl/mcp.md) · [Русский](../ru/mcp.md)

# Contrôle IA (MCP)

AppIconic peut être piloté par un assistant IA tel que Claude Code ou Claude Desktop via le
[Model Context Protocol](https://modelcontextprotocol.io) (prompt 018). L’IA utilise les **mêmes actions et commandes de
document** que les menus, le clavier et la palette de commandes – elle crée ou ouvre des icônes, lit la hiérarchie,
ajoute des formes, définit l’arrière-plan, consulte un aperçu rendu et exporte. Elle ne simule jamais de clics de
souris, et **chaque appel IA correspond à une étape d’annulation** (« Annuler IA : Cercle au centre »).

## Activation

1. **Paramètres → Contrôle IA → « Autoriser le contrôle IA (MCP) ».** L’option est désactivée par défaut ; tant qu’elle
   est désactivée, AppIconic n’ouvre aucun port.
2. **Claude Desktop ou Cursor – en un clic (prompt 086) :** dans le même onglet, sous « Connecter une application IA »,
   choisissez l’application puis cliquez sur **Configurer…**. AppIconic affiche la modification du fichier de
   configuration de l’application sous forme de diff et ne l’écrit qu’après **Appliquer** – les autres serveurs et
   paramètres du fichier sont conservés, l’ancien fichier est gardé en copie de sauvegarde juste à côté
   (`<nom>.app-iconic-<heure>.bak`), et le remplacement est effectué de manière atomique. **Supprimer…** retire l’entrée
   de la même façon. Quittez puis relancez Claude Desktop ensuite (Cursor recharge `mcp.json` automatiquement ou après
   un redémarrage).

   | Application    | Fichier de configuration (d’après la documentation officielle)                                                                                                                      |
   | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Claude Desktop | macOS `~/Library/Application Support/Claude/claude_desktop_config.json`, Windows `%APPDATA%\Claude\claude_desktop_config.json`, Linux `~/.config/Claude/claude_desktop_config.json` |
   | Cursor         | `~/.cursor/mcp.json` (tous systèmes ; le fichier global, pas celui d’un projet)                                                                                                     |

   L’entrée ajoutée est la suivante :

   ```json
   {
     "mcpServers": {
       "app-iconic": {
         "command": "/Applications/AppIconic.app/Contents/MacOS/app-iconic-mcp"
       }
     }
   }
   ```

   (Cursor ajoute également `"type": "stdio"`). Un fichier de configuration contenant des **commentaires** ou une erreur
   de syntaxe n’est pas du JSON pur : AppIconic le signale et n’y touche pas – corrigez-le à la main ou ajoutez l’entrée
   vous-même. Les chemins sont fixes dans l’application ; rien depuis la fenêtre ne permet de choisir un autre fichier.

3. **Claude Code :** copiez la ligne affichée dans un terminal, par exemple :

   ```bash
   # macOS
   claude mcp add app-iconic -- "/Applications/AppIconic.app/Contents/MacOS/app-iconic-mcp"
   # Linux (deb/rpm)
   claude mcp add app-iconic -- "/usr/bin/app-iconic-mcp"
   # Windows
   claude mcp add app-iconic -- "C:\Users\<vous>\AppData\Local\AppIconic\app-iconic-mcp.exe"
   ```

   Les paramètres indiquent le chemin exact de votre installation. `claude mcp add --scope user …` le rend disponible
   dans tous les projets. Autres clients MCP : lancez ce programme en tant que serveur local (stdio).

4. **Tester la connexion** démarre le programme auxiliaire comme le ferait une application IA, exécute la poignée de main
   MCP (`initialize`, `tools/list`) et demande à l’application la liste de ses documents – avec un délai limite de 5 s
   par étape. Le test indique si le programme auxiliaire est manquant, ne répond pas, ou fonctionne alors que le
   contrôle IA est désactivé.

AppIconic doit être en cours d’exécution. L’en-tête affiche **IA** lorsqu’un assistant est connecté. Cliquez dessus
(_Historique IA_) pour afficher les derniers appels IA de cette fenêtre – heure, outil, objet (identifiant d’action,
type de commande, format – jamais le contenu), résultat ou code d’erreur. Tant que l’étape d’un appel est la dernière de
l’historique d’annulation, **Annuler** annule exactement cet appel. L’historique est conservé uniquement en mémoire
(50 appels par fenêtre) ; _Effacer l’historique IA_ le vide. _Déconnecter l’IA_ (dans ce popover et dans les paramètres)
coupe toutes les connexions ; le badge reste affiché, atténué, tant qu’un historique existe. Un client qui appelle alors
qu’AppIconic est fermé ou que le paramètre est désactivé reçoit l’erreur explicite
`not_running: AppIconic is not running, or AI control is off …`.

« Demander avant que l’IA n’enregistre à un nouvel emplacement ou n’exporte » (activé par défaut) affiche une demande de
confirmation dans la fenêtre avant que l’IA écrive un fichier ailleurs qu’à l’emplacement propre du document. Désactivez
cette option pour les scripts sans surveillance.

## Exemples de demandes

> Crée une nouvelle icône avec un fond bleu foncé et un soleil orange à dégradé radial au centre, montre-moi un aperçu
> et exporte-la en PNG en 1024 et 64 px dans ~/Desktop/icon.

L’assistant appelle alors `new_document`, `run_action icon.setFill`, `insert_svg` (ou `run_command` +
`run_action add.circle`), `render_preview` et `export_png`. Chacune de ces étapes peut être annulée avec ⌘Z / Ctrl+Z.

> Reconstruis ~/Desktop/calculator.png en icône – comme un designer la dessinerait : des rectangles arrondis pour le
> boîtier, l’écran et les touches, les libellés en texte, et l’arrière-plan comme remplissage d’icône.

L’assistant affiche l’image avec `set_template`, l’examine avec `get_template`, la dessine avec `insert_svg` /
`run_action` et compare `render_preview` avec le modèle. Il peut aussi laisser l’application la vectoriser d’abord :
`run_action trace.image {source: "template", preset: "shapes"}` (prompt 087 – détection de rectangles, cercles et
dégradés, une seule étape d’annulation ; préréglages `shapes`, `detail`, `flat`, `pixel`, `mono` et options de la boîte
de dialogue, par exemple `speckle`, `dropBackground`). Les boîtes de dialogue de fichiers et le presse-papiers de
_Vectoriser l’image_ et _Modèle_ ne sont pas accessibles à l’IA.

## Outils

Les documents correspondent aux fenêtres ; leur `id` est l’étiquette de la fenêtre (`"main"`, `"doc-2"`). Sans `id`, un
outil agit sur la fenêtre active en dernier. Les coordonnées sont exprimées en unités d’icône du canevas 1024 × 1024.

| Outil                                                                                                                      |                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `list_documents`, `new_document`, `open_document(path)`, `activate_document(id)`                                           | fenêtres et documents ; `new_document` réutilise une fenêtre vierge ; `open_document` peut demander confirmation à l’utilisateur                                                                                                                                                                                                                                                                  |
| `save_document(id?, path?, format?)`                                                                                       | fichier propre du document, ou nouveau chemin absolu (`bundle` / `zip`, peut demander confirmation à l’utilisateur)                                                                                                                                                                                                                                                                                |
| `get_document(id?, icon_json?)`                                                                                            | nom, chemin, révision, étape d’annulation, sélection, ressources, groupes/calques, `icon.json`                                                                                                                                                                                                                                                                                                    |
| `get_tree(id?, max_nodes?)`                                                                                                | hiérarchie avec références de nœuds `{asset, id}` (500 lignes par défaut, au plus 5 000) ; premier plan en tête comme dans le panneau, `z` = ordre d’affichage parmi les frères (0 = arrière-plan)                                                                                                                                                                                                |
| `get_node(id?, node)`                                                                                                      | balise, attributs, texte, enfants et boîte englobante en unités d’icône, mesurée par le navigateur                                                                                                                                                                                                                                                                                                |
| `get_asset_svg(id?, asset, max_chars?, node_ids?)`                                                                         | code source SVG (20 000 caractères par défaut, au plus 200 000)                                                                                                                                                                                                                                                                                                                                   |
| `get_selection(id?)`, `select(id?, nodes)`                                                                                 | sélection                                                                                                                                                                                                                                                                                                                                                                                         |
| `list_actions(id?)`, `run_action(id?, action, args?, expected_revision?)`                                                  | actions de l’application avec leurs schémas d’arguments, p. ex. `add.circle {cx, cy, r, fill}`, `icon.setFill {fill}`, `properties.set {name, value}`, `edit.undo`                                                                                                                                                                                                                                |
| `run_command(id?, command, expected_revision?)`                                                                            | une commande de document en JSON (`setAttributes`, `insertNode`, `setIconJsonValue`, `insertDefinition` …)                                                                                                                                                                                                                                                                                        |
| `find_symbols(id?, query?, set?, limit?)`                                                                                  | symboles de `lucide`, `tabler`, `phosphor` et ceux de l’utilisateur (`mine`) par nom et mots-clés (40 par défaut, au plus 200 ; requête vide = utilisés récemment) → `{set, id, name}` pour `run_action add.symbol {set, id, size?, weight?, stroke?, x?, y?}` (084). Enregistrer la sélection (`symbols.save {name, tags?}`) et renommer sont autorisés ; supprimer ses propres symboles et l’import/export de dossier ne le sont pas |
| `insert_svg(id?, markup, parent?, index?, expected_revision?)`                                                             | balisage SVG comme _Ajouter › Extrait SVG_ – assaini, centré                                                                                                                                                                                                                                                                                                                                      |
| `render_preview(id?, size?, appearance?, tint?, mask?)`                                                                    | icône rendue en image PNG (même moteur de rendu que l’export)                                                                                                                                                                                                                                                                                                                                     |
| `set_template(id?, path?, opacity?, clear?)`                                                                               | affiche une image (PNG, JPEG, WebP ; chemin absolu, peut demander confirmation comme une ouverture) en tant que **modèle** sur le canevas : ajustée au canevas 1024, semi-transparente au-dessus des calques, ne fait pas partie du document ni de son export (087)                                                                                                                               |
| `get_template(id?, size?)`                                                                                                 | le modèle en image PNG (16…1024, 512 par défaut) avec son emplacement dans le canevas – pour comparer avec `render_preview` (087)                                                                                                                                                                                                                                                                 |
| `export_png(id?, dir, sizes?, appearances?, mask?, effects?, tint?, overwrite?)`, `export_svg(id?, dir, …)`                | exporte dans un dossier (peut demander confirmation à l’utilisateur)                                                                                                                                                                                                                                                                                                                              |
| `export_package(id?, dir, format, platforms?, appearances?, mask?, effects?, overwrite?, monochrome?, background_groups?)` | `appiconset` (Xcode `AppIcon.appiconset`), `icns`, `ico` (078), `android` (dossier `android/` : icône adaptative, héritée, Play Store), `web` (dossier `web/` : favicons, icône tactile, icônes PWA, manifeste, extrait HTML ; 079) dans un dossier (peut demander confirmation à l’utilisateur)                                                                                                    |

`expected_revision` (obtenu via `get_document` ou la réponse de la dernière écriture) protège contre la modification
d’un document édité entre-temps : l’appel échoue avec `revision_conflict` et renvoie l’état actuel.

## Sécurité

- `app-iconic-mcp` est un petit programme placé à côté de l’application. Il parle MCP sur stdio et relaie les appels
  vers l’application en cours d’exécution sur **127.0.0.1** avec une clé aléatoire de 256 bits renouvelée à chaque
  démarrage ; le port et la clé figurent dans `mcp.json`, dans le dossier de configuration de l’application, lisible
  uniquement par votre utilisateur. Lorsque l’option est désactivée, ni le port ni ce fichier n’existent.
- Aucun shell et aucun accès direct aux fichiers : l’ouverture, l’enregistrement et l’export passent par les mêmes
  chemins vérifiés que les boîtes de dialogue (chemins absolus uniquement). Les commandes de fichiers de l’application
  n’acceptent que des chemins issus de sources de confiance (boîtes de dialogue, Ouvrir un élément récent, système,
  glisser-déposer – prompt 033) ; un chemin indiqué par l’IA dans `open_document`, `save_document` ou `export_*`
  acquiert ce statut une fois validé par le pont. Quitter l’application, accéder au presse-papiers système, ouvrir les
  boîtes de dialogue de la fenêtre et modifier le contrôle IA lui-même sont interdits à l’IA.
- Tout ce que l’IA insère est assaini comme n’importe quel SVG externe (pas de scripts, de gestionnaires d’événements ni
  de références externes). Les réponses sont bornées (caractères, lignes, 8 MiB par réponse). Le contenu des documents
  n’est jamais journalisé.

## Pour les développeurs

- Code : crate `ai-mcp` (`src-tauri/mcp` : serveur stdio, pont, schémas d’outils avec le snapshot
  `tools.snapshot.json`, `probe` = test de connexion), `src-tauri/src/mcp.rs` (routeur entre les fenêtres),
  `mcp_commands.rs` (Tauri), `mcp_setup_commands.rs` + `ai-core` `mcp_clients` (configuration de Claude Desktop/Cursor),
  `src/app/features/mcp/` (outils dans la fenêtre, historique, configuration). Conception :
  `prompts/done/018-mcp-server.design.md`, `prompts/done/086-ki-einrichtung-verlauf.design.md`.
- Développement : `pnpm mcp:sidecar:dev` compile `src-tauri/target/debug/app-iconic-mcp` à côté de l’application de
  débogage (également celle lancée par `pnpm tauri dev`) – la configuration et le test de connexion utilisent exactement
  ce programme ; s’il manque, ils le signalent. Publications : `node scripts/mcp-sidecar.mjs [<target triple>]` place le
  sidecar dans `src-tauri/binaries/`, et `tauri build --config src-tauri/tauri.sidecar.conf.json` l’embarque
  (`bundle.externalBin`, prompt 030).
- Bout en bout : `node scripts/mcp-e2e.mjs <sidecar> <out-dir>` pilote une instance ouverte d’AppIconic (contrôle IA
  activé) via le sidecar ; `--expect-off` vérifie l’erreur lorsqu’il est désactivé.
