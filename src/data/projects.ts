import type { Locale } from '../i18n';

type Text = Record<Locale, string>;

interface Project {
	name: string;
	year: string;
	area: 'robotics' | 'evaluation' | 'models' | 'hackathon';
	scene: 'robotics' | 'evaluation' | 'models' | 'distillation' | 'lending';
	tags: string[];
	links?: { label: Text; url: string }[];
	text: Text;
}

export const projects: Project[] = [
	{
		name: 'URKL T800',
		year: '2026',
		area: 'robotics',
		scene: 'robotics',
		tags: ['EngineAI T800', 'MuJoCo', 'mjlab', 'RL', 'motion capture'],
		links: [
			{ label: { en: 'Brave Mind Fighters', pl: 'Brave Mind Fighters', uk: 'Brave Mind Fighters' }, url: 'https://bravemindfighters.com/' },
			{ label: { en: 'URKL opening match', pl: 'Mecz otwarcia URKL', uk: 'Матч відкриття URKL' }, url: 'https://www.youtube.com/watch?v=k2ty5NR2vQc' },
		],
		text: {
			en: 'URKL, a humanoid robot fighting league held in Shenzhen on the EngineAI T800. With Brave Mind Fighters we placed 4th of 200 teams in the simulation qualifier, the only European team in the top four. I built the motion-data pipeline and ran imitation-policy training experiments, then owned quality, from the motion dataset and motion QA to decision audits and the test plan before the trip.',
			pl: 'URKL, liga walk robotów humanoidalnych rozgrywana w Shenzhen na robocie EngineAI T800. Z Brave Mind Fighters zajęliśmy 4. miejsce na 200 zespołów w kwalifikacjach symulacyjnych, jako jedyny zespół z Europy w pierwszej czwórce. Zbudowałem pipeline danych ruchu i prowadziłem eksperymenty z treningiem polityk naśladowania, a potem odpowiadałem za jakość zbioru ruchów, ich kontrolę, audyty decyzji i plan testów przed wyjazdem.',
			uk: 'URKL, ліга боїв гуманоїдних роботів у Шеньчжені на роботі EngineAI T800. З Brave Mind Fighters ми посіли 4-те місце серед 200 команд у симуляційній кваліфікації, єдина команда з Європи в першій четвірці. Я побудував пайплайн даних руху й проводив експерименти з навчанням політик імітації, а потім відповідав за якість набору рухів, їх контроль, аудит рішень і план тестів перед виїздом.',
		},
	},
	{
		name: 'Fabryka.ai',
		year: '2026',
		area: 'evaluation',
		scene: 'evaluation',
		tags: ['Inspect AI', 'vLLM', 'BFCL V4', 'τ²-bench', 'τ³-bench', 'IFEval', 'GPQA Diamond', 'LiveCodeBench'],
		links: [{ label: { en: 'fabryka.ai', pl: 'fabryka.ai', uk: 'fabryka.ai' }, url: 'https://fabryka.ai/' }],
		text: {
			en: 'I built the evaluation pipeline for an independent AI lab in Warsaw, on Inspect AI. Quality gates refuse a run when the server, chat template, sampling or weights differ from the model card, and results carry confidence intervals, pass^k and paired tests. The battery covers BFCL V4, τ²- and τ³-bench across airline, retail, telecom and banking with a simulated user and four trials per task, IFEval and a thirteen-benchmark set from tool use to GPQA Diamond. I measured the Bielik series from 1.5B to 11B and LFM3, and calibrated the pipeline on GPT-5.2 against its published score.',
			pl: 'Zbudowałem pipeline ewaluacji dla niezależnego laboratorium AI z Warszawy, na Inspect AI. Bramki jakości odrzucają przebieg, gdy serwer, szablon czatu, próbkowanie albo wagi różnią się od karty modelu, a wyniki mają przedziały ufności, pass^k i testy parami. Bateria obejmuje BFCL V4, τ²- i τ³-bench w domenach lotniczej, sklepowej, telekomowej i bankowej, z symulowanym użytkownikiem i czterema próbami na zadanie, IFEval oraz zestaw trzynastu benchmarków od użycia narzędzi po GPQA Diamond. Zmierzyłem serię Bielik od 1,5B do 11B i LFM3, a pipeline skalibrowałem na GPT-5.2 względem jego opublikowanego wyniku.',
			uk: 'Я побудував пайплайн оцінювання для незалежної лабораторії ШІ з Варшави на Inspect AI. Брамки якості відхиляють прогін, коли сервер, шаблон чату, семплінг чи ваги відрізняються від картки моделі, а результати мають довірчі інтервали, pass^k і парні тести. Батарея охоплює BFCL V4, τ²- і τ³-bench у доменах авіа, ритейлу, телекому й банкінгу, із симульованим користувачем і чотирма спробами на завдання, IFEval і набір із тринадцяти бенчмарків, від використання інструментів до GPQA Diamond. Я виміряв серію Bielik від 1,5B до 11B і LFM3, а пайплайн відкалібрував на GPT-5.2 відносно його опублікованого результату.',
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
		name: 'Bielik-R',
		year: '2025–2026',
		area: 'models',
		scene: 'distillation',
		tags: ['DeepSeek-R', 'chain of thought', 'NestJS', 'React', 'verl', 'BF16 / FP8'],
		text: {
			en: 'Reasoning for Bielik, the Polish language model. I built the pipeline that generates chains of thought from a teacher model with a judge filtering the answers, as data for distillation, and the Bielik Reasoning portal with a leaderboard, annotation and human validation. I audited the reinforcement-learning training plan. Later I evaluated Bielik 11B v3.1 and v3.2 independently across providers and GPUs (A100, H100, H200), in BF16 and FP8.',
			pl: 'Rozumowanie dla Bielika, polskiego modelu językowego. Zbudowałem pipeline, który generuje łańcuchy rozumowania z modelu nauczyciela, z sędzią filtrującym odpowiedzi, jako dane do destylacji, oraz portal Bielik Reasoning z rankingiem, anotacją i walidacją przez ludzi. Zrobiłem audyt planu treningu uczeniem ze wzmocnieniem. Później niezależnie zmierzyłem Bielika 11B v3.1 i v3.2 u różnych dostawców i na różnych GPU (A100, H100, H200), w BF16 i FP8.',
			uk: 'Міркування для Bielik, польської мовної моделі. Я побудував пайплайн, що генерує ланцюжки міркувань моделлю-вчителем із суддею, який фільтрує відповіді, як дані для дистиляції, та портал Bielik Reasoning з рейтингом, анотацією й валідацією людьми. Провів аудит плану навчання з підкріпленням. Пізніше незалежно виміряв Bielik 11B v3.1 і v3.2 у різних провайдерів і на різних GPU (A100, H100, H200), у BF16 і FP8.',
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
