import type { APIRoute, GetStaticPaths } from 'astro';
import { feed } from '../../lib/feeds';
import { getCategories } from '../../lib/posts';

export const getStaticPaths = (async () =>
	(await getCategories())
		.filter(({ posts }) => posts.length)
		.map(({ id }) => ({ params: { category: id } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
	feed('rss', `/${params.category}/feed.xml`, params.category);
