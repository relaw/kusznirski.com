// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { createCssVariablesTheme } from 'shiki/core';
import { satteri } from '@astrojs/markdown-satteri';
import noteTypography from './src/lib/note-typography.ts';

/** @type {[string, ...string[]]} */
const subsets = ['latin', 'latin-ext', 'cyrillic'];

export default defineConfig({
	site: 'https://kusznirski.com',
	trailingSlash: 'always',
	integrations: [
		mdx({ processor: satteri({ hastPlugins: [noteTypography] }) }),
		sitemap({
			i18n: { defaultLocale: 'en', locales: { en: 'en', pl: 'pl', uk: 'uk' } },
		}),
	],
	markdown: {
		shikiConfig: {
			theme: createCssVariablesTheme({ variablePrefix: '--code-', fontStyle: true }),
		},
	},
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Geist',
			cssVariable: '--font-sans',
			weights: ['100 900'],
			styles: ['normal', 'italic'],
			subsets,
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Geist Mono',
			cssVariable: '--font-code',
			weights: ['100 900'],
			styles: ['normal'],
			subsets,
			fallbacks: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
		},
	],
});
