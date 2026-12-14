import type { Locale } from '../i18n';

type Text = Record<Locale, string>;

interface Project {
	name: string;
	year: string;
	area: 'evaluation' | 'models' | 'hackathon';
	scene: 'robotics' | 'evaluation' | 'distillation' | 'lending';
	tags: string[];
	links?: { label: Text; url: string }[];
	text: Text;
}

export const projects: Project[] = [
	{
		name: 'URKL T800',
		year: '2026',
		area: 'hackathon',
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
		tags: ['Inspect AI', 'vLLM', 'BFCL V4', 'τ²-bench', 'τ³-bench', 'IFEval', 'IFBench', 'GPQA Diamond', 'Humanity’s Last Exam', 'Claw-Eval'],
		links: [
			{ label: { en: 'fabryka.ai', pl: 'fabryka.ai', uk: 'fabryka.ai' }, url: 'https://fabryka.ai/' },
			{ label: { en: 'Evaluation portal', pl: 'Portal ewaluacji', uk: 'Портал оцінювання' }, url: 'https://portal.fabryka.ai/' },
		],
		text: {
			en: 'For Fabryka.ai, an independent AI lab in Warsaw, I built the agent evaluation pipeline on Inspect AI and the portal that publishes its results. Quality gates refuse a run when the server, chat template, sampling or weights differ from the model card. Every score carries a confidence interval, pass^k and paired tests, and an answer cut off by a limit counts as a failure. The battery covers BFCL V4, τ²- and τ³-bench in four domains with a simulated user, IFEval, IFBench, GPQA Diamond, Humanity’s Last Exam and Claw-Eval. With it I measured the Bielik series from 1.5B to 11B and LFM3, and calibrated the pipeline on GPT-5.2 against its published score. The portal shows every result sample by sample, with the run history.',
			pl: 'Dla Fabryka.ai, niezależnego laboratorium AI z Warszawy, zbudowałem pipeline ewaluacji agentów na Inspect AI i portal, który publikuje jego wyniki. Bramki jakości odrzucają przebieg, gdy serwer, szablon czatu, próbkowanie albo wagi różnią się od karty modelu. Każdy wynik ma przedział ufności, pass^k i testy parami, a odpowiedź ucięta limitem liczy się jako porażka. Bateria obejmuje BFCL V4, τ²- i τ³-bench w czterech domenach z symulowanym użytkownikiem, IFEval, IFBench, GPQA Diamond, Humanity’s Last Exam i Claw-Eval. Zmierzyłem nią serię Bielik od 1,5B do 11B i LFM3, a pipeline skalibrowałem na GPT-5.2 względem jego opublikowanego wyniku. Portal pokazuje każdy wynik próbka po próbce, razem z historią przebiegów.',
			uk: 'Для Fabryka.ai, незалежної лабораторії ШІ з Варшави, я побудував пайплайн оцінювання агентів на Inspect AI і портал, що публікує його результати. Брамки якості відхиляють прогін, коли сервер, шаблон чату, семплінг чи ваги відрізняються від картки моделі. Кожен результат має довірчий інтервал, pass^k і парні тести, а відповідь, обрізана лімітом, рахується як невдача. Батарея охоплює BFCL V4, τ²- і τ³-bench у чотирьох доменах із симульованим користувачем, IFEval, IFBench, GPQA Diamond, Humanity’s Last Exam і Claw-Eval. Нею я виміряв серію Bielik від 1,5B до 11B і LFM3, а пайплайн відкалібрував на GPT-5.2 відносно його опублікованого результату. Портал показує кожен результат зразок за зразком, разом з історією прогонів.',
		},
	},
	{
		name: 'Bielik',
		year: '2025–2026',
		area: 'models',
		scene: 'distillation',
		tags: ['chain of thought', 'distillation', 'verl', 'vLLM', 'τ²-bench', 'BF16 / FP8 / INT8'],
		text: {
			en: 'Bielik is the Polish language model. In its reasoning project I built the pipeline that generates chains of thought with a teacher model and a judge filtering the answers, as data for distillation, and the Bielik Reasoning portal with a leaderboard, annotation and human validation. I also audited the reinforcement-learning training plan. Later I evaluated Bielik 11B v3.1 and v3.2 on agentic benchmarks independently. I ran the same weights with several providers and on different GPUs (A100, H100, H200, RTX 3090), in BF16, FP8 and INT8, and traced every difference in score to its cause. In τ²-bench airline an 11-point gap came from the server, not from quantization, and v3.2 with reasoning at temperature 0 falls into loops that a sampling temperature of 0.6 breaks.',
			pl: 'Bielik to polski model językowy. W jego projekcie rozumowania zbudowałem pipeline, który generuje łańcuchy rozumowania modelem nauczycielem, z sędzią filtrującym odpowiedzi, jako dane do destylacji, oraz portal Bielik Reasoning z rankingiem, anotacją i walidacją przez ludzi. Zrobiłem też audyt planu treningu uczeniem ze wzmocnieniem. Później niezależnie zmierzyłem Bielika 11B v3.1 i v3.2 na benchmarkach agentowych. Te same wagi uruchamiałem u kilku dostawców i na różnych GPU (A100, H100, H200, RTX 3090), w BF16, FP8 i INT8, a każdą różnicę wyniku rozkładałem na przyczyny. W τ²-bench airline 11 punktów różnicy dawał serwer, a nie kwantyzacja, a v3.2 z rozumowaniem przy temperaturze 0 wpada w pętle, które przerywa temperatura 0,6.',
			uk: 'Bielik — польська мовна модель. У її проєкті міркувань я побудував пайплайн, що генерує ланцюжки міркувань моделлю-вчителем із суддею, який фільтрує відповіді, як дані для дистиляції, та портал Bielik Reasoning з рейтингом, анотацією й валідацією людьми. Також провів аудит плану навчання з підкріпленням. Пізніше незалежно виміряв Bielik 11B v3.1 і v3.2 на агентних бенчмарках. Ті самі ваги запускав у кількох провайдерів і на різних GPU (A100, H100, H200, RTX 3090), у BF16, FP8 та INT8, а кожну різницю в результаті розкладав на причини. У τ²-bench airline 11 пунктів різниці давав сервер, а не квантизація, а v3.2 з міркуваннями при температурі 0 потрапляє в цикли, які перериває температура 0,6.',
		},
	},
	{
		name: 'Colosseum',
		year: '2025',
		area: 'hackathon',
		scene: 'lending',
		tags: ['Solana', 'Rust', 'Anchor', 'ZK', 'Reclaim Protocol'],
		links: [{ label: { en: 'Colosseum', pl: 'Colosseum', uk: 'Colosseum' }, url: 'https://www.colosseum.com/' }],
		text: {
			en: 'Lyhva, my project for the Colosseum Solana hackathon, offers undercollateralized lending on Solana. A Rust smart contract (Anchor) handles liquidity pools, deposits, loans, repayment, liquidation and a borrower profile. The credit score comes from off-chain data, such as income, proven with zero-knowledge proofs, so the borrower never reveals the raw data.',
			pl: 'Lyhva, mój projekt na hackathon Solany w Colosseum, daje pożyczki z niepełnym zabezpieczeniem na Solanie. Kontrakt w Rust (Anchor) obsługuje pule płynności, depozyty, pożyczki, spłaty, likwidacje i profil pożyczkobiorcy. Ocena kredytowa powstaje z danych spoza łańcucha, na przykład o dochodach, potwierdzonych dowodami zerowej wiedzy, więc pożyczkobiorca nie ujawnia samych danych.',
			uk: 'Lyhva, мій проєкт на хакатон Solana в Colosseum, дає кредити з неповним забезпеченням на Solana. Смартконтракт на Rust (Anchor) обслуговує пули ліквідності, депозити, позики, погашення, ліквідації та профіль позичальника. Кредитна оцінка будується з позаланцюгових даних, наприклад про дохід, підтверджених доказами з нульовим розголошенням, тож позичальник не розкриває самих даних.',
		},
	},
];
