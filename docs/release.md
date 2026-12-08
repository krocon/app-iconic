> **[English](release.md)** · [Deutsch](de/release.md) · [Français](fr/release.md) · [Español](es/release.md) · [Polski](pl/release.md) · [Русский](ru/release.md)

# Release and Distribution

> Status: Prompt 030 (design `prompts/done/030-release-distribution.design.md`), adapted from editlicious
> (design 012 + 014), originally from comic-commander-tauri and files-and-folders-tauri. **Tags, publishing, and
> signing require Marc's explicit approval** (CLAUDE.md §6). License: **MIT** (`LICENSE`, `license` in
> `Cargo.toml`/`package.json`, `bundle.license` in `tauri.conf.json`).

## Version – Single Source of Truth

| File                                 | Version                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------- |
| `package.json`                       | **Source** (`"version"`)                                                  |
| `src-tauri/tauri.conf.json`          | `"version": "../package.json"` – Tauri reads it from there (app, packages, About) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Copy of the `app-iconic` crate version, set by `scripts/version.mjs`      |

```bash
pnpm version:set 0.2.0      # writes package.json, Cargo.toml, Cargo.lock (no commit, no tag)
pnpm version:check          # part of `pnpm check` and the release workflow
```

## The Pipeline (`.github/workflows/release.yml`)

| Job                                    | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pre-flight**                         | Versions match (and equal the tag), all `scripts/*.test.mjs`, release notes since the last tag (run summary and draft release body)                                                                                                                                                                                                                                                                                                                                                                                  |
| **Packages (macos / linux / windows)** | `pnpm notices:check`, optional signing, MCP sidecar (`scripts/mcp-sidecar.mjs`), build with `tauri-action` and `--config src-tauri/tauri.sidecar.conf.json`; then `scripts/collect-packages.mjs` (all package types present, sizes, SHA-256). Linux: `.deb` contains binary, sidecar, license notices, MIME type, `.desktop` with `%F`/`MimeType`, `postinst`. macOS: universal (x86_64 + arm64), sidecar, license notices, `.icon` as package document with rank `Alternate`. Artifact `packages-<os>` (14 days) |
| **SHA256SUMS.txt**                     | Single checksum file covering all packages, verified with `sha256sum -c`                                                                                                                                                                                                                                                                                                                                                                                                                                             |

| Trigger                                                            | Result                                                               |
| ------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Actions → **Release** → Run workflow, mode **`dry-run`** (default) | Packages + checksums as artifacts only – **no tag, no release**      |
| Run workflow, mode **`draft`**                                     | Additionally creates a **draft** release `vX.Y.Z`                    |
| Push tag `vX.Y.Z`                                                  | Draft release for this tag (tag must match `package.json`)           |

Releases are never published automatically; `0.x` versions are created as pre-releases.

## Release Workflow

1. `main` is green (CI) and a trial run (`dry-run`) succeeded.
2. Run `pnpm version:set X.Y.Z`, `pnpm notices`, `pnpm licenses:report`, `pnpm check`, commit `chore: release X.Y.Z`.
3. Review release notes: `pnpm release:notes`.
4. Push the tag (`git tag vX.Y.Z && git push origin vX.Y.Z`) **or** run the workflow in `draft` mode.
5. Install and verify packages from the draft (see below), then publish the draft manually.

## Packages per OS (`tauri.conf.json` + `tauri.<os>.conf.json`)

| OS      | Packages                    | Settings                                                                                       |
| ------- | --------------------------- | ---------------------------------------------------------------------------------------------- |
| macOS   | `.app`, `.dmg` (universal)  | `minimumSystemVersion` 12.0, Hardened Runtime, `entitlements.plist` (user-selected files only) |
| Windows | `.msi`, `-setup.exe` (NSIS) | `installMode: currentUser`, English/German, WebView2 via bootstrapper                          |
| Linux   | `.deb`, `.rpm`, `.AppImage` | built on `ubuntu-22.04`; deb section `graphics`                                                |

Local builds: `pnpm tauri:build:mac` (universal), `pnpm tauri:build:mac:local`, `pnpm tauri:build:linux`,
`pnpm tauri:build:windows`; with sidecar, also run `node scripts/mcp-sidecar.mjs` and pass
`--config src-tauri/tauri.sidecar.conf.json`.

## `.icon` File Association

| OS      | How                                                                                                                                                                                               | Effect                                                                                                                |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| macOS   | `src-tauri/Info.plist` (merged by Tauri): `CFBundleDocumentTypes` with extension `icon`, `LSTypeIsPackage`, role Editor, rank **Alternate**                                                       | "Open With › AppIconic"; Icon Composer remains the default. No custom UTI (Apple's identifier is undocumented)        |
| Windows | `tauri.windows.conf.json` → `fileAssociations`                                                                                                                                                    | `.icon` opens with AppIconic (no other owner on Windows)                                                              |
| Linux   | `tauri.linux.conf.json`: `MimeType=application/x-icon-composer` + `/usr/share/mime/packages/app-iconic.xml` (glob `*.icon`, subclass of ZIP), `postinst`/`postrm` update the MIME/desktop databases | "Open With" in the file manager (deb/rpm; AppImage has no file association)                                           |

Files enter the app via: command-line arguments on initial launch, a second-instance launch (Windows/Linux) via
`tauri-plugin-single-instance`, and Finder (macOS) as `RunEvent::Opened` – including while the app is already running.
The first window claims the first file while it is still starting up; an already-open file brings its window to the
front; otherwise each file opens in a new window (`src-tauri/src/open_files.rs`).

## "Show in Folder"

After an export, the export dialog offers **Show in Folder** (action `file.revealExport`, File menu
"Show Last Export in Folder"). Rust only reveals files exported by this process (`reveal.rs`):
`open -R` (macOS), `explorer /select,` (Windows), `xdg-open <dir>` (Linux). A share sheet is intentionally not
implemented (design 030 E6).

## License Notices and License Report

- **`THIRD-PARTY-NOTICES.txt`** (`pnpm notices`): License texts of all shipped components – Rust crates across
  normal dependencies of all target platforms, plus runtime npm packages (including Lucide from `lucide-static`).
  Bundled in every package (`bundle.resources`) and displayed in the About dialog ("Third-party licences…").
  `pnpm notices:check` (in `pnpm check` and the workflow) fails if it is out of date – **run `pnpm notices` and
  commit it after every dependency change**.
- **`docs/licenses.md`** (`pnpm licenses:report`): Overview of all licenses; `pnpm licenses:check` verifies it is up
  to date and that every non-purely-permissive license has been reviewed (`REVIEWED`: MPL-2.0 crates from Tauri,
  unmodified).

## Signing and Notarization (prepared, not configured)

Without secrets, the workflow builds **unsigned**: macOS – right-click → Open; Windows – SmartScreen "More info" →
"Run anyway". Configure secrets under GitHub → Settings → Secrets and variables → Actions; uses the same certificates
as Files and Folders, Comic Commander, and editlicious.

| Secret                                                       | Contents                                                                |
| ------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`            | `.p12` of the Developer ID Application certificate (base64) and password |
| `APPLE_SIGNING_IDENTITY`                                     | e.g., `Developer ID Application: … (TEAMID)`                            |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | recommended for notarization: App Store Connect API key                 |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID`                | alternative: Apple ID, app-specific password, team ID                   |
| `WINDOWS_CERTIFICATE`, `WINDOWS_CERTIFICATE_PASSWORD`        | `.pfx` (base64) and password; the workflow sets `certificateThumbprint` |

The MCP sidecar lives inside the app bundle and is signed along with it.

## Verification (Acceptance)

| OS      | What                                                                                       | Status                                         |
| ------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| Linux   | Build `.deb`, inspect contents (binary, sidecar, notices, MIME XML, `.desktop`, `postinst`) | built in container (Prompt 030) and in workflow |
| macOS   | Install `.dmg`, launch; "Open With › AppIconic" on a `.icon` file                          | Marc (Mac)                                     |
| Windows | Install `-setup.exe` without admin rights, launch, double-click a `.icon` file             | workflow artifact, testing pending             |
