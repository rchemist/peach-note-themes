/*
 * `node check.mjs` looks at every theme, `node check.mjs <folder>` at one of themes/, and says in
 * plain words what is wrong. The reader is the app's own (parser.mjs).
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { data, folders, packed, sent, themes } from './pack.mjs';
import { base64Size, contrast, deriveVars, MAX_PICTURE_BYTES, MAX_PICTURE_SIDE, MAX_THEME_BYTES, parseHex, parseTheme, passedOver, ThemeRefused } from './parser.mjs';

const KB = (n) => `${Math.ceil(n / 1024)} KB`;
/** Of every theme offered here (README.md). */
const LICENCE = 'CC BY 4.0';
const MAX_PREVIEW = 36 * 1024;

/** What is wrong with a picture's size in pixels, or null. */
function side(picture) {
  const body = typeof picture === 'string' ? /^data:image\/\w+;base64,(.*)$/.exec(picture)?.[1] : undefined;
  if (!body) return null;
  const size = base64Size(body);
  if (!size) return 'cannot be read: the file is damaged, or is not a PNG, JPEG or WebP inside';
  return size.width > MAX_PICTURE_SIDE || size.height > MAX_PICTURE_SIDE ? `is ${size.width} by ${size.height} pixels; at most ${MAX_PICTURE_SIDE} each way` : null;
}

/** What was last offered, by id: catalog.json as it was before this change. */
function offered() {
  const file = new URL('catalog.json', import.meta.url);
  return existsSync(file) ? new Map(JSON.parse(readFileSync(file, 'utf8')).themes.map((t) => [t.id, t])) : new Map();
}

/** Each fault on its own, so that all of them are said at once: the app's reader stops at the first. */
function whyRefused(theme) {
  const out = [];
  const passes = (change) => {
    try {
      parseTheme(JSON.stringify({ peachTheme: 1, id: 'a', version: 1, name: { en: 'a' }, light: { paper: '#ffffff', ink: '#000000', accent: '#0000ff' }, ...change }));
      return true;
    } catch {
      return false;
    }
  };
  const HELP = {
    peachTheme: 'must be 1',
    id: 'needs small letters, digits, dots and dashes, up to 100, such as "com.example.my-theme"',
    version: 'must be a whole number from 1',
    name: 'needs "ko" or "en", each up to 60 letters',
    author: 'must be one line, up to 60 letters',
    licence: 'must be one line, up to 60 letters',
    light: 'needs "paper", "ink" and "accent", and every colour as "#rrggbb"',
    dark: 'needs "paper", "ink" and "accent", and every colour as "#rrggbb"',
    corner: 'must be a number from 0 to 2',
    shape: '"border" must be a number from 0 to 3',
    fonts: '"text" and "title" must be names as Google Fonts writes them, "megabytes" 0 to 60',
  };
  for (const [key, help] of Object.entries(HELP)) {
    if (['peachTheme', 'id', 'version', 'name'].includes(key) ? !passes({ [key]: theme[key] ?? null }) : theme[key] !== undefined && !passes({ [key]: theme[key] })) out.push(`"${key}" ${help}`);
  }
  if (!theme.light && !theme.dark) out.push('"light" or "dark" is needed: the colours');
  const places = { background: theme.background, ...Object.fromEntries(Object.entries(theme.pictures ?? {}).map(([k, v]) => [`pictures.${k}`, v])) };
  for (const [at, picture] of Object.entries(places)) {
    if (picture === undefined || passes({ background: picture })) continue;
    const sizes = [picture?.image, picture?.dark].filter((p) => typeof p === 'string').map((p) => (p.length * 3) / 4);
    const large = sizes.find((n) => n > MAX_PICTURE_BYTES);
    const wrong = [picture?.image, picture?.dark].map(side).filter(Boolean);
    if (!large && wrong.length) out.push(...wrong.map((w) => `the picture of "${at}" ${w}`));
    else out.push(large ? `"${at}" has a picture of ${KB(large)}; at most ${KB(MAX_PICTURE_BYTES)}` : `"${at}" needs "image" (and may have "dark") as PNG, JPEG or WebP, and "tile" from 16 to 1024`);
  }
  return out;
}

/** The colours of the file that the app would have to move so that words can be read. */
function hardToRead(theme) {
  const out = [];
  for (const scheme of ['light', 'dark']) {
    const colours = theme[scheme];
    if (!colours) continue;
    const { vars, mended } = deriveVars(theme, scheme);
    if (!mended) continue;
    const NAMES = { ink: '--ink', accent: '--accent', list: '--list', side: '--side', grouped: '--grouped', float: '--float', chosen: '--chosen', chosenSide: '--chosen-side', soft: '--soft', softChosen: '--soft-chosen', onAccent: '--on-accent', danger: '--danger', good: '--good' };
    const moved = Object.entries(NAMES).filter(([role, name]) => colours[role] && colours[role].toLowerCase() !== vars[name]);
    for (const [role, name] of moved) {
      const ratio = contrast(parseHex(colours[role]), parseHex(colours.paper)).toFixed(1);
      out.push(`${scheme}: "${role}" ${colours[role]} leaves words hard to read${['ink', 'accent', 'soft', 'danger', 'good'].includes(role) ? ` (${ratio} to 1 on the paper; 4.5 is needed there and on the surfaces)` : ''}. The app would use ${vars[name]}`);
    }
  }
  return out;
}

export function check(slug, others = folders()) {
  let theme;
  try {
    theme = packed(slug);
  } catch (e) {
    return [e instanceof SyntaxError ? `theme.json cannot be read as JSON: ${e.message}` : e.code === 'ENOENT' ? 'there is no theme.json in the folder' : e.message];
  }
  if (typeof theme !== 'object' || theme === null || Array.isArray(theme)) return ['theme.json must be one object: { ... }'];
  const out = [];
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) out.push('the name of the folder needs small letters, digits and dashes only');
  const text = `${JSON.stringify(theme, null, 2)}\n`;
  const bytes = Buffer.byteLength(text);
  if (bytes > MAX_THEME_BYTES) out.push(`the theme with its pictures is ${KB(bytes)}; at most ${KB(MAX_THEME_BYTES)}`);
  const refused = whyRefused(theme);
  out.push(...refused);
  if (theme.author === undefined) out.push('"author" is missing: the name to be shown with it');
  if (theme.licence !== LICENCE) out.push(`"licence" must be "${LICENCE}": every theme here is given out under it`);
  for (const word of passedOver(theme)) out.push(`the app does not know ${word}: a slip of the pen?`);
  if (!refused.length && bytes <= MAX_THEME_BYTES) {
    try {
      out.push(...hardToRead(parseTheme(text)));
    } catch (e) {
      out.push(`the app refuses it${e instanceof ThemeRefused ? ` (${e.fault})` : `: ${e.message}`}`);
    }
  }
  for (const other of others) {
    if (other === slug) continue;
    try {
      if (JSON.parse(readFileSync(new URL(`${other}/theme.json`, themes), 'utf8')).id === theme.id) out.push(`the id "${theme.id}" is taken by themes/${other}`);
    } catch {
      // Said where that folder is looked at.
    }
  }
  const before = offered().get(theme.id);
  if (before && before.sha256 !== createHash('sha256').update(text).digest('hex') && !(theme.version > before.version)) out.push(`the theme has changed; raise "version" above ${before.version}`);
  const preview = new URL(`${slug}/preview.webp`, themes);
  if (!existsSync(preview)) out.push('preview.webp is missing: a picture of the app in the theme (MAKING.md)');
  else if (statSync(preview).size > MAX_PREVIEW) out.push(`preview.webp is ${KB(statSync(preview).size)}; at most ${KB(MAX_PREVIEW)}`);
  else if (side(data(preview))) out.push(`preview.webp ${side(data(preview))}`);
  return out;
}

export function checkAll(which = sent()) {
  let count = 0;
  for (const slug of which) {
    const faults = check(slug);
    count += faults.length;
    console.log(faults.length ? `${slug}\n${faults.map((f) => `  - ${f}`).join('\n')}` : `${slug}: good`);
  }
  return count;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const given = process.argv.slice(2).map((p) => p.replace(/\/+$/, '').split('/').pop());
  process.exitCode = checkAll(given.length ? given : undefined) ? 1 : 0;
}
