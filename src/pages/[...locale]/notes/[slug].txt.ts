import type { APIRoute } from 'astro';
import { AUTHOR_SHORT, SITE, defaultLocale, ui } from '../../../i18n';
import { wilson } from '../../../lib/wilson';
import { type Note, allNotes, isoDate, noteHref, noteNumber } from '../../../lib/notes';

const WIDTH = 72;

export async function getStaticPaths() {
	const notes = await allNotes();
	return notes.map((note) => ({
		params: { locale: note.locale === defaultLocale ? undefined : note.locale, slug: note.slug },
		props: { note },
	}));
}

const FIGURE: Record<string, string> = { en: 'Fig.', pl: 'Rys.', uk: 'Рис.' };

function attribute(tag: string, name: string): string | undefined {
	return tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
}

function numbers(block: string, key: string): string[] {
	return [...block.matchAll(new RegExp(`${key}: ('[^']*'|[\\d.]+)`, 'g'))].map((match) => match[1].replace(/'/g, ''));
}

const ENTITIES: Record<string, string> = { '&lt;': '<', '&gt;': '>', '&nbsp;': ' ', '&amp;': '&' };

function columns(labels: string[], values: string[]): string {
	const width = Math.max(...labels.map((label) => label.length));
	return labels.map((label, index) => `    ${label.padEnd(width)}  ${values[index]}`).join('\n');
}

function plain(body: string, locale: string): string {
	let figure = 0;
	const decimal = (value: string) => (locale === 'en' ? value : value.replace('.', ','));
	return body
		.replace(/^import .*$/gm, '')
		.replace(/<svg([^>]*)>[\s\S]*?<\/svg>/g, (_, attributes: string) => attribute(attributes, 'aria-label') ?? '')
		.replace(/<Bars[\s\S]*?\/>/g, (block) => {
			return columns(
				numbers(block, 'label'),
				numbers(block, 'value').map((value) => `${decimal(value)}%`),
			);
		})
		.replace(/<Pipeline[\s\S]*?\/>/g, (block) => {
			const stages = [...block.matchAll(/label: '([^']*)', errors: \[([^\]]*)\]/g)];
			const width = Math.max(...stages.map((stage) => stage[1].length));
			const total = attribute(block, 'total');
			return [...stages.map((stage) => `    ${stage[1].padEnd(width)}  ${stage[2].trim() || '–'}`), '', `    ${total}`].join('\n');
		})
		.replace(/<CallStorm[\s\S]*?\/>/g, (block) => columns(numbers(block, 'label'), numbers(block, 'value')))
		.replace(/<Uncertainty[\s\S]*?\/>/g, (block) => {
			const scores = numbers(block, 'score');
			const tasks = numbers(block, 'tasks');
			const rows = scores.map((score, index) => {
				const [low, high] = wilson(Number(score) / 100, Number(tasks[index]));
				const [from, to] = [low, high].map((share) => decimal((share * 100).toFixed(1)));
				return `${decimal(Number(score).toFixed(1))}%  (${from}–${to}%)`;
			});
			return columns(numbers(block, 'label'), rows);
		})
		.replace(/<Figure([^>]*)>/g, (tag) => {
			figure += 1;
			return `[${FIGURE[locale] ?? 'Fig.'} ${figure}. ${attribute(tag, 'caption') ?? ''}]\n`;
		})
		.replace(/<\/?(Figure|Callout|div)[^>]*>/g, '')
		.replace(/&(?:lt|gt|nbsp|amp);/g, (entity) => ENTITIES[entity])
		.replace(/\n{3,}/g, '\n\n')
		.trim();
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
		plain(note.entry.body ?? '', note.locale),
		'',
	].join('\n');
	return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
