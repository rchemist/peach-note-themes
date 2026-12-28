/*
 * `node build.mjs` packs each folder of themes/ into dist/<id>-<version>.peachtheme and writes
 * catalog.json, with each file's size and SHA-256, here and in dist/. What is in dist/ is served;
 * a name there stands for one content for good, since files are cached under it.
 * `node build.mjs <folder>` packs that one into tries/, unchecked, to be tried in the app.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { checkAll } from './check.mjs';
import { data, folders, packed, themes } from './pack.mjs';

const one = process.argv[2]?.replace(/\/+$/, '').split('/').pop();
if (one) {
  mkdirSync(new URL('tries/', import.meta.url), { recursive: true });
  writeFileSync(new URL(`tries/${one}.peachtheme`, import.meta.url), `${JSON.stringify(packed(one), null, 2)}\n`);
  console.log(`tries/${one}.peachtheme`);
  process.exit();
}
if (checkAll()) process.exit(1);

const dist = new URL('dist/', import.meta.url);
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

const offers = folders().map((slug) => {
  const theme = packed(slug);
  const text = `${JSON.stringify(theme, null, 2)}\n`;
  const file = `${theme.id}-${theme.version}.peachtheme`;
  writeFileSync(new URL(file, dist), text);
  // What the list shows comes from the preview; the pictures come with the theme itself.
  const { peachTheme: _, background: __, pictures: ___, ...shown } = theme;
  const picture = new URL(`${slug}/preview.webp`, themes);
  return {
    ...shown,
    file,
    size: Buffer.byteLength(text),
    sha256: createHash('sha256').update(text).digest('hex'),
    ...(existsSync(picture) ? { preview: data(picture) } : {}),
  };
});
const catalog = `${JSON.stringify({ peachCatalog: 1, themes: offers }, null, 2)}\n`;
for (const place of [import.meta.url, dist]) writeFileSync(new URL('catalog.json', place), catalog);
console.log(offers.map((t) => `${t.file} ${t.size}`).join('\n'), `\ncatalog.json ${Buffer.byteLength(catalog)}`);
