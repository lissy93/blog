import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, matchesGlob } from 'node:path';
import { parse } from 'yaml';
import { postFormats } from './formats.ts';

/* the fields read before Astro has checked them, which the schema in content.config.ts does */
export type Frontmatter = {
	title?: string;
	status?: string;
	aliases?: string[];
	globalStyles?: boolean;
	legacy?: { id?: number; slug?: string; tokens?: string[] };
};

/* posts with no topic, which keep their path in here, so uncategorized/a/b.md is /a/b */
export const uncategorized = 'uncategorized';

/* where posts are: one folder deep in a category, or anywhere in uncategorized/, and never
   anything starting with an underscore, so _ideas.md and _drafts/ stay out */
export const postGlobs = (exts: string[]) => [
	...exts.flatMap((ext) => [`*/*.${ext}`, `${uncategorized}/**/*.${ext}`]),
	'!**/_*',
	'!**/_*/**'
];

/* whether a path matches some globs, where the ones starting with ! rule it out */
export const matches = (path: string, globs: string[]) =>
	globs.some((glob) => !glob.startsWith('!') && matchesGlob(path, glob)) &&
	!globs.some((glob) => glob.startsWith('!') && matchesGlob(path, glob.slice(1)));

/* a post's URL from its id, which is its path in content/ without the extension */
export const postPath = (id: string) =>
	id.startsWith(`${uncategorized}/`) ? `/${id.slice(uncategorized.length + 1)}` : `/${id}`;

/* listed or unlisted, since a post with no status is a draft */
export const isPublished = ({ status }: Frontmatter) =>
	status === 'listed' || status === 'unlisted';

export const readCategories = (root = process.cwd()): Record<string, unknown> =>
	parse(readFileSync(join(root, 'content/categories.yml'), 'utf8'));

/* every post file, read straight from disk, for the redirects and tests that run outside Astro */
export function readPosts(root = process.cwd()) {
	const dir = join(root, 'content');
	const globs = postGlobs(postFormats);
	return readdirSync(dir, { recursive: true, encoding: 'utf8' })
		.filter((file) => matches(file, globs))
		.sort()
		.map((file) => {
			const source = readFileSync(join(dir, file), 'utf8');
			const [, yaml = '', body = source] =
				source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/) ?? [];
			const ext = extname(file).slice(1);
			const path = postPath(file.slice(0, -ext.length - 1));
			const data: Frontmatter = parse(yaml) ?? {};
			return { path, ext, raw: `${path}.${ext}`, data, body };
		});
}
