> [English](../release.md) · [Deutsch](../de/release.md) · [Français](../fr/release.md) · [Español](../es/release.md) · [Polski](../pl/release.md) · **[Русский](release.md)**

# Релиз и распространение

> Состояние: промпт 030 (дизайн `prompts/done/030-release-distribution.design.md`), перенесено из editlicious
> (дизайн 012 + 014), а туда — из comic-commander-tauri и files-and-folders-tauri. **Теги, публикация и подписание —
> только с явного одобрения Марка** (CLAUDE.md §6). Лицензия: **MIT** (`LICENSE`, `license` в
> `Cargo.toml`/`package.json`, `bundle.license` в `tauri.conf.json`).

## Версия — единый источник

| Файл                                 | Версия                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------- |
| `package.json`                       | **Источник** (`"version"`)                                                |
| `src-tauri/tauri.conf.json`          | `"version": "../package.json"` — Tauri читает её оттуда (приложение, пакеты, «О программе») |
| `src-tauri/Cargo.toml`, `Cargo.lock` | копия для крейта `app-iconic`, задаётся скриптом `scripts/version.mjs`    |

```bash
pnpm version:set 0.2.0      # записывает package.json, Cargo.toml, Cargo.lock (без коммита и без тега)
pnpm version:check          # часть `pnpm check` и релизного workflow
```

## Конвейер сборки (`.github/workflows/release.yml`)

| Задание (Job)                          | Что делает                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Pre-flight**                         | проверяет совпадение версий (и совпадение с тегом), запускает все `scripts/*.test.mjs`, формирует примечания к релизу с момента последнего тега (сводка запуска и текст черновика)                                                                                                                                                                                                                                                                                                                      |
| **Packages (macos / linux / windows)** | `pnpm notices:check`, опциональное подписание, MCP-sidecar (`scripts/mcp-sidecar.mjs`), сборка через `tauri-action` с `--config src-tauri/tauri.sidecar.conf.json`; затем `scripts/collect-packages.mjs` (наличие всех типов пакетов, размеры, SHA-256). Linux: `.deb` содержит программу, sidecar, лицензионные уведомления, MIME-тип, `.desktop` с `%F`/`MimeType`, `postinst`. macOS: universal (x86_64 + arm64), sidecar, лицензионные уведомления, `.icon` как документ-пакет с рангом `Alternate`. Артефакт `packages-<os>` (14 дней) |
| **SHA256SUMS.txt**                     | единый файл контрольных сумм для всех пакетов, проверяемый через `sha256sum -c`                                                                                                                                                                                                                                                                                                                                                                                                                        |

| Триггер                                                                  | Результат                                                               |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Actions → **Release** → Run workflow, режим **`dry-run`** (по умолчанию) | только пакеты + контрольные суммы в виде артефактов — **без тега и без релиза** |
| Run workflow, режим **`draft`**                                          | дополнительно **черновик** релиза `vX.Y.Z`                              |
| Отправка тега `vX.Y.Z` (push)                                            | черновик для этого тега (тег должен совпадать с `package.json`)         |

Автоматическая публикация никогда не выполняется; версии `0.x` создаются как пререлиз (Pre-release).

## Порядок выпуска релиза

1. Ветка `main` зелёная (CI), и пробный запуск (`dry-run`) прошёл успешно.
2. Выполните `pnpm version:set X.Y.Z`, `pnpm notices`, `pnpm licenses:report`, `pnpm check`, коммит `chore: release X.Y.Z`.
3. Просмотрите примечания к релизу: `pnpm release:notes`.
4. Отправьте тег (`git tag vX.Y.Z && git push origin vX.Y.Z`) **или** запустите workflow вручную в режиме `draft`.
5. Установите и проверьте пакеты из черновика (см. ниже), затем опубликуйте черновик вручную.

## Пакеты по ОС (`tauri.conf.json` + `tauri.<os>.conf.json`)

| ОС      | Пакеты                      | Параметры                                                                                                  |
| ------- | --------------------------- | ---------------------------------------------------------------------------------------------------------- |
| macOS   | `.app`, `.dmg` (universal)  | `minimumSystemVersion` 12.0, Hardened Runtime, `entitlements.plist` (только файлы, выбранные пользователем) |
| Windows | `.msi`, `-setup.exe` (NSIS) | `installMode: currentUser`, английский/немецкий, WebView2 через бутстраппер                                |
| Linux   | `.deb`, `.rpm`, `.AppImage` | собирается на `ubuntu-22.04`; секция deb — `graphics`                                                      |

Локально: `pnpm tauri:build:mac` (universal), `pnpm tauri:build:mac:local`, `pnpm tauri:build:linux`,
`pnpm tauri:build:windows`; со вспомогательным процессом (sidecar) дополнительно `node scripts/mcp-sidecar.mjs` и
`--config src-tauri/tauri.sidecar.conf.json`.

## Ассоциация файлов `.icon`

| ОС      | Как реализовано                                                                                                                                                                                          | Эффект                                                                                                                    |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| macOS   | `src-tauri/Info.plist` (подмешивается Tauri): `CFBundleDocumentTypes` с расширением `icon`, `LSTypeIsPackage`, роль Editor, ранг **Alternate**                                                           | «Открыть в программе › AppIconic»; Icon Composer остаётся приложением по умолчанию. Собственный UTI не объявляется (идентификатор Apple не документирован) |
| Windows | `tauri.windows.conf.json` → `fileAssociations`                                                                                                                                                           | `.icon` открывается в AppIconic (там нет другого владельца расширения)                                                    |
| Linux   | `tauri.linux.conf.json`: `MimeType=application/x-icon-composer` + `/usr/share/mime/packages/app-iconic.xml` (шаблон `*.icon`, подкласс ZIP), `postinst`/`postrm` обновляют системные базы данных         | в файловом менеджере «Открыть в программе» (deb/rpm; AppImage без ассоциации)                                             |

Файлы попадают в приложение следующими путями: через командную строку при первом запуске, при повторном запуске
(Windows/Linux) через `tauri-plugin-single-instance`, из Finder (macOS) как событие `RunEvent::Opened` — в том числе
при уже запущенном приложении. Первое окно принимает первый файл, пока ещё идёт его запуск; уже открытый файл выводит
своё окно на передний план; во всех остальных случаях каждый файл открывается в новом окне
(`src-tauri/src/open_files.rs`).

## «Показать в папке»

После экспорта диалог экспорта показывает кнопку **Показать в папке** (действие `file.revealExport`, пункт меню Файл
«Show Last Export in Folder»). Rust показывает только те файлы, которые экспортировал этот процесс (`reveal.rs`):
`open -R` (macOS), `explorer /select,` (Windows), `xdg-open <каталог>` (Linux). Системное меню «Поделиться»
(Share-Sheet) осознанно не встраивалось (дизайн 030 E6).

## Уведомления о лицензиях и лицензионный отчёт

- **`THIRD-PARTY-NOTICES.txt`** (`pnpm notices`): тексты лицензий всех поставляемых компонентов — Rust-крейтов среди
  обычных зависимостей всех целевых платформ и npm-пакетов времени выполнения (включая Lucide из `lucide-static`).
  Включается в каждый пакет (`bundle.resources`) и доступен в диалоге «О программе» («Third-party licences…»).
  `pnpm notices:check` (в `pnpm check` и в workflow) завершается ошибкой, если файл устарел — **после любого изменения
  зависимостей запускайте `pnpm notices` и коммитьте обновлённый файл**.
- **`docs/licenses.md`** (`pnpm licenses:report`): сводка по всем лицензиям; `pnpm licenses:check` проверяет
  актуальность отчёта и то, что каждая не чисто пермиссивная лицензия прошла проверку (`REVIEWED`: крейты Tauri под
  MPL-2.0, без изменений).

## Подписание и нотаризация (подготовлено, не настроено)

Без секретов workflow собирает **неподписанные** пакеты: на macOS — правый клик → «Открыть»; на Windows — в SmartScreen
«Подробнее» → «Выполнить в любом случае». Секреты задаются в GitHub → Settings → Secrets and variables → Actions;
используются те же сертификаты, что и в Files and Folders, Comic Commander и editlicious.

| Секрет                                                       | Содержимое                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`            | `.p12` сертификата Developer ID Application (base64) и пароль                        |
| `APPLE_SIGNING_IDENTITY`                                     | например, `Developer ID Application: … (TEAMID)`                                     |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | рекомендуется для нотаризации: ключ API App Store Connect                            |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID`                | альтернатива: Apple ID, пароль приложения, Team ID                                   |
| `WINDOWS_CERTIFICATE`, `WINDOWS_CERTIFICATE_PASSWORD`        | `.pfx` (base64) и пароль; workflow сам устанавливает `certificateThumbprint`         |

MCP-sidecar находится внутри app-bundle и подписывается вместе с приложением.

## Проверка (приёмка)

| ОС      | Что проверять                                                                                    | Состояние                                      |
| ------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| Linux   | собрать `.deb`, проверить содержимое (программа, sidecar, уведомления, MIME-XML, `.desktop`, `postinst`) | собрано в контейнере (промпт 030) и в workflow |
| macOS   | установить `.dmg`, запустить; «Открыть в программе › AppIconic» на файле `.icon`                 | Марк (Mac)                                     |
| Windows | установить `-setup.exe` без прав администратора, запустить, открыть `.icon` двойным щелчком      | артефакт workflow, тестирование открыто        |
