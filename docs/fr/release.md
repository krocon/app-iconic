> [English](../release.md) · [Deutsch](../de/release.md) · **[Français](release.md)** · [Español](../es/release.md) · [Polski](../pl/release.md) · [Русский](../ru/release.md)

# Publication et distribution

> État : prompt 030 (conception `prompts/done/030-release-distribution.design.md`), repris d’editlicious (conceptions
> 012 + 014), lui-même repris de comic-commander-tauri et files-and-folders-tauri. **Les tags, publications et
> signatures ne se font qu’avec l’accord explicite de Marc** (CLAUDE.md §6). Licence : **MIT** (`LICENSE`, `license`
> dans `Cargo.toml`/`package.json`, `bundle.license` dans `tauri.conf.json`).

## Version – une seule source

| Fichier                              | Version                                                                              |
| ------------------------------------ | ------------------------------------------------------------------------------------ |
| `package.json`                       | **Source** (`"version"`)                                                             |
| `src-tauri/tauri.conf.json`          | `"version": "../package.json"` – Tauri la lit à cet endroit (app, paquets, À propos) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | copie du crate `app-iconic`, mise à jour par `scripts/version.mjs`                   |

```bash
pnpm version:set 0.2.0      # écrit package.json, Cargo.toml, Cargo.lock (ni commit ni tag)
pnpm version:check          # fait partie de `pnpm check` et du workflow de publication
```

## Le pipeline (`.github/workflows/release.yml`)

| Job                                    | Contenu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pre-flight**                         | cohérence des versions (et égalité avec le tag), tous les `scripts/*.test.mjs`, notes de version depuis le dernier tag (résumé de l’exécution et texte du brouillon)                                                                                                                                                                                                                                                                                                                                                |
| **Packages (macos / linux / windows)** | `pnpm notices:check`, signature optionnelle, sidecar MCP (`scripts/mcp-sidecar.mjs`), compilation via `tauri-action` avec `--config src-tauri/tauri.sidecar.conf.json` ; puis `scripts/collect-packages.mjs` (présence de tous les formats, tailles, SHA-256). Linux : `.deb` contient le programme, le sidecar, les mentions de licences, le type MIME, `.desktop` avec `%F`/`MimeType`, `postinst`. macOS : universel (x86_64 + arm64), sidecar, mentions de licences, `.icon` comme document-paquet de rang `Alternate`. Artefact `packages-<os>` (14 jours) |
| **SHA256SUMS.txt**                     | un fichier de sommes de contrôle couvrant tous les paquets, vérifié avec `sha256sum -c`                                                                                                                                                                                                                                                                                                                                                                                                                             |

| Déclencheur                                                           | Résultat                                                                   |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Actions → **Release** → Run workflow, mode **`dry-run`** (par défaut) | uniquement les paquets + sommes de contrôle en artefacts – **ni tag ni release** |
| Run workflow, mode **`draft`**                                        | en plus, un **brouillon** de release `vX.Y.Z`                              |
| Push du tag `vX.Y.Z`                                                  | brouillon associé à ce tag (le tag doit correspondre à `package.json`)     |

Rien n’est jamais publié automatiquement ; les versions `0.x` sont créées en tant que pré-versions (*Pre-release*).

## Déroulement d’une publication

1. `main` est au vert (CI) et un essai (`dry-run`) est au vert.
2. `pnpm version:set X.Y.Z`, `pnpm notices`, `pnpm licenses:report`, `pnpm check`, commit `chore: release X.Y.Z`.
3. Relire les notes de version : `pnpm release:notes`.
4. Pousser le tag (`git tag vX.Y.Z && git push origin vX.Y.Z`) **ou** lancer le workflow en mode `draft`.
5. Installer et vérifier les paquets du brouillon (ci-dessous), puis publier le brouillon manuellement.

## Paquets par OS (`tauri.conf.json` + `tauri.<os>.conf.json`)

| OS      | Paquets                     | Paramètres                                                                                                        |
| ------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| macOS   | `.app`, `.dmg` (universel)  | `minimumSystemVersion` 12.0, Hardened Runtime, `entitlements.plist` (uniquement les fichiers choisis par l’utilisateur) |
| Windows | `.msi`, `-setup.exe` (NSIS) | `installMode: currentUser`, anglais/allemand, WebView2 via bootstrapper                                           |
| Linux   | `.deb`, `.rpm`, `.AppImage` | compilé sur `ubuntu-22.04` ; section deb `graphics`                                                               |

En local : `pnpm tauri:build:mac` (universel), `pnpm tauri:build:mac:local`, `pnpm tauri:build:linux`,
`pnpm tauri:build:windows` ; avec le sidecar, ajouter `node scripts/mcp-sidecar.mjs` et
`--config src-tauri/tauri.sidecar.conf.json`.

## Association de fichiers `.icon`

| OS      | Mécanisme                                                                                                                                                                                                       | Effet                                                                                                                           |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| macOS   | `src-tauri/Info.plist` (fusionné par Tauri) : `CFBundleDocumentTypes` avec l’extension `icon`, `LSTypeIsPackage`, rôle Editor, rang **Alternate**                                                               | « Ouvrir avec › AppIconic » ; Icon Composer reste l’application par défaut. Pas d’UTI propre (l’identifiant d’Apple n’est pas documenté) |
| Windows | `tauri.windows.conf.json` → `fileAssociations`                                                                                                                                                                  | `.icon` s’ouvre avec AppIconic (aucun autre détenteur sur ce système)                                                           |
| Linux   | `tauri.linux.conf.json` : `MimeType=application/x-icon-composer` + `/usr/share/mime/packages/app-iconic.xml` (motif `*.icon`, sous-classe de ZIP), `postinst`/`postrm` mettent à jour les bases système         | « Ouvrir avec » dans le gestionnaire de fichiers (deb/rpm ; AppImage sans association)                                          |

Voici comment les fichiers parviennent à l’application : ligne de commande au premier démarrage, deuxième lancement
(Windows/Linux) via `tauri-plugin-single-instance`, Finder (macOS) via `RunEvent::Opened` – y compris lorsque
l’application tourne déjà. La première fenêtre prend le premier fichier tant qu’elle est encore en cours de démarrage ;
un fichier déjà ouvert ramène sa fenêtre au premier plan ; sinon chaque fichier ouvre une nouvelle fenêtre
(`src-tauri/src/open_files.rs`).

## « Afficher dans le dossier »

Après un export, la boîte de dialogue d’export affiche **Afficher dans le dossier** (action `file.revealExport`, menu
Fichier « Afficher le dernier export dans le dossier »). Rust ne révèle que les fichiers exportés par ce processus
(`reveal.rs`) : `open -R` (macOS), `explorer /select,` (Windows), `xdg-open <dossier>` (Linux). Aucune feuille de
partage (*Share Sheet*) n’est volontairement intégrée (conception 030 E6).

## Mentions de licences et rapport de licences

- **`THIRD-PARTY-NOTICES.txt`** (`pnpm notices`) : textes de licences de tous les composants distribués – crates Rust
  issus des dépendances normales de toutes les plateformes cibles, paquets npm d’exécution (dont Lucide issu de
  `lucide-static`). Inclus dans chaque paquet (`bundle.resources`) et dans la boîte de dialogue À propos (« Licences
  tierces… »). `pnpm notices:check` (dans `pnpm check` et dans le workflow) échoue s’il n’est pas à jour – **après
  chaque modification de dépendance, exécuter `pnpm notices` et inclure le fichier dans le commit**.
- **`docs/licenses.md`** (`pnpm licenses:report`) : vue d’ensemble de toutes les licences ; `pnpm licenses:check`
  vérifie qu’elle est à jour et que chaque licence non purement permissive a été vérifiée (`REVIEWED` : crates MPL-2.0
  de Tauri, inchangés).

## Signature et notarisation (préparées, non configurées)

Sans secrets, le workflow produit des paquets **non signés** : macOS – clic droit → Ouvrir ; Windows – SmartScreen
« Informations complémentaires » → « Exécuter quand même ». Secrets dans GitHub → Settings → Secrets and variables →
Actions ; mêmes certificats que pour Files and Folders, Comic Commander et editlicious.

| Secret                                                       | Contenu                                                                            |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`            | `.p12` du certificat Developer ID Application (base64) et mot de passe             |
| `APPLE_SIGNING_IDENTITY`                                     | p. ex. `Developer ID Application: … (TEAMID)`                                      |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | recommandé pour la notarisation : clé API App Store Connect                        |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID`                | alternative : identifiant Apple, mot de passe spécifique à l’application, Team ID  |
| `WINDOWS_CERTIFICATE`, `WINDOWS_CERTIFICATE_PASSWORD`        | `.pfx` (base64) et mot de passe ; le workflow renseigne `certificateThumbprint`    |

Le sidecar MCP se trouve dans le paquet de l’application et est signé avec elle.

## Vérification (recette)

| OS      | Contrôle                                                                                             | État                                                 |
| ------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Linux   | compiler le `.deb`, vérifier le contenu (programme, sidecar, mentions, XML MIME, `.desktop`, `postinst`) | compilé en conteneur (prompt 030) et dans le workflow |
| macOS   | installer le `.dmg`, lancer ; « Ouvrir avec › AppIconic » sur un fichier `.icon`                     | Marc (Mac)                                           |
| Windows | installer `-setup.exe` sans droits administrateur, lancer, ouvrir un `.icon` par double-clic         | artefact du workflow, test encore ouvert             |
