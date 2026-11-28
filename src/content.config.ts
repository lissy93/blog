import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { postGlobs } from './lib/content';
import { rawFormats } from './lib/formats';
import { files } from './lib/loader';

/* every post's frontmatter, whatever its format, so a bad or misspelt field fails the build.
   A file with none at all is a draft, titled from its file name */
const post = z
	.strictObject({
		title: z.string().min(1).optional(),
		date: z.coerce.date().optional(),
		status: z.enum(['listed', 'unlisted', 'draft']).default('draft'),
		description: z.string().max(300).optional(),
		updated: z.coerce.date().optional(),
		tags: z
			.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Tags are lowercase-kebab'))
			.default([]),
		image: z.url().optional(),
		imageAlt: z.string().optional(),
		canonical: z.url().optional(),
		aliases: z
			.array(z.string().regex(/^\/[\w./-]*$/, 'Aliases are plain paths, like /old/path'))
			.default([]),
		legacy: z
			.strictObject({
				id: z.number().int().optional(),
				slug: z.string().optional(),
				tokens: z.array(z.string()).default([])
			})
			.optional(),
		toc: z.boolean().optional(),
		lineBreaks: z.boolean().default(false),
		globalStyles: z.boolean().default(false),
		syntax: z.string().optional()
	})
	/* file dates change with every clone, so a published post needs its own */
	.refine(({ date, status }) => date || status === 'draft', {
		path: ['date'],
		error: 'Add a date, like 2026-11-28, before listing or unlisting it'
	});

export const collections = {
	posts: defineCollection({
		loader: glob({
			base: './content',
			pattern: postGlobs(['md']),
			generateId: ({ entry }) => entry.replace(/\.md$/, '')
		}),
		schema: post
	}),
	files: defineCollection({
		loader: files({ base: './content', pattern: postGlobs(rawFormats) }),
		schema: post
	})
};
