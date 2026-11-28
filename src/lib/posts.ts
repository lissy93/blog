import { basename, extname } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { z } from 'astro/zod';
import { postPath, readCategories as readCategoriesFile, uncategorized } from './content';

type Entry = CollectionEntry<'posts'> | CollectionEntry<'files'>;

export type Category = { id: string; title: string; description: string; url: string };

export type Post = Entry['data'] & {
	id: string;
	title: string;
	date: Date;
	/* left out for posts in uncategorized/ */
	category?: Category;
	slug: string;
	ext: string;
	url: string;
	rawUrl: string;
	summary: string;
	minutes: number;
	modified: Date;
	entry: Entry;
};

/* names already used at the top level, like /search and /theme.js, and numbers, as old post ids */
const reserved = [
	'index',
	'archive',
	'search',
	'tags',
	'feed',
	'atom',
	'sitemap',
	'robots',
	'theme',
	'og',
	'pagefind',
	'healthz',
	uncategorized
];
const taken = (id: string) => reserved.includes(id) || /^\d+$/.test(id);

const entities: Record<string, string> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: ' '
};

/* the text of some HTML, for summaries and word counts */
export function plain(html: string) {
	return html
		.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
		.replace(/<br\s*\/?>/gi, ' ')
		.replace(/<[^>]+>/g, '')
		.replace(/&(#x?)?(\w+);/gi, (match, hash, code) => {
			if (!hash) return entities[code] ?? match;
			return String.fromCodePoint(parseInt(code, hash === '#' ? 10 : 16));
		})
		.replace(/\s+/g, ' ')
		.trim();
}

/* the first proper paragraph, cut on a word to fit a meta description */
function summarise(html: string) {
	const paragraphs = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(([, text]) => plain(text));
	const first = paragraphs.find((text) => text.length > 60) ?? paragraphs[0] ?? '';
	return first.length > 160 ? `${first.slice(0, 157).replace(/\s+\S*$/, '')}…` : first;
}

/* a title from a file name, so my-first-post is My first post */
function titleFrom(name: string) {
	const words = name.replaceAll('-', ' ');
	return words.charAt(0).toUpperCase() + words.slice(1);
}

/* builds a post's paths and summary from its entry, with checks that name the file */
function toPost(entry: Entry, categories: Map<string, Category>): Post {
	const [folder] = entry.id.split('/');
	const category = categories.get(folder);
	if (!category && folder !== uncategorized) {
		throw new Error(`${entry.filePath}: add "${folder}" to content/categories.yml first`);
	}

	/* uncategorized posts and folders sit at the top level, so can't take a name that's in use */
	const url = postPath(entry.id);
	const [, top] = url.split('/');
	if (!category && (taken(top) || categories.has(top))) {
		throw new Error(`${entry.filePath}: /${top} is already a page or an old URL, so rename it`);
	}

	const ext = extname(entry.filePath ?? '.md').slice(1);
	const slug = basename(entry.id);
	const title = entry.data.title ?? titleFrom(slug);
	/* only drafts can leave out the date, and they only show in dev, so today will do */
	const date = entry.data.date ?? new Date();

	const html = entry.rendered?.html ?? '';
	const words = (html ? plain(html) : (entry.body ?? '')).split(/\s+/).length;
	const fallback = ext === 'md' ? title : `${title}, as a plain .${ext} file`;

	return {
		...entry.data,
		id: entry.id,
		title,
		date,
		category,
		slug,
		ext,
		url,
		rawUrl: `${url}.${ext}`,
		summary: entry.data.description ?? (summarise(html) || fallback),
		minutes: Math.max(1, Math.round(words / 220)),
		modified: entry.data.updated ?? date,
		entry
	};
}

const categorySchema = z.record(
	z
		.string()
		.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Category names are lowercase-kebab')
		.refine((id) => !taken(id), 'That name is taken by a page or an old URL'),
	z.strictObject({ title: z.string(), description: z.string() })
);

/* the categories in the order categories.yml lists them */
function readCategories() {
	const categories = categorySchema.parse(readCategoriesFile());
	return Object.entries(categories).map(([id, data]): Category => ({ id, url: `/${id}`, ...data }));
}

async function load() {
	const categories = new Map(readCategories().map((category) => [category.id, category]));
	const entries = [...(await getCollection('posts')), ...(await getCollection('files'))];
	const posts = entries
		.filter((entry) => import.meta.env.DEV || entry.data.status !== 'draft')
		.map((entry) => toPost(entry, categories));

	const urls = new Set<string>();
	for (const post of posts) {
		if (urls.has(post.url)) throw new Error(`Two posts want ${post.url}, rename one of them`);
		urls.add(post.url);
	}

	return posts.sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

let cached: Promise<Post[]> | undefined;

/* every post this build publishes, newest first, with drafts only in dev */
export function getPosts() {
	if (import.meta.env.DEV) return load();
	cached ??= load();
	return cached;
}

export const isListed = (post: Post) => post.status === 'listed';

export async function getListed() {
	return (await getPosts()).filter(isListed);
}

/* each category with its listed posts */
export async function getCategories() {
	const listed = await getListed();
	return readCategories().map((category) => ({
		...category,
		posts: listed.filter((post) => post.category?.id === category.id)
	}));
}

/* each tag with its listed posts, including tags only unlisted posts use, so their links work */
export async function getTags() {
	const posts = await getPosts();
	const tags = [...new Set(posts.flatMap((post) => post.tags))].sort();
	return tags.map((tag) => ({
		tag,
		url: `/tags/${tag}`,
		posts: posts.filter((post) => isListed(post) && post.tags.includes(tag))
	}));
}

/* posts grouped by the year they came out, for the archive */
export function byYear(posts: Post[]) {
	const years = Map.groupBy(posts, (post) => post.date.getUTCFullYear());
	return [...years].map(([year, items]) => ({ year, posts: items }));
}

/* when the latest of these posts last changed */
export const lastModified = (posts: Post[]) =>
	posts.length ? new Date(Math.max(...posts.map((post) => post.modified.valueOf()))) : undefined;
