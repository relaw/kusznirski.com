import { renderEmblem } from '../lib/emblem';

const REST = 0.6;
const FRICTION = 0.92;

function start(element: HTMLElement) {
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let cols = 0;
	let rows = 0;
	let cellRatio = 0.5;
	let yaw = still ? REST : REST - Math.PI * 2;
	let velocity = still ? 0 : (Math.PI * 2 * (1 - FRICTION)) / FRICTION;
	let pitch = 0.34;
	let pitchTarget = 0.34;
	let dragging = false;
	let lastX = 0;
	let frame = 0;
	let lastTick = 0;

	const measure = () => {
		const probe = document.createElement('span');
		probe.textContent = 'x'.repeat(20);
		element.textContent = '';
		element.append(probe);
		const box = probe.getBoundingClientRect();
		probe.remove();
		const cell = box.width / 20;
		cols = Math.max(1, Math.floor(element.clientWidth / cell));
		rows = Math.max(1, Math.floor(element.clientHeight / box.height));
		cellRatio = cell / box.height;
	};

	const draw = () => {
		element.textContent = renderEmblem(cols, rows, cellRatio, yaw, pitch);
	};

	const tick = (now: number) => {
		frame = 0;
		if (now - lastTick >= 40) {
			lastTick = now;
			if (!dragging) {
				yaw += velocity;
				velocity *= FRICTION;
				if (Math.abs(velocity) < 0.002) velocity = 0;
			}
			pitch += (pitchTarget - pitch) * 0.12;
			if (Math.abs(pitchTarget - pitch) < 0.001) pitch = pitchTarget;
			draw();
		}
		if (dragging || velocity !== 0 || pitch !== pitchTarget) wake();
	};

	const wake = () => {
		if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
	};

	measure();
	draw();
	new ResizeObserver(() => {
		measure();
		draw();
	}).observe(element);
	if (still) return;

	new IntersectionObserver(([entry]) => {
		if (entry.isIntersecting) wake();
	}).observe(element);
	document.addEventListener('visibilitychange', wake);

	const area = element.parentElement ?? element;
	area.addEventListener('pointermove', (event) => {
		if (event.pointerType !== 'mouse') return;
		const box = area.getBoundingClientRect();
		pitchTarget = 0.34 - (((event.clientY - box.top) / box.height) * 2 - 1) * 0.22;
		wake();
	});
	area.addEventListener('pointerleave', () => {
		pitchTarget = 0.34;
		wake();
	});

	element.addEventListener('pointerdown', (event) => {
		dragging = true;
		lastX = event.clientX;
		velocity = 0;
		element.setPointerCapture(event.pointerId);
		wake();
	});
	element.addEventListener('pointermove', (event) => {
		if (!dragging) return;
		const delta = (event.clientX - lastX) * 0.012;
		lastX = event.clientX;
		yaw += delta;
		velocity = velocity * 0.5 + delta * 0.5;
	});
	const release = () => {
		dragging = false;
		wake();
	};
	element.addEventListener('pointerup', release);
	element.addEventListener('pointercancel', release);
	wake();
}

const element = document.querySelector<HTMLElement>('[data-ascii]');
if (element) start(element);
