import { createHash } from 'node:crypto';
import { glob, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import lean from './build/lean.mjs';
import { site } from './src/data/site.ts';

/**
 * Writes the Content-Security-Policy into dist/_headers after each build. The browser then runs only the scripts
 * that are in this build: the site's own files, and the inline ones by their fingerprint. Anything else is refused.
 */
const policy = {
  name: 'policy',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir), prints = new Set();
      for await (const file of glob('**/*.html', { cwd: root })) {
        const html = await readFile(root + file, 'utf8');
        if (/<[^>]+\son\w+\s*=\s*"/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) throw new Error(`${file} has an inline event handler, which the policy refuses`);
        for (const [, attrs, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
          if (/\ssrc=|ld\+json/.test(attrs)) continue; // files are covered by 'self', data is never run
          prints.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
        }
      }
      const form = site.formEndpoint ? ` ${new URL(site.formEndpoint).origin}` : '';
      const line = `  Content-Security-Policy: ${[
        "default-src 'none'",
        `script-src 'self' ${[...prints].sort().join(' ')}`,
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src 'self'${form}`,
        `form-action 'self'${form}`,
        "base-uri 'none'",
        "frame-ancestors 'none'",
        'upgrade-insecure-requests',
      ].join('; ')}`;
      if (line.length > 2000) throw new Error(`The policy is ${line.length} characters long. Cloudflare reads at most 2000 per line`);
      const headers = await readFile(`${root}_headers`, 'utf8');
      if (!headers.startsWith('/*\n')) throw new Error('public/_headers must begin with the rules for /*');
      await writeFile(`${root}_headers`, headers.replace('/*\n', `/*\n${line}\n`));
      logger.info(`${prints.size} inline scripts allowed, ${line.length} characters`);
    },
  },
};

export default defineConfig({
  // Until the domain is known, nothing on the site claims an address: no sitemap, canonical links or preview picture.
  site: site.domain ? `https://${site.domain}` : undefined,
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
  integrations: [lean, policy],
});
