/* writes the nginx config the Docker image includes, from the same source as Vercel's */
import { writeFileSync } from 'node:fs';
import { plainText } from '../src/lib/formats.ts';
import { noindex, securityHeaders } from '../src/lib/headers.ts';
import { loadRedirects, nginxMaps, rewrites } from '../src/lib/redirects.ts';

const [out = '.'] = process.argv.slice(2);

/* nginx skips a header whose value is empty, so $robots only goes on the files it matches */
const robots = [
	'map $uri $robots {',
	'\tdefault "";',
	`\t"~\\.(${noindex.extensions.join('|')})$" noindex;`,
	`\t"~^${noindex.prefix}" noindex;`,
	'}',
	''
];

const headers = [
	...Object.entries(securityHeaders).map(
		([name, value]) => `add_header ${name} "${value}" always;`
	),
	'add_header X-Robots-Tag $robots always;'
];

const raw = [
	`location ~ \\.(${plainText.join('|')})$ {`,
	`\ttypes { text/plain ${plainText.join(' ')}; }`,
	'}'
];

const feeds = rewrites.map(({ from, to }) => `location = ${from} { rewrite ^ ${to} last; }`);

writeFileSync(`${out}/maps.conf`, nginxMaps(loadRedirects()) + robots.join('\n'));
writeFileSync(`${out}/server.conf`, [...headers, ...raw, ...feeds, ''].join('\n'));
