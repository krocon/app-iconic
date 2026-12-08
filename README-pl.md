> [English](README.md) · [Deutsch](README-de.md) · [Français](README-fr.md) · [Español](README-es.md) · **[Polski](README-pl.md)** · [Русский](README-ru.md)

# AppIconic

<img src="public/icon.svg" width="96" alt="Ikona AppIconic" align="right" />

Desktopowy edytor ikon aplikacji w formacie Apple **`.icon`** (Icon Composer): grupy i warstwy grafik SVG,
wypełnienia tła, cienie i półprzezroczystość, z eksportem do SVG i PNG – dla systemów macOS, Windows i Linux.

Zbudowany w oparciu o **Tauri 2 + Angular 22 (zoneless, Signals) + Rust**. Dokument SVG żyje w drzewie DOM komponentu WebView (to
przeglądarka renderuje, parsuje i mierzy); Rust obsługuje pliki, pakiety `.icon` i archiwa ZIP, eksport PNG oraz czcionki.

![AppIconic z otwartą ikoną: polecenia, hierarchia warstw, płótno z liniami pomocniczymi ikony, właściwości](docs/screenshots/editor-light.png)

<details>
<summary>Wygląd ciemny i okno dialogowe eksportu</summary>

![To samo okno w wyglądzie ciemnym](docs/screenshots/editor-dark.png)
![Okno dialogowe eksportu: PNG lub SVG, wygląd jasny i ciemny, rozmiary, maska platformy](docs/screenshots/export.png)

</details>

> Status: lista kontrolna [docs/FEATURES.md](docs/FEATURES.md) jest ukończona z wyjątkiem edytora gradientów (zgodność z oryginalną aplikacją:
> [docs/parity.md](docs/parity.md)); plan rozwoju i otwarte prompty znajdują się w [prompts/README.md](prompts/README.md).

**Możliwości:** otwieranie i zapisywanie plików `.icon` (pakiet lub ZIP) bez utraty nieznanych pól; grupy, warstwy i ich
zasoby SVG w hierarchii; zaznaczanie, przesuwanie, skalowanie i edycja punktów na płótnie z siatką i magnetycznym przyciąganiem; narzędzia szkicowania
w stylu Fusion (linie, prostokąty, okręgi i łuki z wpisywanymi wymiarami); właściwości każdego elementu SVG oraz samej
ikony (wypełnienie, cień, półprzezroczystość, platformy, wyglądy); ścieżki przycinające, rysowanie odręczne, tekst na ścieżkę, symbole Lucide;
„Edytuj SVG…” z edytorem kodu; wektoryzacja obrazu (z pliku, schowka, warstwy PNG) do kształtów SVG – prostokątów, okręgów
i gradientów tam, gdzie występują – nad szablonem na płótnie; eksport do PNG (resvg) i SVG.

Interfejs dostępny jest w 6 językach – niemieckim (`de`), angielskim (`en`), francuskim (`fr`), hiszpańskim (`es`), polskim (`pl`) i rosyjskim (`ru`), z automatycznym wykrywaniem języka systemu (`system`) i domyślnym powrotem do angielskiego (przełączane w locie) – w wyglądzie jasnym i ciemnym. Ustawienia (⌘, / Ctrl+,) są zapisywane w pliku
`settings.json`, a własne skróty w `keymap.json` – oba w folderze konfiguracji aplikacji.

**Sterowanie przez AI (MCP):** asystent taki jak Claude Code lub Claude Desktop może sterować działającym AppIconic – tworzyć i
otwierać ikony, dodawać kształty, ustawiać tło, podglądać wynik i eksportować – za pomocą tych samych akcji co menu i
klawiatura, gdzie każdy krok AI stanowi jeden krok cofania. Domyślnie wyłączone; konfiguracja w Ustawienia → Sterowanie AI, zob. [docs/pl/mcp.md](docs/pl/mcp.md).

## Rozwój

Wymagania: Node ≥ 22.22.3, pnpm 10, stabilny Rust ≥ 1.93 oraz
[wymagania wstępne Tauri](https://tauri.app/start/prerequisites/) dla danego systemu operacyjnego.

```sh
pnpm install
pnpm tauri dev      # aplikacja z hot reload (serwer deweloperski na porcie 1450)
pnpm start          # sam frontend w przeglądarce (atrapa backendu z przykładowym .icon w pamięci)
pnpm test           # testy jednostkowe (Vitest)
pnpm e2e            # testy end-to-end (Playwright; jednorazowo: pnpm e2e:install)
pnpm check          # formatowanie, lint, testy, budowanie, cargo fmt/clippy/test
pnpm tauri build    # paczka wydaniowa
```

Architektura i decyzje: [docs/pl/architecture.md](docs/pl/architecture.md). Wydawanie i dystrybucja:
[docs/pl/release.md](docs/pl/release.md). Zasady dla współtwórców (i Claude'a): [CLAUDE.md](CLAUDE.md).

## Licencja

[MIT](LICENSE) © 2026 Marc Kronberg. Komponenty zewnętrzne (w tym ikony Lucide, Tabler i Phosphor z selektora symboli, ISC/MIT):
[THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
