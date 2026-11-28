/* the formats a post can be besides markdown, with the type its raw file is served as */
export const formats: Record<string, { type: string; lang: string }> = {
	txt: { type: 'text/plain', lang: 'text' },
	css: { type: 'text/css', lang: 'css' },
	js: { type: 'text/javascript', lang: 'js' },
	ts: { type: 'text/plain', lang: 'ts' },
	json: { type: 'application/json', lang: 'json' },
	yml: { type: 'text/plain', lang: 'yaml' },
	yaml: { type: 'text/plain', lang: 'yaml' },
	toml: { type: 'text/plain', lang: 'toml' },
	sh: { type: 'text/plain', lang: 'sh' },
	py: { type: 'text/plain', lang: 'py' }
};

export const rawFormats = Object.keys(formats);
export const postFormats = ['md', ...rawFormats];

/* raw files that hosts would otherwise send as a download, or the wrong type, like .ts as video */
export const plainText = ['md', ...rawFormats.filter((ext) => formats[ext].type === 'text/plain')];
