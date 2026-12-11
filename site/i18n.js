(() => {
  'use strict';
  const STORAGE_KEY = 'app-iconic-site-lang';
  const SUPPORTED = ['en', 'de', 'fr', 'es', 'pl', 'ru'];

  const T = {
    en: {
      pageTitle: 'AppIconic — Desktop Editor for Apple .icon Bundles (Icon Composer)',
      metaDescription: 'Cross-platform desktop studio for Apple .icon bundles on macOS, Windows & Linux with SVG layers, CAD sketch tools, Pathfinder, auto-trace, MCP AI control, and resvg export.',
      skipLink: 'Skip to main content', navAria: 'Primary', navStudio: '3D Layers', navEditor: 'Editor', navTools: 'Vector Tools', navMcp: 'AI / MCP', navFaq: 'FAQ', navDownload: 'Download', themeToggleAria: 'Toggle color theme', langLabel: 'Language',
      heroEyebrow: 'Tauri 2 · Rust · Angular 22 · macOS, Windows & Linux',
      heroTitle: 'Craft layered Apple {{code:.icon}} bundles with vector precision.',
      heroLead: 'A full-featured Icon Composer studio for macOS, Windows, and Linux: live DOM SVG layers, CAD-grade sketch & Pathfinder tools, shadows & glass translucency, lossless roundtrip, and native {{code:resvg}} PNG/SVG export.',
      heroDownload: 'Download AppIconic', heroViaTc: 'Install via Tool Commander', heroGithub: 'Source on GitHub',
      specFormat: 'Native Format', specExport: 'Renderer', specAi: 'AI Bridge',
      btnExplode: 'Exploded 3D', btnFlat: 'Flat Mask', btnDarkIcon: 'Dark Icon', btnLightIcon: 'Light Icon',
      stackPauseAria: 'Pause 3D layer motion', stackPlayAria: 'Play 3D layer motion',
      stackTip: 'Move pointer across the 3D icon to inspect layers · Toggle Exploded / Flat / Light & Dark',
      edEyebrow: 'Real Desktop Workspace', edHeading: 'Three dockable panels, crisp icon guides, instant export.',
      edLead: 'Commands & sketch tools on the left, live .icon layer hierarchy beside it, 1024×1024 vector canvas with rulers & Smart Guides in the center, and full SVG + icon properties on the right.',
      shotTabsAria: 'Editor screenshots', shotDark: 'Dark Studio', shotLight: 'Light Studio', shotExport: 'Export Dialog',
      edDarkAlt: 'AppIconic dark workspace with vector canvas and blue Apple icon guides',
      edLightAlt: 'AppIconic light workspace showing the .icon bundle in light appearance',
      edExportAlt: 'AppIconic Export dialog with PNG/SVG sizes and Light/Dark appearances',
      toolsEyebrow: 'Vector Craft', toolsHeading: 'Fusion-style CAD precision meets Illustrator path tools.',
      f1Title: 'Lossless .icon Roundtrip', f1Desc: 'Open & save Apple {{code:.icon}} bundles or ZIP archives atomically while preserving every unknown field in {{code:icon.json}}.',
      f2Title: 'CAD Sketch & Smart Guides', f2Desc: '2-/3-Point rectangles, tangent circles & arcs with typed dimension fields, Magic Snap, Smart Guides, Trim/Extend, and Fillet/Chamfer.',
      f3Title: 'Pathfinder & Live Corners', f3Desc: 'Unite, Subtract, Intersect, Exclude, Shape Builder drag-merge, Knife cuts, Pen & Curvature tools, and interactive corner radius widgets.',
      f4Title: 'Image-to-SVG Auto-Trace', f4Desc: 'Paste screenshots or drop PNG/WebP artwork and trace them directly into crisp vector rectangles, circles, paths, and gradients.',
      f5Title: 'Shadows, Glass & Symbols', f5Desc: 'Live drop/inner shadows, blur, translucency preview, OKLCH color picker, document swatches, and built-in Lucide, Tabler & Phosphor symbols.',
      f6Title: 'Batch resvg PNG & SVG Export', f6Desc: 'Export Light & Dark variants across 16px–1024px in one click with optional Squircle/Circle platform masks powered by Rust {{code:resvg}}.',
      keysHeading: 'Muscle-Memory Vector Shortcuts', kSelect: 'Select / Direct point edit', kSketch: 'Line, Rectangle, Circle', kPen: 'Pen tool / Join paths', kPalette: 'Command Palette & custom keymap',
      mcpEyebrow: 'Model Context Protocol (Opt-In)', mcpHeading: 'Let Claude or any MCP agent sketch directly on your canvas.',
      mcpLead: 'Enable AI control in Settings → AI control to let Claude Code or Claude Desktop create icons, draw parametric geometry, adjust fills & shadows, inspect a live rendered preview, and export — every single AI step cleanly grouped as one undoable action.',
      faqEyebrow: 'Questions & Answers', faqHeading: 'Good to Know',
      faq1Q: 'Are .icon bundles compatible with Apple’s Icon Composer & Xcode?', faq1A: 'Yes. AppIconic reads and writes Apple’s .icon bundle and ZIP structure losslessly, keeping unknown fields in icon.json untouched so roundtrips with Xcode stay clean.',
      faq2Q: 'Does AppIconic work on Windows and Linux too?', faq2A: 'Yes! Unlike Apple’s macOS-only Icon Composer, AppIconic runs natively on macOS, Windows, and Linux with identical vector rendering and Rust resvg export.',
      faq3Q: 'Is AI/MCP control active by default?', faq3A: 'No. AI control is strictly off by default and only enabled when you opt in inside Settings → AI control.',
      footerLicense: 'MIT License © 2026 Marc Kronberg', footerTc: 'Tool Commander', footerAll: 'All Products',
    },
    de: {
      pageTitle: 'AppIconic — Desktop-Editor für Apple .icon-Bundles (Icon Composer)',
      metaDescription: 'Plattformübergreifendes Desktop-Studio für Apple .icon-Bundles auf macOS, Windows & Linux mit SVG-Ebenen, CAD-Zeichenwerkzeugen, Pathfinder, Auto-Trace, MCP-KI-Steuerung und resvg-Export.',
      skipLink: 'Zum Hauptinhalt springen', navAria: 'Hauptnavigation', navStudio: '3D-Ebenen', navEditor: 'Editor', navTools: 'Vektor-Tools', navMcp: 'KI / MCP', navFaq: 'FAQ', navDownload: 'Download', themeToggleAria: 'Farbschema umschalten', langLabel: 'Sprache',
      heroEyebrow: 'Tauri 2 · Rust · Angular 22 · macOS, Windows & Linux',
      heroTitle: 'Entwirf mehrschichtige Apple-{{code:.icon}}-Bundles mit Vektor-Präzision.',
      heroLead: 'Ein vollwertiges Icon-Composer-Studio für macOS, Windows und Linux: Live-DOM-SVG-Ebenen, CAD-Zeichenwerkzeuge & Pathfinder, Schatten & Transluzenz, verlustfreier Roundtrip und nativer {{code:resvg}}-Export.',
      heroDownload: 'AppIconic herunterladen', heroViaTc: 'Per Tool Commander installieren', heroGithub: 'Quellcode auf GitHub',
      specFormat: 'Natives Format', specExport: 'Renderer', specAi: 'KI-Brücke',
      btnExplode: '3D-Explosion', btnFlat: 'Flache Maske', btnDarkIcon: 'Dunkles Icon', btnLightIcon: 'Helles Icon',
      stackPauseAria: '3D-Ebenen-Bewegung pausieren', stackPlayAria: '3D-Ebenen-Bewegung abspielen',
      stackTip: 'Maus über das 3D-Icon bewegen, um Ebenen zu prüfen · Zwischen 3D / Flach / Hell & Dunkel wechseln',
      edEyebrow: 'Echter Desktop-Workspace', edHeading: 'Drei andockbare Panels, Apple-Icon-Guides, Sofort-Export.',
      edLead: 'Befehle & Zeichenwerkzeuge links, Live-.icon-Ebenenhierarchie daneben, 1024×1024-Vektor-Canvas mit Linealen & Smart Guides in der Mitte und alle SVG- & Icon-Eigenschaften rechts.',
      shotTabsAria: 'Editor-Screenshots', shotDark: 'Dunkles Studio', shotLight: 'Helles Studio', shotExport: 'Export-Dialog',
      edDarkAlt: 'AppIconic im dunklen Modus mit Vektor-Canvas und blauen Apple-Icon-Hilfslinien',
      edLightAlt: 'AppIconic im hellen Modus mit demselben .icon-Bundle',
      edExportAlt: 'AppIconic Export-Dialog für PNG/SVG, Hell/Dunkel und Größen von 16px bis 1024px',
      toolsEyebrow: 'Vektor-Handwerk', toolsHeading: 'Fusion-CAD-Präzision trifft Illustrator-Pfadwerkzeuge.',
      f1Title: 'Verlustfreier .icon-Roundtrip', f1Desc: 'Öffne & speichere Apple-{{code:.icon}}-Bundles oder ZIP-Archive atomar — inklusive aller unbekannten Felder in {{code:icon.json}}.',
      f2Title: 'CAD-Skizzen & Smart Guides', f2Desc: '2-/3-Punkt-Rechtecke, Tangenten-Kreise & Bögen mit Maßfeldern, Magic Snap, Smart Guides, Trimmen/Verlängern und Verrunden/Fasen.',
      f3Title: 'Pathfinder & Live Corners', f3Desc: 'Vereinigen, Abziehen, Schnittmenge, Shape Builder, Messer, Zeichenstift, Kurvenzeichner und Live-Ecken-Widgets.',
      f4Title: 'Bild-zu-SVG Auto-Trace', f4Desc: 'Füge Screenshots ein oder ziehe PNG/WebP ins Fenster und vektorisiere sie direkt in Formen, Pfade und Verläufe.',
      f5Title: 'Schatten, Glas & Symbole', f5Desc: 'Live-Schlagschatten, Unschärfe, Transluzenz-Vorschau, OKLCH-Farb-Popover, Dokumentfarben und Lucide-, Tabler- & Phosphor-Symbole.',
      f6Title: 'Batch-Export mit Rust resvg', f6Desc: 'Exportiere Hell- & Dunkel-Varianten in 16px–1024px mit optionalen Squircle-/Kreis-Plattformmasken in Millisekunden ({{code:resvg}}).',
      keysHeading: 'Schnelle Vektor-Shortcuts', kSelect: 'Auswahl / Direktauswahl Punkte', kSketch: 'Linie, Rechteck, Kreis', kPen: 'Zeichenstift / Pfade verbinden', kPalette: 'Befehlspalette & eigene Kürzel',
      mcpEyebrow: 'Model Context Protocol (Opt-In)', mcpHeading: 'Lass Claude oder jeden MCP-Agenten direkt auf deinem Canvas zeichnen.',
      mcpLead: 'Aktiviere KI-Steuerung unter Einstellungen → AI control, damit Claude Code oder Claude Desktop Icons anlegt, Geometrie zeichnet, Farben & Schatten anpasst, Vorschauen prüft und exportiert — jeder KI-Schritt sauber ein einzelner Undo-Schritt.',
      faqEyebrow: 'Fragen & Antworten', faqHeading: 'Gut zu wissen',
      faq1Q: 'Sind .icon-Bundles voll kompatibel mit Apples Icon Composer & Xcode?', faq1A: 'Ja. AppIconic liest und schreibt Apples .icon-Bundle- und ZIP-Struktur verlustfrei und lässt unbekannte Felder in icon.json unberührt.',
      faq2Q: 'Läuft AppIconic auch unter Windows und Linux?', faq2A: 'Ja! Anders als Apples reines macOS-Tool läuft AppIconic nativ auf macOS, Windows und Linux mit identischem Rendering und resvg-Export.',
      faq3Q: 'Ist die KI-/MCP-Steuerung standardmäßig aktiv?', faq3A: 'Nein. Die KI-Steuerung ist standardmäßig aus und wird nur auf ausdrücklichen Wunsch in den Einstellungen aktiviert.',
      footerLicense: 'MIT-Lizenz © 2026 Marc Kronberg', footerTc: 'Tool Commander', footerAll: 'Alle Produkte',
    },
    fr: {
      pageTitle: 'AppIconic — Éditeur de bureau pour bundles Apple .icon (Icon Composer)',
      metaDescription: 'Studio multiplateforme pour bundles Apple .icon sur macOS, Windows et Linux avec calques SVG, outils CAO, Pathfinder, vectorisation, contrôle MCP et export resvg.',
      skipLink: 'Aller au contenu principal', navAria: 'Navigation principale', navStudio: 'Calques 3D', navEditor: 'Éditeur', navTools: 'Outils vectoriels', navMcp: 'IA / MCP', navFaq: 'FAQ', navDownload: 'Télécharger', themeToggleAria: 'Changer le thème', langLabel: 'Langue',
      heroEyebrow: 'Tauri 2 · Rust · Angular 22 · macOS, Windows et Linux',
      heroTitle: 'Créez des bundles Apple {{code:.icon}} multicouches avec précision.',
      heroLead: 'Studio Icon Composer complet pour macOS, Windows et Linux : calques SVG en direct, esquisse façon CAO, Pathfinder, ombres, translucidité, aller-retour sans perte et export {{code:resvg}}.',
      heroDownload: 'Télécharger AppIconic', heroViaTc: 'Installer via Tool Commander', heroGithub: 'Code sur GitHub',
      specFormat: 'Format natif', specExport: 'Moteur', specAi: 'Pont IA',
      btnExplode: 'Vue 3D éclatée', btnFlat: 'Masque plat', btnDarkIcon: 'Icône sombre', btnLightIcon: 'Icône claire',
      stackPauseAria: 'Mettre en pause', stackPlayAria: 'Lancer',
      stackTip: 'Survolez l’icône 3D pour inspecter les calques · Basculez 3D / Plat / Clair & Sombre',
      edEyebrow: 'Espace de travail natif', edHeading: 'Trois panneaux ancrables, guides Apple et export instantané.',
      edLead: 'Outils à gauche, hiérarchie .icon en direct, canevas 1024×1024 au centre avec règles et Smart Guides, propriétés complètes à droite.',
      shotTabsAria: 'Captures de l’éditeur', shotDark: 'Studio sombre', shotLight: 'Studio clair', shotExport: 'Dialogue d’export',
      edDarkAlt: 'AppIconic en thème sombre', edLightAlt: 'AppIconic en thème clair', edExportAlt: 'Dialogue d’export PNG/SVG',
      toolsEyebrow: 'Précision vectorielle', toolsHeading: 'La rigueur CAO alliée aux outils vectoriels.',
      f1Title: 'Aller-retour .icon sans perte', f1Desc: 'Ouvrez et sauvegardez bundles {{code:.icon}} ou ZIP en préservant chaque champ de {{code:icon.json}}.',
      f2Title: 'Esquisse CAO & Smart Guides', f2Desc: 'Rectangles 2/3 points, cercles tangents, arcs cotés, Magic Snap, Trim/Extend et congés.',
      f3Title: 'Pathfinder & Coins dynamiques', f3Desc: 'Union, soustraction, Shape Builder, couteau, plume, courbure et rayons d’angle directs.',
      f4Title: 'Vectorisation d’images', f4Desc: 'Collez une capture ou déposez un PNG pour le convertir en formes vectorielles et dégradés.',
      f5Title: 'Ombres, verre & symboles', f5Desc: 'Ombres portées, flou, translucidité, sélecteur OKLCH et bibliothèques Lucide/Tabler/Phosphor.',
      f6Title: 'Export lot resvg PNG & SVG', f6Desc: 'Exportez Clair & Sombre de 16px à 1024px avec masques Squircle/Cercle via Rust {{code:resvg}}.',
      keysHeading: 'Raccourcis vectoriels', kSelect: 'Sélection / Édition de points', kSketch: 'Ligne, Rectangle, Cercle', kPen: 'Plume / Joindre tracés', kPalette: 'Palette de commandes',
      mcpEyebrow: 'Model Context Protocol (Opt-In)', mcpHeading: 'Laissez Claude dessiner directement sur votre canevas.',
      mcpLead: 'Activez le contrôle IA dans Paramètres pour que Claude crée des icônes, ajoute des formes, ajuste les couleurs et exporte — chaque étape IA étant annulable en un clic.',
      faqEyebrow: 'Questions fréquentes', faqHeading: 'Bon à savoir',
      faq1Q: 'Compatible avec Apple Icon Composer & Xcode ?', faq1A: 'Oui, lecture et écriture sans perte du format .icon et de icon.json.',
      faq2Q: 'Fonctionne sur Windows et Linux ?', faq2A: 'Oui, nativement sur macOS, Windows et Linux avec le même rendu et export resvg.',
      faq3Q: 'Le contrôle MCP est-il activé par défaut ?', faq3A: 'Non, il est désactivé par défaut et opt-in dans les paramètres.',
      footerLicense: 'Licence MIT © 2026 Marc Kronberg', footerTc: 'Tool Commander', footerAll: 'Tous les produits',
    },
    es: {
      pageTitle: 'AppIconic — Editor de escritorio para paquetes Apple .icon (Icon Composer)',
      metaDescription: 'Estudio multiplataforma para paquetes Apple .icon en macOS, Windows y Linux con capas SVG, herramientas CAD, Pathfinder, vectorización, control MCP y exportación resvg.',
      skipLink: 'Saltar al contenido principal', navAria: 'Navegación principal', navStudio: 'Capas 3D', navEditor: 'Editor', navTools: 'Herramientas', navMcp: 'IA / MCP', navFaq: 'FAQ', navDownload: 'Descargar', themeToggleAria: 'Cambiar tema', langLabel: 'Idioma',
      heroEyebrow: 'Tauri 2 · Rust · Angular 22 · macOS, Windows y Linux',
      heroTitle: 'Diseña paquetes Apple {{code:.icon}} multicapa con precisión vectorial.',
      heroLead: 'Un estudio completo de Icon Composer para macOS, Windows y Linux: capas SVG vivas, boceto estilo CAD y Pathfinder, sombras, translucidez y exportación nativa con {{code:resvg}}.',
      heroDownload: 'Descargar AppIconic', heroViaTc: 'Instalar con Tool Commander', heroGithub: 'Código en GitHub',
      specFormat: 'Formato nativo', specExport: 'Motor', specAi: 'Puente IA',
      btnExplode: 'Capas 3D', btnFlat: 'Máscara plana', btnDarkIcon: 'Icono oscuro', btnLightIcon: 'Icono claro',
      stackPauseAria: 'Pausar', stackPlayAria: 'Reproducir',
      stackTip: 'Mueve el puntero sobre el icono 3D para inspeccionar capas · Alterna 3D / Plano / Claro y Oscuro',
      edEyebrow: 'Espacio de trabajo nativo', edHeading: 'Tres paneles acoplables, guías de Apple y exportación al instante.',
      edLead: 'Herramientas a la izquierda, jerarquía .icon viva al lado, lienzo vectorial 1024×1024 en el centro y propiedades completas a la derecha.',
      shotTabsAria: 'Capturas del editor', shotDark: 'Estudio oscuro', shotLight: 'Estudio claro', shotExport: 'Diálogo Exportar',
      edDarkAlt: 'AppIconic en modo oscuro', edLightAlt: 'AppIconic en modo claro', edExportAlt: 'Diálogo de exportación PNG/SVG',
      toolsEyebrow: 'Artesanía vectorial', toolsHeading: 'Precisión CAD estilo Fusion junto a herramientas de trazado.',
      f1Title: 'Ida y vuelta .icon sin pérdida', f1Desc: 'Abre y guarda paquetes {{code:.icon}} o ZIP preservando cada campo de {{code:icon.json}}.',
      f2Title: 'Boceto CAD y Smart Guides', f2Desc: 'Rectángulos de 2/3 puntos, círculos tangentes, arcos con cotas, Magic Snap y empalmes.',
      f3Title: 'Pathfinder y esquinas vivas', f3Desc: 'Unir, restar, intersecar, Shape Builder, cuchilla, pluma, curvatura y radios en vivo.',
      f4Title: 'Auto-trazado de imagen a SVG', f4Desc: 'Pega capturas o arrastra PNG/WebP para convertirlos en formas vectoriales y degradados.',
      f5Title: 'Sombras, cristal y símbolos', f5Desc: 'Sombras en vivo, desenfoque, translucidez, selector OKLCH y símbolos Lucide/Tabler/Phosphor.',
      f6Title: 'Exportación por lotes con resvg', f6Desc: 'Exporta Claro y Oscuro de 16px a 1024px con máscaras Squircle/Círculo vía Rust {{code:resvg}}.',
      keysHeading: 'Atajos vectoriales', kSelect: 'Selección / Edición de puntos', kSketch: 'Línea, Rectángulo, Círculo', kPen: 'Pluma / Unir trazos', kPalette: 'Paleta de comandos',
      mcpEyebrow: 'Model Context Protocol (Opcional)', mcpHeading: 'Deja que Claude dibuje directamente en tu lienzo.',
      mcpLead: 'Activa el control IA en Ajustes para que Claude cree iconos, trace geometría paramétrica, ajuste sombras y exporte — cada paso IA se deshace en un clic.',
      faqEyebrow: 'Preguntas frecuentes', faqHeading: 'Información útil',
      faq1Q: '¿Es compatible con Apple Icon Composer y Xcode?', faq1A: 'Sí, lectura y escritura sin pérdida de paquetes .icon e icon.json.',
      faq2Q: '¿Funciona en Windows y Linux?', faq2A: 'Sí, de forma nativa en macOS, Windows y Linux con idéntico motor resvg.',
      faq3Q: '¿Está activo el control MCP por defecto?', faq3A: 'No, permanece desactivado hasta que lo habilites en Ajustes.',
      footerLicense: 'Licencia MIT © 2026 Marc Kronberg', footerTc: 'Tool Commander', footerAll: 'Todos los productos',
    },
    pl: {
      pageTitle: 'AppIconic — Edytor desktopowy dla pakietów Apple .icon (Icon Composer)',
      metaDescription: 'Wieloplatformowe studio dla pakietów Apple .icon na macOS, Windows i Linux z warstwami SVG, narzędziami CAD, Pathfinderem, wektoryzacją, MCP i eksportem resvg.',
      skipLink: 'Przejdź do głównej treści', navAria: 'Nawigacja główna', navStudio: 'Warstwy 3D', navEditor: 'Edytor', navTools: 'Narzędzia', navMcp: 'AI / MCP', navFaq: 'FAQ', navDownload: 'Pobierz', themeToggleAria: 'Przełącz motyw', langLabel: 'Język',
      heroEyebrow: 'Tauri 2 · Rust · Angular 22 · macOS, Windows i Linux',
      heroTitle: 'Twórz warstwowe pakiety Apple {{code:.icon}} z precyzją wektorową.',
      heroLead: 'Kompletne studio Icon Composer dla macOS, Windows i Linux: żywe warstwy SVG, szkicowanie CAD i Pathfinder, cienie, przezroczystość oraz eksport {{code:resvg}}.',
      heroDownload: 'Pobierz AppIconic', heroViaTc: 'Zainstaluj przez Tool Commander', heroGithub: 'Kod na GitHubie',
      specFormat: 'Format natywny', specExport: 'Silnik', specAi: 'Most AI',
      btnExplode: 'Widok 3D', btnFlat: 'Płaska maska', btnDarkIcon: 'Ciemna ikona', btnLightIcon: 'Jasna ikona',
      stackPauseAria: 'Wstrzymaj', stackPlayAria: 'Odtwórz',
      stackTip: 'Przesuń kursor po ikonie 3D, aby obejrzeć warstwy · Przełączaj 3D / Płasko / Jasny i Ciemny',
      edEyebrow: 'Prawdziwe środowisko desktopowe', edHeading: 'Trzy panele dokowane, prowadnice Apple i szybki eksport.',
      edLead: 'Narzędzia po lewej, hierarchia warstw .icon obok, płótno 1024×1024 z linijkami i Smart Guides na środku oraz właściwości po prawej.',
      shotTabsAria: 'Zrzuty edytora', shotDark: 'Ciemne studio', shotLight: 'Jasne studio', shotExport: 'Okno eksportu',
      edDarkAlt: 'AppIconic w ciemnym motywie', edLightAlt: 'AppIconic w jasnym motywie', edExportAlt: 'Okno eksportu PNG/SVG',
      toolsEyebrow: 'Rzemiosło wektorowe', toolsHeading: 'Precyzja CAD jak w Fusion połączona z narzędziami krzywych.',
      f1Title: 'Bezstratny zapis .icon', f1Desc: 'Otwieraj i zapisuj pakiety {{code:.icon}} lub ZIP bez utraty nieznanych pól w {{code:icon.json}}.',
      f2Title: 'Szkicowanie CAD i Smart Guides', f2Desc: 'Prostokąty 2/3-punktowe, okręgi styczne, łuki z wymiarami, Magic Snap, Trim i zaokrąglenia.',
      f3Title: 'Pathfinder i Live Corners', f3Desc: 'Sumowanie, odejmowanie, Shape Builder, nóż, pióro, krzywizna i interaktywne narożniki.',
      f4Title: 'Auto-Trace obrazu do SVG', f4Desc: 'Wklejaj zrzuty lub upuszczaj PNG/WebP i zamieniaj je w kształty wektorowe oraz gradienty.',
      f5Title: 'Cienie, szkło i symbole', f5Desc: 'Cienie na żywo, rozmycie, przezroczystość, próbnik OKLCH oraz ikony Lucide/Tabler/Phosphor.',
      f6Title: 'Eksport zbiorczy Rust resvg', f6Desc: 'Eksportuj wersje Jasną i Ciemną 16px–1024px z maskami Squircle/Koło przez {{code:resvg}}.',
      keysHeading: 'Skróty wektorowe', kSelect: 'Zaznaczenie / Edycja punktów', kSketch: 'Linia, Prostokąt, Okrąg', kPen: 'Pióro / Łączenie ścieżek', kPalette: 'Paleta poleceń',
      mcpEyebrow: 'Model Context Protocol (Opcjonalny)', mcpHeading: 'Pozwól Claude rysować bezpośrednio na płótnie.',
      mcpLead: 'Włącz sterowanie AI w Ustawieniach, aby Claude tworzył ikony, rysował kształty, zmieniał cienie i eksportował — każdy krok AI to jedno Cofnij.',
      faqEyebrow: 'Pytania i odpowiedzi', faqHeading: 'Warto wiedzieć',
      faq1Q: 'Czy pakiety .icon są zgodne z Apple Icon Composer i Xcode?', faq1A: 'Tak, pełny bezstratny zapis i odczyt formatu .icon oraz icon.json.',
      faq2Q: 'Czy działa na Windows i Linux?', faq2A: 'Tak, natywnie na macOS, Windows i Linux z identycznym silnikiem resvg.',
      faq3Q: 'Czy sterowanie MCP jest włączone domyślnie?', faq3A: 'Nie, domyślnie jest wyłączone i wymaga włączenia w ustawieniach.',
      footerLicense: 'Licencja MIT © 2026 Marc Kronberg', footerTc: 'Tool Commander', footerAll: 'Wszystkie produkty',
    },
    ru: {
      pageTitle: 'AppIconic — Настольный редактор пакетов Apple .icon (Icon Composer)',
      metaDescription: 'Кроссплатформенная студия для пакетов Apple .icon на macOS, Windows и Linux со слоями SVG, инструментами CAD, Pathfinder, трассировкой, MCP и экспортом resvg.',
      skipLink: 'Перейти к основному содержанию', navAria: 'Основная навигация', navStudio: '3D-слои', navEditor: 'Редактор', navTools: 'Инструменты', navMcp: 'ИИ / MCP', navFaq: 'FAQ', navDownload: 'Скачать', themeToggleAria: 'Переключить тему', langLabel: 'Язык',
      heroEyebrow: 'Tauri 2 · Rust · Angular 22 · macOS, Windows и Linux',
      heroTitle: 'Создавайте многослойные пакеты Apple {{code:.icon}} с векторной точностью.',
      heroLead: 'Полноценная студия Icon Composer для macOS, Windows и Linux: живые слои SVG, CAD-инструменты и Pathfinder, тени и полупрозрачность, сохранение без потерь и нативный экспорт {{code:resvg}}.',
      heroDownload: 'Скачать AppIconic', heroViaTc: 'Установить через Tool Commander', heroGithub: 'Исходный код на GitHub',
      specFormat: 'Формат', specExport: 'Рендерер', specAi: 'ИИ-мост',
      btnExplode: '3D-слои', btnFlat: 'Плоская маска', btnDarkIcon: 'Тёмная иконка', btnLightIcon: 'Светлая иконка',
      stackPauseAria: 'Пауза', stackPlayAria: 'Запуск',
      stackTip: 'Проведите курсором по 3D-иконке для осмотра слоёв · Переключайте 3D / Плоско / Светлая и Тёмная',
      edEyebrow: 'Реальное рабочее пространство', edHeading: 'Три панели, направляющие Apple и мгновенный экспорт.',
      edLead: 'Инструменты слева, живая иерархия слоёв .icon рядом, холст 1024×1024 с линейками и Smart Guides в центре и свойства справа.',
      shotTabsAria: 'Скриншоты редактора', shotDark: 'Тёмная студия', shotLight: 'Светлая студия', shotExport: 'Диалог экспорта',
      edDarkAlt: 'AppIconic в тёмной теме', edLightAlt: 'AppIconic в светлой теме', edExportAlt: 'Диалог экспорта PNG/SVG',
      toolsEyebrow: 'Векторное мастерство', toolsHeading: 'Точность CAD в стиле Fusion и инструменты работы с контурами.',
      f1Title: 'Roundtrip .icon без потерь', f1Desc: 'Открытие и атомарное сохранение {{code:.icon}} и ZIP с сохранением всех полей {{code:icon.json}}.',
      f2Title: 'CAD-эскизы и Smart Guides', f2Desc: 'Прямоугольники по 2/3 точкам, касательные окружности, дуги с размерами, Magic Snap и фаски.',
      f3Title: 'Pathfinder и Live Corners', f3Desc: 'Объединение, вычитание, Shape Builder, нож, перо, кривые и живые скругления углов.',
      f4Title: 'Трассировка изображений в SVG', f4Desc: 'Вставляйте скриншоты или PNG/WebP и преобразуйте их в векторные фигуры и градиенты.',
      f5Title: 'Тени, стекло и символы', f5Desc: 'Живые тени, размытие, полупрозрачность, палитра OKLCH и иконки Lucide/Tabler/Phosphor.',
      f6Title: 'Пакетный экспорт Rust resvg', f6Desc: 'Экспорт светлой и тёмной версий от 16px до 1024px с масками Squircle/Круг через {{code:resvg}}.',
      keysHeading: 'Горячие клавиши', kSelect: 'Выбор / Правка узлов', kSketch: 'Линия, Прямоугольник, Круг', kPen: 'Перо / Соединить контуры', kPalette: 'Палитра команд',
      mcpEyebrow: 'Model Context Protocol (Опционально)', mcpHeading: 'Позвольте Claude рисовать прямо на вашем холсте.',
      mcpLead: 'Включите управление ИИ в Настройках, чтобы Claude создавал иконки, чертил геометрию, настраивал тени и экспортировал — каждый шаг ИИ отменяется одним Undo.',
      faqEyebrow: 'Вопросы и ответы', faqHeading: 'Полезно знать',
      faq1Q: 'Совместимы ли пакеты .icon с Apple Icon Composer и Xcode?', faq1A: 'Да, чтение и запись формата .icon и icon.json выполняются полностью без потерь.',
      faq2Q: 'Работает ли AppIconic на Windows и Linux?', faq2A: 'Да, нативно на macOS, Windows и Linux с идентичным рендерингом resvg.',
      faq3Q: 'Включено ли управление MCP по умолчанию?', faq3A: 'Нет, оно отключено по умолчанию и включается только по вашему желанию в настройках.',
      footerLicense: 'Лицензия MIT © 2026 Marc Kronberg', footerTc: 'Tool Commander', footerAll: 'Все продукты',
    },
  };

  let activeLang = 'en';
  const norm = (r) => { if (!r || typeof r !== 'string') return null; const b = r.trim().toLowerCase().split(/[-_]/)[0]; return SUPPORTED.includes(b) ? b : null; };
  const detect = () => {
    try { const u = norm(new URLSearchParams(location.search).get('lang')); if (u) return u; } catch {}
    try { const s = norm(localStorage.getItem(STORAGE_KEY)); if (s) return s; } catch {}
    for (const c of (navigator.languages || [navigator.language])) { const m = norm(c); if (m) return m; }
    return 'en';
  };
  const render = (el, tpl) => {
    const rx = /\{\{code:([^}]+)\}\}/g;
    if (!rx.test(tpl)) { el.textContent = tpl; return; }
    rx.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0, m = rx.exec(tpl);
    while (m) {
      if (m.index > last) frag.appendChild(document.createTextNode(tpl.slice(last, m.index)));
      const code = document.createElement('code'); code.textContent = m[1]; frag.appendChild(code);
      last = m.index + m[0].length; m = rx.exec(tpl);
    }
    if (last < tpl.length) frag.appendChild(document.createTextNode(tpl.slice(last)));
    el.replaceChildren(frag);
  };
  window.__AI_I18N_GET__ = (k) => (T[activeLang] || T.en)[k] ?? T.en[k] ?? '';
  function apply(lang, persist) {
    activeLang = norm(lang) || 'en';
    const d = T[activeLang] || T.en;
    document.documentElement.lang = activeLang;
    document.title = d.pageTitle;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', d.metaDescription);
    document.querySelectorAll('[data-i18n]').forEach((el) => { const v = d[el.getAttribute('data-i18n')]; if (typeof v === 'string') render(el, v); });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => { const v = d[el.getAttribute('data-i18n-aria-label')]; if (typeof v === 'string') el.setAttribute('aria-label', v); });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => { const v = d[el.getAttribute('data-i18n-alt')]; if (typeof v === 'string') el.setAttribute('alt', v); });
    const sel = document.getElementById('site-lang-select');
    if (sel && sel.value !== activeLang) sel.value = activeLang;
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, activeLang); } catch {}
      try { const u = new URL(location.href); u.searchParams.set('lang', activeLang); history.replaceState(null, '', u.toString()); } catch {}
    }
  }
  const init = () => {
    apply(detect(), false);
    const sel = document.getElementById('site-lang-select');
    if (sel) sel.addEventListener('change', (e) => {
      const next = e.target.value;
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.startViewTransition(() => apply(next, true));
      } else apply(next, true);
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
