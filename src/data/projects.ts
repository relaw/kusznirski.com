import type { Locale } from '../i18n';

type Text = Record<Locale, string>;

interface Project {
	name: string;
	year: string;
	area: 'robotics' | 'evaluation' | 'models' | 'hackathon';
	scene: 'robotics' | 'evaluation' | 'models' | 'distillation' | 'lending';
	tags: string[];
	text: Text;
}

export const projects: Project[] = [
	{
		name: 'URKL T800',
		year: '2026',
		area: 'robotics',
		scene: 'robotics',
		tags: ['Brave Mind Fighters', 'mjlab', 'RL'],
		text: {
			en: 'Humanoid robot fighting league. Infrastructure and the training pipeline for motion-imitation policies in simulation.',
			pl: 'Liga walk robotów humanoidalnych. Infrastruktura i pipeline treningu polityk naśladowania ruchu w symulacji.',
			uk: 'Ліга боїв гуманоїдних роботів. Інфраструктура та пайплайн навчання політик імітації руху в симуляції.',
		},
	},
	{
		name: 'Fabryka.ai',
		year: '2026',
		area: 'evaluation',
		scene: 'evaluation',
		tags: ['BFCL', 'tau-bench', 'vLLM', 'Inspect AI'],
		text: {
			en: 'Evaluation system and benchmark battery with in-house tasks. Model comparisons, run audits, scripts for parallel stress runs.',
			pl: 'System ewaluacji i bateria benchmarków z zadaniami własnymi. Porównania modeli, audyt przebiegów, skrypty do równoległych testów obciążeniowych.',
			uk: 'Система оцінювання та батарея бенчмарків із власними завданнями. Порівняння моделей, аудит прогонів, скрипти для паралельних навантажувальних тестів.',
		},
	},
	{
		name: 'LB448',
		year: '2026',
		area: 'models',
		scene: 'models',
		tags: [],
		text: {
			en: 'A language model built from scratch on a new architecture. In progress.',
			pl: 'Model językowy budowany od zera, w nowej architekturze. W toku.',
			uk: 'Мовна модель, що будується з нуля на новій архітектурі. У роботі.',
		},
	},
	{
		name: 'Bielik',
		year: '2026',
		area: 'models',
		scene: 'distillation',
		tags: [],
		text: {
			en: 'Distillation of a Polish language model.',
			pl: 'Destylacja polskiego modelu językowego.',
			uk: 'Дистиляція польської мовної моделі.',
		},
	},
	{
		name: 'Lyhva',
		year: '2025',
		area: 'hackathon',
		scene: 'lending',
		tags: ['Solana', 'Rust', 'Anchor', 'ZK', 'Reclaim Protocol'],
		text: {
			en: 'Undercollateralized lending on Solana, built at banking and crypto hackathons. A Rust smart contract (Anchor) handles liquidity pools, deposits, loans, repayment, liquidation and a borrower profile. The credit score comes from off-chain data, such as income, proven with zero-knowledge proofs, so the borrower never reveals the raw data.',
			pl: 'Pożyczki z niepełnym zabezpieczeniem na Solanie, budowane na hackathonach bankowości i krypto. Kontrakt w Rust (Anchor) obsługuje pule płynności, depozyty, pożyczki, spłaty, likwidacje i profil pożyczkobiorcy. Ocena kredytowa powstaje z danych spoza łańcucha, na przykład o dochodach, potwierdzonych dowodami zerowej wiedzy, więc pożyczkobiorca nie ujawnia samych danych.',
			uk: 'Кредити з неповним забезпеченням на Solana, створені на хакатонах із банкінгу та крипто. Смартконтракт на Rust (Anchor) обслуговує пули ліквідності, депозити, позики, погашення, ліквідації та профіль позичальника. Кредитна оцінка будується з позаланцюгових даних, наприклад про дохід, підтверджених доказами з нульовим розголошенням, тож позичальник не розкриває самих даних.',
		},
	},
];
