/* A theme's folder as the one file the app reads: the pictures it names by file are put into it. */
import { existsSync, lstatSync, readdirSync, readFileSync } from 'node:fs';

export const themes = new URL('themes/', import.meta.url);

export const folders = () =>
  readdirSync(themes, { withFileTypes: true })
    .filter((f) => f.isDirectory() && existsSync(new URL(`${f.name}/theme.json`, themes)))
    .map((f) => f.name)
    .sort();

/** Whatever stands there as a theme, so that one without its theme.json is not passed over in silence. */
export const sent = () =>
  readdirSync(themes, { withFileTypes: true })
    .filter((f) => !f.isFile())
    .map((f) => f.name)
    .sort();

const TYPES = { png: 'png', jpg: 'jpeg', jpeg: 'jpeg', webp: 'webp' };
export const data = (url) => `data:image/${TYPES[url.pathname.split('.').pop()]};base64,${readFileSync(url).toString('base64')}`;

/** A link could carry any file of the machine that packs into a theme everybody gets. */
function noLinks(slug) {
  if (lstatSync(new URL(slug, themes)).isSymbolicLink()) throw new Error('is a link; put the folder itself there');
  for (const name of readdirSync(new URL(`${slug}/`, themes))) {
    if (lstatSync(new URL(`${slug}/${encodeURIComponent(name)}`, themes)).isSymbolicLink()) throw new Error(`"${name}" is a link; put the file itself there`);
  }
}

/** What is wrong with the name or the file of a picture is said by the error. */
function picture(slug, from) {
  if (typeof from !== 'object' || from === null) return from;
  const out = { ...from };
  for (const key of ['image', 'dark']) {
    if (typeof from[key] !== 'string' || from[key].startsWith('data:')) continue;
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.(png|jpe?g|webp)$/.test(from[key])) throw new Error(`"${from[key]}" is not the name of a PNG, JPEG or WebP file in the theme's own folder`);
    const url = new URL(`${slug}/${from[key]}`, themes);
    if (!existsSync(url)) throw new Error(`the picture "${from[key]}" is not in the folder`);
    out[key] = data(url);
  }
  return out;
}

export function packed(slug) {
  noLinks(slug);
  const theme = JSON.parse(readFileSync(new URL(`${slug}/theme.json`, themes), 'utf8'));
  if (theme.background) theme.background = picture(slug, theme.background);
  if (theme.pictures && typeof theme.pictures === 'object') theme.pictures = Object.fromEntries(Object.entries(theme.pictures).map(([place, p]) => [place, picture(slug, p)]));
  return theme;
}
