import { satteriHeadingIdsPlugin } from '@astrojs/markdown-satteri';
import { defineHastPlugin, defineMdastPlugin, type PluginFactoryContext } from 'satteri';

type Options = { lineBreaks?: boolean; globalStyles?: boolean };

const options = (ctx: PluginFactoryContext): Options =>
	(ctx.data.astro as { frontmatter?: Options } | undefined)?.frontmatter ?? {};

/* Listed turned every new line into a <br>, so the posts written there opt in to the same */
export const lineBreaks = (ctx: PluginFactoryContext) =>
	options(ctx).lineBreaks &&
	defineMdastPlugin({
		name: 'line-breaks',
		text(node, ctx) {
			if (!node.value.includes('\n')) return;
			const lines = node.value.split('\n').map((value) => ({ type: 'text' as const, value }));
			ctx.replaceNode(
				node,
				lines.flatMap((line, i) => (i ? [{ type: 'break' as const }, line] : [line]))
			);
		}
	});

const styleBlock = /(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;
const imports = /@import[^;]+;/g;

/* wraps a post's own CSS in @scope, so it can only style that post, with any imports kept on top */
function scope(css: string) {
	const hoisted = css.match(imports)?.join('\n') ?? '';
	return `${hoisted}\n@scope (.prose) {${css.replace(imports, '')}}\n`;
}

export const scopedStyles = (ctx: PluginFactoryContext) =>
	!options(ctx).globalStyles &&
	defineHastPlugin({
		name: 'scoped-styles',
		raw(node) {
			if (!/<style\b/i.test(node.value)) return;
			const value = node.value.replace(
				styleBlock,
				(_, open, css, close) => open + scope(css) + close
			);
			return { ...node, value };
		}
	});

/* a link on each heading to itself, which needs the ids in place first */
export const headingAnchors = [
	satteriHeadingIdsPlugin(),
	defineHastPlugin({
		name: 'heading-anchors',
		element: {
			filter: ['h2', 'h3', 'h4'],
			visit(node, ctx) {
				const id = node.properties?.id;
				if (typeof id !== 'string') return;
				ctx.appendChild(node, {
					type: 'element',
					tagName: 'a',
					properties: { className: ['anchor'], href: `#${id}`, ariaLabel: 'Link to this section' },
					children: []
				});
			}
		}
	})
];
