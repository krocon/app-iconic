> [English](../mcp.md) · [Deutsch](../de/mcp.md) · [Français](../fr/mcp.md) · [Español](../es/mcp.md) · **[Polski](mcp.md)** · [Русский](../ru/mcp.md)

# Sterowanie przez AI (MCP)

AppIconic może być sterowany przez asystenta AI, takiego jak Claude Code lub Claude Desktop, za pośrednictwem
[Model Context Protocol](https://modelcontextprotocol.io) (prompt 018). AI korzysta z **tych samych akcji i poleceń
dokumentu** co menu, klawiatura i paleta poleceń – tworzy lub otwiera ikony, odczytuje hierarchię, dodaje kształty, ustawia
tło, ogląda wyrenderowany podgląd i eksportuje. Nigdy nie symuluje kliknięć myszą, a **każde wywołanie AI jest jednym
krokiem cofania** („Cofnij AI: Dodaj okrąg”).

## Włączanie

1. **Ustawienia → Sterowanie AI → „Zezwól na sterowanie AI (MCP)”.** Opcja jest domyślnie wyłączona; dopóki jest wyłączona, AppIconic nie otwiera
   żadnego portu.
2. **Claude Desktop lub Cursor – jednym kliknięciem (prompt 086):** w tej samej zakładce w sekcji „Połącz aplikację AI” wybierz aplikację
   i kliknij **Skonfiguruj…**. AppIconic wyświetli zmianę w pliku konfiguracyjnym aplikacji jako diff i zapisze ją dopiero
   po kliknięciu **Zastosuj** – pozostałe serwery i ustawienia w pliku pozostaną nienaruszone, stary plik zostanie zachowany jako kopia zapasowa obok
   niego (`<nazwa>.app-iconic-<czas>.bak`), a plik zostanie podmieniony atomowo. Przycisk **Usuń…** wycofuje wpis w ten sam
   sposób. Następnie zamknij i uruchom ponownie Claude Desktop (Cursor przeładowuje `mcp.json` samodzielnie lub po restarcie).

   | Aplikacja      | Plik konfiguracyjny (według oficjalnej dokumentacji)                                                                                                                               |
   | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Claude Desktop | macOS `~/Library/Application Support/Claude/claude_desktop_config.json`, Windows `%APPDATA%\Claude\claude_desktop_config.json`, Linux `~/.config/Claude/claude_desktop_config.json` |
   | Cursor         | `~/.cursor/mcp.json` (wszystkie systemy; plik globalny, nie plik projektu)                                                                                                         |

   Wpisywana konfiguracja to:

   ```json
   {
     "mcpServers": {
       "app-iconic": {
         "command": "/Applications/AppIconic.app/Contents/MacOS/app-iconic-mcp"
       }
     }
   }
   ```

   (dla Cursora dodatkowo `"type": "stdio"`). Plik konfiguracyjny zawierający **komentarze** lub błąd składniowy nie jest czystym
   JSON-em: AppIconic zgłosi to i nie zmodyfikuje pliku – popraw go ręcznie lub dodaj wpis samodzielnie. Ścieżki są zapisane na stałe
   w aplikacji; nic w oknie nie pozwala wybrać innego pliku.

3. **Claude Code:** skopiuj wyświetlone tam polecenie do terminala, na przykład:

   ```bash
   # macOS
   claude mcp add app-iconic -- "/Applications/AppIconic.app/Contents/MacOS/app-iconic-mcp"
   # Linux (deb/rpm)
   claude mcp add app-iconic -- "/usr/bin/app-iconic-mcp"
   # Windows
   claude mcp add app-iconic -- "C:\Users\<ty>\AppData\Local\AppIconic\app-iconic-mcp.exe"
   ```

   Ustawienia pokazują dokładną ścieżkę Twojej instalacji. `claude mcp add --scope user …` udostępnia serwer w
   każdym projekcie. Inni klienci MCP: uruchom ten program jako lokalny serwer (stdio).

4. **Testuj połączenie** uruchamia program pomocniczy tak jak aplikacja AI, przeprowadza uzgadnianie MCP (`initialize`,
   `tools/list`) i pyta aplikację o otwarte dokumenty – z limitem czasu 5 s na każdy krok. Informuje, czy
   program pomocniczy zaginął, nie odpowiada, czy działa, lecz sterowanie AI jest wyłączone.

AppIconic musi być uruchomiony. Nagłówek wyświetla plakietkę **AI**, gdy połączony jest asystent. Kliknij ją (*Historia AI*), aby zobaczyć
ostatnie wywołania AI w tym oknie – czas, narzędzie, cel (identyfikator akcji, typ polecenia, format – nigdy zawartość), wynik lub kod
błędu. Dopóki krok wywołania jest ostatnim w historii cofania, przycisk **Cofnij** cofa dokładnie to wywołanie. Historia
jest przechowywana wyłącznie w pamięci (50 wywołań na okno); *Wyczyść historię AI* ją opróżnia. *Rozłącz AI* (w tym
okienku popover oraz w ustawieniach) zrywa wszystkie połączenia; plakietka pozostaje przyciemniona tak długo, jak istnieje historia. Klient wywołujący narzędzie, gdy AppIconic jest zamknięty lub ustawienie jest
wyłączone, otrzymuje jasny błąd `not_running: AppIconic is not running, or AI control is off …`.

Opcja „Pytaj, zanim AI zapisze w nowej lokalizacji lub wyeksportuje” (domyślnie włączona) wyświetla w oknie pytanie, zanim AI
zapisze plik gdziekolwiek poza własną ścieżką dokumentu. Wyłącz ją dla skryptów działających bez nadzoru.

## O co można poprosić

> Utwórz nową ikonę z ciemnoniebieskim tłem i pomarańczowym słońcem z gradientem radialnym pośrodku, pokaż mi
> podgląd i wyeksportuj ją jako PNG w rozmiarach 1024 i 64 px do ~/Desktop/icon.

Asystent wywoła wówczas `new_document`, `run_action icon.setFill`, `insert_svg` (lub `run_command` +
`run_action add.circle`), `render_preview` oraz `export_png`. Każdy z tych kroków można cofnąć za pomocą ⌘Z / Ctrl+Z.

> Odtwórz ~/Desktop/calculator.png jako ikonę – tak jak narysowałby ją projektant: zaokrąglone prostokąty na obudowę,
> wyświetlacz i klawisze, etykiety jako tekst, tło jako wypełnienie ikony.

Asystent wyświetla obraz za pomocą `set_template`, ogląda go przez `get_template`, rysuje za pomocą `insert_svg` /
`run_action` i porównuje `render_preview` z szablonem. Może też pozwolić aplikacji najpierw go zwektoryzować:
`run_action trace.image {source: "template", preset: "shapes"}` (prompt 087 – rozpoznawanie prostokątów, okręgów i gradientów,
jeden krok cofania; presety `shapes`, `detail`, `flat`, `pixel`, `mono` oraz opcje okna dialogowego, np.
`speckle`, `dropBackground`). Okna wyboru plików oraz schowek w funkcjach *Wektoryzuj obraz* i *Szablon* nie są dostępne dla AI.

## Narzędzia

Dokumenty odpowiadają oknom; ich `id` to etykieta okna (`"main"`, `"doc-2"`). Bez `id` narzędzie działa na oknie,
które było aktywne jako ostatnie. Współrzędne są podawane w jednostkach ikony na płótnie 1024 × 1024.

| Narzędzie                                                                                                                  | Opis                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `list_documents`, `new_document`, `open_document(path)`, `activate_document(id)`                                           | okna i dokumenty; `new_document` ponownie wykorzystuje nietknięte okno; `open_document` może zapytać użytkownika                                                                                                                                                                                                                                                                         |
| `save_document(id?, path?, format?)`                                                                                       | własny plik lub nowa ścieżka bezwzględna (`bundle` / `zip`, może zapytać użytkownika)                                                                                                                                                                                                                                                                                                    |
| `get_document(id?, icon_json?)`                                                                                            | nazwa, ścieżka, rewizja, krok cofania, zaznaczenie, zasoby, grupy/warstwy, `icon.json`                                                                                                                                                                                                                                                                                                   |
| `get_tree(id?, max_nodes?)`                                                                                                | hierarchia z referencjami węzłów `{asset, id}` (domyślnie 500 wierszy, maksymalnie 5 000); najbliższe na początku jak w panelu, `z` = kolejność rysowania wśród rodzeństwa (0 = z tyłu)                                                                                                                                                                                                 |
| `get_node(id?, node)`                                                                                                      | tag, atrybuty, tekst, dzieci oraz ramka ograniczająca (bounding box) w jednostkach ikony, zmierzona przez przeglądarkę                                                                                                                                                                                                                                                                   |
| `get_asset_svg(id?, asset, max_chars?, node_ids?)`                                                                         | kod źródłowy SVG (domyślnie 20 000 znaków, maksymalnie 200 000)                                                                                                                                                                                                                                                                                                                          |
| `get_selection(id?)`, `select(id?, nodes)`                                                                                 | zaznaczenie                                                                                                                                                                                                                                                                                                                                                                              |
| `list_actions(id?)`, `run_action(id?, action, args?, expected_revision?)`                                                  | akcje aplikacji wraz ze schematami argumentów, np. `add.circle {cx, cy, r, fill}`, `icon.setFill {fill}`, `properties.set {name, value}`, `edit.undo`                                                                                                                                                                                                                                    |
| `run_command(id?, command, expected_revision?)`                                                                            | jedno polecenie dokumentu w formacie JSON (`setAttributes`, `insertNode`, `setIconJsonValue`, `insertDefinition` …)                                                                                                                                                                                                                                                                      |
| `find_symbols(id?, query?, set?, limit?)`                                                                                  | symbole z zestawów `lucide`, `tabler`, `phosphor` oraz własnych (`mine`) po nazwie i tagach (domyślnie 40, maksymalnie 200; puste zapytanie = ostatnio używane) → `{set, id, name}` dla `run_action add.symbol {set, id, size?, weight?, stroke?, x?, y?}` (084). Zapisanie zaznaczenia (`symbols.save {name, tags?}`) i zmiana nazwy są dozwolone; usuwanie własnych symboli oraz import/eksport folderu nie są |
| `insert_svg(id?, markup, parent?, index?, expected_revision?)`                                                             | kod SVG tak jak *Dodaj › Fragment SVG* – oczyszczony, wyśrodkowany                                                                                                                                                                                                                                                                                                                       |
| `render_preview(id?, size?, appearance?, tint?, mask?)`                                                                    | ikona jako obraz PNG (ten sam silnik renderowania co przy eksporcie)                                                                                                                                                                                                                                                                                                                     |
| `set_template(id?, path?, opacity?, clear?)`                                                                               | wyświetla obraz (PNG, JPEG, WebP; ścieżka bezwzględna, może zapytać użytkownika jak przy otwieraniu) jako **szablon** płótna: dopasowany do płótna 1024, półprzezroczysty nad warstwami, nie jest częścią dokumentu ani jego eksportu (087)                                                                                                                                              |
| `get_template(id?, size?)`                                                                                                 | szablon jako obraz PNG (16…1024, domyślnie 512) wraz z jego położeniem na płótnie – do porównania z `render_preview` (087)                                                                                                                                                                                                                                                               |
| `export_png(id?, dir, sizes?, appearances?, mask?, effects?, tint?, overwrite?)`, `export_svg(id?, dir, …)`                | eksport do folderu (może zapytać użytkownika)                                                                                                                                                                                                                                                                                                                                            |
| `export_package(id?, dir, format, platforms?, appearances?, mask?, effects?, overwrite?, monochrome?, background_groups?)` | `appiconset` (Xcode `AppIcon.appiconset`), `icns`, `ico` (078), `android` (folder `android/`: ikona adaptacyjna, starsze ikony, Play Store), `web` (folder `web/`: favikony, ikona dotykowa, ikony PWA, manifest, fragment HTML; 079) do folderu (może zapytać użytkownika)                                                                                                              |

Parametr `expected_revision` (z `get_document` lub odpowiedzi ostatniego zapisu) chroni przed modyfikacją dokumentu, który
został w międzyczasie edytowany: wywołanie kończy się błędem `revision_conflict` i zwraca aktualny stan.

## Bezpieczeństwo

- `app-iconic-mcp` to niewielki program obok aplikacji. Komunikuje się przez MCP po stdio i przekazuje wywołania do działającej
  aplikacji przez **127.0.0.1** z losowym kluczem 256-bitowym zmieniającym się przy każdym uruchomieniu; port i klucz znajdują się w pliku `mcp.json` w
  folderze konfiguracji aplikacji, czytelnym tylko dla Twojego użytkownika. Gdy ustawienie jest wyłączone, nie istnieje ani otwarty port, ani ten plik.
- Brak dostępu do powłoki i brak własnego dostępu do plików: otwieranie, zapisywanie i eksport przechodzą przez te same zweryfikowane ścieżki co
  okna dialogowe (wyłącznie ścieżki bezwzględne). Polecenia plikowe aplikacji przyjmują tylko ścieżki z zaufanych źródeł (okna dialogowe, Otwórz ostatnie,
  system, przeciągnij i upuść – prompt 033); ścieżka wskazana przez AI w `open_document`, `save_document` lub `export_*` staje się zaufana
  dopiero po weryfikacji przez mostek. Zamykanie aplikacji, schowek systemowy, okna dialogowe interfejsu oraz zmiana samego ustawienia sterowania AI
  nie są dostępne dla AI.
- Wszystko, co wstawia AI, jest oczyszczane jak każdy zewnętrzny plik SVG (bez skryptów, obsługiwaczy zdarzeń czy odwołań zewnętrznych).
  Odpowiedzi mają limity (znaki, wiersze, 8 MiB na odpowiedź). Zawartość dokumentów nigdy nie jest logowana.

## Dla programistów

- Kod: crate `ai-mcp` (`src-tauri/mcp`: serwer stdio, mostek, schematy narzędzi wraz ze snapshotem
  `tools.snapshot.json`, `probe` = test połączenia), `src-tauri/src/mcp.rs` (router dla okien),
  `mcp_commands.rs` (Tauri), `mcp_setup_commands.rs` + `ai-core` `mcp_clients` (konfiguracja Claude Desktop/Cursor),
  `src/app/features/mcp/` (narzędzia w oknie, historia, konfiguracja). Dokumenty projektowe: `prompts/done/018-mcp-server.design.md`,
  `prompts/done/086-ki-einrichtung-verlauf.design.md`.
- Rozwój: `pnpm mcp:sidecar:dev` buduje `src-tauri/target/debug/app-iconic-mcp` obok aplikacji w trybie debug (tej samej,
  którą uruchamia `pnpm tauri dev`) – konfiguracja i test połączenia korzystają dokładnie z tego programu; gdy go brakuje, informują o tym.
  Wydania: `node scripts/mcp-sidecar.mjs [<target triple>]` umieszcza sidecar w `src-tauri/binaries/`, a
  `tauri build --config src-tauri/tauri.sidecar.conf.json` dołącza go do pakietu (`bundle.externalBin`, prompt 030).
- Testy end-to-end: `node scripts/mcp-e2e.mjs <sidecar> <out-dir>` steruje działającym AppIconic (z włączonym sterowaniem AI) poprzez
  sidecar; flaga `--expect-off` sprawdza błąd przy wyłączonym sterowaniu.
