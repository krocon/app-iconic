> [English](../release.md) · [Deutsch](../de/release.md) · [Français](../fr/release.md) · [Español](../es/release.md) · **[Polski](release.md)** · [Русский](../ru/release.md)

# Wydawanie i dystrybucja

> Stan: Prompt 030 (projekt `prompts/done/030-release-distribution.design.md`), przejęty z editlicious
> (projekty 012 + 014), a tam z comic-commander-tauri oraz files-and-folders-tauri. **Tagi, publikacja i
> podpisywanie wyłącznie za wyraźną zgodą Marca** (CLAUDE.md §6). Licencja: **MIT** (`LICENSE`, `license` w
> `Cargo.toml`/`package.json`, `bundle.license` w `tauri.conf.json`).

## Wersja – jedno źródło

| Plik                                 | Wersja                                                                            |
| ------------------------------------ | --------------------------------------------------------------------------------- |
| `package.json`                       | **Źródło** (`"version"`)                                                          |
| `src-tauri/tauri.conf.json`          | `"version": "../package.json"` – Tauri odczytuje ją stamtąd (aplikacja, pakiety, O programie) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Kopia crate'a `app-iconic`, ustawiana przez `scripts/version.mjs`                 |

```bash
pnpm version:set 0.2.0      # zapisuje package.json, Cargo.toml, Cargo.lock (bez commita, bez taga)
pnpm version:check          # część `pnpm check` oraz workflow wydaniowego
```

## Potok (`.github/workflows/release.yml`)

| Zadanie                                | Zakres                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pre-flight**                         | Zgodność wersji (i = tag), wszystkie `scripts/*.test.mjs`, opis zmian (release notes) od ostatniego taga (podsumowanie uruchomienia i treść szkicu wydania)                                                                                                                                                                                                                                                                                                                                                |
| **Packages (macos / linux / windows)** | `pnpm notices:check`, opcjonalne podpisywanie, sidecar MCP (`scripts/mcp-sidecar.mjs`), budowanie za pomocą `tauri-action` i `--config src-tauri/tauri.sidecar.conf.json`; następnie `scripts/collect-packages.mjs` (obecność wszystkich typów, rozmiary, SHA-256). Linux: `.deb` zawiera program, sidecar, informacje o licencjach, typ MIME, `.desktop` z `%F`/`MimeType`, `postinst`. macOS: universal (x86_64 + arm64), sidecar, informacje o licencjach, `.icon` jako dokument pakietowy z rangą `Alternate`. Artefakt `packages-<os>` (14 dni) |
| **SHA256SUMS.txt**                     | jeden plik sum kontrolnych dla wszystkich pakietów, weryfikowany przez `sha256sum -c`                                                                                                                                                                                                                                                                                                                                                                                                                     |

| Wyzwalacz                                                               | Wynik                                                                    |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Actions → **Release** → Run workflow, tryb **`dry-run`** (domyślny)     | wyłącznie pakiety + sumy kontrolne jako artefakty – **bez taga, bez wydania** |
| Run workflow, tryb **`draft`**                                          | dodatkowo **szkic** wydania `vX.Y.Z`                                     |
| Wypchnięcie taga `vX.Y.Z`                                               | szkic wydania dla tego taga (tag musi pasować do `package.json`)         |

Publikacja nigdy nie odbywa się automatycznie; wersje `0.x` są tworzone jako wersje wstępne (Pre-release).

## Przebieg wydania

1. Gałąź `main` jest zielona (CI), a uruchomienie próbne (`dry-run`) zakończyło się powodzeniem.
2. `pnpm version:set X.Y.Z`, `pnpm notices`, `pnpm licenses:report`, `pnpm check`, commit `chore: release X.Y.Z`.
3. Przegląd opisu zmian: `pnpm release:notes`.
4. Wypchnięcie taga (`git tag vX.Y.Z && git push origin vX.Y.Z`) **lub** Run workflow w trybie `draft`.
5. Instalacja i weryfikacja pakietów ze szkicu (poniżej), ręczna publikacja szkicu.

## Pakiety dla poszczególnych systemów (`tauri.conf.json` + `tauri.<os>.conf.json`)

| System  | Pakiety                     | Ustawienia                                                                                         |
| ------- | --------------------------- | -------------------------------------------------------------------------------------------------- |
| macOS   | `.app`, `.dmg` (universal)  | `minimumSystemVersion` 12.0, Hardened Runtime, `entitlements.plist` (tylko pliki wybrane przez użytkownika) |
| Windows | `.msi`, `-setup.exe` (NSIS) | `installMode: currentUser`, angielski/niemiecki, WebView2 przez bootstrapper                       |
| Linux   | `.deb`, `.rpm`, `.AppImage` | budowane na `ubuntu-22.04`; sekcja deb `graphics`                                                  |

Lokalnie: `pnpm tauri:build:mac` (universal), `pnpm tauri:build:mac:local`, `pnpm tauri:build:linux`,
`pnpm tauri:build:windows`; z sidecarem dodatkowo `node scripts/mcp-sidecar.mjs` oraz
`--config src-tauri/tauri.sidecar.conf.json`.

## Powiązanie plików `.icon`

| System  | Mechanizm                                                                                                                                                                                              | Efekt                                                                                                                     |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| macOS   | `src-tauri/Info.plist` (dołączane przez Tauri): `CFBundleDocumentTypes` z rozszerzeniem `icon`, `LSTypeIsPackage`, rola Editor, ranga **Alternate**                                                    | „Otwórz za pomocą › AppIconic”; domyślny pozostaje Icon Composer. Brak własnego UTI (identyfikator Apple nie jest udokumentowany) |
| Windows | `tauri.windows.conf.json` → `fileAssociations`                                                                                                                                                         | `.icon` otwiera się w AppIconic (brak innego właściciela formatu na tej platformie)                                       |
| Linux   | `tauri.linux.conf.json`: `MimeType=application/x-icon-composer` + `/usr/share/mime/packages/app-iconic.xml` (wzór `*.icon`, podklasa ZIP), `postinst`/`postrm` aktualizują bazy danych                 | „Otwórz za pomocą” w menedżerze plików (deb/rpm; AppImage bez powiązania)                                                 |

Pliki trafiają do aplikacji w następujący sposób: z wiersza poleceń przy pierwszym uruchomieniu, przy drugim uruchomieniu (Windows/Linux) przez
`tauri-plugin-single-instance`, z Findera (macOS) jako `RunEvent::Opened` – także przy już działającej aplikacji. Pierwsze
okno przejmuje pierwszy plik, dopóki jeszcze się uruchamia; już otwarty plik wysuwa swoje okno na pierwszy plan; w przeciwnym razie
każdy plik otwiera nowe okno (`src-tauri/src/open_files.rs`).

## „Pokaż w folderze”

Po eksporcie okno dialogowe eksportu wyświetla przycisk **Pokaż w folderze** (akcja `file.revealExport`, w menu Plik
„Pokaż ostatni eksport w folderze”). Rust pokazuje wyłącznie pliki wyeksportowane przez bieżący proces (`reveal.rs`):
`open -R` (macOS), `explorer /select,` (Windows), `xdg-open <folder>` (Linux). Systemowy arkusz udostępniania (Share Sheet) został świadomie pominięty (projekt 030 E6).

## Informacje o licencjach i raport licencyjny

- **`THIRD-PARTY-NOTICES.txt`** (`pnpm notices`): teksty licencji wszystkich dostarczanych komponentów – crate'ów Rusta ze
  zwykłych zależności dla wszystkich platform docelowych oraz pakietów uruchomieniowych npm (w tym Lucide z `lucide-static`). Znajduje się w
  każdym pakiecie (`bundle.resources`) i w oknie O AppIconic („Third-party licences…”). `pnpm notices:check` (w
  `pnpm check` i w workflow) kończy się błędem, gdy plik jest nieaktualny – **po każdej zmianie zależności należy uruchomić
  `pnpm notices` i dołączyć wynik do commita**.
- **`docs/licenses.md`** (`pnpm licenses:report`): zestawienie wszystkich licencji; `pnpm licenses:check` sprawdza aktualność
  oraz to, czy każda licencja niebędąca czysto permisywną została zweryfikowana (`REVIEWED`: crate'y Tauri na licencji MPL-2.0, niemodyfikowane).

## Podpisywanie i notoryzacja (przygotowane, nieskonfigurowane)

Bez sekretów workflow buduje pakiety **niepodpisane**: macOS – kliknięcie prawym przyciskiem → Otwórz; Windows – SmartScreen „Więcej
informacji” → „Uruchom mimo to”. Sekrety konfiguruje się w GitHub → Settings → Secrets and variables → Actions; te same
certyfikaty co w projektach Files and Folders, Comic Commander i editlicious.

| Sekret                                                       | Zawartość                                                                     |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`            | plik `.p12` certyfikatu Developer ID Application (base64) oraz hasło          |
| `APPLE_SIGNING_IDENTITY`                                     | np. `Developer ID Application: … (TEAMID)`                                    |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | zalecane do notoryzacji: klucz API App Store Connect                          |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID`                | alternatywnie: Apple ID, hasło specyficzne dla aplikacji, Team ID             |
| `WINDOWS_CERTIFICATE`, `WINDOWS_CERTIFICATE_PASSWORD`        | plik `.pfx` (base64) oraz hasło; workflow ustawia `certificateThumbprint`     |

Sidecar MCP znajduje się wewnątrz pakietu aplikacji i jest podpisywany razem z nią.

## Weryfikacja (akceptacja)

| System  | Zakres                                                                                              | Stan                                              |
| ------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Linux   | zbudowanie `.deb`, sprawdzenie zawartości (program, sidecar, licencje, plik MIME XML, `.desktop`, `postinst`) | zbudowano w kontenerze (Prompt 030) i w workflow  |
| macOS   | instalacja `.dmg`, uruchomienie; „Otwórz za pomocą › AppIconic” na pliku `.icon`                    | Marc (Mac)                                        |
| Windows | instalacja `-setup.exe` bez uprawnień administratora, uruchomienie, podwójne kliknięcie `.icon`     | artefakt workflow, test otwarty                   |
