import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const slide = z
	.object({
		title: z.string(),
		text: z.string(),
		section: z.number().int().positive(),
		big: z.string().optional(),
		bars: z.array(z.object({ label: z.string(), value: z.number(), mark: z.boolean().optional() })).optional(),
		max: z.number().positive().default(100),
	})
	.refine((value) => Boolean(value.big) !== Boolean(value.bars), 'A slide shows either one big number or bars');

const note = z.object({
	no: z.number().int().nonnegative(),
	title: z.string(),
	description: z.string(),
	pubDate: z.coerce.date(),
	updatedDate: z.coerce.date().optional(),
	digest: z.array(slide).optional(),
});

const pattern = '*/{en,pl,uk}.{md,mdx}';

const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern }),
	schema: note,
});

const drafts = defineCollection({
	loader: glob({ base: './src/content/drafts', pattern }),
	schema: note,
});

export const collections = { notes, drafts };
