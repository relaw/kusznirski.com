import type { Locale } from '../i18n';

export interface Chapter {
	years: string;
	name: string;
	url?: string;
	scene: 'attention' | 'relocation' | 'courses';
	kind: Record<Locale, string>;
	text: Record<Locale, string>;
	sectors: Record<Locale, string[]>;
}

export const experience: Chapter[] = [
	{
		years: '2025–',
		name: 'AI',
		scene: 'attention',
		kind: { en: 'Independent', pl: 'Samodzielnie', uk: 'Самостійно' },
		text: {
			en: 'Infrastructure, training and evaluation of language models, agents and humanoid robots. The work is in the projects below.',
			pl: 'Infrastruktura, trening i ewaluacja modeli językowych, agentów i robotów humanoidalnych. Prace są w projektach poniżej.',
			uk: 'Інфраструктура, навчання та оцінювання мовних моделей, агентів і гуманоїдних роботів. Роботи — у проєктах нижче.',
		},
		sectors: { en: [], pl: [], uk: [] },
	},
	{
		years: '2011–',
		name: 'Moja Firma',
		scene: 'relocation',
		url: 'https://mojafirma.org',
		kind: { en: 'CTO and investor', pl: 'CTO i inwestor', uk: 'CTO та інвестор' },
		text: {
			en: 'A business incubator for IT specialists from Eastern Europe settling in Poland: company setup, legal stay and accounting. It grew from a foundation with a handful of clients into a company with a long-term client base. I am responsible for its technology: systems, automation and AI agents.',
			pl: 'Inkubator biznesu dla specjalistów IT z Europy Wschodniej, którzy zaczynają w Polsce: działalność, legalny pobyt i księgowość. Wyrósł z fundacji z kilkoma klientami na firmę ze stałą bazą klientów. Odpowiadam za technologię: systemy, automatyzację i agentów AI.',
			uk: 'Бізнес-інкубатор для IT-фахівців зі Східної Європи, які починають у Польщі: діяльність, легальне перебування і бухгалтерія. Виріс із фундації з кількома клієнтами в компанію з постійною базою клієнтів. Відповідаю за технології: системи, автоматизацію та AI-агентів.',
		},
		sectors: { en: [], pl: [], uk: [] },
	},
	{
		years: '2008–2016',
		name: 'WebHat',
		scene: 'courses',
		kind: { en: 'Software house, my own company', pl: 'Software house, moja firma', uk: 'Software house, моя компанія' },
		text: {
			en: 'Custom software and e-learning platforms built to specification: our own Webdesk platform, Moodle deployments and SCORM courses, delivered for public institutions and enterprise clients, including contracts won in public tenders.',
			pl: 'Oprogramowanie na zamówienie i platformy e-learningowe według specyfikacji: własna platforma Webdesk, wdrożenia Moodle i kursy SCORM dla instytucji publicznych i klientów korporacyjnych, także w zamówieniach wygranych w przetargach.',
			uk: 'Програмне забезпечення на замовлення та e-learning платформи за специфікацією: власна платформа Webdesk, впровадження Moodle і курси SCORM для державних установ і корпоративних клієнтів, зокрема в замовленнях, виграних на тендерах.',
		},
		sectors: {
			en: ['Government', 'State-owned energy', 'Banking', 'Education'],
			pl: ['Administracja rządowa', 'Energetyka państwowa', 'Bankowość', 'Edukacja'],
			uk: ['Державне управління', 'Державна енергетика', 'Банківська сфера', 'Освіта'],
		},
	},
];
