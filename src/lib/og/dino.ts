/* the main site's stargazing dino, drawn without CSS for the share cards, spanning -6 -1.5 64 61 */
const colours = {
	skin: '#e03284',
	shadow: '#a3134f',
	ink: '#1c1216',
	lip: '#5c0a2e',
	star: '#ffc845'
};

const star =
	'53.6 2.5 54.72 4.76 57.21 5.13 55.41 6.89 55.83 9.37 ' +
	'53.6 8.2 51.37 9.37 51.79 6.89 49.99 5.13 52.48 4.76';

export const dino = `
<g fill="${colours.shadow}">
	<rect x="16" y="47" width="6.5" height="11" rx="3.25"/>
	<rect x="33" y="47" width="6.5" height="11" rx="3.25"/>
</g>
<path fill="${colours.skin}"
	d="M11.9 38C8.6 41.1 2.4 47.6-4.6 46.6a1 1 0 0 0 .2 1.9C1.5 50.2 7 49.8 12 48.6Z"/>
<path d="M34 41c5.5-5 7-13.5 10.5-21.5" fill="none"
	stroke="${colours.skin}" stroke-width="8.5" stroke-linecap="round"/>
<ellipse cx="25" cy="44" rx="16" ry="10.5" fill="${colours.skin}"/>
<g fill="${colours.skin}">
	<rect x="11.5" y="47" width="6.5" height="12" rx="3.25"/>
	<rect x="28.5" y="47" width="6.5" height="12" rx="3.25"/>
</g>
<g fill="${colours.shadow}">
	<circle cx="19" cy="38" r="1.8"/><circle cx="26" cy="36" r="1.5"/><circle cx="32" cy="38.5" r="1.2"/>
</g>
<g transform="rotate(-14 44.5 19.5)">
	<ellipse cx="47.5" cy="16.5" rx="7.6" ry="5.6" fill="${colours.skin}" transform="rotate(-25 47.5 16.5)"/>
	<ellipse cx="48.6" cy="14.2" rx="2.4" ry="2.7" fill="#fff"/>
	<circle cx="49.5" cy="13.3" r="1.3" fill="${colours.ink}"/>
	<path d="M48.8 18.4q2.2.6 3.8-1.2" fill="none" stroke="${colours.lip}" stroke-width="1.3"
		stroke-linecap="round"/>
	<polygon points="${star}" fill="${colours.star}"
		stroke="${colours.star}" stroke-width="1.33" stroke-linejoin="round"/>
</g>`;
