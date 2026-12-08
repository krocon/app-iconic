import { translatable } from '../../core/i18n/i18n';

/** Texts of the canvas template (prompt 087 E12). */
const EN = {
  set: (name: string) => `“${name}” is the template now (View › Template).`,
  failed: 'The template could not be set.',
  notDecodable: 'The image could not be read.',
  noClipboardImage: 'The clipboard holds no image.',
  noRasterLayer: 'Select a layer that shows a PNG image.',
  image: 'Template',
  opacity: (percent: number) => `Template Opacity: ${percent} %`,
} as const;

export const TEMPLATE_TEXTS = translatable('template', EN, {
  de: {
    set: (name: string) => `„${name}“ ist jetzt die Vorlage (Ansicht › Vorlage).`,
    failed: 'Die Vorlage konnte nicht gesetzt werden.',
    notDecodable: 'Das Bild konnte nicht gelesen werden.',
    noClipboardImage: 'Die Zwischenablage enthält kein Bild.',
    noRasterLayer: 'Eine Ebene wählen, die ein PNG-Bild zeigt.',
    image: 'Vorlage',
    opacity: (percent: number) => `Deckkraft der Vorlage: ${percent} %`,
  },
  fr: {
    set: (name: string) => `« ${name} » est désormais le modèle (Affichage › Modèle).`,
    failed: 'Impossible de définir le modèle.',
    notDecodable: 'Impossible de lire l’image.',
    noClipboardImage: 'Le presse-papiers ne contient aucune image.',
    noRasterLayer: 'Sélectionnez un calque contenant une image PNG.',
    image: 'Modèle',
    opacity: (percent: number) => `Opacité du modèle : ${percent} %`,
  },
  es: {
    set: (name: string) => `«${name}» es ahora la plantilla (Ver › Plantilla).`,
    failed: 'No se pudo establecer la plantilla.',
    notDecodable: 'No se pudo leer la imagen.',
    noClipboardImage: 'El portapapeles no contiene ninguna imagen.',
    noRasterLayer: 'Selecciona una capa que muestre una imagen PNG.',
    image: 'Plantilla',
    opacity: (percent: number) => `Opacidad de la plantilla: ${percent} %`,
  },
  pl: {
    set: (name: string) => `„${name}” jest teraz szablonem (Widok › Szablon).`,
    failed: 'Nie udało się ustawić szablonu.',
    notDecodable: 'Nie udało się odczytać obrazu.',
    noClipboardImage: 'Schowek nie zawiera obrazu.',
    noRasterLayer: 'Zaznacz warstwę wyświetlającą obraz PNG.',
    image: 'Szablon',
    opacity: (percent: number) => `Krycie szablonu: ${percent} %`,
  },
  ru: {
    set: (name: string) => `«${name}» теперь используется как шаблон (Вид › Шаблон).`,
    failed: 'Не удалось задать шаблон.',
    notDecodable: 'Не удалось прочитать изображение.',
    noClipboardImage: 'В буфере обмена нет изображения.',
    noRasterLayer: 'Выберите слой с изображением PNG.',
    image: 'Шаблон',
    opacity: (percent: number) => `Непрозрачность шаблона: ${percent} %`,
  },
});
