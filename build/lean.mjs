import { createHash } from 'node:crypto';
import { glob, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

/**
 * Gives every page only the CSS it needs. Astro puts the styles of all 17 sample scenes into one file, because one page file
 * builds the 14 service pages; each of them shows a single scene. Astro marks scoped styles with data-astro-cid-…, so a rule
 * for a mark that is not in the page can be left out safely. Rules without a mark always stay.
 */
const ID = /data-astro-cid-[\w-]+/g;

/** Cuts CSS into its top-level pieces: [head, body] for a block, [text] for a statement such as @import. */
function pieces(css) {
  const out = [];
  let depth = 0, from = 0, open = 0, quote = '';
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === '\\') { i++; continue; }
    if (quote) { if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '{') { if (!depth++) open = i; }
    else if (c === '}') { if (!--depth) { out.push([css.slice(from, open), css.slice(open + 1, i)]); from = i + 1; } }
    else if (c === ';' && !depth) { out.push([css.slice(from, i + 1)]); from = i + 1; }
  }
  if (depth || css.slice(from).trim()) throw new Error('lean.mjs could not read a stylesheet to its end');
  return out;
}
/** Cuts a list of selectors at its outer commas. */
function selectors(head) {
  const out = [];
  let depth = 0, from = 0;
  for (let i = 0; i < head.length; i++) {
    if ('(['.includes(head[i])) depth++;
    else if (')]'.includes(head[i])) depth--;
    else if (head[i] === ',' && !depth) { out.push(head.slice(from, i)); from = i + 1; }
  }
  return [...out, head.slice(from)];
}
function lean(css, has) {
  return pieces(css).map(([head, body]) => {
    if (body === undefined) return head;
    if (/^\s*@(media|supports|container|layer)/.test(head)) { const inside = lean(body, has); return inside && `${head}{${inside}}`; }
    if (/^\s*@/.test(head)) return `${head}{${body}}`;
    return selectors(head).some((one) => (one.match(ID) ?? []).every((id) => has.has(id))) ? `${head}{${body}}` : '';
  }).join('');
}

export default {
  name: 'lean',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir), files = new Map(), used = new Set();
      let before = 0, after = 0;
      for await (const page of glob('**/*.html', { cwd: root })) {
        let html = await readFile(root + page, 'utf8');
        const has = new Set(html.match(ID));
        for (const [link, path] of html.matchAll(/<link rel="stylesheet" href="(\/_astro\/[^"]+\.css)">/g)) {
          if (!files.has(path)) files.set(path, await readFile(root + path.slice(1), 'utf8'));
          const css = files.get(path), small = lean(css, has);
          before += css.length;
          // A shared file is worth more than a few saved bytes: the next page has it already.
          if (css.length - small.length < 2000) { used.add(path); after += css.length; continue; }
          const name = path.replace(/\.[^./]+\.css$/, `.${createHash('sha256').update(small).digest('hex').slice(0, 8)}.css`);
          await writeFile(root + name.slice(1), small);
          html = html.replace(link, link.replace(path, name));
          after += small.length;
        }
        await writeFile(root + page, html);
      }
      for (const path of files.keys()) if (!used.has(path)) await rm(root + path.slice(1));
      logger.info(`CSS for all pages together: ${Math.round(before / 1024)} KB, now ${Math.round(after / 1024)} KB`);
    },
  },
};
