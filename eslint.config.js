import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
	{ ignores: ['dist/', '.astro/', '.vercel/', 'alicia-notes/'] },
	js.configs.recommended,
	...ts.configs.recommended,
	...astro.configs.recommended,
	prettier,
	{ languageOptions: { globals: { ...globals.browser, ...globals.node } } }
);
