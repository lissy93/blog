import type { APIRoute, GetStaticPaths } from 'astro';
import { drawCard, type Card } from '../../lib/og/card';
import { getCategories, getPosts } from '../../lib/posts';
import { cardName } from '../../lib/seo';
import { site } from '../../lib/site';

/* a share card for the homepage, each category and each post, the rest reuse the homepage's */
export const getStaticPaths = (async () => {
	const cards: Card[] = [
		{ path: '/', title: site.name, description: site.description },
		...(await getCategories()).map(({ url, title, description }) => ({
			path: url,
			title,
			description
		})),
		...(await getPosts()).map(({ url, title, summary }) => ({
			path: url,
			title,
			description: summary
		}))
	];
	return cards.map((card) => ({ params: { path: cardName(card.path) }, props: card }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
	new Response(new Uint8Array(await drawCard(props as Card)), {
		headers: { 'Content-Type': 'image/png' }
	});
