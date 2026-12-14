const COLS = 36;
const ROWS = 9;

type Canvas = string[][];
interface Scene {
	length: number;
	loop?: boolean;
	size?: [number, number];
	draw: (canvas: Canvas, step: number) => void;
}

const blank = (cols: number, rows: number): Canvas =>
	Array.from({ length: rows }, () => new Array<string>(cols).fill(' '));

function put(canvas: Canvas, x: number, y: number, text: string) {
	const row = canvas[y];
	if (!row) return;
	for (let i = 0; i < text.length; i++) {
		const column = x + i;
		if (column >= 0 && column < row.length && text[i] !== ' ') row[column] = text[i];
	}
}

function line(canvas: Canvas, x0: number, y0: number, x1: number, y1: number, glyph: string) {
	const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
	for (let i = 0; i <= steps; i++) {
		const x = Math.round(x0 + ((x1 - x0) * i) / (steps || 1));
		const y = Math.round(y0 + ((y1 - y0) * i) / (steps || 1));
		if (canvas[y]?.[x] === ' ') canvas[y][x] = glyph;
	}
}

function hash(n: number) {
	const x = Math.sin(n * 127.1) * 43758.5453;
	return x - Math.floor(x);
}

const ROBOT = [
	[' [o] ', ' /|\\ ', '  |  ', ' / \\ '],
	[' [o] ', ' -|\\ ', '  |  ', ' | | '],
	[' [o] ', ' /|- ', '  |  ', ' |\\  '],
	[' [o] ', ' -|\\ ', '  |  ', ' | | '],
];

const PUNCH = [
	['[o] ', '/|-=', ' |  ', '/ \\ '],
	['[o]  ', '/|\\  ', ' |   ', '/ \\  '],
];

const scenes: Record<string, Scene> = {
	robotics: {
		length: 48,
		loop: true,
		draw(canvas, step) {
			const ground = 7;
			for (let x = 0; x < COLS; x++) canvas[ground][x] = (x + step) % 6 === 0 ? '.' : '_';
			const walker = ROBOT[step % ROBOT.length];
			const x = 4 + Math.round(3 * Math.sin(step * 0.15));
			walker.forEach((row, i) => put(canvas, x, ground - 4 + i, row));
			const left = PUNCH[Math.floor(step / 3) % 2];
			left.forEach((row, i) => put(canvas, 18, ground - 4 + i, row));
			const right = PUNCH[(Math.floor(step / 3) + 1) % 2].map((row) =>
				Array.from(row)
					.reverse()
					.map((c) => ({ '/': '\\', '\\': '/', '[': ']', ']': '[' })[c] ?? c)
					.join(''),
			);
			right.forEach((row, i) => put(canvas, 25, ground - 4 + i, row));
			if (Math.floor(step / 3) % 2 === 0) put(canvas, 23, ground - 3, '*');
		},
	},
	evaluation: {
		length: 14,
		draw(canvas, step) {
			const base = 7;
			for (let x = 0; x < COLS; x++) canvas[base][x] = '-';
			const grow = Math.min(1, step / 10);
			for (let i = 0; i < 6; i++) {
				const target = 0.25 + 0.7 * hash(i + 7);
				const height = Math.max(1, Math.round(target * grow * 5));
				const x = 2 + i * 6;
				for (let h = 0; h < height; h++) put(canvas, x, base - 1 - h, i === 3 ? '###' : ':::');
				if (grow === 1) put(canvas, x, base - 2 - height, String(Math.round(target * 100)).padStart(3));
				put(canvas, x + 1, base + 1, String.fromCharCode(65 + i));
			}
		},
	},
	models: {
		length: 40,
		loop: true,
		draw(canvas, step) {
			const layers = [
				{ x: 2, nodes: [2, 4, 6] },
				{ x: 12, nodes: [1, 3, 5, 7] },
				{ x: 22, nodes: [1, 3, 5, 7] },
				{ x: 32, nodes: [3, 5] },
			];
			for (let l = 0; l < layers.length - 1; l++)
				for (const a of layers[l].nodes)
					for (const b of layers[l + 1].nodes) line(canvas, layers[l].x + 1, a, layers[l + 1].x - 1, b, '.');
			for (const layer of layers) for (const y of layer.nodes) put(canvas, layer.x, y, 'o');
			for (let k = 0; k < 3; k++) {
				const phase = (step * 0.08 + k / 3) % 1;
				const l = Math.min(layers.length - 2, Math.floor(phase * (layers.length - 1)));
				const local = phase * (layers.length - 1) - l;
				const from = layers[l].nodes[Math.floor(hash(k + l * 3 + Math.floor(step / 40)) * layers[l].nodes.length)];
				const to = layers[l + 1].nodes[Math.floor(hash(k * 5 + l) * layers[l + 1].nodes.length)];
				const x = Math.round(layers[l].x + (layers[l + 1].x - layers[l].x) * local);
				const y = Math.round(from + (to - from) * local);
				put(canvas, x, y, '@');
			}
		},
	},
	distillation: {
		length: 56,
		draw(canvas, step) {
			for (let y = 1; y < 8; y++) put(canvas, 1, y, '#########');
			const fill = Math.min(1, step / 48);
			for (let y = 0; y < 4; y++)
				for (let x = 0; x < 5; x++) put(canvas, 28 + x, 3 + y, hash(y * 5 + x) < fill * 1.05 ? '#' : '.');
			if (fill < 1)
				for (let k = 0; k < 4; k++) {
					const p = (step * 0.06 + k / 4) % 1;
					const x = Math.round(11 + p * 15);
					const y = Math.round(4 + Math.sin(p * Math.PI * 2 + k) * 1.5);
					put(canvas, x, y, p < 0.5 ? '*' : '+');
				}
			put(canvas, 1, 8, 'teacher');
			put(canvas, 27, 8, 'student');
		},
	},
	lending: {
		length: 58,
		draw(canvas, step) {
			const stages = [
				{ x: 0, name: 'proof', note: 'zk proof of income verified' },
				{ x: 8, name: 'score', note: 'credit score computed' },
				{ x: 16, name: 'pool', note: 'liquidity reserved in pool' },
				{ x: 24, name: 'loan', note: 'loan issued, partial collateral' },
				{ x: 31, name: 'repay', note: 'repaid on chain, score rises' },
			];
			const per = 10;
			const current = Math.min(stages.length - 1, Math.floor(step / per));
			const local = Math.min(1, (step % per) / (per - 2));
			stages.forEach((stage, i) => {
				put(canvas, stage.x, 1, stage.name);
				const done = i < current || (i === current && local === 1);
				put(canvas, stage.x + 1, 2, done ? '[x]' : '[ ]');
			});
			for (let x = 0; x < COLS; x++) put(canvas, x, 4, '-');
			const from = stages[current].x + 2;
			const to = (stages[current + 1] ?? stages[current]).x + 2;
			put(canvas, Math.round(from + (to - from) * local), 4, '*');
			put(canvas, 0, 6, stages[current].note);
			if (step >= stages.length * per) put(canvas, 0, 8, '>> loan closed');
		},
	},
	attention: {
		length: 40,
		size: [24, 6],
		draw(canvas, step) {
			const ramp = ' .:-=+*#';
			const tokens = 'tokens';
			const t = Math.min(step, 40);
			for (let y = 0; y < 6; y++) {
				if (step < y * 4) continue;
				put(canvas, 0, y, tokens[y]);
				for (let x = 0; x <= y; x++) {
					const v = 0.5 + 0.5 * Math.sin(t * 0.12 + x * 1.3 - y * 0.7 + hash(x * 6 + y) * 3);
					const weight = (x === y ? 0.5 : 0) + v * 0.6;
					put(canvas, 3 + x * 3, y, ramp[Math.min(ramp.length - 1, Math.floor(weight * ramp.length))].repeat(2));
				}
			}
		},
	},
	declaration: {
		length: 52,
		size: [24, 6],
		draw(canvas, step) {
			const fields = ['UA > PL', 'cn 0805', 'kg 20400', 'AA1234BC'];
			put(canvas, 0, 0, 'CMR');
			put(canvas, 16, 0, 'RMPD100');
			fields.forEach((field, k) => {
				put(canvas, 0, k + 1, field);
				const travelled = step - k * 10;
				if (travelled < 0) return;
				if (travelled >= 7) {
					put(canvas, 9, k + 1, '-1:1->');
					put(canvas, 16, k + 1, field);
					return;
				}
				put(canvas, 9, k + 1, ('-'.repeat(travelled) + '>').slice(-6));
			});
			put(canvas, 0, 5, step >= 46 ? 'SENT  accepted' : `SENT  ${'.'.repeat(1 + (step % 3))}`);
		},
	},
	relocation: {
		length: 66,
		size: [24, 6],
		draw(canvas, step) {
			put(canvas, 0, 0, '.------.');
			put(canvas, 0, 1, '|  PL  |');
			put(canvas, 0, 2, '|      |');
			put(canvas, 0, 3, '|      |');
			put(canvas, 0, 4, "'------'");
			for (let k = 0; k < 8; k++) {
				const start = k * 6;
				const travelled = step - start;
				if (travelled < 0) continue;
				if (travelled >= 14) {
					put(canvas, 2 + (k % 4), 2 + Math.floor(k / 4), 'o');
					continue;
				}
				put(canvas, 23 - travelled, 1 + (k % 4), 'o');
			}
		},
	},
	courses: {
		length: 80,
		size: [24, 6],
		draw(canvas, step) {
			for (let m = 0; m < 5; m++) {
				const progress = Math.max(0, Math.min(1, (step - m * 12) / 14));
				const full = Math.round(progress * 10);
				put(canvas, 0, m, `m${m + 1} [${'#'.repeat(full)}${'-'.repeat(10 - full)}] ${progress === 1 ? 'ok' : '  '}`);
			}
			put(canvas, 0, 5, step >= 74 ? 'SCORM 1.2  packaged' : `SCORM 1.2  ${'.'.repeat(1 + (step % 3))}`);
		},
	},
};

interface Player {
	scene: Scene;
	step: number;
	end: number;
}

function render(element: HTMLElement, player: Player) {
	const [cols, rows] = player.scene.size ?? [COLS, ROWS];
	const canvas = blank(cols, rows);
	player.scene.draw(canvas, player.step);
	element.textContent = canvas.map((row) => row.join('')).join('\n');
}

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const players = new Map<HTMLElement, Player>();
for (const element of document.querySelectorAll<HTMLElement>('[data-vignette]')) {
	const scene = scenes[element.dataset.vignette ?? ''];
	if (!scene) continue;
	const player = { scene, step: still ? scene.length : 0, end: 0 };
	players.set(element, player);
	render(element, player);
}

if (!still && players.size > 0) {
	let timer = 0;
	const active = () => [...players].filter(([, player]) => player.step < player.end);
	const tick = () => {
		const running = active();
		for (const [element, player] of running) {
			player.step++;
			render(element, player);
		}
		if (active().length === 0) {
			clearInterval(timer);
			timer = 0;
		}
	};
	const play = (player: Player, end: number, restart: boolean) => {
		if (restart) player.step = 0;
		player.end = end;
		if (!timer) timer = window.setInterval(tick, 110);
	};
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const player = players.get(entry.target as HTMLElement);
				if (player) play(player, player.scene.length, false);
				observer.unobserve(entry.target);
			}
		},
		{ threshold: 0.5 },
	);
	for (const [element, player] of players) {
		observer.observe(element);
		const host = element.closest('li') ?? element;
		host.addEventListener('pointerenter', () => {
			if (player.step < player.end && !player.scene.loop) return;
			play(player, player.scene.loop ? Infinity : player.scene.length, !player.scene.loop);
		});
		host.addEventListener('pointerleave', () => {
			if (player.scene.loop) player.end = player.step;
		});
	}
}
