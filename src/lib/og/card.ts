import { readFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { site } from '../site';
import { dino } from './dino';

export type Card = { title: string; description: string; path: string };

type Node = { type: string; key?: string; props: Record<string, unknown> };

const width = 1200;
const height = 630;
const column = 620;

/* satori can't vary a font, so these are the main site's at the weight and width it uses */
const font = (file: string) => readFileSync(`src/lib/og/${file}`);
const fonts = [
	{ name: 'Archivo', data: font('archivo-black-118.ttf'), weight: 900 as const },
	{ name: 'Figtree', data: font('figtree-500.ttf'), weight: 500 as const },
	{ name: 'Figtree', data: font('figtree-600.ttf'), weight: 600 as const }
];

const div = (style: Record<string, unknown>, children?: unknown, key?: string): Node => ({
	type: 'div',
	key,
	props: { style, children }
});

/* the same stars every build */
function stars() {
	let seed = 11;
	const random = () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	return Array.from({ length: 80 }, () => {
		const [x, y, r, gold, opacity] = [random(), random(), random(), random(), random()];
		return (
			`<circle cx="${(x * width).toFixed(1)}" cy="${(y * height).toFixed(1)}" ` +
			`r="${(0.8 + r ** 3 * 2.4).toFixed(2)}" fill="${gold < 0.12 ? '#ffc845' : '#f6f6ff'}" ` +
			`opacity="${(0.45 + opacity * 0.55).toFixed(2)}"/>`
		);
	}).join('');
}

/* the favicon's night, a moon in the corner, and the dino on the right looking up */
const sky = `data:image/svg+xml;base64,${btoa(`
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
	<defs>
		<linearGradient id="sky" x2="0" y2="1">
			<stop offset="0" stop-color="#0d0b2e"/><stop offset="1" stop-color="#3b2160"/>
		</linearGradient>
		<radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="900" cy="706" r="840"
			gradientTransform="matrix(1 0 0 .4125 0 415)">
			<stop offset="0" stop-color="#f04c8a" stop-opacity=".55"/>
			<stop offset=".7" stop-color="#f04c8a" stop-opacity="0"/>
		</radialGradient>
	</defs>
	<rect width="${width}" height="${height}" fill="url(#sky)"/>
	<rect width="${width}" height="${height}" fill="url(#glow)"/>
	${stars()}
	<circle cx="1086" cy="98" r="44" fill="#ffe6a3"/>
	<circle cx="1071.5" cy="87" r="9.7" fill="#f2cf73"/>
	<circle cx="1100.6" cy="112.6" r="7.5" fill="#f2cf73"/>
	<g transform="translate(700 230) scale(6) translate(6 1.5)">${dino}</g>
</svg>`)}`;

const heading = (title: string, size: number) =>
	div(
		{
			display: 'block',
			width: column,
			color: '#fff',
			fontFamily: 'Archivo',
			fontWeight: 900,
			fontSize: size,
			letterSpacing: size * -0.035,
			lineHeight: 0.92
		},
		title,
		'title'
	);

/* the biggest size that keeps the title within about four lines of the column */
async function fit(title: string) {
	for (const size of [120, 100, 84, 70, 58]) {
		let tall = 0;
		await satori(heading(title, size), {
			width: column,
			height: 2000,
			fonts,
			onNodeDetected: (node) => node.key === 'title' && (tall = node.height)
		});
		if (tall <= 330) return size;
	}
	return 48;
}

/* emoji and other symbols aren't in the card's fonts */
const printable = (text: string) =>
	text
		.replace(/\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200d|\ufe0f/gu, '')
		.replace(/\s+/g, ' ')
		.trim();

/* draws a page's share card as a png, its title and description under the night sky */
export async function drawCard({ title, description, path }: Card) {
	const name = printable(title);
	const size = await fit(name);
	const { host, pathname } = new URL(path, site.url);

	const card = div({ display: 'flex', width, height, fontFamily: 'Figtree' }, [
		{ type: 'img', props: { src: sky, width, height, style: { position: 'absolute' } } },
		div(
			{
				position: 'absolute',
				left: 72,
				top: 72,
				bottom: 120,
				width: column,
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				gap: 30
			},
			[
				heading(name, size),
				div(
					{
						display: 'block',
						lineClamp: 3,
						fontSize: 30,
						fontWeight: 500,
						lineHeight: 1.35,
						color: '#dcd6f7'
					},
					printable(description)
				)
			]
		),
		div(
			{
				position: 'absolute',
				left: 72,
				bottom: 48,
				fontSize: 25,
				fontWeight: 600,
				color: '#ffffffcc'
			},
			pathname === '/' ? host : host + pathname
		)
	]);

	const svg = await satori(card, { width, height, fonts });
	return new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
}
