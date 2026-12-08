> [English](README.md) · [Deutsch](README-de.md) · [Français](README-fr.md) · **[Español](README-es.md)** · [Polski](README-pl.md) · [Русский](README-ru.md)

# AppIconic

<img src="public/icon.svg" width="96" alt="Icono de AppIconic" align="right" />

Un editor de escritorio para iconos de aplicaciones en el formato **`.icon`** de Apple (Icon Composer): grupos y capas de gráficos SVG, rellenos de fondo, sombras y translucidez, con exportación a SVG y PNG – para macOS, Windows y Linux.

Desarrollado con **Tauri 2 + Angular 22 (zoneless, Signals) + Rust**. El documento SVG vive en el DOM del WebView (el navegador renderiza, analiza y mide); Rust se encarga de los archivos, paquetes `.icon` y ZIP, la exportación a PNG y las fuentes tipográficas.

![AppIconic con un icono abierto: comandos, jerarquía de capas, lienzo con guías de icono y propiedades](docs/screenshots/editor-light.png)

<details>
<summary>Apariencia oscura y diálogo de exportación</summary>

![La misma ventana en apariencia oscura](docs/screenshots/editor-dark.png)
![Diálogo de exportación: PNG o SVG, apariencia clara y oscura, tamaños y máscara de plataforma](docs/screenshots/export.png)

</details>

> Estado: la lista de comprobación [docs/FEATURES.md](docs/FEATURES.md) está completa salvo un editor de degradados (paridad con la aplicación original: [docs/parity.md](docs/parity.md)); hoja de ruta y prompts pendientes en [prompts/README.md](prompts/README.md).

**Qué ofrece:** abrir y guardar archivos `.icon` (paquete o ZIP) sin perder campos desconocidos; grupos, capas y sus recursos SVG en una jerarquía; seleccionar, mover, escalar y editar puntos en el lienzo con cuadrícula y ajuste magnético; herramientas de boceto al estilo de Fusion (líneas, rectángulos, círculos y arcos con cotas introducidas por teclado); propiedades de cada elemento SVG y del icono (relleno, sombra, translucidez, plataformas, apariencias); trazados de recorte, dibujo a mano alzada, texto a trazado y símbolos de Lucide; «Editar SVG…» con un editor de código; vectorizar una imagen (archivo, portapapeles o capa PNG) en formas SVG —rectángulos, círculos y degradados cuando los contiene— sobre una plantilla en el lienzo; exportación a PNG (resvg) y SVG.

La interfaz está disponible en 6 idiomas —alemán (`de`), inglés (`en`), francés (`fr`), español (`es`), polaco (`pl`) y ruso (`ru`), además de detección automática del idioma del sistema (`system`) con inglés como alternativa (intercambiable en tiempo de ejecución)— en apariencia clara y oscura. Los ajustes (⌘, / Ctrl+,) se guardan en `settings.json` y tus atajos personalizados en `keymap.json`, ambos en la carpeta de configuración de la aplicación.

**Control por IA (MCP):** un asistente como Claude Code o Claude Desktop puede controlar una instancia abierta de AppIconic —crear y abrir iconos, añadir formas, establecer el fondo, inspeccionar una vista previa y exportar— mediante las mismas acciones que los menús y el teclado, donde cada paso de la IA equivale a un paso de deshacer. Está desactivado por defecto; se configura en Ajustes → Control por IA, consulta [docs/es/mcp.md](docs/es/mcp.md).

## Desarrollo

Requisitos: Node ≥ 22.22.3, pnpm 10, Rust estable ≥ 1.93 y los [requisitos previos de Tauri](https://tauri.app/start/prerequisites/) de tu sistema operativo.

```sh
pnpm install
pnpm tauri dev      # aplicación con recarga en caliente (servidor de desarrollo en el puerto 1450)
pnpm start          # solo el frontend en el navegador (backend simulado con un .icon de ejemplo en memoria)
pnpm test           # pruebas unitarias (Vitest)
pnpm e2e            # pruebas de extremo a extremo (Playwright; una vez: pnpm e2e:install)
pnpm check          # formato, lint, pruebas, compilación, cargo fmt/clippy/test
pnpm tauri build    # paquete de publicación
```

Arquitectura y decisiones: [docs/es/architecture.md](docs/es/architecture.md). Publicación y distribución: [docs/es/release.md](docs/es/release.md). Reglas para colaboradores (y para Claude): [CLAUDE.md](CLAUDE.md).

## Licencia

[MIT](LICENSE) © 2026 Marc Kronberg. Componentes de terceros (incluidos los iconos Lucide, Tabler y Phosphor del selector de símbolos, ISC/MIT): [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
