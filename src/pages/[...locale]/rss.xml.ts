import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { AUTHOR, type Locale, localePaths, ui } from '../../i18n';
import { allNotes, noteHref } from '../../lib/notes';

export const getStaticPaths = localePaths;

export const GET: APIRoute = async ({ props, site }) => {
	const locale = props.locale as Locale;
	const notes = (await allNotes())
		.filter((note) => note.locale === locale)
		.sort((a, b) => b.entry.data.pubDate.valueOf() - a.entry.data.pubDate.valueOf());

	return rss({
		title: AUTHOR,
		description: ui[locale].description[0] ?? '',
		site: site ?? '',
		customData: `<language>${locale}</language>`,
		items: notes.map((note) => ({
			title: note.entry.data.title,
			description: note.entry.data.description,
			pubDate: note.entry.data.pubDate,
			link: noteHref(note),
		})),
	});
};
