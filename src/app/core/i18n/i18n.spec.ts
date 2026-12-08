// Übernommen aus editlicious src/app/core/i18n/i18n.spec.ts (Prompt 009), um den tiefen Proxy und 6 Sprachen ergänzt.
import { computed } from '@angular/core';
import { afterEach, describe, expect, it } from 'vitest';
import { language, phrasebook, plural, setLanguage, systemLanguage, translatable } from './i18n';

describe('i18n (design 015 E13)', () => {
  afterEach(() => setLanguage('en'));

  it('follows the language signal across all 6 languages, functions included', () => {
    const t = translatable(
      'test.a',
      { hi: 'Hello', n: (k: number) => `${k} files`, sub: { x: 'X' } },
      {
        de: { hi: 'Hallo', n: (k: number) => `${k} Dateien`, sub: { x: 'Ix' } },
        fr: { hi: 'Bonjour', n: (k: number) => `${k} fichiers`, sub: { x: 'X-fr' } },
        es: { hi: 'Hola', n: (k: number) => `${k} archivos`, sub: { x: 'X-es' } },
        pl: { hi: 'Cześć', n: (k: number) => `${k} plików`, sub: { x: 'X-pl' } },
        ru: { hi: 'Привет', n: (k: number) => `${k} файлов`, sub: { x: 'X-ru' } },
      },
    );
    const c = computed(() => t.hi);
    expect(c()).toBe('Hello');
    setLanguage('de');
    expect(language()).toBe('de');
    expect(document.documentElement.lang).toBe('de');
    expect(c()).toBe('Hallo');
    expect(t.n(3)).toBe('3 Dateien');
    expect(t.sub.x).toBe('Ix');

    setLanguage('fr');
    expect(document.documentElement.lang).toBe('fr');
    expect(c()).toBe('Bonjour');
    expect(t.n(3)).toBe('3 fichiers');

    setLanguage('es');
    expect(c()).toBe('Hola');

    setLanguage('pl');
    expect(c()).toBe('Cześć');

    setLanguage('ru');
    expect(document.documentElement.lang).toBe('ru');
    expect(c()).toBe('Привет');
    expect(t.sub.x).toBe('X-ru');
  });

  it('a kept sub-object follows the language (deep proxy)', () => {
    const t = translatable(
      'test.deep',
      { a: { b: { c: 'C', f: (n: number) => `${n} x` } }, list: ['one', 'two'] },
      {
        de: { a: { b: { c: 'Ce', f: (n: number) => `${n} mal` } }, list: ['eins', 'zwei'] },
        fr: { a: { b: { c: 'Cé', f: (n: number) => `${n} fois` } }, list: ['un', 'deux'] },
        es: { a: { b: { c: 'Ce-es', f: (n: number) => `${n} veces` } }, list: ['uno', 'dos'] },
        pl: { a: { b: { c: 'Ce-pl', f: (n: number) => `${n} razy` } }, list: ['jeden', 'dwa'] },
        ru: { a: { b: { c: 'Ц', f: (n: number) => `${n} раз` } }, list: ['один', 'два'] },
      },
    );
    const kept = t.a.b;
    const c = computed(() => kept.c);
    expect(c()).toBe('C');
    setLanguage('de');
    expect(c()).toBe('Ce');
    expect(kept.f(2)).toBe('2 mal');
    expect(t.list).toEqual(['eins', 'zwei']);
    setLanguage('fr');
    expect(c()).toBe('Cé');
    expect(kept.f(2)).toBe('2 fois');
    expect(t.list).toEqual(['un', 'deux']);
    expect(t.a.b).toBe(kept);
    expect(Object.keys(kept)).toEqual(['c', 'f']);
    expect(Object.entries(t.a.b)[0]).toEqual(['c', 'Cé']);
    expect(Object.hasOwn(t.a, 'b')).toBe(true);
  });

  it('falls back to English for a missing key', () => {
    const partial = { a: 'Ä' } as never;
    const t = translatable(
      'test.b',
      { a: 'A', b: 'B' },
      { de: partial, fr: partial, es: partial, pl: partial, ru: partial },
    );
    setLanguage('de');
    expect(t.a).toBe('Ä');
    expect(t.b).toBe('B');
  });

  it('phrase books translate by the English text in all languages', () => {
    const tr = phrasebook('test.c', {
      de: { Red: 'Rot' },
      fr: { Red: 'Rouge' },
      es: { Red: 'Rojo' },
      pl: { Red: 'Czerwony' },
      ru: { Red: 'Красный' },
    });
    expect(tr('Red')).toBe('Red');
    setLanguage('de');
    expect(tr('Red')).toBe('Rot');
    expect(tr('Blue')).toBe('Blue');
    setLanguage('fr');
    expect(tr('Red')).toBe('Rouge');
    setLanguage('es');
    expect(tr('Red')).toBe('Rojo');
    setLanguage('pl');
    expect(tr('Red')).toBe('Czerwony');
    setLanguage('ru');
    expect(tr('Red')).toBe('Красный');
  });

  it('system language detects all 6 locales and falls back to English', () => {
    expect(systemLanguage(['de-AT', 'en'])).toBe('de');
    expect(systemLanguage(['de'])).toBe('de');
    expect(systemLanguage(['en-GB'])).toBe('en');
    expect(systemLanguage(['fr-CA'])).toBe('fr');
    expect(systemLanguage(['es-MX'])).toBe('es');
    expect(systemLanguage(['pl-PL'])).toBe('pl');
    expect(systemLanguage(['ru-RU'])).toBe('ru');
    expect(systemLanguage(['ja-JP', 'pl'])).toBe('pl');
    expect(systemLanguage(['ja-JP', 'ko-KR'])).toBe('en');
    expect(systemLanguage([])).toBe('en');
  });

  it('plural handles Germanic, Romance and Slavic counts', () => {
    expect(plural(1, 'pl')).toBe('one');
    expect(plural(2, 'pl')).toBe('few');
    expect(plural(5, 'pl')).toBe('many');
    expect(plural(21, 'ru')).toBe('one');
    expect(plural(22, 'ru')).toBe('few');
    expect(plural(11, 'ru')).toBe('many');
    expect(plural(0, 'fr')).toBe('one');
    expect(plural(2, 'fr')).toBe('other');
  });
});
