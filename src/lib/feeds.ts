import { getCategories, getListed, lastModified, type Post } from './posts';
import { absolute, site } from './site';

type Feed = {
	title: string;
	description: string;
	link: string;
	path: string;
	posts: Post[];
};

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escape = (text: string) => text.replace(/[&<>"]/g, (char) => entities[char]);

/* Listed used each post's old URL as its id, so readers don't see old posts as new */
const guid = (post: Post) =>
	post.legacy?.id ? absolute(`/${post.legacy.id}/${post.legacy.slug ?? ''}`) : absolute(post.url);

/* a post's HTML as feed readers want it, with full URLs and without its styles */
function content(post: Post) {
	const base = absolute(post.url);
	return (post.entry.rendered?.html ?? '')
		.replace(/<style\b[\s\S]*?<\/style>/gi, '')
		.replace(/<a class="anchor"[^>]*><\/a>/g, '')
		.replace(/(href|src)="\/(?!\/)/g, `$1="${site.url}/`)
		.replace(/href="#/g, `href="${base}#`);
}

/* RSS 2.0, which the main site reads at build time for its own blog page */
function rss({ title, description, link, path, posts }: Feed) {
	const items = posts.map(
		(post) => `
		<item>
			<title>${escape(post.title)}</title>
			<link>${absolute(post.url)}</link>
			<guid isPermaLink="${!post.legacy?.id}">${guid(post)}</guid>
			<pubDate>${post.date.toUTCString()}</pubDate>
			${post.category ? `<category>${escape(post.category.title)}</category>` : ''}
			<description>${escape(content(post))}</description>
		</item>`
	);
	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escape(title)}</title>
		<link>${absolute(link)}</link>
		<description>${escape(description)}</description>
		<language>${site.locale.toLowerCase()}</language>
		<atom:link href="${absolute(path)}" rel="self" type="application/rss+xml" />
		<lastBuildDate>${(lastModified(posts) ?? new Date()).toUTCString()}</lastBuildDate>${items.join('')}
	</channel>
</rss>
`;
}

function atom({ title, description, link, path, posts }: Feed) {
	const entries = posts.map(
		(post) => `
	<entry>
		<title>${escape(post.title)}</title>
		<link href="${absolute(post.url)}" />
		<id>${guid(post)}</id>
		<published>${post.date.toISOString()}</published>
		<updated>${post.modified.toISOString()}</updated>
		<summary>${escape(post.summary)}</summary>
		<content type="html">${escape(content(post))}</content>
	</entry>`
	);
	return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${site.locale}">
	<title>${escape(title)}</title>
	<subtitle>${escape(description)}</subtitle>
	<id>${absolute(link)}</id>
	<link href="${absolute(link)}" />
	<link href="${absolute(path)}" rel="self" />
	<updated>${(lastModified(posts) ?? new Date()).toISOString()}</updated>
	<author><name>${escape(site.author)}</name><uri>${site.home}</uri></author>${entries.join('')}
</feed>
`;
}

const formats = {
	rss: { write: rss, type: 'application/rss+xml' },
	atom: { write: atom, type: 'application/atom+xml' }
};

export const xml = (body: string, type = 'application/xml') =>
	new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8` } });

/* the site's feed at a path, or one category's when its id is given */
export async function feed(format: keyof typeof formats, path: string, id?: string) {
	const category = (await getCategories()).find((category) => category.id === id);
	const { write, type } = formats[format];
	const body = write({
		title: category ? `${category.title} · ${site.name}` : site.name,
		description: category?.description ?? site.description,
		link: category?.url ?? '/',
		path,
		posts: category?.posts ?? (await getListed())
	});
	return xml(body, type);
}
