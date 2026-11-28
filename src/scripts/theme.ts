type Theme = 'light' | 'dark';

const key = 'theme';
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');

const valid = (value?: string | null): Theme | undefined =>
	value === 'light' || value === 'dark' ? value : undefined;

const isDark = () =>
	(valid(root.dataset.theme) ?? (systemDark.matches ? 'dark' : 'light')) === 'dark';

/* puts a pick on the page and the browser's toolbar, or clears it to follow the system */
function show(theme?: Theme) {
	if (theme) root.dataset.theme = theme;
	else delete root.dataset.theme;

	for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
		const scheme = meta.dataset.scheme;
		meta.media = theme
			? scheme === theme
				? 'all'
				: 'not all'
			: `(prefers-color-scheme: ${scheme})`;
	}
	for (const button of document.querySelectorAll('.theme-toggle')) {
		button.setAttribute('aria-checked', String(isDark()));
	}
}

/* a pick that matches the system is forgotten, so the site goes back to following it */
function pick(theme: Theme) {
	const system = systemDark.matches ? 'dark' : 'light';
	show(theme === system ? undefined : theme);
	try {
		if (theme === system) localStorage.removeItem(key);
		else localStorage.setItem(key, theme);
	} catch {
		/* storage is blocked, so the pick lasts until the next page */
	}
}

/* dissolves the page into the other theme, where the browser can */
export function toggleTheme() {
	const update = () => pick(isDark() ? 'light' : 'dark');
	const fade =
		'startViewTransition' in document &&
		CSS.supports('selector(:active-view-transition-type(theme))') &&
		!matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (fade) document.startViewTransition({ update, types: ['theme'] });
	else update();
}

/* picks up the theme the page loaded with, then any change from the system or other tabs */
export function watchTheme() {
	show(valid(root.dataset.theme));
	systemDark.addEventListener('change', () => show(valid(root.dataset.theme)));
	addEventListener('storage', (event) => {
		if (event.key === key) show(valid(event.newValue));
	});
}
