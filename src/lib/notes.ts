import { type CollectionEntry, getCollection } from 'astro:content';
import { type Locale, href, isLocale, locales } from '../i18n';
import { translationMismatches } from './translations';

type Entry = CollectionEntry<'notes'> | CollectionEntry<'drafts'>;

export interface Note {
	slug: string;
	locale: Locale;
	entry: Entry;
	draft: boolean;
	translations: Locale[];
	minutes: number;
}

const WORDS_PER_MINUTE = 200;

function wordCount(body: string): number {
	const prose = body
		.replace(/^import .*$/gm, '')
		.replace(/^\[\^[^\]]+\]:.*$/gm, '')
		.replace(/<svg[\s\S]*?<\/svg>/g, '')
		.replace(/<[^>]+>/g, ' ');
	return prose.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
}

/** The slides as text, so the translation gate compares their numbers too. */
function digestText({ data }: Entry): string {
	const slides = data.digest ?? [];
	return slides
		.map(({ title, text, section, big, bars = [], max }) =>
			[title, big, text, ...bars.map(({ label, value }) => `${label} (${value})`), `(${section}) (${max})`].join('\n'),
		)
		.join('\n\n');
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

	if (import.meta.env.PROD) {
		const problems = parsed.flatMap((note) => {
			const original = parsed.find((other) => other.slug === note.slug);
			if (!original || original === note) return [];
			const dates = ['pubDate', 'updatedDate'] as const;
			return [
				...dates
					.filter((key) => original.entry.data[key]?.valueOf() !== note.entry.data[key]?.valueOf())
					.map((key) => `${original.locale} and ${note.locale} differ in ${key}`),
				...translationMismatches(
					{ locale: original.locale, body: digestText(original.entry) },
					{ locale: note.locale, body: digestText(note.entry) },
				).map((problem) => `digest, ${problem}`),
				...translationMismatches(
					{ locale: original.locale, body: original.entry.body ?? '' },
					{ locale: note.locale, body: note.entry.body ?? '' },
				),
			].map((problem) => `${note.slug}: ${problem}`);
		});
		if (problems.length) {
			throw new Error(`Translations are out of sync\n${problems.join('\n')}`);
		}
	}

	// Languages differ in words per sentence, so every translation shows the same averaged time.
	const minutes = (slug: string) => {
		const counts = parsed.filter((note) => note.slug === slug).map((note) => wordCount(note.entry.body ?? ''));
		const average = counts.reduce((sum, count) => sum + count, 0) / counts.length;
		return Math.max(1, Math.round(average / WORDS_PER_MINUTE));
	};

	return parsed.map((note) => ({
		...note,
		minutes: minutes(note.slug),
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
