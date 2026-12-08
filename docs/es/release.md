> [English](../release.md) · [Deutsch](../de/release.md) · [Français](../fr/release.md) · **[Español](release.md)** · [Polski](../pl/release.md) · [Русский](../ru/release.md)

# Publicación y distribución

> Estado: Prompt 030 (diseño `prompts/done/030-release-distribution.design.md`), adoptado de editlicious (diseños 012 + 014), y este a su vez de comic-commander-tauri y files-and-folders-tauri. **Etiquetas, publicación y firma solo con la aprobación expresa de Marc** (CLAUDE.md §6). Licencia: **MIT** (`LICENSE`, `license` en `Cargo.toml`/`package.json`, `bundle.license` en `tauri.conf.json`).

## Versión: una sola fuente

| Archivo                              | Versión                                                                              |
| ------------------------------------ | ------------------------------------------------------------------------------------ |
| `package.json`                       | **Fuente** (`"version"`)                                                             |
| `src-tauri/tauri.conf.json`          | `"version": "../package.json"` – Tauri la lee de ahí (app, paquetes, Acerca de)      |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Copia del crate `app-iconic`, establecida por `scripts/version.mjs`                  |

```bash
pnpm version:set 0.2.0      # actualiza package.json, Cargo.toml y Cargo.lock (sin commit ni tag)
pnpm version:check          # forma parte de `pnpm check` y del flujo de publicación
```

## La pipeline (`.github/workflows/release.yml`)

| Job                                    | Qué hace                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pre-flight**                         | Comprueba que las versiones coincidan (y con el tag), ejecuta todos los `scripts/*.test.mjs` y genera las notas de versión desde el último tag (resumen de la ejecución y texto del borrador)                                                                                                                                                                                                                                                                                                                             |
| **Packages (macos / linux / windows)** | `pnpm notices:check`, firma opcional, sidecar MCP (`scripts/mcp-sidecar.mjs`), compilación con `tauri-action` y `--config src-tauri/tauri.sidecar.conf.json`; después `scripts/collect-packages.mjs` (todos los tipos presentes, tamaños, SHA-256). Linux: `.deb` incluye el programa, sidecar, avisos de licencia, tipo MIME, `.desktop` con `%F`/`MimeType` y `postinst`. macOS: universal (x86_64 + arm64), sidecar, avisos de licencia y `.icon` como documento de paquete con rango `Alternate`. Artefacto `packages-<os>` (14 días) |
| **SHA256SUMS.txt**                     | Un único archivo de sumas de comprobación para todos los paquetes, verificado con `sha256sum -c`                                                                                                                                                                                                                                                                                                                                                                                                                          |

| Disparador                                                            | Resultado                                                                  |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Actions → **Release** → Run workflow, modo **`dry-run`** (por defecto) | Solo paquetes + sumas de comprobación como artefactos – **sin tag ni release** |
| Run workflow, modo **`draft`**                                        | Además, **borrador** de release `vX.Y.Z`                                   |
| Subir el tag `vX.Y.Z`                                                 | Borrador asociado a ese tag (el tag debe coincidir con `package.json`)     |

Nunca se publica de forma automática; las versiones `0.x` se crean como pre-release.

## Proceso de publicación

1. `main` está en verde (CI) y una ejecución de prueba (`dry-run`) ha terminado en verde.
2. `pnpm version:set X.Y.Z`, `pnpm notices`, `pnpm licenses:report`, `pnpm check`, commit `chore: release X.Y.Z`.
3. Revisar las notas de versión: `pnpm release:notes`.
4. Subir el tag (`git tag vX.Y.Z && git push origin vX.Y.Z`) **o** ejecutar Run workflow en modo `draft`.
5. Instalar y probar los paquetes del borrador (véase más abajo) y publicar el borrador manualmente.

## Paquetes por sistema operativo (`tauri.conf.json` + `tauri.<os>.conf.json`)

| SO      | Paquetes                    | Configuración                                                                                            |
| ------- | --------------------------- | -------------------------------------------------------------------------------------------------------- |
| macOS   | `.app`, `.dmg` (universal)  | `minimumSystemVersion` 12.0, Hardened Runtime, `entitlements.plist` (solo archivos elegidos por el usuario) |
| Windows | `.msi`, `-setup.exe` (NSIS) | `installMode: currentUser`, inglés/alemán, WebView2 mediante bootstrapper                                |
| Linux   | `.deb`, `.rpm`, `.AppImage` | compilado en `ubuntu-22.04`; sección deb `graphics`                                                      |

En local: `pnpm tauri:build:mac` (universal), `pnpm tauri:build:mac:local`, `pnpm tauri:build:linux`, `pnpm tauri:build:windows`; con sidecar, añade `node scripts/mcp-sidecar.mjs` y `--config src-tauri/tauri.sidecar.conf.json`.

## Asociación de archivos `.icon`

| SO      | Cómo                                                                                                                                                                                                 | Efecto                                                                                                                      |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| macOS   | `src-tauri/Info.plist` (integrado por Tauri): `CFBundleDocumentTypes` con extensión `icon`, `LSTypeIsPackage`, rol Editor y rango **Alternate**                                                      | «Abrir con › AppIconic»; Icon Composer sigue siendo el predeterminado. Sin UTI propio (el identificador de Apple no está documentado) |
| Windows | `tauri.windows.conf.json` → `fileAssociations`                                                                                                                                                       | `.icon` se abre con AppIconic (no existe otro propietario allí)                                                             |
| Linux   | `tauri.linux.conf.json`: `MimeType=application/x-icon-composer` + `/usr/share/mime/packages/app-iconic.xml` (patrón `*.icon`, subclase de ZIP); `postinst`/`postrm` actualizan las bases de datos    | «Abrir con» en el gestor de archivos (deb/rpm; AppImage sin asociación)                                                     |

Los archivos llegan así a la aplicación: línea de comandos en el primer arranque, un segundo arranque (Windows/Linux) mediante `tauri-plugin-single-instance`, y el Finder (macOS) como `RunEvent::Opened`, incluso con la aplicación ya abierta. La primera ventana acepta el primer archivo mientras aún está arrancando; un archivo ya abierto trae su ventana al frente; en el resto de casos cada archivo abre una ventana nueva (`src-tauri/src/open_files.rs`).

## «Mostrar en carpeta»

Tras una exportación, el diálogo de exportación muestra **Mostrar en carpeta** (acción `file.revealExport`, menú Archivo «Mostrar última exportación en carpeta»). Rust solo muestra archivos que haya exportado este proceso (`reveal.rs`): `open -R` (macOS), `explorer /select,` (Windows), `xdg-open <carpeta>` (Linux). Se ha omitido deliberadamente una hoja para compartir (diseño 030 E6).

## Avisos e informe de licencias

- **`THIRD-PARTY-NOTICES.txt`** (`pnpm notices`): textos de licencia de todos los componentes distribuidos —crates de Rust a través de dependencias normales de todas las plataformas objetivo y paquetes npm en tiempo de ejecución (incluido Lucide de `lucide-static`). Se incluye en cada paquete (`bundle.resources`) y en el diálogo Acerca de («Licencias de terceros…»). `pnpm notices:check` (en `pnpm check` y en el flujo de CI) falla si está desactualizado: **tras cualquier cambio de dependencias, ejecuta `pnpm notices` y haz commit del archivo**.
- **`docs/licenses.md`** (`pnpm licenses:report`): resumen de todas las licencias; `pnpm licenses:check` comprueba que esté al día y que cualquier licencia no estrictamente permisiva haya sido revisada (`REVIEWED`: crates MPL-2.0 de Tauri, sin modificaciones).

## Firma y notarización (preparadas, sin configurar)

Sin secretos, el flujo compila **sin firmar**: en macOS, clic derecho → Abrir; en Windows, SmartScreen «Más información» → «Ejecutar de todas formas». Los secretos se configuran en GitHub → Settings → Secrets and variables → Actions; son los mismos certificados que en Files and Folders, Comic Commander y editlicious.

| Secreto                                                      | Contenido                                                                    |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`            | `.p12` del certificado Developer ID Application (base64) y contraseña        |
| `APPLE_SIGNING_IDENTITY`                                     | p. ej. `Developer ID Application: … (TEAMID)`                                |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | recomendado para la notarización: clave API de App Store Connect             |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID`                | alternativa: Apple ID, contraseña específica de aplicación y Team ID         |
| `WINDOWS_CERTIFICATE`, `WINDOWS_CERTIFICATE_PASSWORD`        | `.pfx` (base64) y contraseña; el flujo configura `certificateThumbprint`     |

El sidecar MCP reside dentro del paquete de la aplicación y se firma junto con ella.

## Comprobación (aceptación)

| SO      | Qué comprobar                                                                                                  | Estado                                         |
| ------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Linux   | Compilar `.deb` y verificar el contenido (programa, sidecar, avisos, XML MIME, `.desktop`, `postinst`)         | compilado en contenedor (Prompt 030) y en CI   |
| macOS   | Instalar `.dmg`, iniciar; «Abrir con › AppIconic» sobre un `.icon`                                             | Marc (Mac)                                     |
| Windows | Instalar `-setup.exe` sin privilegios de administrador, iniciar, abrir `.icon` con doble clic                  | artefacto de CI, prueba pendiente              |
