> [English](../mcp.md) · **[Deutsch](mcp.md)** · [Français](../fr/mcp.md) · [Español](../es/mcp.md) · [Polski](../pl/mcp.md) · [Русский](../ru/mcp.md)

# KI-Steuerung (MCP)

AppIconic lässt sich über das [Model Context Protocol](https://modelcontextprotocol.io) von einem KI-Assistenten wie
Claude Code oder Claude Desktop steuern (Prompt 018). Die KI nutzt dabei **dieselben Aktionen und Dokument-Commands**
wie Menüs, Tastatur und Befehlspalette – sie legt Icons an oder öffnet sie, liest die Hierarchie, fügt Formen hinzu,
setzt den Hintergrund, betrachtet eine gerenderte Vorschau und exportiert. Sie simuliert niemals Mausklicks, und
**jeder KI-Aufruf ist genau ein Undo-Schritt** („Widerrufen: KI: Kreis hinzufügen“).

## Einschalten

1. **Einstellungen → KI-Steuerung → „KI-Steuerung (MCP) erlauben“.** Die Option ist standardmäßig ausgeschaltet;
   solange sie aus ist, öffnet AppIconic keinerlei Port.
2. **Claude Desktop oder Cursor – mit einem Klick (Prompt 086):** Im selben Tab unter „KI-App verbinden“ die App
   auswählen und auf **Einrichten…** klicken. AppIconic zeigt die Änderung an der Konfigurationsdatei der App als Diff
   und schreibt sie erst nach **Übernehmen** – alle übrigen Server und Einstellungen in der Datei bleiben erhalten, die
   alte Datei wird als Sicherungskopie daneben behalten (`<name>.app-iconic-<zeit>.bak`), und die Datei wird atomar
   ersetzt. **Entfernen…** nimmt den Eintrag auf demselben Weg wieder heraus. Claude Desktop danach beenden und neu
   starten (Cursor lädt `mcp.json` von selbst oder nach einem Neustart neu).

   | App            | Konfigurationsdatei (laut offizieller Dokumentation)                                                                                                                                |
   | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Claude Desktop | macOS `~/Library/Application Support/Claude/claude_desktop_config.json`, Windows `%APPDATA%\Claude\claude_desktop_config.json`, Linux `~/.config/Claude/claude_desktop_config.json` |
   | Cursor         | `~/.cursor/mcp.json` (alle Systeme; die globale Datei, nicht die eines Projekts)                                                                                                    |

   Der Eintrag lautet:

   ```json
   {
     "mcpServers": {
       "app-iconic": {
         "command": "/Applications/AppIconic.app/Contents/MacOS/app-iconic-mcp"
       }
     }
   }
   ```

   (Cursor zusätzlich `"type": "stdio"`). Eine Konfigurationsdatei mit **Kommentaren** oder einem Syntaxfehler ist kein
   reines JSON: AppIconic meldet dies und fasst die Datei nicht an – behebe den Fehler von Hand oder füge den Eintrag
   selbst ein. Die Pfade sind fest in der App hinterlegt; nichts aus dem Fenster kann eine andere Datei auswählen.

3. **Claude Code:** Die dort angezeigte Zeile in ein Terminal kopieren, zum Beispiel:

   ```bash
   # macOS
   claude mcp add app-iconic -- "/Applications/AppIconic.app/Contents/MacOS/app-iconic-mcp"
   # Linux (deb/rpm)
   claude mcp add app-iconic -- "/usr/bin/app-iconic-mcp"
   # Windows
   claude mcp add app-iconic -- "C:\Users\<du>\AppData\Local\AppIconic\app-iconic-mcp.exe"
   ```

   Die Einstellungen zeigen den genauen Pfad deiner Installation. Mit `claude mcp add --scope user …` steht der Server
   in jedem Projekt bereit. Andere MCP-Clients: Dieses Programm als lokalen (stdio-)Server starten.

4. **Verbindung testen** startet das Hilfsprogramm genauso wie eine KI-App, führt den MCP-Handshake (`initialize`,
   `tools/list`) aus und fragt die App nach ihren Dokumenten – mit einem Zeitlimit von 5 s je Schritt. Der Test meldet,
   ob das Hilfsprogramm fehlt, nicht antwortet oder funktioniert, die KI-Steuerung aber ausgeschaltet ist.

AppIconic muss laufen. In der Kopfzeile erscheint **KI**, solange ein Assistent verbunden ist. Ein Klick darauf öffnet
den _KI-Verlauf_ mit den letzten KI-Aufrufen dieses Fensters – Zeit, Werkzeug, Was (Aktions-ID, Command-Typ, Format –
niemals Inhalte), Ergebnis oder Fehlercode. Solange der Schritt eines Aufrufs der oberste im Undo-Verlauf ist, macht
**Widerrufen** genau diesen Aufruf rückgängig. Der Verlauf bleibt nur im Speicher (50 Aufrufe je Fenster); _KI-Verlauf
leeren_ leert ihn. _KI trennen_ (in diesem Popover und in den Einstellungen) trennt alle Verbindungen; das Badge bleibt
abgeblendet sichtbar, solange ein Verlauf vorliegt. Ruft ein Client an, während AppIconic geschlossen oder die
Einstellung aus ist, erhält er die klare Fehlermeldung `not_running: AppIconic is not running, or AI control is off …`.

„Fragen, bevor die KI an einem neuen Ort speichert oder exportiert“ (standardmäßig an) zeigt eine Rückfrage im Fenster,
bevor die KI eine Datei an einen anderen Ort als den eigenen Pfad des Dokuments schreibt. Für unbeaufsichtigte Skripte
kann die Option abgeschaltet werden.

## Beispiel-Aufgaben

> Erstelle ein neues Icon mit dunkelblauem Hintergrund und einer orangefarbenen Sonne mit radialem Verlauf in der Mitte,
> zeige mir eine Vorschau und exportiere es als PNG in 1024 und 64 px nach ~/Desktop/icon.

Der Assistent ruft dann `new_document`, `run_action icon.setFill`, `insert_svg` (oder `run_command` +
`run_action add.circle`), `render_preview` und `export_png` auf. Jeder dieser Schritte lässt sich mit ⌘Z / Strg+Z
rückgängig machen.

> Baue ~/Desktop/calculator.png als Icon nach – so, wie eine Designerin es zeichnen würde: abgerundete Rechtecke für das
> Gehäuse, das Display und die Tasten, die Beschriftungen als Text, den Hintergrund als Icon-Füllung.

Der Assistent zeigt das Bild mit `set_template` an, betrachtet es mit `get_template`, zeichnet es mit `insert_svg` /
`run_action` nach und vergleicht `render_preview` mit der Vorlage. Er kann die App das Bild auch zuerst nachzeichnen
lassen: `run_action trace.image {source: "template", preset: "shapes"}` (Prompt 087 – Rechtecke, Kreise und Verläufe
werden erkannt, ein Undo-Schritt; Presets `shapes`, `detail`, `flat`, `pixel`, `mono` sowie die Optionen des Dialogs,
z. B. `speckle`, `dropBackground`). Die Dateidialoge und die Zwischenablage von _Bild nachzeichnen_ und _Vorlage_ stehen
der KI nicht zur Verfügung.

## Werkzeuge

Dokumente entsprechen Fenstern; ihre `id` ist das Fenster-Label (`"main"`, `"doc-2"`). Ohne `id` arbeitet ein Werkzeug
auf dem zuletzt aktiven Fenster. Koordinaten sind Icon-Einheiten der 1024 × 1024-Leinwand.

| Werkzeug | Beschreibung |
| --- | --- |
| `list_documents`, `new_document`, `open_document(path)`, `activate_document(id)` | Fenster und Dokumente; `new_document` verwendet ein unberührtes Fenster wieder; `open_document` fragt ggf. nach |
| `save_document(id?, path?, format?)` | Eigene Datei oder ein neuer absoluter Pfad (`bundle` / `zip`, fragt ggf. nach) |
| `get_document(id?, icon_json?)` | Name, Pfad, Revision, Undo-Schritt, Auswahl, Assets, Gruppen/Ebenen, `icon.json` |
| `get_tree(id?, max_nodes?)` | Die Hierarchie mit Node-Referenzen `{asset, id}` (Standard 500 Zeilen, höchstens 5 000); vorderstes Element zuerst wie im Panel, `z` = Zeichenreihenfolge unter Geschwistern (0 = hinten) |
| `get_node(id?, node)` | Tag, Attribute, Text, Kinder und die Bounding-Box in Icon-Einheiten, vom Browser gemessen |
| `get_asset_svg(id?, asset, max_chars?, node_ids?)` | SVG-Quelltext (Standard 20 000 Zeichen, höchstens 200 000) |
| `get_selection(id?)`, `select(id?, nodes)` | Auswahl |
| `list_actions(id?)`, `run_action(id?, action, args?, expected_revision?)` | Die Aktionen der App mit ihren Argument-Schemas, z. B. `add.circle {cx, cy, r, fill}`, `icon.setFill {fill}`, `properties.set {name, value}`, `edit.undo` |
| `run_command(id?, command, expected_revision?)` | Ein Dokument-Command als JSON (`setAttributes`, `insertNode`, `setIconJsonValue`, `insertDefinition` …) |
| `find_symbols(id?, query?, set?, limit?)` | Symbole aus `lucide`, `tabler`, `phosphor` und den eigenen (`mine`) nach Name und Tags (Standard 40, höchstens 200; leere Suche = zuletzt benutzt) → `{set, id, name}` für `run_action add.symbol {set, id, size?, weight?, stroke?, x?, y?}` (084). Speichern der Auswahl (`symbols.save {name, tags?}`) und Umbenennen sind erlaubt; Löschen eigener Symbole sowie Ordner-Import/-Export sind gesperrt |
| `insert_svg(id?, markup, parent?, index?, expected_revision?)` | SVG-Markup wie _Hinzufügen › SVG-Ausschnitt_ – bereinigt, zentriert |
| `render_preview(id?, size?, appearance?, tint?, mask?)` | Das Icon als PNG-Bild (derselbe Renderer wie beim Export) |
| `set_template(id?, path?, opacity?, clear?)` | Zeigt ein Bild (PNG, JPEG, WebP; absoluter Pfad, fragt ggf. wie beim Öffnen nach) als **Vorlage** auf der Arbeitsfläche an: eingepasst in die 1024-Leinwand, halbtransparent über den Ebenen, nicht Teil des Dokuments oder Exports (087) |
| `get_template(id?, size?)` | Die Vorlage als PNG-Bild (16…1024, Standard 512) samt Lage auf der Arbeitsfläche – zum Vergleich mit `render_preview` (087) |
| `export_png(id?, dir, sizes?, appearances?, mask?, effects?, tint?, overwrite?)`, `export_svg(id?, dir, …)` | Exportiert in einen Ordner (fragt ggf. nach) |
| `export_package(id?, dir, format, platforms?, appearances?, mask?, effects?, overwrite?, monochrome?, background_groups?)` | `appiconset` (Xcode `AppIcon.appiconset`), `icns`, `ico` (078), `android` (Ordner `android/`: Adaptive Icon, Legacy, Play Store), `web` (Ordner `web/`: Favicons, Touch-Icon, PWA-Icons, Manifest, Snippet; 079) in einen Ordner (fragt ggf. nach) |

`expected_revision` (aus `get_document` oder der Antwort des letzten Schreibaufrufs) schützt davor, ein zwischenzeitlich
geändertes Dokument zu überschreiben: Der Aufruf schlägt dann mit `revision_conflict` und dem aktuellen Stand fehl.

## Sicherheit

- `app-iconic-mcp` ist ein kleines Hilfsprogramm neben der App. Es spricht MCP über stdio und leitet Aufrufe über
  **127.0.0.1** mit einem zufälligen 256-Bit-Schlüssel weiter, der bei jedem Start neu erzeugt wird; Port und Schlüssel
  liegen in `mcp.json` im Konfigurationsordner der App, lesbar nur für den eigenen Benutzer. Bei abgeschalteter Option
  gibt es weder einen Port noch diese Datei.
- Keine Shell und kein eigener Dateizugriff: Öffnen, Speichern und Exportieren laufen über dieselben geprüften Pfade wie
  die Dialoge (nur absolute Pfade). Die Datei-Commands der App akzeptieren nur Pfade aus vertrauten Quellen (Dialoge,
  Zuletzt benutzt, Betriebssystem, Drag & Drop – Prompt 033); ein von der KI in `open_document`, `save_document` oder
  `export_*` genannter Pfad wird erst nach Prüfung durch die Brücke zugelassen. Beenden, System-Zwischenablage,
  Fensterdialoge und das Ändern der KI-Steuerung selbst stehen der KI nicht offen.
- Alles, was die KI einfügt, wird wie jedes fremde SVG bereinigt (keine Skripte, Event-Handler oder externen
  Referenzen). Antworten sind begrenzt (Zeichen, Zeilen, 8 MiB je Antwort). Dokumentinhalte werden niemals protokolliert.

## Für Entwickler

- Code: Crate `ai-mcp` (`src-tauri/mcp`: stdio-Server, Brücke, Tool-Schemas mit dem Snapshot `tools.snapshot.json`,
  `probe` = Verbindungstest), `src-tauri/src/mcp.rs` (Router über die Fenster), `mcp_commands.rs` (Tauri),
  `mcp_setup_commands.rs` + `ai-core` `mcp_clients` (Einrichtung von Claude Desktop/Cursor), `src/app/features/mcp/`
  (Werkzeuge im Fenster, Verlauf, Einrichtung). Design: `prompts/done/018-mcp-server.design.md`,
  `prompts/done/086-ki-einrichtung-verlauf.design.md`.
- Entwicklung: `pnpm mcp:sidecar:dev` baut `src-tauri/target/debug/app-iconic-mcp` neben die Debug-App (auch die von
  `pnpm tauri dev` gestartete) – Einrichtung und Verbindungstest verwenden genau dieses Programm; fehlt es, weisen sie
  darauf hin. Releases: `node scripts/mcp-sidecar.mjs [<target triple>]` legt den Sidecar in `src-tauri/binaries/` ab,
  und `tauri build --config src-tauri/tauri.sidecar.conf.json` bündelt ihn (`bundle.externalBin`, Prompt 030).
- End-to-End: `node scripts/mcp-e2e.mjs <sidecar> <out-dir>` steuert ein laufendes AppIconic (KI-Steuerung ein) über den
  Sidecar; `--expect-off` prüft die Fehlermeldung im ausgeschalteten Zustand.
