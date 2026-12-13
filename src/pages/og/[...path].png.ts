import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { AUTHOR, type Locale, locales, ui } from '../../i18n';
import { renderEmblem } from '../../lib/emblem';
import { noteHref, notesFor } from '../../lib/notes';

type Props = {
	locale: Locale;
	title: string;
	kicker: string;
};

export const getStaticPaths = (async () => {
	const paths = new Map<string, Props>();
	for (const locale of locales) {
		const t = ui[locale];
		paths.set(locale, { locale, title: t.headline, kicker: t.role });
		for (const note of await notesFor(locale)) {
			paths.set(noteHref(note).replace(/^\/|\/$/g, ''), {
				locale: note.locale,
				title: note.entry.data.title,
				kicker: `${ui[note.locale].note} · ${AUTHOR}`,
			});
		}
	}
	return [...paths].map(([path, props]) => ({ params: { path }, props }));
}) satisfies GetStaticPaths;

const escape = (text: string) =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text: string, width: number) {
	const lines: string[] = [];
	let current = '';
	for (const word of text.split(/\s+/)) {
		if (current && (current + ' ' + word).length > width) {
			lines.push(current);
			current = word;
		} else current = current ? `${current} ${word}` : word;
	}
	if (current) lines.push(current);
	return lines.slice(0, 5);
}

export const GET: APIRoute<Props> = async ({ props }) => {
	const art = renderEmblem(56, 26, 0.55, 0.6, 0.36).split('\n');
	const title = wrap(props.title, 21);
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
	<defs>
		<linearGradient id="iris" x1="0" y1="0" x2="1" y2="0.6">
			<stop offset="0" stop-color="#8b7bff"/><stop offset="0.25" stop-color="#ff5fd2"/>
			<stop offset="0.5" stop-color="#ffb25b"/><stop offset="0.75" stop-color="#4fe3c1"/>
			<stop offset="1" stop-color="#5b9dff"/>
		</linearGradient>
	</defs>
	<rect width="1200" height="630" fill="#0d0e10"/>
	<g font-family="DejaVu Sans Mono, Menlo, monospace" font-size="15" fill="url(#iris)" opacity="0.9">
		${art.map((row, i) => `<text x="680" y="${150 + i * 17}" xml:space="preserve">${escape(row)}</text>`).join('')}
	</g>
	<text x="72" y="96" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="22" fill="#9a9ca3">${escape(props.kicker)}</text>
	<g font-family="Helvetica Neue, Arial, DejaVu Sans, sans-serif" font-size="48" font-weight="600" fill="#ededee">
		${title.map((line, i) => `<text x="72" y="${190 + i * 60}">${escape(line)}</text>`).join('')}
	</g>
	<text x="72" y="560" xml:space="preserve" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="22" fill="#ededee">${escape(AUTHOR)}<tspan fill="#6c6f77">  ·  kusznirski.com</tspan></text>
</svg>`;
	const png = await sharp(Buffer.from(svg)).png().toBuffer();
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
