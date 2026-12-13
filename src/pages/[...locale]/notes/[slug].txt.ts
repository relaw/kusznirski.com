import type { APIRoute } from 'astro';
import { AUTHOR_SHORT, SITE, defaultLocale, ui } from '../../../i18n';
import { type Note, allNotes, isoDate, noteHref, noteNumber } from '../../../lib/notes';

const WIDTH = 72;

export async function getStaticPaths() {
	const notes = await allNotes();
	return notes.map((note) => ({
		params: { locale: note.locale === defaultLocale ? undefined : note.locale, slug: note.slug },
		props: { note },
	}));
}

function justify(left: string, right: string): string {
	return left + ' '.repeat(Math.max(2, WIDTH - left.length - right.length)) + right;
}

function center(text: string): string {
	return ' '.repeat(Math.max(0, Math.floor((WIDTH - text.length) / 2))) + text;
}

export const GET: APIRoute = ({ props, site }) => {
	const note = props.note as Note;
	const { title, description, pubDate } = note.entry.data;
	const t = ui[note.locale];
	const text = [
		justify(SITE, AUTHOR_SHORT),
		justify(`${t.note}: ${noteNumber(note)}`, isoDate(pubDate)),
		'',
		'',
		center(title),
		'',
		'',
		t.abstract,
		'',
		description,
		'',
		new URL(noteHref(note), site).href,
		'',
		'',
		(note.entry.body ?? '').trim(),
		'',
	].join('\n');
	return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
