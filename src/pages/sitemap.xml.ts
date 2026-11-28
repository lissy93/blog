import type { APIRoute } from 'astro';
import { xml } from '../lib/feeds';
import { getCategories, getListed, getTags, lastModified } from '../lib/posts';
import { absolute } from '../lib/site';

/* listed pages only, each with the date it last changed */
export const GET: APIRoute = async () => {
	const posts = await getListed();
	const lists = [
		{ url: '/', posts },
		{ url: '/archive', posts },
		...(await getCategories()),
		...(await getTags())
	]
		.filter(({ posts }) => posts.length)
		.map(({ url, posts }) => ({ url, modified: lastModified(posts)! }));

	const urls = [...lists, ...posts].map(
		({ url, modified }) =>
			`\t<url><loc>${absolute(url)}</loc><lastmod>${modified.toISOString().slice(0, 10)}</lastmod></url>`
	);
	return xml(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);
};
