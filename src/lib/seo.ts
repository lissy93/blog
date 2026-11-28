import type { Post } from './posts';
import { absolute, elsewhere, site } from './site';

/* where a page's generated share card lives, the homepage's being /og/index.png */
export const cardName = (path: string) => (path === '/' ? 'index' : path.slice(1));
export const cardPath = (path: string) => `/og/${cardName(path)}.png`;

export const author = {
	'@type': 'Person',
	name: site.author,
	url: site.home,
	sameAs: elsewhere.map(({ href }) => href).filter((href) => href !== site.home)
};

export const website = {
	'@type': 'WebSite',
	name: site.name,
	description: site.description,
	url: site.url,
	inLanguage: site.locale,
	author
};

/* Home > Category > Post, as Google shows it under the result */
export function breadcrumbs(trail: { name: string; path: string }[]) {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: [{ name: 'Home', path: '/' }, ...trail].map(({ name, path }, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name,
			item: absolute(path)
		}))
	};
}

export function blogPosting(post: Post) {
	return {
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.summary,
		url: absolute(post.url),
		mainEntityOfPage: absolute(post.url),
		image: post.image ?? absolute(cardPath(post.url)),
		datePublished: post.date.toISOString(),
		dateModified: post.modified.toISOString(),
		articleSection: post.category?.title,
		keywords: post.tags,
		inLanguage: site.locale,
		author,
		publisher: author
	};
}

export function collectionPage(name: string, path: string, posts: Post[]) {
	return {
		'@type': 'CollectionPage',
		name,
		url: absolute(path),
		mainEntity: {
			'@type': 'ItemList',
			itemListElement: posts.map((post, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				url: absolute(post.url),
				name: post.title
			}))
		}
	};
}
