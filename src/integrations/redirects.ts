import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { loadRedirects, redirectsFile, refreshPage } from '../lib/redirects';
import { site } from '../lib/site';

/* adds a _redirects file and meta refresh pages to the build, for hosts other than Vercel.
   Links to raw files get no page, since a stylesheet that @imports one needs the real redirect */
export function redirects(): AstroIntegration {
	return {
		name: 'redirects',
		hooks: {
			'astro:build:done': async ({ dir }) => {
				const rules = loadRedirects();
				const out = fileURLToPath(dir);
				await writeFile(`${out}/_redirects`, redirectsFile(rules));

				for (const { from, to } of rules.filter(({ from, to }) => !extname(from) && !extname(to))) {
					const file = `${out}${from}.html`;
					await mkdir(dirname(file), { recursive: true });
					await writeFile(file, refreshPage(to, site.url));
				}
			}
		}
	};
}
