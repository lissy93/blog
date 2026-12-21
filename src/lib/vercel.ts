import type { VercelConfig } from '@vercel/config/v1';
import { plainText } from './formats.ts';
import { noindex, securityHeaders } from './headers.ts';
import { loadRedirects, rewrites } from './redirects.ts';

const headers = (values: Record<string, string>) =>
	Object.entries(values).map(([key, value]) => ({ key, value }));

const robots = headers({ 'X-Robots-Tag': 'noindex' });

/* vercel.json, as plain JSON that Vercel reads the same way everywhere,
   with the redirects from post frontmatter so they're never out of step with the content */
export function vercelJson(root = process.cwd()) {
	const config = {
		framework: 'astro',
		buildCommand: 'npm run build',
		outputDirectory: 'dist',
		cleanUrls: true,
		trailingSlash: false,
		redirects: loadRedirects(root).map(({ from, to, status, prefix }) => ({
			source: prefix ? `${from}/:rest*` : from,
			destination: to,
			statusCode: status
		})),
		rewrites: rewrites.map(({ from, to }) => ({ source: from, destination: to })),
		headers: [
			{ source: '/(.*)', headers: headers(securityHeaders) },
			{
				source: '/_astro/(.*)',
				headers: headers({ 'Cache-Control': 'public, max-age=31536000, immutable' })
			},
			{
				source: `/(.*)\\.(${plainText.join('|')})`,
				headers: headers({ 'Content-Type': 'text/plain; charset=utf-8' })
			},
			{ source: `/(.*)\\.(${noindex.extensions.join('|')})`, headers: robots },
			{ source: `${noindex.prefix}(.*)`, headers: robots }
		]
	} satisfies VercelConfig;
	const json = { $schema: 'https://openapi.vercel.sh/vercel.json', ...config };
	return `${JSON.stringify(json, null, '\t')}\n`;
}
