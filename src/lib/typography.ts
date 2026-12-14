import type { Locale } from '../i18n';

const NBSP = '\u00a0';
const ORPHANS: Record<Locale, RegExp | null> = {
	en: null,
	pl: /(^|[\s(„])([aiouwzAIOUWZ]|[Oo]d|[Dd]o|[Pp]o|[Nn]a|[Ww]e|[Zz]e|[Zz]a|[Żż]e) /g,
	uk: /(^|[\s(«])([авзійоуАВЗІЙОУ]|[Дд]о|[Нн]а|[Пп]о|[Зз]а|[Вв]ід|[Іі]з|[Зз]і) /g,
};

/** Glues short words and numbers to the next word, and dashes to the previous one. */
export function tidy(text: string, locale: Locale): string {
	let out = text.replace(/ ([–—]) /g, `${NBSP}$1 `).replace(/(\d) (?=\p{L})/gu, `$1${NBSP}`);
	const orphans = ORPHANS[locale];
	if (orphans) out = out.replace(orphans, `$1$2${NBSP}`).replace(orphans, `$1$2${NBSP}`);
	return out;
}
