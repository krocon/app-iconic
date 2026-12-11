# CLAUDE.md – AppIconic (Tauri)

> Leitfaden für Claude (und Menschen) zur Arbeit an **AppIconic**: einem Desktop-Editor für App-Icons im
> Apple-Format `.icon` (Icon Composer) – Gruppen und Ebenen aus SVG, Hintergrund-Fill, Schatten, Transluzenz,
> Export nach SVG und PNG – für macOS, Windows und Linux.
> Autor: Marc Kronberg · Repo: https://github.com/krocon/app-iconic · MIT
>
> Neuauflage der unfertigen SwiftUI/AppKit-App **AppIconic** (`~/WebstormProjects/AppIconic/AppIconic`, fachliche
> Vorlage, `docs/legacy-analysis.md`) als Tauri 2 + Angular 22 (zoneless, Signals) + Rust. Architektur wie
> **editlicious**, **comic-commander-tauri** und **files-and-folders-tauri** (gleicher Autor, MIT, öffentlich auf GitHub).

---

## 1. Stand

- Offene Fragen an Marc: `docs/open-questions.md`.
- Auftrag: `prompts/000-init.md` (ursprünglicher Prompt, überarbeitet); Regeln: `prompts/000-arbeitsweise.md`;
  Prompt-Liste und Status: `prompts/README.md`. Feature-Checkliste (Parität = Definition of Done): `docs/FEATURES.md`.
- Erledigte Prompts samt Design-Dokument liegen in `prompts/done/`; Kürzel wie „002 E4“ in Code und Doku verweisen
  auf Entscheidungen dort bzw. in `docs/architecture.md`.

## 2. Befehle (Root, pnpm 10 via `packageManager`, Node ≥ 22.22.3, Rust stable ≥ 1.93)

| Zweck                   | Befehl                                                                                                                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Install                 | `pnpm install`                                                                                                                                                                                          |
| App starten (Dev)       | `pnpm tauri dev` (Angular-Dev-Server auf **Port 1450** + Fenster)                                                                                                                                       |
| Nur Frontend im Browser | `pnpm start` (Fakes mit `camscanner.icon` im Speicher, Test-Hook `window.__appIconic`)                                                                                                                  |
| Frontend-Tests          | `pnpm test` (Vitest + jsdom über `ng test`), `pnpm test:watch`                                                                                                                                          |
| E2E (Browser)           | `pnpm e2e` (Playwright gegen den Dev-Server); einmalig `pnpm e2e:install`                                                                                                                               |
| Lint / Format           | `pnpm lint`, `pnpm format`, `pnpm format:check`                                                                                                                                                         |
| Frontend-Build          | `pnpm build`                                                                                                                                                                                            |
| KI-Sidecar              | `pnpm mcp:sidecar:dev` (Debug neben der Debug-App), Doku `docs/mcp.md`                                                                                                                                  |
| Rust                    | `pnpm rust:fmt`, `pnpm rust:lint` (clippy `-D warnings`), `pnpm rust:test` (ganzer Workspace inkl. `ai-core`)                                                                                           |
| Fixture-Module          | `pnpm fixtures` (neu erzeugen), `pnpm fixtures:check`, `pnpm scripts:test`; Symbol-Daten `pnpm symbols:data` / `symbols:check` (084)                                                                    |
| Alles prüfen            | `pnpm check` (+ `pnpm e2e`)                                                                                                                                                                             |
| Release                 | `pnpm version:set X.Y.Z`, `pnpm release:notes`, `pnpm notices` + `pnpm licenses:report` (nach Abhängigkeitsänderungen!); Pipeline testen: Workflow „Release“ Modus `dry-run` – Ablauf `docs/release.md` |
| Debug-App ohne Bundle   | `pnpm tauri build --debug --no-bundle` → `src-tauri/target/debug/app-iconic`                                                                                                                            |
| Icons neu erzeugen      | `pnpm tauri icon src-tauri/icons/source/app-icon.svg -o src-tauri/icons` (danach `android/`, `ios/` löschen; `public/icon.svg` = Quelle, `public/favicon.png` = `32x32.png`)                            |

## 3. Layout

```
src/                          Angular 22 (zoneless, Signals, OnPush, Standalone)
  styles.css                  Design-Tokens light/dark (einzige Stelle für Farben/Größen), Canvas-Tokens --ai-*
  app/app.ts, app.config.ts   Root (Toolbar, Seitenleisten, Canvas, Dialog) + Fassaden-Bindung
  app/core/backend/call.ts    einzige Stelle mit invoke() (+ isTauri-Prüfung, Fehler → FsError)
  app/core/errors/            FsError, toFsError, describeFsError (Codes = Rust ai-core error.rs)
  app/core/about/             AppInfo, AboutApi
  app/core/icon-file/         IconFileApi (open/save/new/close .icon, read SVG/Bild, Dialoge), DTOs, findAsset (002, 008)
  app/core/window/            WindowApi (Titel, Fenster, Schließen-Frage, 003)
  app/core/recent/            RecentFilesApi („Open Recent“, 003)
  app/core/symbols/           SymbolLibraryApi (eigene Symbole, Zuletzt benutzt, Ordner), DTOs (084)
  app/core/recovery/          RecoveryApi (write/list/open/discard der Wiederherstellungs-Schnappschüsse), DTOs (083)
  app/core/trace/             TraceApi (trace_image: Bild → SVG), DTOs TraceOptions/TraceResult + Grenzen (087)
  app/core/actions/           Aktionskatalog (+ action-catalog.de.ts: deutsche Namen, 015; Teile je Bereich in
                              catalog/ + action-def: Typen/Helfer, 033), Keymaps
                              (base/mac/other.json), ActionService (run(id, args?)),
                              KeyboardDispatcher (einziger keydown-Listener), shortcut, action-args (005),
                              add-action-args (Schema der Add-Argumente, 008), export-action-args (012),
                              tool-action-args (Freehand/Text to Path/Symbol, 013), clip-action-args (014),
                              sketch-action-args (019); keymap-edit (rein: Kürzel je Aktion ändern, Konflikte,
                              Abweichungen → Patch) + reserved-shortcuts (System-Kürzel je OS mit Quelle, 085)
  app/core/menu/              MenuApi (natives Menü, menu-action), KeymapApi (keymap.json laden/speichern,
                              keymap-changed, 085), MenuSpec (005)
  app/core/clipboard/         ClipboardApi (Text der System-Zwischenablage über navigator.clipboard, 006; Bild:
                              readImage über Rust/arboard, imageFromBlob, 071)
  app/core/drop/              DropApi (`file-drop`: Dateien aus Finder/Explorer, 071), DTOs
  app/core/export/            ExportApi (Ordner-Dialog, export_svg, export_png mit Channel, cancel), DTOs (012);
                              exportPackage, copyPng, PackageKind (078); copyScenePng, saveScenePng (081)
  app/core/fonts/             FontApi (list_fonts, text_to_path), DTOs + Grenzen (013)
  app/core/i18n/              translatable() (tiefer Proxy), phrasebook(), Sprach-Signal, systemLanguage,
                              catalogs.spec (Vollständigkeit aller Kataloge + Aktionsnamen, 015)
  app/core/mcp/               McpApi (mcp_info/ready/reply/disconnect, Ereignisse mcp-call/mcp-status), DTOs (018);
                              clients/preview/install/uninstall/test (KI-Apps einrichten, Verbindungstest, 086)
  app/core/settings/          SettingsApi (load/save(patch)/reset, settings-changed, Fenster-Theme), DTOs,
                              settings-rules (TS-Spiegel von Rust merge/sanitize, SETTING_KEYS), theme (015)
  app/backend-providers.ts    Bindung der Fassaden; Dev-Build: backend-providers.dev.ts (Fakes im Browser, 003 E14)
  app/features/document/      IconDocument, DocumentStore (runCommand), UndoService (undo/), Commands (commands/:
                              serialisierbar, command-json.ts + registry.ts commandFromJson, 005; tree-commands:
                              ReorderNode/GroupNodes/Ungroup, 006; set-attributes: Ergebnis einer Geste, 007),
                              model/ (icon-json, unique-names, selection, reorder-rules, specializations 010),
                              svg/ (node-ids, sanitize-svg, resolve-styles, svg-references, style-props,
                              svg-format 011) (003–011); commands/replace-node (011); commands/replace-color (074); model/clip-model +
                              clip-units, commands/clip-commands (014); settled (settledComputed: Wert ruht
                              während einer Geste, 033)
  app/features/files/         FilesService (Neu/Öffnen/Import/Speichern/Schließen/Fenster/Quit), Recent,
                              file-actions (Aktionen der Datei-Funktionen), Texte (003, 005); file-drop (rein:
                              Typ-Weiche), FileDropService + DropHint (abgelegte Dateien, 071); file-questions
                              (Fragen: Änderungen sichern?, Format, Hinweis – 083)
  app/features/menus/         Menümodell (rein), MenuService (nativ/HTML), MenuBar (Windows/Linux), Befehlspalette,
                              Kürzel-Dialog, app-actions (005); context-menu-model (Kontextmenüs Baum + Canvas, 070);
                              Kürzel-Editor (085): KeymapEditor (sofort anwenden, speichern), shortcuts-model (rein:
                              Zeilen, Filter), ShortcutRow (Aufnahme, Konflikt), keymap-actions (`keymap.*`)
  app/features/hierarchy/     Ebenenbaum (006): hierarchy-model (Baum rein aus dem Dokument, vorderste oben +
                              domPosition, 063), HierarchyTree (APG
                              Tree, virtualisiert), tree-navigation/-selection/-drag, context-menu, swatch,
                              node-label, tree-icons; EditService + edit-actions (Cut/Copy/Paste/Duplicate/
                              Delete/Sichtbarkeit/Arrange/Align), edit-/arrange-operations, paste, align, visibility,
                              follow-up (Folge-Auswahl), edit-items (rein: Select All, Drop-Ziel, 033);
                              rename (rein: id + Verweise) + RenameService, tree-filter
                              (rein), TreeToolbar (Filter, Schnellaktionen), TreeRename (inline, 072)
  app/features/commands/      „Add“ (008): CommandSidebar (Liste + Suche; Abschnitte und Modify-Menü aus
                              add-layout, 068), AddService, add-actions, insert-target
                              (Einfügeort, rein), insert-center (Zentrum über inverse CTM), element-defaults
                              (Legacy-Defaults, rein), add-args, icon-group, svg-snippet (+ Dialog), image-size
  app/features/properties/    Properties-Panel (009): property-spec (rein: Specs je Node-Typ), property-values (lesen:
                              style/Attribut/berechnet/Default), property-edit (setAttributes/setText, PropertySession
                              = Geste je Feld, Reset), panel-model, mixed, constrain, transform-list (rein: Text) +
                              transform-matrix (Matrix über transform.baseVal, 033) +
                              transform-editor/-step-row, PropertiesService + properties-actions (properties.*)
                              BoxSection + BoxService + box-actions (Kopf Position & Größe, `properties.box`, 062);
                              row-pairs (rein: X/Y, W/H … nebeneinander, 073)
  app/features/inspector/     Icon-Inspector (010) im Properties-Panel: icon-fields (rein: Feld-Specs je Root/Gruppe/
                              Layer), fill-model, icon-color-text, platforms, icon-json-text (rein), inspector-edit
                              (Felder → SetIconJsonValue, Umbenennen), IconInspectorService + icon-actions (icon.*),
                              Komponenten icon-inspector, inspector-section/-row, variant-tools, fill-editor,
                              icon-color-field, json-preview
  app/features/svg-source/    „Edit SVG…“ + „Optimize Path…“ (011): SvgSourceService (Ziel, Apply, Auswahl,
                              Optimizer-Command), svg-source-check (rein: DOMParser-Fehlerposition), selection-map
                              (rein), SvgSourceDialog (+ code-editor: CodeMirror 6, nur lazy), OptimizePathDialog,
                              svg-source-actions (edit.editSvg, path.optimize), Texte
  app/features/export/        Export (012): export-svg (Export-SVG aus stackOf/fillPreview, ID-Präfixe), export-options
                              (rein: Wahl, Argumente der KI, Dateiname), ExportService (Wahl der Sitzung, Fortschritt,
                              Abbruch, Hinweise, Erneut exportieren, Als PNG kopieren), ExportDialog (+ .css),
                              export-actions (file.exportSvg/Png/AppIconSet/Icns/Ico/Again, file.copyPng), Texte;
                              export-packages (rein: Paket-Art, Quellen je Id, Dateinamen-Spiegel des Rust-Plans, 078);
                              079: export-android-web (rein: Ebenen je Gruppe, Plattformwerte, Dateinamen, Manifest/
                              Snippet), favicon-svg (Light + Dark mit prefers-color-scheme), ExportPackageFields
                              (Dialog: Android-Ebenen, Texte kopieren)
  app/features/tools/         Werkzeuge (013): FreehandStore (Werkzeug-Modus, Abtastung, Esc), FreehandService
                              (Einfügen, `points` der KI), freehand-overlay (Vorschau in Viewport-Pixeln),
                              text-path (rein: Schrift auflösen, zentrieren),
                              TextPathService + TextPathDialog, tools-actions, Texte
  app/features/symbols/       Symbole (013): symbol-provider (Plugin-Schnittstelle), symbol-providers (Registry),
                              lucide-provider (Daten lazy aus lucide-static), symbol-search, symbol-grid (rein),
                              SymbolService (placeSymbol, Einfügen, find), SymbolPickerDialog; 084: node-set-provider
                              (Tabler/Phosphor aus data/*.json, generiert von scripts/symbol-data.mjs),
                              my-symbols-provider + symbol-flatten (eigene Symbole → Pfade), symbol-capture (Auswahl →
                              SVG), SymbolLibraryService (Speichern/Umbenennen/Löschen/Ordner, Zuletzt benutzt),
                              symbol-picker-model (rein: Sätze, Alle, Zuletzt), SymbolTile, MySymbolsBar,
                              SaveSymbolDialog, symbol-actions (`symbols.*`)
  app/features/shell/         SidePanel, LayoutStore (Seitenleisten ⌘1/⌘2/⌘3, Breiten), Splitter (APG Window
                              Splitter) + panel-width (rein), Texte der Fensterhülle (015); key-contexts (wo die
                              Tastatur ist, aus app.ts, 082); shell-actions (Aktionen der Fensterhülle, aus app.ts, 085)
  app/features/settings/      Einstellungen (015): SettingsStore (sofort anwenden, gebündelt speichern, andere
                              Fenster), SettingsSync (Stores ↔ Einstellungen, Theme, Sprache, Undo-Log),
                              SettingsDialog (⌘,, Tabs) + settings-view, settings-actions (app.settings,
                              settings.set/reset), Texte
  app/features/mcp/           KI-Steuerung (018): McpStore (mcp-call → ausführen → mcp_reply, Status, mcp.disconnect),
                              McpTools (Tools im Fenster: Revision, Undo-Gruppe, Rückfrage), mcp-read (rein: Dokument,
                              Baum, Node + BBox, Asset-SVG), mcp-policy (Sperrliste), Texte; 086: mcp-history (rein:
                              Verlauf, Undo nur oben), McpBadge + McpHistoryPopover (`aiHistory`), McpSetup +
                              McpSetupStore (Claude Desktop/Cursor einrichten, Diff, Test), line-diff (rein)
  app/features/color/         Farb-Workflow (074): document-colors (rein: sammeln, replaceColorCommand), ColorLibrary
                              (Swatches: Dokument/Zuletzt/Palette), Eyedropper (Werkzeug ⇧I, resvg-Pixel), color-actions
                              (`color.*`), ColorsSection (Dokumentfarben im Panel), Texte
  app/features/effects/       Effekte und Masken (076): effect-model + mask-model (rein: Filter aus `data-effects`,
                              Masken erstellen/lösen), EffectsService (Geste), EffectsSection (Panel), effects-actions
                              (`effect.*`, `mask.*`), Texte
  app/features/text/          Live-Typografie (075): text-lines (rein: Zeilen, tspans, textSetCommand), TextEdit +
                              TextEditOverlay (Bearbeiten auf der Zeichenfläche), TextTool (⇧T), text-to-path (rein) +
                              TextToPathService (`text.toPath`), text-actions (`text.*`), Texte
  app/features/image-layer/   Bild als Ebene (080): image-layer (rein: Plan Import/Ersetzen, Asset-Namen), ImageLayerService
                              (Dialog, PNG/JPEG/WebP/SVG), RasterConverter (JPEG/WebP → PNG im Browser),
                              image-layer-actions (`file.importImageLayer`, `file.replaceLayerImage`), Texte
  app/features/trace/         Bild nachzeichnen (087): trace-presets (rein: Stile, Optionen, Argumente der KI), trace-plan
                              (rein: Quelle, Maßstab, neue Ebene mit `position`), TraceService (Quellen Ebene/Vorlage/
                              Zwischenablage/Datei, Vorschau, Einfügen, `run` ohne Dialog), TraceDialog, trace-actions
                              (`trace.image`, `trace.clipboard`), Texte
  app/features/template/      Vorlage der Zeichenfläche (087): template (rein: Einpassen, Deckkraft), TemplateStore
                              (Ansichtszustand je Fenster), TemplateService (Datei/Zwischenablage/Ebene/Pfad der KI,
                              Bild für `get_template`), TemplateOverlay (über den Ebenen, im Artboard), template-actions
                              (`template.*`), Texte
  app/features/layer-transform/  Layer auf dem Canvas (080): layer-position (rein: `position` lesen/schreiben,
                              Matrix, verschieben, um die Mitte skalieren), layer-frame (rein: Platzierung G·L,
                              positionCommand je Erscheinungsbild), LayerTransformService (Rahmen messen, Drag-Ops),
                              LayerHandlesOverlay (Rahmen + Eckgriffe)
  app/features/mockups/       Im Kontext (081): mockup-scenes (rein: Szenen, Größen mit Quelle, Layouts), mockup-svg
                              (rein: Szene als SVG aus eigener Grafik + Icon als Data-URL), MockupsService (gedrosselt,
                              Erscheinungsbild je Szene, PNG kopieren/sichern, Hintergrundbild), MockupsDialog (Popover),
                              mockups-actions (`view.mockups`, `mockups.*`), Texte; mockup-assets.spec (keine fremden Assets)
  app/features/start/         Startbildschirm (082): start-mode (rein: Datei/Aktion/Einstellung), start-templates +
                              template-art (rein: Vorlagen als IconDocumentDto, Keylines aus 056), StartService
                              (sichtbar bis zum Dokumentwechsel, Vorlage/Recent/Leer/Öffnen), StartScreen (APG-Grids),
                              ThumbnailService (Vorschaubild nach Öffnen/Speichern, Mockup-Nachbarn), start-actions
                              (`file.newFromTemplate`, `file.startScreen`), Texte
  app/features/recovery/      Wiederherstellung (083): RecoveryService (Schnappschuss je Fenster nach `recovery.interval`,
                              Aufräumen, Angebot beim Start, Wiederherstellen/Verwerfen), RecoveryDialog (`recovery`),
                              recovery-actions (`file.recover`), Texte
  app/features/about/         About-Dialog + Texte
  app/features/canvas/        CanvasView (Toolbar, Lineale, Zeichenfläche, Statuszeile) + canvas-measure (Auswahl
                              messen je Änderung, Viewport, 033), CanvasViewStore (Zoom/Pan/
                              Optionen je Fenster), LayerStack (lebende Assets je Shadow Root), fill-preview,
                              icon-color, asset-placement (004), effects (Vorschau-Annäherung, 010);
                              layer-fill (Layer-Fill: Filter/Verlauf, 077), tinted (Luminanz × Tönung, 077),
                              glass (Glas-Annäherung, 077), raster-size (natürliche Größe der PNGs, Cache, 080),
                              canvas-actions, View-Options-Menü (005); CanvasTools (ein Werkzeug zur Zeit, Modi
                              wie Freehand) + selection-tools (`tool.select` V / `tool.direct` A, 061);
                              ContextBar + ToolContexts (Kontextleiste je Werkzeug, Provider in
                              tools/tool-context-providers, 067); CanvasContextMenu (Rechtsklick, `canvas.menu`, 070);
                              Auswahl/Handles (007): CanvasEditStore (Kontext, Punkt, Rahmen, Snap), canvas-pointer
                              (Klick/Rahmen/Ziehen), canvas-gesture (Geste je Ziehen), hit-test, selection-measure
                              (Rahmen + Handle-Sets über CTM), selection-overlay, magic-points (nodeIndex, 033), edit-ops (rein),
                              canvas-edit-actions (Esc, Punkt löschen, Pfeiltasten, moveBy); handles/ (rein:
                              node-geometry, node-handles, handle-edit, handle-types)
                              grid-hint-overlay (Rasterpunkte um den Zeiger bei Snap to Grid); path-preview
                              (PathPreview + Overlay: Kurven einer Vorschau, 073)
  app/features/sketch/        Zeichenwerkzeuge wie Fusion (019): SketchStore (Werkzeug, Schritte, feste Maße, Bezüge),
                              SketchService (Einfügen, `points`/`values` der KI), sketch-interaction (Zeiger + Snap),
                              sketch-targets (Kanten/Kreise/Linienenden aus dem DOM), sketch-elements (Form → SVG im
                              Raum des Elternelements), SketchOverlay (Vorschau + Maßfelder), sketch-preview (rein),
                              sketch-actions (`sketch.*`), StyleMemory + draw-style (Stil je Formtyp), Texte
  app/features/constraints/   Abhängigkeiten + treibende Maße (059): constraint-storage (metadata + data-cid),
                              ConstraintService (Solver-Aufrufe als Commands), ConstraintTool (K), constraint-targets,
                              ConstraintOverlay + constraint-view (Symbole, Maße), constraint-actions, Texte
                              ConstraintFollower + constraint-housekeeping (Follower: Aufräumen, Nachlösen, 065),
                              ConstraintSection (Properties)
  app/features/live-fill/     Flächen füllen, live (060): LiveFillService (Follower des UndoService), LiveFillTool (F),
                              LiveFillOverlay, live-fill-model (data-live-fill, Merkpunkte), live-fill-actions, Texte
                              LiveFillSection (Properties, `stale`, 066)
  app/features/gradient/      Verlaufseditor (032): gradient-model (rein), GradientService, GradientSection (Panel),
                              GradientOverlay + gradient-handles (Griffe), gradient-actions (`gradient.*`), Texte
  app/features/clip/          Clip Paths (014): ClipEditStore (Bearbeitungsmodus), ClipEditLayer (Formen in der
                              Host-<svg>), ClipService + clip-actions (clip.*), clip-panel-model (rein),
                              ClipPathSection (Properties), clip-references (Copy/Duplicate/Delete), Texte
  app/shared/geometry/        Geometrie: icon-guides, view-transform, zoom-steps, ruler-ticks, squircle, align (rein);
                              dom-geometry (clientToDocument, nodeToDocument über Screen-CTMs, 004); 007 (rein):
                              matrix, snapping, bounds-guard, box-math, box-selection, transform-text,
                              path-data (Tokenizer für `d`), path-edit; 011 (rein): path-write (runden, Form
                              behalten / kürzeste Form), path-optimize (RDP mit Eckenschutz); 013 (rein): freehand
                              (RDP + Catmull-Rom), shape-path (Grundformen → `d`), path-translate; box-frame (062:
                              Rahmen + Matrix der Box-Felder); 014:
                              clip-geometry (Clip-Raum → Dokument über den Owner, Treffer durch Clips)
                              grid-hint (rein: Rasterpunkte um den Zeiger); constraints/ (059, rein: solver,
                              sketch-model, constraints); sketch/ (019, rein): sketch-shapes,
                              sketch-tools (Schritte, Maße), apollonius (Tangentenkreise), svg-arc (Bogen-Mittelpunkt)
  app/shared/controls/        Generische Editoren (009): DraftField (Basis: live/commit/cancel), NumberField (Stepped
                              Slider), ColorField + color-value (rein), SelectField, TextField, ToggleField, step-value,
                              SegmentedField (Icon-Umschalter, 073), FontField (075); ColorPicker (Farb-Popover) + ColorButton,
                              ColorSwatches (abstrakt, 074)
  app/shared/color/           color-spaces (rein: HSL/HSB/OKLCH, Formate, writeLike, 074)
  app/shared/dialog/          Modal (Fokusfalle, Esc; als Popover ohne Backdrop, 073), DialogService (aus
                              files-and-folders; popover/anchor), popover-position (rein)
  app/shared/ask/             AskService + AskDialog (Fragen als Promise, aus editlicious)
  testing/                    Fakes – nie im Produktivcode importieren (Fake*Api, providers.ts, documents.ts,
                              command-cases.ts, tree-documents.ts, fake-clipboard-api.ts, fake-export-api.ts,
                              fake-font-api.ts (Kästchen-Schrift, gleiche Fehlercodes), fake-trace-api.ts (Rechteck +
                              Kreis über dem Bild, `fakePng`, 087), fake-drop-api.ts, fake-settings-api.ts
                              (Regeln wie Rust, im Browser-Modus in localStorage), fake-recovery-api.ts (Regeln wie
                              Rust, im Browser-Modus in localStorage: Reload = Absturz), fake-symbol-library-api.ts (084),
                              browser-hook.ts = `window.__appIconic` für Playwright)
  testing/fixtures/           generiert aus testdata/ (camscanner.icon, all-fields.icon, svg/, unique-names.json;
                              `pnpm fixtures`)
e2e/                          Playwright-Tests gegen den Dev-Server (hardening: großes/tiefes SVG, a11y: Tab-Weg,
                              Fokus, Dialoge – 031; composited-shadow: Schatten pixelgleich – 033; export-packages – 078;
                              export-android-web: Favicon hell/dunkel, sichere Zone – 079; png-layer – 080;
                              mockups: Szenen folgen dem Dokument, Dark-Szene – 081; start-screen – 082; recovery – 083;
                              symbol-library – 084; trace: Vorlage deckungsgleich, Dialog → Ebene – 087;
                              shortcut-editor – 085; mcp-history: Verlauf, Einrichten – 086)
public/                       icon.svg (App-Icon), favicon.png
src-tauri/                    Rust (Tauri 2), Crate `app-iconic`, Lib `ai_lib`
  src/lib.rs                  Modulübersicht, Builder (dialog, window-state), Commands
  src/commands.rs             dünne Command-Schicht für Dateien/Recent, Pfadprüfung `allowed`/`grant` (033), Test
                              command_rules; window_commands.rs (Fenster, Titel, Startpfade), menu_commands.rs
                              (Menü, Keymap laden/speichern 085, Quit) – geteilt in 033
  src/sessions.rs             IconSessions: zuletzt geöffnete/gespeicherte .icon je Pfad (002 E5)
  src/windows.rs              DocWindows: Labels doc-<n>, Startpfade/-aktionen, Pfad je Fenster, Schließen-Übernahme
                              (003), QuitQueue (005)
  src/app_menu.rs             natives macOS-Menü: Spec je Fenster, fokussiertes zeigt seins, Klicks routen (005)
  src/export_commands.rs      Export-Commands (pick_export_dir, export_svg, export_png, export_package 078, cancel_export,
                              save_scene_png 081),
                              ExportJobs (012)
  src/font_commands.rs        list_fonts, text_to_path, Vorladen der Schriften beim Start (013)
  src/settings_commands.rs    load_settings, save_settings(patch), reset_settings, set_window_theme; SettingsState,
                              Ereignis settings-changed an alle Fenster (015)
  src/mcp.rs                  KI-Router (018, rein über WindowHost): Zielfenster, Calls, Pfade der KI erlauben (033);
                              mcp_args.rs: Argumente prüfen/begrenzen, Timeouts, file_paths (033)
  src/mcp_commands.rs         Brücke an/aus nach settings.mcp, TauriHost (mcp-call → mcp_reply), mcp_* Commands (018)
  src/mcp_setup_commands.rs   mcp_clients, mcp_setup_preview, mcp_install, mcp_uninstall, mcp_test (086)
  src/open_files.rs           `.icon` aus argv, Zweitstart (single-instance) und Finder (`RunEvent::Opened`) → Fenster (030)
  src/reveal.rs               „Im Ordner zeigen“ nur für exportierte Dateien (030)
  src/thumbnail_commands.rs   save_thumbnail, recent_entries (Startbildschirm, 082)
  src/recovery_commands.rs    write_recovery, list_recovery, open_recovery, discard_recovery; RecoveryState (Instanz,
                              Angebot einmal je Prozess), release beim regulären Beenden (083)
  src/symbol_commands.rs      list/save/update/delete_symbol, record_symbol_use, import/export_symbols; SymbolLock (084)
  src/trace_commands.rs       trace_image (Bild nachzeichnen, 087)
  src/drop_files.rs           DragDrop → `file-drop` ans Fenster, Drop-Pfade in UserPaths, `read_clipboard_image` (071),
                              `copy_png` (078), `copy_scene_png` (081)
  Info.plist, entitlements.plist  macOS: `.icon` als Package-Dokument (Alternate), Hardened-Runtime-Rechte (030)
  tauri.linux.conf.json, tauri.windows.conf.json, linux/  Dateizuordnung je OS, Mime-XML + postinst/postrm (030)
  src/about.rs, model.rs      AppInfo, DTOs (serde camelCase)
  core/                       Crate `ai-core` (Workspace-Mitglied): Engine ohne Tauri
    src/error.rs              FsError { code, message, path }
    src/fs_atomic.rs, config_file.rs  atomar schreiben / Konfig laden (aus files-and-folders)
    src/icon/                 .icon: model (Sicht), json_format, names, bundle, zip_io, save (+ PNG-Data-URLs, 080),
                              svg_file (002),
                              image_file (Bild als Data-URL, Magic Bytes, Größe aus dem Kopf, 008)
    src/recent.rs             recent.json (zuletzt benutzt, max. 10, 003)
    src/symbols/              eigene Symbol-Bibliothek (084): mod (list/save/update/delete, Ordner-Import/-Export),
                              clean (Whitelist-Bereinigung mit roxmltree, Grenzen), recent (recent.json)
    src/thumbnails.rs         Vorschaubilder der Recent-Einträge (256 px PNG, FNV-Name, atomar, prune, Data-URL, 082)
    src/recovery/             Wiederherstellungs-Schnappschüsse (083): write (Temp + Tausch, meta.json zuletzt), list,
                              read, adopt, discard, prune; instance (Sperrdatei je Prozess, `try_lock`, Ids)
    src/clipboard_image.rs    Bild der Zwischenablage prüfen + als PNG-Data-URL (071), copy_svg (078); src/user_paths.rs: vertraute
                              Pfade (033: Dialoge, Recent, System, Drop, KI; allow_tree für interne Ordner; checked →
                              not_allowed), Art einer abgelegten Datei
    src/menu_spec.rs          MenuSpec prüfen, Accelerators, Menü ohne Fenster (005)
    src/keymap_file.rs        keymap.json laden (005), Patch atomar schreiben, Unbekanntes bleibt (085)
    src/mcp_clients.rs        Konfig von Claude Desktop/Cursor: Pfade je OS (feste Liste), zusammenführen/entfernen,
                              Sicherung, atomar (086)
    src/settings.rs           settings.json: je Feld nachsichtig (merge), sanitize, migrate, apply_patch (015);
                              settings/model.rs: Typen + Standardwerte (033)
    src/export/               Export (012): png (resvg, sichere usvg-Optionen), files (Namen, Überschreiben, atomar,
                              Fortschritt, Abbruch); `export::fonts` = Re-Export von `fonts::system`; 078: package
                              (PackageKind → PackagePlan, ein Writer: Ordner tauschen, Fortschritt, Abbruch, RGB ohne
                              Alpha), appiconset (Contents.json im Xcode-Stil), containers (.icns/.ico schreiben/lesen);
                              079: android (Adaptive Icon, Legacy, Play), web (Favicons, PWA, Manifest), package_render
                              (Renderer der Pakete); 081: scene (Mockup-Szene als PNG im eigenen Seitenverhältnis)
    src/trace/                Bild nachzeichnen (087): raster (PNG lesen/schreiben, Flächenmittel), regions (Farbregionen
                              gestapelt wie vtracer, Schwarzweiß, Verlaufsbänder verschmelzen), gradient (Ausgleichsebene,
                              linearGradient), outline (Umrisse, Pfaddaten), shapes (Rechteck/Ellipse erkennen, Kanten
                              unter einem Pixel, Angleichen), tests (mit resvg zurückgerendert)
    src/fonts/                Schriften (012, 013): system (fontdb einmal je Prozess, generische Familien), FontCatalog
                              (Familien/Stile/Ids), outline (Text → Pfad: harfrust-Shaping, skrifa-Umrisse, BBox)
  mcp/                        Crate `ai-mcp` + Binary `app-iconic-mcp` (018, aus editlicious ed-mcp): server (MCP über
                              stdio), tools (Schemas, Schnappschuss tools.snapshot.json), bridge, client, host;
                              probe (Verbindungstest: Handshake + list_documents, 086; Test gegen das echte Binary)
  tauri.sidecar.conf.json     bundle.externalBin für das Sidecar (nur Release, 030)
  icons/source/app-icon.svg   Quelle des App-Icons
testdata/fixtures/            SVGs und camscanner.icon aus der Vorlage (unverändert); all-fields.icon (010: alle
                              belegten Felder + unbekannte)
testdata/fonts/               Caladea-Regular.ttf + OFL.txt (Testschrift für Rust-Tests, nicht im Bundle, 013)
testdata/unique-names.json    Tabelle der eindeutigen Asset-/Layer-Namen (Rust `names.rs` und TS `unique-names.ts`)
testdata/settings-cases.json  Standardwerte + Fälle von settings.json (Rust `settings.rs` und TS `settings-rules`, 015)
testdata/export/              Referenz-Contents.json eines Xcode-Icon-Satzes (Rust appiconset, TS packageFiles, 078);
                              android/ic_launcher.xml, web/manifest.webmanifest + snippet.html (Rust und TS, 079)
scripts/                      version.mjs, release-notes.mjs, notices.mjs, licenses.mjs, collect-packages.mjs (030, aus
                              editlicious, je mit Test); fixtures.mjs (TS-Fixture-Module erzeugen/prüfen) + node:test, keymaps.test.mjs,
                              theme-contrast.test.mjs (Tokens light/dark, Kontraste, 015); mcp-sidecar.mjs (+ Test,
                              Sidecar bauen), mcp-e2e.mjs (Sidecar gegen die laufende App, 018); big-svg.mjs
                              (+ Test, großes SVG für die Leistungsmessung, 031)
docs/                         architecture.md (Entscheidungen, Commands, Abhängigkeiten), legacy-analysis.md, legacy/,
                              release.md (Release, Pakete, Signierung, Dateizuordnung), licenses.md (Lizenzbericht),
                              FEATURES.md (Checkliste), parity.md (Paritätsmatrix gegen Vorlage + Checkliste, 031),
                              mcp.md (KI-Steuerung: Einrichtung, Tools, Sicherheit), screenshots/ (README)
prompts/                      Feature-Prompts (Index README.md), done/
THIRD-PARTY-NOTICES.txt       Lizenzen aller ausgelieferten Teile (`pnpm notices`, im Paket und im About-Dialog)
```

## 4. Architekturregeln (verbindlich)

- **Der Browser ist die Grafik-Engine** (001 E3): Das Dokument ist SVG-DOM. Rendern, Parsen (`DOMParser`), Geometrie
  (`getBBox`, `getCTM`, `getScreenCTM`, `DOMMatrix`) übernimmt der Browser. **Kein eigener XML-/SVG-/CSS-Parser,
  kein eigener Renderer, keine eigene Transform-Kette.** Rust: Dateisystem, Bundle/ZIP, `icon.json`, PNG-Export,
  Schriften.
- **Single Source of Truth**: Dokument = `icon.json`-Modell + je Asset ein SVG-Dokument. Mutationen nur über
  benannte Commands im `DocumentStore` (Undo/Redo, Gesten-Coalescing). Das Canvas rendert daraus.
- **Kein God-Object**: Services mit klarer Verantwortung, max. ~400 Zeilen je Datei (die Vorlage hatte ein
  `AppModel` mit 3 200 Zeilen).
- **Stabile Node-IDs**: jede Node trägt intern `data-ai-id`; beim Speichern/Export wird es entfernt.
- **Verlustfreier Roundtrip**: unbekannte Felder in `icon.json` und unbekannte SVG-Attribute/-Elemente bleiben
  erhalten. Beim `.icon`-Format konservativ sein – nachfragen statt raten.
- **Frontend ruft das Backend nur über typisierte Fassaden** (`AboutApi`, `IconFileApi` …, in `app/core/`);
  `invoke()` steht nur in `core/backend/call.ts`. Tests und der Browser-Modus ersetzen die Fassade.
- **DTO-Vertrag**: Rust `model.rs` ↔ TS `*.models.ts` von Hand synchron; jede Änderung auf beiden Seiten + Test.
  Fehler immer als `FsError { code: snake_case, message, path }`; neue Codes in `error.rs`, `fs-error.ts` und
  `describeFsError()`. Im UI nie Rusts `message` zeigen.
- **Pfade sind opake Strings** aus dem Backend; kein Split/Join mit `/` oder `\` im Frontend.
- **Zustand**: Signals; Stores je Dokument/Ansicht ohne `providedIn: 'root'`; Globales in Root-Services. `OnPush`
  überall, kein zone.js. Veraltete Antworten verwerfen (Revision/Sequenz).
- **Commands nie synchron**: `async fn` + `spawn_blocking` (`command_rules`-Test). Logik in `ai-core` ohne Tauri,
  Command-Schicht dünn.
- **Speichern ist heilig**: atomar (Temp + rename; bei Bundles: neues Bundle daneben, dann tauschen), nie halb
  geschriebene Dateien.
- **Fremde Dateien sind feindlich**: SVG/ZIP mit Grenzen lesen (Größe, Einträge, Zip-Slip); SVG-Markup vor dem
  Einfügen in die WebView von Skripten/Event-Handlern/externen Referenzen befreien.
- **Sicherheit** (001 E4): keine Tauri-Plugins mit Dateisystem-, Shell-, Store- oder Clipboard-Rechten für die
  WebView; Dialoge nur über die Rust-API; CSP strikt (`style-src 'unsafe-inline'` wegen Angulars Laufzeit-Styles).
- **KI-fähig** (Marc, 26.10.2026; Prompt 018): jeder Dokument-Command ist serialisierbar (`{ type, …args }`, reines
  JSON mit NodeRefs, Registry `type → Factory`, `runCommand(json)`), jede Funktion eine Aktion mit Id und
  serialisierbaren Argumenten. Keine Logik, die nur über Maus/DOM-Ereignisse erreichbar ist.
- **Tastatur nur über Aktionen** (ab 005): jede Funktion ist eine Aktion im Aktionskatalog, Kürzel in Keymaps je OS,
  ein einziger globaler `keydown`-Listener (`KeyboardDispatcher`).
- **Neue Abhängigkeiten** (npm oder crates) nur mit kurzer Begründung in `docs/architecture.md`. Keine
  UI-Frameworks; Styling mit CSS (natives Nesting) + Tokens aus `src/styles.css` – kein SCSS.
- **Texte** nur aus Katalogen (`*-texts.ts` mit `translatable()`, Englisch = Quelle, Deutsch daneben; neue Aktionen
  bekommen einen Namen in `action-catalog.de.ts` – `catalogs.spec.ts` prüft beides).
- **Barrierefreiheit**: sichtbarer Fokus, alles per Tastatur, Dialoge mit `role="dialog"`/`aria-modal` und
  Fokusfalle, Kontraste in light und dark.

## 5. Tests & Verifikation

- **Rust**: Unit-Tests neben dem Code (`#[cfg(test)]`), Dateisystem mit `tempfile`; Fixtures unter
  `testdata/fixtures/` (aus der Vorlage `AppIconic/docs/`), Roundtrip-Tests für jedes Fixture.
- **Angular**: Vitest (`*.spec.ts` neben dem Code) für reine Logik, Stores, Komponenten mit Fakes.
- **Geometrie mit DOM** (CTM, BBox, Handles, Snapping bei Zoom 50/100/150 %, verschachtelte transformierte Gruppen):
  Playwright (`e2e/`), weil jsdom kein Layout kennt.
- **Ende-zu-Ende**: echte App starten und Akzeptanzkriterien durchspielen.
- Jeder Bugfix bekommt zuerst einen roten Test.

## 6. Git & Zusammenarbeit

- Commits direkt auf `main`, Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`), nach jedem Prompt
  mit grünem `pnpm check`. Kein Force-Push, kein `git reset --hard`, keine Releases ohne ausdrückliche Anweisung.

## 7. Lizenzen & Referenzen

- Eigene Lizenz: **MIT**.
- **editlicious**, **comic-commander-tauri**, **files-and-folders-tauri** (MIT, gleicher Autor): Code darf übernommen
  werden – mit Herkunftsvermerk im Modulkopf und den zugehörigen Tests.
- Die Vorlage AppIconic (Swift) ist Marcs eigener Code: Algorithmen (Path-Fitting, Pfad-Optimierer, Snapping) dürfen
  nach TypeScript/Rust übertragen werden, mit Herkunftsvermerk.
- Symbole: **keine SF Symbols** (Lizenz verbietet App-Icons); Lucide (ISC, Teil MIT von Feather), Tabler und Phosphor
  (MIT, 084) mit Lizenz in `THIRD-PARTY-NOTICES.txt` und im About-Dialog. Weitere Sets nur mit geprüfter Lizenz.

## 8. Arbeitsumgebung für Claude (Remote-Sitzung)

- Das Repo liegt auf Marcs Mac (`~/WebstormProjects/app-iconic`). Gebaut, getestet und gepusht wird in der
  **Cloud-Umgebung** (Klon über `add_repo` mit Schreibrecht).
- Die Vorlage liegt auf dem Mac (`~/WebstormProjects/AppIconic/AppIconic`) – per `device_bash` lesen (nur lesen).
  Die Schwesterprojekte sind öffentlich: `git clone --depth 1 https://github.com/krocon/editlicious`.
- Container einrichten: `apt-get install -y libwebkit2gtk-4.1-dev libgtk-3-dev libayatana-appindicator3-dev
librsvg2-dev librsvg2-bin xdotool imagemagick xvfb`, `pnpm install`,
  `cd src-tauri && CARGO_INCREMENTAL=0 cargo build --workspace --tests`.
- Playwright im Container: `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers pnpm e2e` (vorinstalliertes Chromium passt zu
  1.63; kein `playwright install`).
- Ende-zu-Ende: `pnpm tauri build --debug --no-bundle`, `Xvfb :99 &`, `DISPLAY=:99 src-tauri/target/debug/app-iconic &`,
  Screenshot `DISPLAY=:99 import -window root shot.png`; `GTK_THEME=Adwaita:dark` schaltet dunkel.

## 9. Promo-Webseite (`site/`) synchronisieren

- Die Promo-Webseite liegt in diesem Repo unter `site/` und wird auf `krocon.de` über das lokale Astro-CV-Projekt unter
  `/Users/marckronberg/dev.nosync/astro-krocon-de/public/products/app-iconic/` ausgeliefert.
- **Pflicht bei jeder Änderung an `site/`:** Nach Änderungen an der Webseite in diesem Repo den gesamten Inhalt von `site/`
  als Kopie nach `/Users/marckronberg/dev.nosync/astro-krocon-de/public/products/app-iconic/` synchronisieren (sofern der
  Zielpfad lokal vorhanden ist), z. B. mit
  `rsync -a --delete site/ /Users/marckronberg/dev.nosync/astro-krocon-de/public/products/app-iconic/`.
