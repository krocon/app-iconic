> [English](README.md) · [Deutsch](README-de.md) · **[Français](README-fr.md)** · [Español](README-es.md) · [Polski](README-pl.md) · [Русский](README-ru.md)

# AppIconic

<img src="public/icon.svg" width="96" alt="Icône d’AppIconic" align="right" />

Un éditeur de bureau pour les icônes d’applications au format **`.icon`** d’Apple (Icon Composer) : groupes et calques
d’illustrations SVG, remplissages d’arrière-plan, ombres et translucidité, avec export en SVG et PNG – pour macOS,
Windows et Linux.

Développé avec **Tauri 2 + Angular 22 (zoneless, Signals) + Rust**. Le document SVG vit dans le DOM de la WebView (le
navigateur effectue le rendu, l’analyse et les mesures) ; Rust prend en charge les fichiers, les paquets `.icon` et les
archives ZIP, l’export PNG et les polices.

![AppIconic avec une icône ouverte : commandes, hiérarchie des calques, canevas avec repères d’icône, propriétés](docs/screenshots/editor-light.png)

<details>
<summary>Apparence sombre et boîte de dialogue d’export</summary>

![La même fenêtre en apparence sombre](docs/screenshots/editor-dark.png)
![Boîte de dialogue d’export : PNG ou SVG, apparence claire et sombre, tailles, masque de plateforme](docs/screenshots/export.png)

</details>

> État : la liste de contrôle [docs/FEATURES.md](docs/FEATURES.md) est terminée, à l’exception d’un éditeur de dégradés
> (parité avec l’application d’origine : [docs/parity.md](docs/parity.md)) ; feuille de route et prompts ouverts dans
> [prompts/README.md](prompts/README.md).

**Ce qu’il fait :** ouvrir et enregistrer des fichiers `.icon` (paquet ou ZIP) sans perdre les champs inconnus ; gérer
les groupes, les calques et leurs ressources SVG dans une hiérarchie ; sélectionner, déplacer, redimensionner et
modifier des points sur le canevas avec grille et alignement magnétique ; outils d’esquisse à la Fusion (lignes,
rectangles, cercles et arcs avec dimensions saisies au clavier) ; propriétés de chaque élément SVG et de l’icône
(remplissage, ombre, translucidité, plateformes, apparences) ; tracés de détourage, dessin à main levée, texte en tracé,
symboles Lucide ; « Modifier le SVG… » avec un éditeur de code ; vectoriser une image (fichier, presse-papiers, calque
PNG) en formes SVG – rectangles, cercles et dégradés lorsqu’elle en contient – par-dessus un modèle sur le canevas ;
exporter en PNG (resvg) et en SVG.

L’interface parle 6 langues – allemand (`de`), anglais (`en`), français (`fr`), espagnol (`es`), polonais (`pl`) et
russe (`ru`), ainsi que la détection automatique de la langue `system` avec repli sur l’anglais (modifiable à chaud) –
en apparence claire et sombre. Les paramètres (⌘, / Ctrl+,) sont enregistrés dans `settings.json` et vos propres
raccourcis dans `keymap.json` – tous deux dans le dossier de configuration de l’application.

**Contrôle IA (MCP) :** un assistant tel que Claude Code ou Claude Desktop peut piloter une instance ouverte
d’AppIconic – créer et ouvrir des icônes, ajouter des formes, définir l’arrière-plan, consulter un aperçu, exporter –
au moyen des mêmes actions que les menus et le clavier, chaque étape de l’IA constituant une étape d’annulation.
Désactivé par défaut ; configuration dans Paramètres → Contrôle IA, voir [docs/fr/mcp.md](docs/fr/mcp.md).

## Développement

Prérequis : Node ≥ 22.22.3, pnpm 10, Rust stable ≥ 1.93, ainsi que les
[prérequis Tauri](https://tauri.app/start/prerequisites/) de votre système d’exploitation.

```sh
pnpm install
pnpm tauri dev      # application avec rechargement à chaud (serveur de dev sur le port 1450)
pnpm start          # frontend seul dans le navigateur (backend simulé avec un .icon d’exemple en mémoire)
pnpm test           # tests unitaires (Vitest)
pnpm e2e            # tests de bout en bout (Playwright ; une fois : pnpm e2e:install)
pnpm check          # formatage, lint, tests, build, cargo fmt/clippy/test
pnpm tauri build    # paquet de publication
```

Architecture et décisions : [docs/fr/architecture.md](docs/fr/architecture.md). Publication et distribution :
[docs/fr/release.md](docs/fr/release.md). Règles pour les contributeurs (et Claude) : [CLAUDE.md](CLAUDE.md).

## Licence

[MIT](LICENSE) © 2026 Marc Kronberg. Œuvres tierces (dont les icônes Lucide, Tabler et Phosphor du sélecteur de
symboles, ISC/MIT) : [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
