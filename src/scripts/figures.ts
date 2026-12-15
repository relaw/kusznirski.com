import { wilson } from '../lib/wilson';

const STORM_SECONDS = 2.4;
const REPLAY_AFTER_MS = 2600;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function reveal() {
	const targets = document.querySelectorAll<HTMLElement | SVGElement>('[data-play]');
	if (still || !targets.length) return;
	document.documentElement.classList.add('motion');
	const lastPlay = new WeakMap<Element, number>();

	const play = (target: Element) => {
		lastPlay.set(target, performance.now());
		target.classList.remove('played');
		void (target as HTMLElement).getBoundingClientRect();
		target.classList.add('played');
		target.dispatchEvent(new CustomEvent('play'));
	};

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				observer.unobserve(entry.target);
				play(entry.target);
			}
		},
		{ threshold: 0.35 },
	);

	targets.forEach((target) => {
		observer.observe(target);
		target.addEventListener('pointerenter', () => {
			const last = lastPlay.get(target);
			if (last !== undefined && performance.now() - last > REPLAY_AFTER_MS) play(target);
		});
	});
}

function storms() {
	document.querySelectorAll<HTMLElement>('[data-storm]').forEach((storm) => {
		const log = storm.querySelector<HTMLElement>('.storm-log');
		const values = [...storm.querySelectorAll<HTMLElement>('[data-to]')];
		const call = storm.dataset.call ?? '';
		const callCount = Number(storm.dataset.callCount);
		const number = new Intl.NumberFormat(storm.dataset.locale);
		const max = Math.max(...values.map((value) => Number(value.dataset.to)));
		if (!log || still) return;
		log.hidden = false;
		let frame = 0;

		storm.addEventListener('play', () => {
			cancelAnimationFrame(frame);
			const start = performance.now();
			const tick = (now: number) => {
				const count = Math.min(max, Math.floor(((now - start) / 1000 / STORM_SECONDS) * max));
				values.forEach((value) => {
					value.textContent = number.format(Math.min(Number(value.dataset.to), count));
				});
				const lines = [];
				const last = Math.min(count, callCount);
				for (let n = Math.max(1, last - 3); n <= last; n++) lines.push(`${call}  #${n}`);
				log.textContent = lines.join('\n');
				if (count < max) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		});
	});
}

function labs() {
	document.querySelectorAll<HTMLElement>('[data-ci]').forEach((lab) => {
		const text = JSON.parse(lab.dataset.text ?? '{}') as Record<string, string>;
		const pct = new Intl.NumberFormat(lab.dataset.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
		const score = lab.querySelector<HTMLInputElement>('input[name="score"]')!;
		const tasks = lab.querySelector<HTMLInputElement>('input[name="tasks"]')!;
		const trials = lab.querySelector<HTMLInputElement>('input[name="trials"]')!;
		const band = lab.querySelector<SVGRectElement>('.ci-band')!;
		const point = lab.querySelector<SVGCircleElement>('.ci-point')!;
		const runs = lab.querySelector<SVGGElement>('.ci-runs')!;
		const read = lab.querySelector<HTMLElement>('.ci-read')!;
		const runsRead = lab.querySelector<HTMLElement>('.ci-runs-read')!;
		const presets = [...lab.querySelectorAll<HTMLButtonElement>('.ci-presets button')];
		const X = (share: number) => 16 + share * 368;
		let interval: [number, number] = [0, 1];

		lab.querySelectorAll<HTMLElement>('[hidden]').forEach((part) => (part.hidden = false));

		const clearRuns = () => {
			runs.replaceChildren();
			runsRead.textContent = '';
		};

		const draw = () => {
			const share = Number(score.value) / 100;
			const n = Number(tasks.value) * (trials.checked ? 4 : 1);
			interval = wilson(share, n);
			const [lo, hi] = interval;
			band.setAttribute('x', String(X(lo)));
			band.setAttribute('width', String(X(hi) - X(lo)));
			band.classList.toggle('narrow', trials.checked);
			point.setAttribute('cx', String(X(share)));
			lab.querySelector('[data-out="score"]')!.textContent = `${pct.format(share * 100)}%`;
			lab.querySelector('[data-out="tasks"]')!.textContent = tasks.value;
			const warning = trials.checked ? ` · ${text.narrow}` : '';
			read.textContent = `${pct.format(share * 100)}% · ${text.interval} ${pct.format(lo * 100)}–${pct.format(hi * 100)}% · ${text.width} ${pct.format((hi - lo) * 100)} pp${warning}`;
		};

		let results: number[] = [];

		const scoreRuns = () => {
			const [lo, hi] = interval;
			const outside = (value: number) => value < lo || value > hi;
			runs.querySelectorAll('path').forEach((tick, index) => tick.classList.toggle('out', outside(results[index])));
			runsRead.textContent = text.runs
				.replace('{n}', tasks.value)
				.replace('{lo}', pct.format(Math.min(...results) * 100))
				.replace('{hi}', pct.format(Math.max(...results) * 100))
				.replace('{out}', String(results.filter(outside).length));
		};

		const rerun = () => {
			clearRuns();
			const share = Number(score.value) / 100;
			const n = Number(tasks.value);
			results = Array.from({ length: 20 }, () => {
				let passed = 0;
				for (let task = 0; task < n; task++) if (Math.random() < share) passed++;
				return passed / n;
			});
			results.forEach((value, index) => {
				const tick = document.createElementNS('http://www.w3.org/2000/svg', 'path');
				tick.setAttribute('d', `M${X(value).toFixed(1)} 44V58`);
				tick.style.setProperty('--i', String(index));
				runs.append(tick);
			});
			scoreRuns();
		};

		const select = (button?: HTMLButtonElement) => {
			presets.forEach((preset) => preset.setAttribute('aria-pressed', String(preset === button)));
		};

		presets.forEach((button) =>
			button.addEventListener('click', () => {
				score.value = button.dataset.score!;
				tasks.value = button.dataset.tasks!;
				select(button);
				clearRuns();
				draw();
			}),
		);
		[score, tasks].forEach((input) =>
			input.addEventListener('input', () => {
				select();
				clearRuns();
				draw();
			}),
		);
		trials.addEventListener('change', () => {
			draw();
			if (runs.childElementCount) scoreRuns();
		});
		lab.querySelector('.ci-rerun')!.addEventListener('click', rerun);
		draw();
	});
}

labs();
storms();
reveal();
