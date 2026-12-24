const MONTHS: Record<string, string> = {
	en: 'January February March April May June July August September October November December',
	pl: 'stycznia lutego marca kwietnia maja czerwca lipca sierpnia września października listopada grudnia',
	uk: 'січня лютого березня квітня травня червня липня серпня вересня жовтня листопада грудня',
};

type Fingerprint = Record<string, string[]>;

function canonicalNumbers(text: string, locale: string): string {
	const months = (MONTHS[locale] ?? '').split(' ');
	const date = new RegExp(
		locale === 'en'
			? `(?<month>${months.join('|')}) (?<day>\\d{1,2}), (?<year>\\d{4})`
			: `(?<day>\\d{1,2}) (?<month>${months.join('|')}) (?<year>\\d{4})`,
		'g',
	);
	const grouped = text
		.replace(date, (...match) => {
			const { day, month, year } = match.at(-1) as Record<string, string>;
			return [day.padStart(2, '0'), String(months.indexOf(month) + 1).padStart(2, '0'), year].join('.');
		})
		.replace(/&nbsp;/g, '\u00a0')
		.replace(/(?<=\d)[\u202f\u00a0\u2009 ](?=\d{3}(?!\d))/g, '');
	return locale === 'en'
		? grouped.replace(/(?<=\d),(?=\d{3}(?!\d))/g, '')
		: grouped.replace(/(?<=\d),(?=\d)/g, '.');
}

function fingerprint(section: string, locale: string): Fingerprint {
	const readable = section.replace(/<svg([^>]*)>([\s\S]*?)<\/svg>/g, (_, attributes: string, inner: string) => {
		const label = attributes.match(/aria-label="([^"]*)"/)?.[1] ?? '';
		return `${label} ${inner.replace(/<[^>]+>/g, ' ')}`;
	});
	const count = (pattern: RegExp) => [String([...section.matchAll(pattern)].length)];
	const all = (text: string, pattern: RegExp) => [...text.matchAll(pattern)].map((match) => match[0]).sort();
	return {
		'heading level': all(section, /^#{2,}(?= )/gm),
		numbers: all(canonicalNumbers(readable, locale), /\d+(?:\.\d+)*/g),
		footnotes: all(section, /\[\^[\w-]+\]:?/g),
		links: all(section, /https?:\/\/[^\s)>"\]]+/g),
		components: all(section, /<(?:[A-Z]\w+|svg)\b/g),
		'table rows': count(/^\|/gm),
		'list items': count(/^\s*(?:-|\d+\.) /gm),
		paragraphs: count(/(?:^|\n\s*\n)(?=[\p{L}*`„“«[])/gu),
	};
}

function without(items: string[], other: string[]): string[] {
	const rest = [...other];
	return items.filter((item) => {
		const index = rest.indexOf(item);
		if (index >= 0) rest.splice(index, 1);
		return index < 0;
	});
}

function sections(body: string): string[] {
	return body.split(/^(?=#{2,3} )/m);
}

/** Facts that must match in every language: a translation may differ in words, never in these. */
export function translationMismatches(
	original: { locale: string; body: string },
	translation: { locale: string; body: string },
): string[] {
	const left = sections(original.body);
	const right = sections(translation.body);
	if (left.length !== right.length) {
		return [`${original.locale} has ${left.length} sections, ${translation.locale} has ${right.length}`];
	}
	return left.flatMap((section, index) => {
		const heading = section.match(/^#{2,} (.+)/)?.[1] ?? 'introduction';
		const a = fingerprint(section, original.locale);
		const b = fingerprint(right[index], translation.locale);
		return Object.keys(a).flatMap((kind) => {
			const onlyLeft = without(a[kind], b[kind]);
			const onlyRight = without(b[kind], a[kind]);
			if (!onlyLeft.length && !onlyRight.length) return [];
			return [
				`"${heading}", ${kind}: ${original.locale} [${onlyLeft.join(' ')}], ${translation.locale} [${onlyRight.join(' ')}]`,
			];
		});
	});
}
