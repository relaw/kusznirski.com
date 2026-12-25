export const locales = ['en', 'pl', 'uk'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', pl: 'polski', uk: 'українська' };
export const SITE = 'kusznirski.com';
export const AUTHOR = 'Walery Kusznirski';
export const AUTHOR_SHORT = 'W. Kusznirski';

export function isLocale(value: string | undefined): value is Locale {
	return locales.includes(value as Locale);
}

export function localeFromPath(pathname: string): Locale {
	const segment = pathname.split('/')[1];
	return isLocale(segment) ? segment : defaultLocale;
}

export function href(locale: Locale, path = '/'): string {
	return locale === defaultLocale ? path : `/${locale}${path}`;
}

export function localePaths() {
	return locales.map((locale) => ({
		params: { locale: locale === defaultLocale ? undefined : locale },
		props: { locale },
	}));
}

type Area = 'evaluation' | 'models' | 'hackathon';

interface Strings {
	skip: string;
	nav: { projects: string; notes: string; languages: string };
	role: string;
	headline: string;
	lead: string;
	description: string[];
	cta: string;
	areasTitle: string;
	areas: { name: string; text: string }[];
	experienceTitle: string;
	projectsTitle: string;
	projectArea: Record<Area, string>;
	latest: string;
	more: string;
	about: { title: string; text: string[]; notes: string; linkedin: string };
	notesTitle: string;
	notesDescription: string;
	noNotes: string;
	note: string;
	alsoIn: string;
	abstract: string;
	contents: string;
	digest: { title: string; previous: string; next: string; read: string };
	draft: string;
	updated: string;
	reading: string;
	cite: string;
	bibtex: string;
	copy: [string, string];
	footer: string;
	theme: { label: string; light: string; dark: string };
	notFound: { title: string; text: string };
}

export const ui: Record<Locale, Strings> = {
	en: {
		skip: 'Skip to content',
		nav: { projects: 'Projects', notes: 'Notes', languages: 'Language' },
		role: 'AI researcher and engineer · GPU infrastructure · evaluation · robotics',
		headline: 'I build and test AI systems, from infrastructure and training to model evaluation.',
		lead: 'I work with language models, agents and humanoid robots. I set up GPU infrastructure and training pipelines, distil models and run benchmarks that hold up under audit.',
		description: [
			'AI engineer working on infrastructure, training and evaluation of language models, agents and robots.',
		],
		cta: 'Read the notes',
		areasTitle: 'Four disciplines',
		areas: [
			{ name: 'Infrastructure', text: 'GPU servers from RTX 3090 to H100 and H200, vLLM inference, deployments and cost control.' },
			{ name: 'Training', text: 'Training pipelines, model distillation and motion imitation for humanoid robots.' },
			{ name: 'Evaluation', text: 'Benchmark batteries, paired model comparisons and quality gates that check every run.' },
			{ name: 'Agents', text: 'Tool calling and multi-turn dialogue, measured with BFCL, τ²-⁠bench and Claw-⁠Eval.' },
		],
		experienceTitle: 'Companies',
		projectsTitle: 'Projects',
		projectArea: { evaluation: 'Evaluation', models: 'Models', hackathon: 'Hackathon' },
		latest: 'Notes',
		more: 'All notes',
		about: {
			title: 'Free to read',
			text: [
				'I work on my own projects and write up in the notes what worked, what broke and why. Each note covers one problem, with the method and the numbers.',
				'I write for students and for anyone who wants to learn this properly and effectively. Reading is free.',
			],
			notes: 'Read the notes',
			linkedin: 'LinkedIn',
		},
		notesTitle: 'Notes',
		notesDescription: 'Technical notes. Each covers one problem, how I found it and what follows from it.',
		noNotes: 'Nothing published yet.',
		note: 'Note',
		alsoIn: 'Other languages',
		abstract: 'Abstract',
		contents: 'Contents',
		digest: { title: 'In one minute', previous: 'Previous slide', next: 'Next slide', read: 'Read the section' },
		draft: 'Draft',
		updated: 'Updated',
		reading: 'min read',
		cite: 'Cite as',
		bibtex: 'Bibliography entry (BibTeX)',
		copy: ['Copy', 'Copied'],
		footer: 'No trackers, no cookies.',
		theme: { label: 'Theme', light: 'light', dark: 'dark' },
		notFound: { title: 'Page not found', text: 'There is nothing at this address.' },
	},
	pl: {
		skip: 'Przejdź do treści',
		nav: { projects: 'Projekty', notes: 'Notatki', languages: 'Język' },
		role: 'Badacz i inżynier AI · infrastruktura GPU · ewaluacja · robotyka',
		headline: 'Buduję i sprawdzam systemy AI, od infrastruktury i treningu po ewaluację modeli.',
		lead: 'Pracuję z modelami językowymi, agentami i robotami humanoidalnymi. Stawiam infrastrukturę GPU i pipeline’y treningu, destyluję modele i prowadzę benchmarki, które wytrzymują audyt.',
		description: [
			'Inżynier AI zajmujący się infrastrukturą, treningiem i ewaluacją modeli językowych, agentów i robotów.',
		],
		cta: 'Czytaj notatki',
		areasTitle: 'Cztery dyscypliny',
		areas: [
			{ name: 'Infrastruktura', text: 'Serwery GPU od RTX 3090 po H100 i H200, inferencja na vLLM, wdrożenia i kontrola kosztów.' },
			{ name: 'Trening', text: 'Pipeline’y treningu, destylacja modeli i naśladowanie ruchu dla robotów humanoidalnych.' },
			{ name: 'Ewaluacja', text: 'Baterie benchmarków, porównania modeli parami i bramki jakości, które sprawdzają każdy przebieg.' },
			{ name: 'Agenci', text: 'Wywoływanie narzędzi i rozmowy wieloturowe, mierzone na BFCL, τ²-⁠bench i Claw-⁠Eval.' },
		],
		experienceTitle: 'Firmy',
		projectsTitle: 'Projekty',
		projectArea: { evaluation: 'Ewaluacja', models: 'Modele', hackathon: 'Hackathon' },
		latest: 'Notatki',
		more: 'Wszystkie notatki',
		about: {
			title: 'Do czytania za darmo',
			text: [
				'Robię własne projekty i opisuję w notatkach, co zadziałało, co się zepsuło i dlaczego. Każda notatka dotyczy jednego problemu, z metodą i liczbami.',
				'Piszę dla studentów i dla wszystkich, którzy chcą się tego nauczyć skutecznie i porządnie. Czytanie jest bezpłatne.',
			],
			notes: 'Czytaj notatki',
			linkedin: 'LinkedIn',
		},
		notesTitle: 'Notatki',
		notesDescription: 'Notatki techniczne. Każda opisuje jeden problem, jak go wykryłem i co z niego wynika.',
		noNotes: 'Jeszcze nic nie opublikowano.',
		note: 'Notatka',
		alsoIn: 'Inne języki',
		abstract: 'Streszczenie',
		contents: 'Spis treści',
		digest: { title: 'W minutę', previous: 'Poprzedni slajd', next: 'Następny slajd', read: 'Czytaj rozdział' },
		draft: 'Szkic',
		updated: 'Aktualizacja',
		reading: 'min czytania',
		cite: 'Jak cytować',
		bibtex: 'Wpis do bibliografii (BibTeX)',
		copy: ['Kopiuj', 'Skopiowano'],
		footer: 'Bez śledzenia, bez ciasteczek.',
		theme: { label: 'Motyw', light: 'jasny', dark: 'ciemny' },
		notFound: { title: 'Nie ma takiej strony', text: 'Pod tym adresem nic nie ma.' },
	},
	uk: {
		skip: 'Перейти до змісту',
		nav: { projects: 'Проєкти', notes: 'Нотатки', languages: 'Мова' },
		role: 'Дослідник та інженер ШІ · інфраструктура GPU · оцінювання · робототехніка',
		headline: 'Будую та перевіряю системи ШІ, від інфраструктури й навчання до оцінювання моделей.',
		lead: 'Працюю з мовними моделями, агентами й гуманоїдними роботами. Розгортаю інфраструктуру GPU і пайплайни навчання, дистилюю моделі та проводжу бенчмарки, що витримують аудит.',
		description: [
			'Інженер ШІ, що займається інфраструктурою, навчанням та оцінюванням мовних моделей, агентів і роботів.',
		],
		cta: 'Читати нотатки',
		areasTitle: 'Чотири дисципліни',
		areas: [
			{ name: 'Інфраструктура', text: 'Сервери GPU від RTX 3090 до H100 і H200, інференс на vLLM, деплой і контроль витрат.' },
			{ name: 'Навчання', text: 'Пайплайни навчання, дистиляція моделей та імітація руху для гуманоїдних роботів.' },
			{ name: 'Оцінювання', text: 'Батареї бенчмарків, попарні порівняння моделей і перевірки якості, що контролюють кожен прогін.' },
			{ name: 'Агенти', text: 'Виклик інструментів і багатокрокові діалоги, виміряні на BFCL, τ²-⁠bench і Claw-⁠Eval.' },
		],
		experienceTitle: 'Компанії',
		projectsTitle: 'Проєкти',
		projectArea: { evaluation: 'Оцінювання', models: 'Моделі', hackathon: 'Хакатон' },
		latest: 'Нотатки',
		more: 'Усі нотатки',
		about: {
			title: 'Читати безкоштовно',
			text: [
				'Я роблю власні проєкти й описую в нотатках, що спрацювало, що зламалося і чому. Кожна нотатка присвячена одній проблемі, з методом і цифрами.',
				'Пишу для студентів і для всіх, хто хоче навчитися цього ефективно й ґрунтовно. Читання безкоштовне.',
			],
			notes: 'Читати нотатки',
			linkedin: 'LinkedIn',
		},
		notesTitle: 'Нотатки',
		notesDescription: 'Технічні нотатки. Кожна описує одну проблему, як її виявлено і що з неї випливає.',
		noNotes: 'Ще нічого не опубліковано.',
		note: 'Нотатка',
		alsoIn: 'Інші мови',
		abstract: 'Анотація',
		contents: 'Зміст',
		digest: { title: 'За хвилину', previous: 'Попередній слайд', next: 'Наступний слайд', read: 'Читати розділ' },
		draft: 'Чернетка',
		updated: 'Оновлено',
		reading: 'хв читання',
		cite: 'Як цитувати',
		bibtex: 'Запис для бібліографії (BibTeX)',
		copy: ['Копіювати', 'Скопійовано'],
		footer: 'Без стеження, без кукі.',
		theme: { label: 'Тема', light: 'світла', dark: 'темна' },
		notFound: { title: 'Сторінку не знайдено', text: 'За цією адресою нічого немає.' },
	},
};
