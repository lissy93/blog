import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Loader } from 'astro/loaders';
import { parseFrontmatter } from 'astro/markdown';
import { matches } from './content';

/* drops the frontmatter, and the line break it leaves behind */
export function stripFrontmatter(source: string) {
	const { frontmatter, content } = parseFrontmatter(source);
	return { frontmatter, body: content.replace(/^\r?\n/, '') };
}

/* loads posts that aren't markdown, keeping the file's own text as the body */
export function files({ base, pattern }: { base: string; pattern: string[] }): Loader {
	return {
		name: 'files',
		async load({ config, store, parseData, generateDigest, watcher }) {
			const root = fileURLToPath(config.root);
			const dir = join(root, base);
			const idOf = (path: string) => path.slice(0, -extname(path).length);

			async function sync(path: string) {
				const source = await readFile(join(dir, path), 'utf8');
				const { frontmatter, body } = stripFrontmatter(source);
				const filePath = relative(root, join(dir, path));
				const data = await parseData({ id: idOf(path), data: frontmatter, filePath });
				store.set({ id: idOf(path), data, body, filePath, digest: generateDigest(source) });
			}

			store.clear();
			for (const path of await readdir(dir, { recursive: true })) {
				if (matches(path, pattern)) await sync(path);
			}

			watcher?.add(dir);
			watcher?.on('all', async (event, changed) => {
				const path = relative(dir, changed);
				if (!matches(path, pattern)) return;
				if (event === 'unlink') store.delete(idOf(path));
				else if (event === 'add' || event === 'change') await sync(path);
			});
		}
	};
}
