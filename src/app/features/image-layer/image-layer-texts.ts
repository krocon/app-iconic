import { translatable } from '../../core/i18n/i18n';

/** Texts of "Import Image as Layer" / "Replace Layer Image" and the layer handles (prompt 080). */
const EN = {
  imported: (name: string) => `Imported “${name}” as a new layer.`,
  converted: (name: string) => `Imported “${name}” as a new layer (converted to PNG).`,
  replaced: (name: string) => `Replaced the image “${name}”.`,
  importFailed: 'The image could not be imported.',
  replaceFailed: 'The image could not be replaced.',
  notDecodable: 'The image could not be read.',
  invalidSvg: 'The file is not a valid SVG.',
  replaceNeedsRaster: 'Choose a PNG, JPEG or WebP image to replace a layer image.',
  noRasterLayer: 'Select a layer that shows a PNG image.',
  handles: {
    frame: 'Layer – drag to move',
    corner: 'Scale the layer about its centre',
  },
} as const;

export const IMAGE_LAYER_TEXTS = translatable('imageLayer', EN, {
  de: {
    imported: (name: string) => `„${name}“ als neue Ebene importiert.`,
    converted: (name: string) => `„${name}“ als neue Ebene importiert (nach PNG umgewandelt).`,
    replaced: (name: string) => `Bild „${name}“ ersetzt.`,
    importFailed: 'Das Bild konnte nicht importiert werden.',
    replaceFailed: 'Das Bild konnte nicht ersetzt werden.',
    notDecodable: 'Das Bild konnte nicht gelesen werden.',
    invalidSvg: 'Die Datei ist kein gültiges SVG.',
    replaceNeedsRaster: 'Zum Ersetzen eines Ebenenbilds ein PNG-, JPEG- oder WebP-Bild wählen.',
    noRasterLayer: 'Eine Ebene wählen, die ein PNG-Bild zeigt.',
    handles: {
      frame: 'Ebene – ziehen zum Verschieben',
      corner: 'Ebene um ihre Mitte skalieren',
    },
  },
  fr: {
    imported: (name: string) => `« ${name} » importé comme nouveau calque.`,
    converted: (name: string) => `« ${name} » importé comme nouveau calque (converti en PNG).`,
    replaced: (name: string) => `Image « ${name} » remplacée.`,
    importFailed: 'L’image n’a pas pu être importée.',
    replaceFailed: 'L’image n’a pas pu être remplacée.',
    notDecodable: 'L’image n’a pas pu être lue.',
    invalidSvg: 'Le fichier n’est pas un SVG valide.',
    replaceNeedsRaster:
      'Choisissez une image PNG, JPEG ou WebP pour remplacer l’image d’un calque.',
    noRasterLayer: 'Sélectionnez un calque contenant une image PNG.',
    handles: {
      frame: 'Calque – faites glisser pour déplacer',
      corner: 'Redimensionner le calque par rapport à son centre',
    },
  },
  es: {
    imported: (name: string) => `Se importó «${name}» como una nueva capa.`,
    converted: (name: string) => `Se importó «${name}» como una nueva capa (convertida a PNG).`,
    replaced: (name: string) => `Se reemplazó la imagen «${name}».`,
    importFailed: 'No se pudo importar la imagen.',
    replaceFailed: 'No se pudo reemplazar la imagen.',
    notDecodable: 'No se pudo leer la imagen.',
    invalidSvg: 'El archivo no es un SVG válido.',
    replaceNeedsRaster: 'Elige una imagen PNG, JPEG o WebP para reemplazar la imagen de una capa.',
    noRasterLayer: 'Selecciona una capa que muestre una imagen PNG.',
    handles: {
      frame: 'Capa: arrastra para mover',
      corner: 'Escalar la capa respecto a su centro',
    },
  },
  pl: {
    imported: (name: string) => `Zaimportowano „${name}” jako nową warstwę.`,
    converted: (name: string) =>
      `Zaimportowano „${name}” jako nową warstwę (przekonwertowano do PNG).`,
    replaced: (name: string) => `Zastąpiono obraz „${name}”.`,
    importFailed: 'Nie udało się zaimportować obrazu.',
    replaceFailed: 'Nie udało się zastąpić obrazu.',
    notDecodable: 'Nie udało się odczytać obrazu.',
    invalidSvg: 'Plik nie jest prawidłowym dokumentem SVG.',
    replaceNeedsRaster: 'Wybierz obraz PNG, JPEG lub WebP, aby zastąpić obraz warstwy.',
    noRasterLayer: 'Zaznacz warstwę wyświetlającą obraz PNG.',
    handles: {
      frame: 'Warstwa – przeciągnij, aby przesunąć',
      corner: 'Skaluj warstwę względem jej środka',
    },
  },
  ru: {
    imported: (name: string) => `Изображение «${name}» импортировано как новый слой.`,
    converted: (name: string) =>
      `Изображение «${name}» импортировано как новый слой (преобразовано в PNG).`,
    replaced: (name: string) => `Изображение «${name}» заменено.`,
    importFailed: 'Не удалось импортировать изображение.',
    replaceFailed: 'Не удалось заменить изображение.',
    notDecodable: 'Не удалось прочитать изображение.',
    invalidSvg: 'Файл не является корректным SVG.',
    replaceNeedsRaster: 'Выберите изображение PNG, JPEG или WebP, чтобы заменить изображение слоя.',
    noRasterLayer: 'Выберите слой с изображением PNG.',
    handles: {
      frame: 'Слой — перетащите, чтобы переместить',
      corner: 'Масштабировать слой относительно центра',
    },
  },
});
