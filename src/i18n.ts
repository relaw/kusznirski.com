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

export function href(locale: Locale, path = '/'): string {
	return locale === defaultLocale ? path : `/${locale}${path}`;
}

export function localePaths() {
	return locales.map((locale) => ({
		params: { locale: locale === defaultLocale ? undefined : locale },
		props: { locale },
	}));
}

type Area = 'robotics' | 'evaluation' | 'models' | 'hackathon';

interface Strings {
	skip: string;
	nav: { projects: string; notes: string; about: string; languages: string };
	role: string;
	headline: string;
	lead: string;
	description: string[];
	cta: { projects: string; notes: string };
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
	plainText: string;
	abstract: string;
	contents: string;
	draft: string;
	updated: string;
	reading: string;
	cite: string;
	bibtex: string;
	copy: [string, string];
	footer: string;
	theme: { label: string; light: string; dark: string };
	notFound: { title: string; text: string };
	colophon: { title: string; paragraphs: string[] };
}

export const ui: Record<Locale, Strings> = {
	en: {
		skip: 'Skip to content',
		nav: { projects: 'Projects', notes: 'Notes', about: 'About', languages: 'Language' },
		role: 'AI researcher and engineer · infrastructure · evaluation · robotics',
		headline: 'I build and test AI systems, from infrastructure and training to model evaluation.',
		lead: 'Language models, agents and humanoid robots: GPU infrastructure, training pipelines, distillation and benchmarks that hold up under audit.',
		description: [
			'AI engineer working on infrastructure, training and evaluation of language models, agents and robots.',
		],
		cta: { projects: 'See projects', notes: 'Read the notes' },
		areasTitle: 'Four disciplines',
		areas: [
			{ name: 'Infrastructure', text: 'GPU servers and cloud instances, inference servers, parallel stress runs and cost guards.' },
			{ name: 'Training', text: 'Training pipelines, model distillation, motion-imitation policies in simulation.' },
			{ name: 'Evaluation', text: 'Benchmark batteries, model comparisons, run audits and quality gates before every run.' },
			{ name: 'Agents', text: 'Tool calling and multi-turn conversations, measured on BFCL and tau-bench.' },
		],
		experienceTitle: 'Track record',
		projectsTitle: 'Projects',
		projectArea: { robotics: 'Robotics', evaluation: 'Evaluation', models: 'Models', hackathon: 'Hackathon' },
		latest: 'Notes',
		more: 'All notes',
		about: {
			title: 'Free to read',
			text: [
				'I work on my own projects and write them up in the notes: what worked, what broke and why. Each note covers one problem, with the method and the numbers.',
				'I write for students and for anyone who wants to learn this properly and effectively. Reading is free.',
			],
			notes: 'Read the notes',
			linkedin: 'LinkedIn',
		},
		notesTitle: 'Notes',
		notesDescription: 'Technical notes, one problem each: what broke, how it was found and what follows from it.',
		noNotes: 'Nothing published yet.',
		note: 'Note',
		alsoIn: 'Other languages',
		plainText: 'Plain text',
		abstract: 'Abstract',
		contents: 'Contents',
		draft: 'Draft',
		updated: 'Updated',
		reading: 'min read',
		cite: 'Cite as',
		bibtex: 'BibTeX',
		copy: ['Copy', 'Copied'],
		footer: 'No trackers, no cookies.',
		theme: { label: 'Theme', light: 'light', dark: 'dark' },
		notFound: { title: 'Page not found', text: 'There is nothing at this address.' },
		colophon: {
			title: 'Colophon',
			paragraphs: [
				'Set in Geist, with code and ASCII in Geist Mono. Both cover Polish and Ukrainian.',
				'Notes follow the rules that make long technical text easy to read: lines of about seventy characters, generous line spacing, notes in the margin next to the line that cites them, numbered figures and a ready citation.',
				'Static HTML. No analytics, no cookies, no requests to other domains; the typefaces are served from here.',
				'Every note has a plain-text twin: the same address with .txt in place of the final slash.',
			],
		},
	},
	pl: {
		skip: 'Przejdź do treści',
		nav: { projects: 'Projekty', notes: 'Notatki', about: 'O stronie', languages: 'Język' },
		role: 'Badacz i inżynier AI · infrastruktura · ewaluacja · robotyka',
		headline: 'Buduję i sprawdzam systemy AI, od infrastruktury i treningu po ewaluację modeli.',
		lead: 'Modele językowe, agenci i roboty humanoidalne: infrastruktura GPU, pipeline’y treningu, destylacja i benchmarki, które wytrzymują audyt.',
		description: [
			'Inżynier AI: infrastruktura, trening i ewaluacja modeli językowych, agentów i robotów.',
		],
		cta: { projects: 'Zobacz projekty', notes: 'Czytaj notatki' },
		areasTitle: 'Cztery dyscypliny',
		areas: [
			{ name: 'Infrastruktura', text: 'Serwery GPU i instancje w chmurze, serwery inferencji, równoległe testy obciążeniowe i strażnicy kosztów.' },
			{ name: 'Trening', text: 'Pipeline’y treningu, destylacja modeli, polityki naśladowania ruchu w symulacji.' },
			{ name: 'Ewaluacja', text: 'Baterie benchmarków, porównania modeli, audyt przebiegów i bramki jakości przed każdym przebiegiem.' },
			{ name: 'Agenci', text: 'Wywoływanie narzędzi i rozmowy wieloetapowe, mierzone na BFCL i tau-bench.' },
		],
		experienceTitle: 'Doświadczenie',
		projectsTitle: 'Projekty',
		projectArea: { robotics: 'Robotyka', evaluation: 'Ewaluacja', models: 'Modele', hackathon: 'Hackathon' },
		latest: 'Notatki',
		more: 'Wszystkie notatki',
		about: {
			title: 'Do czytania za darmo',
			text: [
				'Robię własne projekty i opisuję je w notatkach: co zadziałało, co się zepsuło i dlaczego. Każda notatka dotyczy jednego problemu, z metodą i liczbami.',
				'Piszę dla studentów i dla wszystkich, którzy chcą się tego nauczyć skutecznie i porządnie. Czytanie jest bezpłatne.',
			],
			notes: 'Czytaj notatki',
			linkedin: 'LinkedIn',
		},
		notesTitle: 'Notatki',
		notesDescription: 'Notatki techniczne, każda o jednym problemie: co się zepsuło, jak to wykryłem i co z tego wynika.',
		noNotes: 'Jeszcze nic nie opublikowano.',
		note: 'Notatka',
		alsoIn: 'Inne języki',
		plainText: 'Czysty tekst',
		abstract: 'Streszczenie',
		contents: 'Spis treści',
		draft: 'Szkic',
		updated: 'Aktualizacja',
		reading: 'min czytania',
		cite: 'Jak cytować',
		bibtex: 'BibTeX',
		copy: ['Kopiuj', 'Skopiowano'],
		footer: 'Bez śledzenia, bez ciasteczek.',
		theme: { label: 'Motyw', light: 'jasny', dark: 'ciemny' },
		notFound: { title: 'Nie ma takiej strony', text: 'Pod tym adresem nic nie ma.' },
		colophon: {
			title: 'Kolofon',
			paragraphs: [
				'Złożono krojem Geist, kod i grafikę ASCII krojem Geist Mono. Oba mają polskie i ukraińskie znaki.',
				'Notatki trzymają się zasad, dzięki którym długi tekst techniczny czyta się łatwo: wiersze po około siedemdziesiąt znaków, przestronna interlinia, przypisy na marginesie obok linii, która je cytuje, numerowane rysunki i gotowe cytowanie.',
				'Statyczny HTML. Bez analityki, bez ciasteczek, bez zapytań do innych domen; kroje pisma są serwowane stąd.',
				'Każda notatka ma bliźniaka w czystym tekście: ten sam adres z .txt zamiast końcowego ukośnika.',
			],
		},
	},
	uk: {
		skip: 'Перейти до змісту',
		nav: { projects: 'Проєкти', notes: 'Нотатки', about: 'Про сайт', languages: 'Мова' },
		role: 'Дослідник та інженер ШІ · інфраструктура · оцінювання · робототехніка',
		headline: 'Будую та перевіряю системи ШІ: від інфраструктури й навчання до оцінювання моделей.',
		lead: 'Мовні моделі, агенти й гуманоїдні роботи: інфраструктура GPU, пайплайни навчання, дистиляція та бенчмарки, що витримують аудит.',
		description: [
			'Інженер ШІ: інфраструктура, навчання та оцінювання мовних моделей, агентів і роботів.',
		],
		cta: { projects: 'Переглянути проєкти', notes: 'Читати нотатки' },
		areasTitle: 'Чотири дисципліни',
		areas: [
			{ name: 'Інфраструктура', text: 'Сервери GPU та хмарні інстанси, сервери інференсу, паралельні навантажувальні тести й контроль витрат.' },
			{ name: 'Навчання', text: 'Пайплайни навчання, дистиляція моделей, політики імітації руху в симуляції.' },
			{ name: 'Оцінювання', text: 'Батареї бенчмарків, порівняння моделей, аудит прогонів і перевірки якості перед кожним прогоном.' },
			{ name: 'Агенти', text: 'Виклик інструментів і багатокрокові розмови, виміряні на BFCL і tau-bench.' },
		],
		experienceTitle: 'Досвід',
		projectsTitle: 'Проєкти',
		projectArea: { robotics: 'Робототехніка', evaluation: 'Оцінювання', models: 'Моделі', hackathon: 'Хакатон' },
		latest: 'Нотатки',
		more: 'Усі нотатки',
		about: {
			title: 'Читати безкоштовно',
			text: [
				'Я роблю власні проєкти й описую їх у нотатках: що спрацювало, що зламалося і чому. Кожна нотатка присвячена одній проблемі, з методом і цифрами.',
				'Пишу для студентів і для всіх, хто хоче навчитися цього ефективно й ґрунтовно. Читання безкоштовне.',
			],
			notes: 'Читати нотатки',
			linkedin: 'LinkedIn',
		},
		notesTitle: 'Нотатки',
		notesDescription: 'Технічні нотатки, кожна про одну проблему: що зламалося, як це було виявлено і що з цього випливає.',
		noNotes: 'Ще нічого не опубліковано.',
		note: 'Нотатка',
		alsoIn: 'Інші мови',
		plainText: 'Простий текст',
		abstract: 'Анотація',
		contents: 'Зміст',
		draft: 'Чернетка',
		updated: 'Оновлено',
		reading: 'хв читання',
		cite: 'Як цитувати',
		bibtex: 'BibTeX',
		copy: ['Копіювати', 'Скопійовано'],
		footer: 'Без стеження, без кукі.',
		theme: { label: 'Тема', light: 'світла', dark: 'темна' },
		notFound: { title: 'Сторінку не знайдено', text: 'За цією адресою нічого немає.' },
		colophon: {
			title: 'Колофон',
			paragraphs: [
				'Набрано шрифтом Geist, код і ASCII-графіку — шрифтом Geist Mono. Обидва мають польські й українські літери.',
				'Нотатки дотримуються правил, завдяки яким довгий технічний текст легко читати: рядки приблизно по сімдесят знаків, просторий інтерліньяж, виноски на полях поруч із рядком, що на них посилається, нумеровані рисунки й готове цитування.',
				'Статичний HTML. Без аналітики, без кукі, без запитів до інших доменів; шрифти віддаються звідси.',
				'Кожна нотатка має двійника у простому тексті: та сама адреса з .txt замість кінцевої скісної риски.',
			],
		},
	},
};
