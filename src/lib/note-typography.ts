import type { Parents } from 'hast';
import { defineHastPlugin } from 'satteri';
import { type Locale, isLocale } from '../i18n';
import { tidy } from './typography';

// Headings are left alone: their ids are slugged from the text afterwards, and a no-break space would glue words in the id.
const VERBATIM = new Set(['code', 'pre', 'script', 'style', 'svg', 'kbd', 'samp', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const FOOTNOTES: Record<Locale, { label: string; back: string }> = {
	en: { label: 'Notes and sources', back: 'Back to reference' },
	pl: { label: 'Przypisy i źródła', back: 'Wróć do odsyłacza' },
	uk: { label: 'Примітки та джерела', back: 'Повернутися до посилання' },
};

function localeOf(url: URL | undefined): Locale | undefined {
	const locale = url?.pathname.match(/\/(\w\w)\.mdx?$/)?.[1];
	return locale && isLocale(locale) ? locale : undefined;
}

/** Applies the site's non-breaking-space rules and footnote labels to notes, picking the language from the file name. */
export default defineHastPlugin({
	name: 'note-typography',
	text(node, ctx) {
		const locale = localeOf(ctx.fileURL);
		if (!locale) return;
		for (let up: Readonly<Parents> | undefined = ctx.parent(node); up; up = ctx.parent(up)) {
			if (up.type === 'element' && VERBATIM.has(up.tagName)) return;
		}
		const value = tidy(node.value, locale);
		if (value !== node.value) ctx.setField(node, 'value', value);
	},
	element: {
		filter: ['h2', 'a', 'sup'],
		visit(node, ctx) {
			const locale = localeOf(ctx.fileURL);
			if (!locale) return;
			if (node.tagName === 'sup') {
				const index = ctx.indexOf(node);
				const next = index === undefined ? undefined : ctx.parent(node).children[index + 1];
				if (next?.type === 'element' && next.tagName === 'sup') ctx.appendChild(node, { type: 'text', value: ',' });
				return;
			}
			const strings = FOOTNOTES[locale];
			if (node.properties.id === 'footnote-label') {
				ctx.setField(node, 'children', [{ type: 'text', value: strings.label }]);
			}
			const label = node.properties.ariaLabel;
			if ('dataFootnoteBackref' in node.properties && typeof label === 'string') {
				ctx.setProperty(node, 'ariaLabel', label.replace(/^Back to reference/, strings.back));
			}
		},
	},
});
