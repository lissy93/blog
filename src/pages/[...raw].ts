import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';
import { formats } from '../lib/formats';
import { stripFrontmatter } from '../lib/loader';
import { getPosts, type Post } from '../lib/posts';

/* every post's raw file, like /code/my-post.md */
export const getStaticPaths = (async () =>
	(await getPosts()).map((post) => ({
		params: { raw: post.rawUrl.slice(1) },
		props: { post }
	}))) satisfies GetStaticPaths;

/* the post's file exactly as it's written, minus its frontmatter */
export const GET: APIRoute = async ({ props }) => {
	const { entry, ext } = props.post as Post;
	const { body } = stripFrontmatter(await readFile(entry.filePath!, 'utf8'));
	const type = formats[ext]?.type ?? 'text/plain';
	return new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8` } });
};
