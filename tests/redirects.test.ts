import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadRedirects, resolve } from '../src/lib/redirects';
import { vercelJson } from '../src/lib/vercel';
import legacy from './fixtures/legacy-urls.json';

const rules = loadRedirects();
const destinations = new Set(rules.map(({ to }) => to));

/* follows an alias, for when a post has moved since the migration */
const current = (path: string) => (destinations.has(path) ? path : (resolve(rules, path) ?? path));

describe('old Listed URLs', () => {
	it.each(Object.entries(legacy))('%s still goes to %s', (from, to) => {
		expect(resolve(rules, from)).toBe(current(to));
	});

	it('catch any slug after a post id, like Listed did', () => {
		expect(resolve(rules, '/51203/an-old-title')).toBe(resolve(rules, '/51203'));
		expect(resolve(rules, '/51203/')).toBe(resolve(rules, '/51203'));
		expect(resolve(rules, '/512030')).toBeUndefined();
	});

	it('go to the same place whatever order a host checks them in', () => {
		const prefixes = rules.filter(({ prefix }) => prefix);
		for (const { from, to } of rules.filter(({ prefix }) => !prefix)) {
			const under = prefixes.find((rule) => `${from}/`.startsWith(`${rule.from}/`));
			if (under) expect(to, from).toBe(under.to);
		}
	});

	it('send links to raw posts to the raw file, which stylesheets @import', () => {
		expect(resolve(rules, '/p/cp4JphXIAv')).toBe('/code/callisto-listed.css');
	});
});

describe('vercel.json', () => {
	it('has every redirect and header, so run npm run vercel if this fails', () => {
		expect(readFileSync('vercel.json', 'utf8')).toBe(vercelJson());
	});
});
