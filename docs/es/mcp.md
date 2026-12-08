> [English](../mcp.md) · [Deutsch](../de/mcp.md) · [Français](../fr/mcp.md) · **[Español](mcp.md)** · [Polski](../pl/mcp.md) · [Русский](../ru/mcp.md)

# Control por IA (MCP)

AppIconic puede ser controlado por un asistente de IA como Claude Code o Claude Desktop a través del [Model Context Protocol](https://modelcontextprotocol.io) (prompt 018). La IA utiliza las **mismas acciones y comandos de documento** que los menús, el teclado y la paleta de comandos: crea o abre iconos, lee la jerarquía, añade formas, configura el fondo, examina una vista previa renderizada y exporta. Nunca simula clics de ratón, y **cada llamada de la IA es un único paso de deshacer** («Deshacer IA: Añadir círculo»).

## Activación

1. **Ajustes → Control por IA → «Permitir control por IA (MCP)».** Está desactivado por defecto; mientras permanezca desactivado, AppIconic no abre ningún puerto.
2. **Claude Desktop o Cursor – en un clic (prompt 086):** en la misma pestaña, bajo «Conectar una app de IA», elige la aplicación y pulsa **Configurar…**. AppIconic muestra el cambio en el archivo de configuración de la aplicación como un diff y solo lo escribe tras pulsar **Aplicar**: el resto de servidores y ajustes del archivo se conservan, el archivo original se guarda como copia de seguridad junto a él (`<nombre>.app-iconic-<hora>.bak`) y el archivo se sustituye de forma atómica. **Eliminar…** retira la entrada del mismo modo. Cierra y reinicia Claude Desktop después (Cursor recarga `mcp.json` por sí solo o tras un reinicio).

   | Aplicación     | Archivo de configuración (según la documentación oficial)                                                                                                                            |
   | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | Claude Desktop | macOS `~/Library/Application Support/Claude/claude_desktop_config.json`, Windows `%APPDATA%\Claude\claude_desktop_config.json`, Linux `~/.config/Claude/claude_desktop_config.json` |
   | Cursor         | `~/.cursor/mcp.json` (todos los sistemas; el archivo global, no el de un proyecto)                                                                                                   |

   La entrada es

   ```json
   {
     "mcpServers": {
       "app-iconic": {
         "command": "/Applications/AppIconic.app/Contents/MacOS/app-iconic-mcp"
       }
     }
   }
   ```

   (En Cursor se añade además `"type": "stdio"`). Un archivo de configuración con **comentarios** o un error de sintaxis no es JSON estándar: AppIconic informa del problema y no lo modifica; corrígelo a mano o añade la entrada manualmente. Las rutas están fijadas en la aplicación; nada desde la ventana puede elegir otro archivo.

3. **Claude Code:** copia la línea que se muestra allí en una terminal, por ejemplo:

   ```bash
   # macOS
   claude mcp add app-iconic -- "/Applications/AppIconic.app/Contents/MacOS/app-iconic-mcp"
   # Linux (deb/rpm)
   claude mcp add app-iconic -- "/usr/bin/app-iconic-mcp"
   # Windows
   claude mcp add app-iconic -- "C:\Users\<usuario>\AppData\Local\AppIconic\app-iconic-mcp.exe"
   ```

   Los ajustes muestran la ruta exacta de tu instalación. `claude mcp add --scope user …` lo deja disponible en todos los proyectos. Otros clientes MCP: ejecuta ese programa como servidor local (stdio).

4. **Probar conexión** inicia el programa auxiliar igual que una app de IA, ejecuta el intercambio MCP (`initialize`, `tools/list`) y solicita a la aplicación sus documentos, con un límite de 5 s por paso. Te indica si falta el programa auxiliar, si no responde o si funciona pero el control por IA está desactivado.

AppIconic debe estar en ejecución. La cabecera muestra **IA** mientras haya un asistente conectado. Haz clic en el distintivo (_Historial de IA_) para ver las últimas llamadas de IA de esta ventana: hora, herramienta, operación (id de acción, tipo de comando, formato —nunca el contenido—), resultado o código de error. Mientras el paso de una llamada siga siendo el último en el historial de deshacer, **Deshacer** revierte exactamente esa llamada. El historial solo se conserva en memoria (50 llamadas por ventana); _Borrar historial de IA_ lo vacía. _Desconectar IA_ (en ese panel emergente y en los ajustes) corta todas las conexiones; el distintivo permanece atenuado mientras haya historial. Un cliente que realice una llamada con AppIconic cerrado o con el ajuste desactivado recibe el error claro `not_running: AppIconic is not running, or AI control is off …`.

«Preguntar antes de que la IA guarde en una ubicación nueva o exporte» (activado por defecto) muestra una confirmación en la ventana antes de que la IA escriba un archivo fuera de la ruta propia del documento. Desactívalo para scripts desatendidos.

## Ejemplos de peticiones

> Crea un icono nuevo con un fondo azul oscuro y un sol naranja con un degradado radial en el centro, muéstrame una vista previa y expórtalo como PNG en 1024 y 64 px a ~/Desktop/icon.

El asistente llama entonces a `new_document`, `run_action icon.setFill`, `insert_svg` (o `run_command` + `run_action add.circle`), `render_preview` y `export_png`. Cada uno de esos pasos puede deshacerse con ⌘Z / Ctrl+Z.

> Reconstruye ~/Desktop/calculator.png como icono, tal como lo dibujaría un diseñador: rectángulos redondeados para el cuerpo, la pantalla y las teclas, las etiquetas como texto y el fondo como relleno del icono.

El asistente muestra la imagen con `set_template`, la observa con `get_template`, la dibuja con `insert_svg` / `run_action` y compara `render_preview` con la plantilla. También puede pedir a la aplicación que la vectorice primero: `run_action trace.image {source: "template", preset: "shapes"}` (prompt 087: reconoce rectángulos, círculos y degradados en un solo paso de deshacer; preajustes `shapes`, `detail`, `flat`, `pixel`, `mono` y las opciones del diálogo, p. ej. `speckle`, `dropBackground`). Los diálogos de archivo y el portapapeles de _Vectorizar imagen_ y _Plantilla_ no están disponibles para la IA.

## Herramientas

Los documentos corresponden a ventanas; su `id` es la etiqueta de la ventana (`"main"`, `"doc-2"`). Sin `id`, la herramienta actúa sobre la última ventana activa. Las coordenadas se expresan en unidades de icono del lienzo de 1024 × 1024.

| Herramienta                                                                                                                | Descripción                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `list_documents`, `new_document`, `open_document(path)`, `activate_document(id)`                                           | ventanas y documentos; `new_document` reutiliza una ventana sin modificar; `open_document` puede pedir confirmación al usuario                                                                                                                                                                                                                                                    |
| `save_document(id?, path?, format?)`                                                                                       | archivo propio o nueva ruta absoluta (`bundle` / `zip`; puede pedir confirmación al usuario)                                                                                                                                                                                                                                                                                      |
| `get_document(id?, icon_json?)`                                                                                            | nombre, ruta, revisión, paso de deshacer, selección, recursos, grupos/capas, `icon.json`                                                                                                                                                                                                                                                                                          |
| `get_tree(id?, max_nodes?)`                                                                                                | jerarquía con referencias de nodo `{asset, id}` (500 filas por defecto, máximo 5 000); primero el elemento más frontal, como en el panel; `z` = orden de pintado entre hermanos (0 = fondo)                                                                                                                                                                                       |
| `get_node(id?, node)`                                                                                                      | etiqueta, atributos, texto, hijos y cuadro delimitador en unidades de icono, medido por el navegador                                                                                                                                                                                                                                                                              |
| `get_asset_svg(id?, asset, max_chars?, node_ids?)`                                                                         | código fuente SVG (20 000 caracteres por defecto, máximo 200 000)                                                                                                                                                                                                                                                                                                                 |
| `get_selection(id?)`, `select(id?, nodes)`                                                                                 | selección                                                                                                                                                                                                                                                                                                                                                                         |
| `list_actions(id?)`, `run_action(id?, action, args?, expected_revision?)`                                                  | acciones de la aplicación con sus esquemas de argumentos, p. ej. `add.circle {cx, cy, r, fill}`, `icon.setFill {fill}`, `properties.set {name, value}`, `edit.undo`                                                                                                                                                                                                               |
| `run_command(id?, command, expected_revision?)`                                                                            | un comando de documento como JSON (`setAttributes`, `insertNode`, `setIconJsonValue`, `insertDefinition` …)                                                                                                                                                                                                                                                                       |
| `find_symbols(id?, query?, set?, limit?)`                                                                                  | símbolos de `lucide`, `tabler`, `phosphor` y los propios del usuario (`mine`) por nombre y etiquetas (40 por defecto, máximo 200; consulta vacía = usados recientemente) → `{set, id, name}` para `run_action add.symbol {set, id, size?, weight?, stroke?, x?, y?}` (084). Se permite guardar la selección (`symbols.save {name, tags?}`) y renombrar; no eliminar símbolos propios ni importar/exportar carpetas |
| `insert_svg(id?, markup, parent?, index?, expected_revision?)`                                                             | marcado SVG igual que _Añadir › Fragmento SVG_: saneado y centrado                                                                                                                                                                                                                                                                                                                |
| `render_preview(id?, size?, appearance?, tint?, mask?)`                                                                    | el icono como imagen PNG (el mismo renderizador que en la exportación)                                                                                                                                                                                                                                                                                                            |
| `set_template(id?, path?, opacity?, clear?)`                                                                               | muestra una imagen (PNG, JPEG, WebP; ruta absoluta, puede pedir confirmación al usuario como al abrir) como **plantilla** del lienzo: encajada en el lienzo 1024, semitransparente sobre las capas, sin formar parte del documento ni de su exportación (087)                                                                                                                     |
| `get_template(id?, size?)`                                                                                                 | la plantilla como imagen PNG (16…1024, 512 por defecto) con su ubicación en el lienzo, para compararla con `render_preview` (087)                                                                                                                                                                                                                                                 |
| `export_png(id?, dir, sizes?, appearances?, mask?, effects?, tint?, overwrite?)`, `export_svg(id?, dir, …)`                | exporta en una carpeta (puede pedir confirmación al usuario)                                                                                                                                                                                                                                                                                                                      |
| `export_package(id?, dir, format, platforms?, appearances?, mask?, effects?, overwrite?, monochrome?, background_groups?)` | `appiconset` (Xcode `AppIcon.appiconset`), `icns`, `ico` (078), `android` (carpeta `android/`: icono adaptativo, heredado, Play Store), `web` (carpeta `web/`: favicons, icono táctil, iconos PWA, manifiesto, fragmento HTML; 079) en una carpeta (puede pedir confirmación al usuario)                                                                                          |

`expected_revision` (obtenido de `get_document` o de la respuesta de la última escritura) protege frente a modificar un documento que haya sido editado mientras tanto: la llamada falla con `revision_conflict` y devuelve el estado actual.

## Seguridad

- `app-iconic-mcp` es un pequeño programa junto a la aplicación. Habla MCP por stdio y reenvía las llamadas a la aplicación en ejecución a través de **127.0.0.1** con una clave aleatoria de 256 bits que cambia en cada arranque; el puerto y la clave residen en `mcp.json` dentro de la carpeta de configuración de la aplicación, legible únicamente por tu usuario. Con el ajuste desactivado no existen ni puerto ni archivo.
- Sin shell ni acceso propio al sistema de archivos: abrir, guardar y exportar pasan por las mismas rutas verificadas que los diálogos (solo rutas absolutas). Los comandos de archivo de la aplicación solo aceptan rutas de orígenes de confianza (diálogos, Abrir reciente, el sistema, arrastrar y soltar —prompt 033—); una ruta que indique la IA en `open_document`, `save_document` o `export_*` pasa a serlo solo después de que el puente la haya verificado. Salir de la aplicación, el portapapeles del sistema, los diálogos de la ventana y modificar el propio control por IA no están disponibles para la IA.
- Todo lo que inserta la IA se sanea como cualquier SVG externo (sin scripts, manejadores de eventos ni referencias externas). Las respuestas están acotadas (caracteres, filas, 8 MiB por respuesta). El contenido de los documentos nunca se registra en logs.

## Para desarrolladores

- Código: crate `ai-mcp` (`src-tauri/mcp`: servidor stdio, puente, esquemas de herramientas con la instantánea `tools.snapshot.json`, `probe` = prueba de conexión), `src-tauri/src/mcp.rs` (enrutador entre ventanas), `mcp_commands.rs` (Tauri), `mcp_setup_commands.rs` + `ai-core` `mcp_clients` (configuración de Claude Desktop/Cursor), `src/app/features/mcp/` (herramientas en la ventana, historial, configuración). Diseño: `prompts/done/018-mcp-server.design.md`, `prompts/done/086-ki-einrichtung-verlauf.design.md`.
- Desarrollo: `pnpm mcp:sidecar:dev` compila `src-tauri/target/debug/app-iconic-mcp` junto a la aplicación de depuración (la misma que ejecuta `pnpm tauri dev`); la configuración y la prueba de conexión usan exactamente ese programa y avisan si falta. Publicaciones: `node scripts/mcp-sidecar.mjs [<target triple>]` coloca el sidecar en `src-tauri/binaries/`, y `tauri build --config src-tauri/tauri.sidecar.conf.json` lo empaqueta (`bundle.externalBin`, prompt 030).
- De extremo a extremo: `node scripts/mcp-e2e.mjs <sidecar> <out-dir>` controla un AppIconic en ejecución (con control por IA activado) a través del sidecar; `--expect-off` verifica el error cuando está desactivado.
