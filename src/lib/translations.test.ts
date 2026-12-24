import assert from 'node:assert/strict';
import { test } from 'node:test';
import { translationMismatches } from './translations.ts';

const pl = {
	locale: 'pl',
	body: `Wstęp z liczbą 12 500.

## Wynik

Spadł z 47,5% do 31,3%[^a], raport z 30.06.2026 i 15 maja 2024.

- pierwszy punkt;

<svg viewBox="0 0 10 10" aria-label="Wynik 47,5"><path d="M10,200"/><text x="3">31,3</text></svg>

[^a]: Źródło https://example.com/a
`,
};

const en = {
	locale: 'en',
	body: `Introduction with the number 12,500.

## Result

It fell from 47.5% to 31.3%[^a], reports of June 30, 2026 and May 15, 2024.

- first item;

<svg viewBox="0 0 12 10" aria-label="Score 47.5"><path d="M12,200"/><text x="4">31.3</text></svg>

[^a]: Source https://example.com/a
`,
};

const changed = (from: string, to: string) => {
	assert.ok(en.body.includes(from));
	return translationMismatches(pl, { ...en, body: en.body.replace(from, to) });
};

test('accepts a translation that differs only in words and number format', () => {
	assert.deepEqual(translationMismatches(pl, en), []);
});

for (const [name, from, to, kind] of [
	['a changed number', '31.3%[^a]', '31.8%[^a]', 'numbers'],
	['a changed thousand', '12,500', '12,600', 'numbers'],
	['a changed number inside a figure', '>31.3<', '>13.3<', 'numbers'],
	['a changed date', 'June 30', 'July 30', 'numbers'],
	['a lost footnote', '31.3%[^a]', '31.3%', 'footnotes'],
	['a changed link', 'example.com/a', 'example.com/b', 'links'],
	['a lost list item', '- first item;\n', '', 'list items'],
	['an added paragraph', '- first', 'One more thought.\n\n- first', 'paragraphs'],
] as const) {
	test(`rejects ${name}`, () => {
		const problems = changed(from, to);
		assert.ok(
			problems.some((problem) => problem.includes(`, ${kind}:`)),
			problems.join('\n'),
		);
	});
}

test('rejects a missing section', () => {
	assert.match(changed('## Result\n', '')[0], /sections/);
});
