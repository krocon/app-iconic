// Nach editlicious src/app/core/i18n/catalogs.spec.ts (Prompt 009).
import { describe, expect, it } from 'vitest';
import { ACTIONS } from '../actions/action-catalog';
import { ACTION_LABELS } from '../actions/action.service';
import { CATALOGS, PHRASEBOOKS, TRANSLATED_LANGUAGES } from './i18n';
import { P } from '../../features/properties/property-defs';
// every catalog registers itself on import
import '../errors/fs-error';
import '../../shared/controls/controls-texts';
import '../../features/about/about-texts';
import '../../features/align/align-texts';
import '../../features/canvas/canvas-texts';
import '../../features/clip/clip-texts';
import '../../features/color/color-texts';
import '../../features/commands/commands-texts';
import '../../features/constraints/constraint-texts';
import '../../features/corners/corners-texts';
import '../../features/dimension/dimension-texts';
import '../../features/document/undo/undo-texts';
import '../../features/effects/effects-texts';
import '../../features/export/export-texts';
import '../../features/files/files-texts';
import '../../features/fillet/fillet-texts';
import '../../features/gradient/gradient-texts';
import '../../features/hierarchy/hierarchy-texts';
import '../../features/image-layer/image-layer-texts';
import '../../features/inspector/inspector-texts';
import '../../features/live-fill/live-fill-texts';
import '../../features/mcp/mcp-texts';
import '../../features/menus/menus-texts';
import '../../features/mockups/mockups-texts';
import '../../features/offset/offset-texts';
import '../../features/path-edit/path-edit-texts';
import '../../features/pathfinder/pathfinder-texts';
import '../../features/pattern/pattern-texts';
import '../../features/pen/pen-texts';
import '../../features/preview/preview-texts';
import '../../features/properties/properties-texts';
import '../../features/recovery/recovery-texts';
import '../../features/settings/settings-texts';
import '../../features/shell/shell-texts';
import '../../features/sketch/sketch-texts';
import '../../features/start/start-texts';
import '../../features/svg-source/svg-source-texts';
import '../../features/template/template-texts';
import '../../features/text/text-texts';
import '../../features/tools/tools-texts';
import '../../features/trace/trace-texts';
import '../../features/transform/transform-texts';
import '../../features/trim/trim-texts';

/** Shape of a catalog: keys and value kinds (functions by arity). */
function shape(v: unknown): unknown {
  if (typeof v === 'function') return `fn/${v.length}`;
  if (typeof v === 'string') return 'string';
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === 'object') {
    return Object.fromEntries(
      Object.keys(v)
        .sort()
        .map((k) => [k, shape((v as Record<string, unknown>)[k])]),
    );
  }
  return typeof v;
}

const NAMES = [
  'about',
  'align',
  'canvas',
  'clip',
  'color',
  'commands',
  'constraints',
  'controls',
  'corners',
  'dimension',
  'effects',
  'errors',
  'export',
  'files',
  'fillet',
  'gradient',
  'hierarchy',
  'imageLayer',
  'inspector',
  'liveFill',
  'mcp',
  'menus',
  'mockups',
  'offset',
  'pathEdit',
  'pathfinder',
  'pattern',
  'pen',
  'properties',
  'recovery',
  'settings',
  'shell',
  'sketch',
  'smallPreview',
  'start',
  'svgSource',
  'template',
  'text',
  'tools',
  'trace',
  'transform',
  'trim',
  'undo',
  'undo.verbs',
];

describe('catalogs (design 015 E13)', () => {
  it('registers every catalog', () => {
    for (const name of NAMES) expect([...CATALOGS.keys()], name).toContain(name);
  });

  it('all 5 translated languages have exactly the keys and signatures of English', () => {
    for (const lang of TRANSLATED_LANGUAGES) {
      for (const [name, c] of CATALOGS) {
        if (name.startsWith('test.')) continue;
        expect(shape(c.tr[lang]), `${name} [${lang}]`).toEqual(shape(c.en));
      }
    }
  });

  it('texts in all 5 translated languages are not empty', () => {
    for (const lang of TRANSLATED_LANGUAGES) {
      for (const [name, c] of CATALOGS) {
        if (name.startsWith('test.')) continue;
        const walk = (v: unknown, path: string): void => {
          if (typeof v === 'string') expect(v.trim(), `${name}[${lang}].${path}`).not.toBe('');
          else if (typeof v === 'function') {
            // numbers fit most texts; one that wants a list says so by throwing
            let out: unknown;
            try {
              out = v(...Array.from({ length: v.length }, () => 2));
            } catch {
              out = v(...Array.from({ length: v.length }, () => ['a']));
            }
            expect(String(out).trim(), `${name}[${lang}].${path}()`).not.toBe('');
          } else if (v && typeof v === 'object') {
            for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
          }
        };
        walk(c.tr[lang], '');
      }
    }
  });

  it('every action has a label in all 5 translated languages, none for an action that does not exist', () => {
    const ids = new Set(ACTIONS.map((a) => a.id));
    for (const lang of TRANSLATED_LANGUAGES) {
      const labels = ACTION_LABELS[lang];
      expect(
        ACTIONS.map((a) => a.id).filter((id) => !labels[id]?.trim()),
        `missing action labels [${lang}]`,
      ).toEqual([]);
      expect(
        Object.keys(labels).filter((id) => !ids.has(id)),
        `unknown action labels [${lang}]`,
      ).toEqual([]);
    }
  });

  it('every property name has a phrase in all 5 translated languages', () => {
    const books = PHRASEBOOKS.get('properties.labels')!;
    const labels = [...new Set(Object.values(P).map((d) => d.label))];
    for (const lang of TRANSLATED_LANGUAGES) {
      const book = books[lang];
      expect(book, `phrasebook [${lang}]`).toBeDefined();
      expect(
        labels.filter((l) => !book[l]?.trim()),
        `missing property labels [${lang}]`,
      ).toEqual([]);
      for (const extra of ['Angle', 'Pivot X', 'Pivot Y']) {
        expect(book[extra]?.trim(), `${lang}.${extra}`).toBeTruthy();
      }
    }
  });
});
