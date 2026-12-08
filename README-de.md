> [English](README.md) · **[Deutsch](README-de.md)** · [Français](README-fr.md) · [Español](README-es.md) · [Polski](README-pl.md) · [Русский](README-ru.md)

# AppIconic

<img src="public/icon.svg" width="96" alt="AppIconic-Icon" align="right" />

Ein Desktop-Editor für App-Icons in Apples **`.icon`**-Format (Icon Composer): Gruppen und Ebenen aus SVG-Grafiken,
Hintergrundfüllungen, Schatten und Transluzenz, mit Export nach SVG und PNG – für macOS, Windows und Linux.

Gebaut mit **Tauri 2 + Angular 22 (zoneless, Signals) + Rust**. Das SVG-Dokument lebt im DOM der WebView (der Browser
rendert, parst und misst); Rust übernimmt Dateien, `.icon`-Bundles und ZIP, PNG-Export sowie Schriften.

![AppIconic mit geöffnetem Icon: Befehle, Ebenenhierarchie, Arbeitsfläche mit Hilfslinien, Eigenschaften](docs/screenshots/editor-light.png)

<details>
<summary>Dunkles Erscheinungsbild und der Export-Dialog</summary>

![Dasselbe Fenster im dunklen Erscheinungsbild](docs/screenshots/editor-dark.png)
![Export-Dialog: PNG oder SVG, helles und dunkles Erscheinungsbild, Größen, Plattform-Maske](docs/screenshots/export.png)

</details>

> Stand: Die Checkliste [docs/FEATURES.md](docs/FEATURES.md) ist bis auf einen Verlaufs-Editor erledigt (Parität zur
> ursprünglichen App: [docs/parity.md](docs/parity.md)); Roadmap und offene Prompts in [prompts/README.md](prompts/README.md).

**Funktionsumfang:** `.icon`-Dateien (Bundle oder ZIP) verlustfrei öffnen und speichern, ohne unbekannte Felder zu
verlieren; Gruppen, Ebenen und ihre SVG-Assets in einer Hierarchie; Elemente auf der Arbeitsfläche auswählen,
verschieben, skalieren und Punkte bearbeiten – mit Raster und Magic Snap; Zeichenwerkzeuge wie in Fusion (Linien,
Rechtecke, Kreise und Bögen mit getippten Maßen); Eigenschaften jedes SVG-Elements und des Icons (Füllung, Schatten,
Transluzenz, Plattformen, Erscheinungsbilder); Clip-Pfade, Freihand, Text in Pfad, Symbole (Lucide, Tabler, Phosphor);
„SVG bearbeiten…“ mit Quelltext-Editor; Bilder (Datei, Zwischenablage, PNG-Ebene) über einer Vorlage auf der
Arbeitsfläche in SVG-Formen nachzeichnen – einschließlich erkannter Rechtecke, Kreise und Verläufe; Export als PNG
(resvg) und SVG sowie Plattform-Pakete (Xcode, `.icns`, `.ico`, Android, Web/PWA).

Die Oberfläche spricht 6 Sprachen – Deutsch (`de`), Englisch (`en`), Französisch (`fr`), Spanisch (`es`), Polnisch
(`pl`) und Russisch (`ru`), zuzüglich automatischer `system`-Spracherkennung mit Englisch als Fallback (zur Laufzeit
umschaltbar) – im hellen und dunklen Erscheinungsbild. Einstellungen (⌘, / Strg+,) liegen in `settings.json`, eigene
Tastenkürzel in `keymap.json` – beides im Konfigurationsordner der App.

**KI-Steuerung (MCP):** Ein Assistent wie Claude Code oder Claude Desktop kann ein laufendes AppIconic steuern – Icons
anlegen und öffnen, Formen hinzufügen, den Hintergrund setzen, eine Vorschau ansehen, exportieren – über dieselben
Aktionen wie Menüs und Tastatur, wobei jeder KI-Schritt ein Undo-Schritt ist. Standardmäßig ausgeschaltet; Einrichtung
unter Einstellungen → KI-Steuerung, siehe [docs/de/mcp.md](docs/de/mcp.md).

## Entwicklung

Voraussetzungen: Node ≥ 22.22.3, pnpm 10, Rust stable ≥ 1.93 sowie die
[Tauri-Voraussetzungen](https://tauri.app/start/prerequisites/) des jeweiligen Betriebssystems.

```sh
pnpm install
pnpm tauri dev      # App mit Hot Reload (Dev-Server auf Port 1450)
pnpm start          # nur Frontend im Browser (Fake-Backend mit Beispiel-.icon im Speicher)
pnpm test           # Unit-Tests (Vitest)
pnpm e2e            # End-to-End-Tests (Playwright; einmalig: pnpm e2e:install)
pnpm check          # Format, Lint, Tests, Build, cargo fmt/clippy/test
pnpm tauri build    # Release-Bundle
```

Architektur und Entscheidungen: [docs/de/architecture.md](docs/de/architecture.md). Release und Distribution:
[docs/de/release.md](docs/de/release.md). Regeln für Mitwirkende (und Claude): [CLAUDE.md](CLAUDE.md).

## Lizenz

[MIT](LICENSE) © 2026 Marc Kronberg. Werke Dritter (darunter die Lucide-, Tabler- und Phosphor-Icons der
Symbolauswahl, ISC/MIT): [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
