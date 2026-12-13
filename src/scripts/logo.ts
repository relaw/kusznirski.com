const FULL = 'kusznirski.com';
const NOISE = '.,-~:;=!*#$@';
const STEP_MS = 26;
const TAIL = 4;
const HOLD_MS = 1400;
const SEEN = 'logo-seen';

const link = document.querySelector<HTMLAnchorElement>('[data-logo]');
const core = link?.querySelector<HTMLElement>('[data-logo-core]');

if (link && core) {
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let shown = 1;
	let target = 1;
	let frame = 0;
	let last = 0;
	let hold = 0;

	const paint = () => {
		let text = FULL.slice(0, shown);
		if (shown < target) {
			const room = Math.min(TAIL, target - shown);
			for (let i = 0; i < room; i++) text += NOISE[(Math.random() * NOISE.length) | 0];
		}
		core.textContent = text;
	};

	const tick = (now: number) => {
		if (now - last >= STEP_MS) {
			last = now;
			shown += Math.sign(target - shown);
			paint();
		}
		frame = shown === target ? 0 : requestAnimationFrame(tick);
	};

	const go = (length: number) => {
		target = length;
		if (still) {
			shown = length;
			paint();
			return;
		}
		if (!frame && shown !== target) frame = requestAnimationFrame(tick);
	};

	const open = () => {
		clearTimeout(hold);
		go(FULL.length);
	};
	const close = () => {
		clearTimeout(hold);
		go(1);
	};

	link.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && open());
	link.addEventListener('pointerleave', (event) => event.pointerType === 'mouse' && close());
	link.addEventListener('focus', () => link.matches(':focus-visible') && open());
	link.addEventListener('blur', close);

	if (!still && !sessionStorage.getItem(SEEN)) {
		sessionStorage.setItem(SEEN, '1');
		open();
		hold = window.setTimeout(close, HOLD_MS + FULL.length * STEP_MS);
	}
}
