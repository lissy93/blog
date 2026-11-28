import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { isPublished, readCategories, readPosts } from '../src/lib/content';
import { loadRedirects, resolve } from '../src/lib/redirects';

/* checks the built site, so it needs `npm run build` first */
const dist = 'dist';
if (!existsSync(join(dist, 'index.html')))
	throw new Error('No build found, run npm run build first');

const read = (path: string) => readFileSync(join(dist, path), 'utf8');
const rules = loadRedirects();

const posts = readPosts().filter(({ data }) => isPublished(data));
const isFile = (path: string) =>
	existsSync(join(dist, path)) && statSync(join(dist, path)).isFile();

const pages = readdirSync(dist, { recursive: true, encoding: 'utf8' })
	.filter((path) => path.endsWith('.html') && !path.startsWith('pagefind'))
	.map((file) => ({ file, path: `/${file.replace(/(index)?\.html$/, '')}`, html: read(file) }))
	.filter(({ html }) => !html.includes('http-equiv="refresh"'));

/* links that were already broken on Listed, left as they were published */
const knownBroken = [
	/^\/code\/sveltekit-rss-blog -> #step-/,
	/^\/self-hosting\/dashy-docs -> \/docs\//,
	/^\/self-hosting\/my-server-setup -> #setup-system-monitoring$/,
	/^\/tools\/computer-manual-quick-reference -> #anger-table-of-contents$/
];

/* the built file a site path is served from, following redirects */
function fileFor(path: string): string | undefined {
	const clean = decodeURI(path).replace(/\/$/, '');
	const found = [clean, `${clean}.html`, `${clean}/index.html`].find(isFile);
	if (found) return found;
	const to = resolve(rules, clean);
	return to ? fileFor(to) : undefined;
}

describe('the built site', () => {
	it('has no broken internal links or anchors', () => {
		const broken = pages.flatMap(({ file: page, path, html }) =>
			[...html.matchAll(/href="(\/(?!\/)[^"]*|#[^"]+)"/g)].flatMap(([, href]) => {
				const [target, hash] = href.split('#');
				const file = target ? fileFor(target) : page;
				if (!file) return [`${path} -> ${href}`];
				if (!hash || !file.endsWith('.html')) return [];
				const ids = read(file);
				const id = decodeURIComponent(hash);
				return ids.includes(`id="${id}"`) || ids.includes(`name="${id}"`)
					? []
					: [`${path} -> ${href}`];
			})
		);
		expect(broken.filter((link) => !knownBroken.some((known) => known.test(link)))).toEqual([]);
	});

	it('keeps unlisted posts out of listings, feeds, the sitemap and search', () => {
		const categories = Object.keys(readCategories());
		const files = ['index.html', 'archive.html', 'sitemap.xml', 'feed.xml', 'atom.xml']
			.concat(categories.flatMap((id) => [`${id}.html`, `${id}/feed.xml`]))
			.concat(pages.filter(({ path }) => path.startsWith('/tags/')).map(({ file }) => file))
			.filter(isFile);
		const pagers = posts
			.filter(({ data }) => data.status === 'listed')
			.map(({ path }) => read(`${path}.html`).match(/<nav class="pager"[\s\S]*?<\/nav>/)?.[0]);
		const listings = [...files.map(read), ...pagers].join('\n');

		/* post bodies can link to unlisted posts, but feeds escape them, so only real links match */
		for (const { path } of posts.filter(({ data }) => data.status === 'unlisted')) {
			const html = read(`${path}.html`);
			expect(html, path).toContain('<meta name="robots" content="noindex">');
			expect(html, path).not.toContain('data-pagefind-body');
			expect(listings, path).not.toMatch(new RegExp(`(href="|<loc>|<link>)[^"<]*${path}["<]`));
		}
	});

	it('serves each post as a raw file, exactly as written but without frontmatter', () => {
		for (const { raw, body } of posts) expect(read(raw), raw).toBe(body);
	});

	it('has the RSS fields the main site reads from /feed', () => {
		const feed = read('feed.xml');
		const items = feed.split('<item>').slice(1);
		expect(feed).toContain('<rss version="2.0"');
		expect(items).toHaveLength(posts.filter(({ data }) => data.status === 'listed').length);
		for (const item of items) {
			expect(item).toMatch(/<title>[^<]+<\/title>/);
			expect(item).toMatch(/<link>https:\/\/[^<]+<\/link>/);
			expect(Date.parse(item.match(/<pubDate>(.*)<\/pubDate>/)?.[1] ?? '')).not.toBeNaN();
			expect(item).toMatch(/<description>[^<]+<\/description>/);
		}
	});

	it('scopes the styles inside a post to that post', () => {
		for (const { path } of posts.filter(({ ext, data }) => ext === 'md' && !data.globalStyles)) {
			const body = read(`${path}.html`).split('class="prose"')[1] ?? '';
			for (const [, css] of body.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) {
				expect(css.replace(/@import[^;]+;/g, '').trim(), path).toMatch(/^@scope \(\.prose\)/);
			}
		}
	});
});
