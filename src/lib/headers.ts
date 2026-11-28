import { postFormats } from './formats.ts';

/* posts embed iframes, images, fonts and styles from all over, but scripts only ever come from here */
const csp = {
	'default-src': "'self'",
	'script-src': "'self' 'wasm-unsafe-eval' 'inline-speculation-rules'",
	'style-src': "'self' 'unsafe-inline' https:",
	'img-src': "'self' https: data:",
	'font-src': "'self' https: data:",
	'media-src': "'self' https:",
	'frame-src': 'https:',
	'object-src': "'none'",
	'base-uri': "'self'",
	'form-action': "'self' https://duckduckgo.com",
	'frame-ancestors': "'none'"
};

/* sent with every response, on Vercel and from the Docker image */
export const securityHeaders: Record<string, string> = {
	'Content-Security-Policy': Object.entries(csp)
		.map(([directive, sources]) => `${directive} ${sources}`)
		.join('; '),
	'X-Content-Type-Options': 'nosniff',
	'X-Frame-Options': 'DENY',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'Permissions-Policy': 'camera=(), geolocation=(), microphone=()',
	'Cross-Origin-Opener-Policy': 'same-origin'
};

/* raw files and share cards are there to be linked to, so they stay out of search, unlisted or not */
export const noindex = { extensions: postFormats, prefix: '/og/' };
