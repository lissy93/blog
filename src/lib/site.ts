/* who the blog belongs to, used in the head, feeds and structured data */
export const site = {
	name: "Alicia's Notes",
	author: 'Alicia Sykes',
	description: 'Notes, guides and snippets on code, self-hosting, security and the tools I use.',
	url: 'https://notes.aliciasykes.com',
	home: 'https://aliciasykes.com',
	locale: 'en-GB',
	since: 2020,
	source: 'https://github.com/Lissy93/notes'
};

/* Material icons (Apache-2.0) for the nav chips */
const icons = {
	archive: 'M3 18h12v-2H3v2zM3 6v2h18V6H3zm0 7h18v-2H3v2z',
	search:
		'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
	about:
		'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'
};

export const nav = [
	{ href: '/archive', label: 'Archive', icon: icons.archive },
	{ href: '/search', label: 'Search', icon: icons.search },
	{ href: `${site.home}/about`, label: 'About', icon: icons.about }
];

export const elsewhere = [
	{ href: site.home, label: 'Website' },
	{ href: 'https://github.com/Lissy93', label: 'GitHub' },
	{ href: 'https://codeberg.org/alicia', label: 'Codeberg' },
	{ href: 'https://mastodon.social/@Lissy93', label: 'Mastodon' },
	{ href: 'https://dev.to/lissy93', label: 'Dev.to' }
];

export const absolute = (path: string) => new URL(path, site.url).href;

/* a page's public path, since builds see /code.html where visitors see /code */
export const cleanPath = (url: URL) => url.pathname.replace(/(\/index)?\.html$/, '') || '/';
