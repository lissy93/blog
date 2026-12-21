import { isPublished, readCategories, readPosts } from './content.ts';

/* a prefix rule also catches everything under it, like Listed's /{id}/{anything} */
export type Redirect = { from: string; to: string; status: 301 | 302; prefix?: boolean };

/* the old blog's own pages, plus ones still waiting on a decision, which stay temporary */
const fixed: Redirect[] = [
	{ from: '/all', to: '/archive', status: 301 },
	{ from: '/author-sitemap.xml', to: '/sitemap.xml', status: 301 },
	{ from: '/tip', to: '/', status: 302 },
	{ from: '/subscribe', to: '/', status: 302 },
	{ from: '/guestbook', to: '/', status: 302 },
	{ from: '/authors/9907', to: '/', status: 302, prefix: true }
];

/* served in place rather than redirected, since the main site and old subscribers read /feed */
export const rewrites = [
	{ from: '/feed', to: '/feed.xml' },
	{ from: '/feed.rss', to: '/feed.xml' }
];

/* every redirect, from post frontmatter plus the fixed list, checked for clashes */
export function loadRedirects(root = process.cwd()): Redirect[] {
	const posts = readPosts(root).filter(({ data }) => isPublished(data));
	const rules = [...fixed];

	for (const { data, path, ext, raw } of posts) {
		const { id, slug, tokens = [] } = data.legacy ?? {};
		const add = (from: string, to = path) => rules.push({ from, to, status: 301 });
		/* the prefix rule covers the old URL, but hosts without redirects need a page at it */
		if (id && slug) add(`/${id}/${slug}`);
		if (id) rules.push({ from: `/${id}`, to: path, status: 301, prefix: true });
		/* old links to raw files have to stay raw, since stylesheets @import them */
		for (const token of tokens) {
			for (const from of [`/p/${token}`, `/${token}`]) add(from, ext === 'md' ? path : raw);
		}
		for (const alias of data.aliases ?? []) add(alias);
	}

	const categories = Object.keys(readCategories(root)).map((id) => `/${id}`);
	const pages = new Set([...posts.map(({ path }) => path), ...categories]);
	const seen = new Set<string>();
	for (const { from, prefix } of rules) {
		const key = `${prefix ? 'prefix' : 'exact'} ${from}`;
		if (seen.has(key)) throw new Error(`More than one redirect from ${from}`);
		if (pages.has(from)) throw new Error(`${from} is a page, so it can't redirect anywhere`);
		seen.add(key);
	}
	return rules;
}

/* where a path ends up, or undefined when nothing redirects it */
export function resolve(rules: Redirect[], path: string) {
	const exact = rules.find(({ from, prefix }) => !prefix && from === path);
	const under = rules.find(({ from, prefix }) => prefix && `${path}/`.startsWith(`${from}/`));
	return (exact ?? under)?.to;
}

/* nginx map files, one per status, matched case-sensitively since tokens are */
export function nginxMaps(rules: Redirect[]) {
	const pattern = ({ from, prefix }: Redirect) =>
		`"~^${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}${prefix ? '(/.*)?' : ''}$"`;
	const map = (status: number, name: string) =>
		[
			`map $uri $${name} {`,
			'\tdefault "";',
			...rules
				.filter((rule) => rule.status === status)
				.map((rule) => `\t${pattern(rule)} ${rule.to};`),
			'}',
			''
		].join('\n');
	return map(301, 'moved') + map(302, 'found');
}

/* the _redirects file Netlify and Cloudflare Pages read */
export function redirectsFile(rules: Redirect[]) {
	const lines = rules.flatMap(({ from, to, status, prefix }) =>
		prefix ? [`${from} ${to} ${status}`, `${from}/* ${to} ${status}`] : [`${from} ${to} ${status}`]
	);
	return [...lines, ...rewrites.map(({ from, to }) => `${from} ${to} 200`), ''].join('\n');
}

/* a page that sends the browser on, for hosts with no redirects at all */
export const refreshPage = (to: string, url: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${new URL(to, url).href}">
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body><a href="${to}">This page has moved</a></body>
</html>
`;
