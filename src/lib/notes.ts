import { type CollectionEntry, getCollection } from 'astro:content';
import { type Locale, href, isLocale, locales } from '../i18n';

type Entry = CollectionEntry<'notes'> | CollectionEntry<'drafts'>;

export interface Note {
	slug: string;
	locale: Locale;
	entry: Entry;
	draft: boolean;
	translations: Locale[];
}

export async function allNotes(): Promise<Note[]> {
	const published: Entry[] = await getCollection('notes');
	const drafts: Entry[] = import.meta.env.DEV ? await getCollection('drafts') : [];

	const parsed = [...published, ...drafts].map((entry) => {
		const [slug, locale] = entry.id.split('/');
		if (!slug || !isLocale(locale)) {
			throw new Error(`Note "${entry.id}" must live at <slug>/<en|pl|uk>.md`);
		}
		return { slug, locale, entry, draft: entry.collection === 'drafts' };
	});

	const slugByNumber = new Map<number, string>();
	for (const { slug, entry } of parsed) {
		const owner = slugByNumber.get(entry.data.no) ?? slug;
		if (owner !== slug) {
			throw new Error(`Notes "${owner}" and "${slug}" both use number ${entry.data.no}`);
		}
		slugByNumber.set(entry.data.no, slug);
	}
	for (const { slug, entry } of parsed) {
		const sibling = parsed.find((other) => other.slug === slug && other.entry.data.no !== entry.data.no);
		if (sibling) {
			throw new Error(`Translations of "${slug}" disagree on the note number`);
		}
	}

	return parsed.map((note) => ({
		...note,
		translations: locales.filter((locale) =>
			parsed.some((other) => other.slug === note.slug && other.locale === locale),
		),
	}));
}

/** One entry per note, in `locale` when translated, otherwise in the first language it exists in. */
export async function notesFor(locale: Locale): Promise<Note[]> {
	const notes = await allNotes();
	const preference = [locale, ...locales];
	const bySlug = new Map<string, Note>();
	for (const note of notes) {
		const current = bySlug.get(note.slug);
		if (!current || preference.indexOf(note.locale) < preference.indexOf(current.locale)) {
			bySlug.set(note.slug, note);
		}
	}
	return [...bySlug.values()].sort(
		(a, b) => b.entry.data.pubDate.valueOf() - a.entry.data.pubDate.valueOf(),
	);
}

export function noteHref(note: Pick<Note, 'slug' | 'locale'>): string {
	return href(note.locale, `/notes/${note.slug}/`);
}

export function noteNumber(note: Note): string {
	return String(note.entry.data.no).padStart(4, '0');
}

export function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

const DATE_LOCALES = { en: 'en-GB', pl: 'pl-PL', uk: 'uk-UA' } as const;

export function longDate(date: Date, locale: Locale): string {
	return new Intl.DateTimeFormat(DATE_LOCALES[locale], {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(date);
}
