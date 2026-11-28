import { createCssVariablesTheme } from 'shiki/core';

/* code takes its colours from CSS variables, so it follows the theme like everything else */
export const codeTheme = createCssVariablesTheme({
	name: 'notes',
	variablePrefix: '--code-',
	fontStyle: true
});
