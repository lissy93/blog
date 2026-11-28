import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { redirects } from './src/integrations/redirects';
import { headingAnchors, lineBreaks, scopedStyles } from './src/lib/markdown';
import { codeTheme } from './src/lib/shiki';
import { site } from './src/lib/site';

export default defineConfig({
	site: site.url,
	trailingSlash: 'never',
	build: { format: 'file' },
	integrations: [redirects()],
	markdown: {
		processor: satteri({
			/* Astro has already taken the frontmatter off, so a post starting with --- is a rule */
			features: { smartPunctuation: false, frontmatter: false },
			mdastPlugins: [lineBreaks],
			hastPlugins: [scopedStyles, ...headingAnchors]
		}),
		shikiConfig: { theme: codeTheme, langAlias: { javasecript: 'javascript', ssh: 'shell' } }
	},
	/* scripts stay as files, so the CSP never needs to allow inline ones */
	vite: { build: { assetsInlineLimit: 0 } },
	devToolbar: { enabled: false }
});
