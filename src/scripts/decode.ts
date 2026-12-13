const GLYPHS = '#%&*+=-:;<>/\\|~^';
const ON_VIEW = '.hero h1, .section-title, .project h3, .chapters h3, .about h2, .page-head h1, .paper .title';
const ON_HOVER = '.button, .topbar .links a, .section-head a, .footer-links a';
const running = new WeakSet<HTMLElement>();

function decode(element: HTMLElement, duration: number) {
	if (running.has(element) || element.children.length > 0) return;
	const text = (element.dataset.text ??= element.textContent ?? '');
	if (!text.trim()) return;
	running.add(element);
	element.setAttribute('aria-label', text);
	const box = element.getBoundingClientRect();
	element.style.minHeight = `${box.height}px`;
	const reveal = Array.from(text, (_, i) => (i / text.length) * duration * 0.7 + Math.random() * duration * 0.3);
	const begin = performance.now();
	const frame = (now: number) => {
		const elapsed = now - begin;
		let out = '';
		for (let i = 0; i < text.length; i++) {
			const char = text[i];
			out += elapsed >= reveal[i] || /\s/.test(char) ? char : GLYPHS[(Math.random() * GLYPHS.length) | 0];
		}
		element.textContent = out;
		if (elapsed < duration) {
			requestAnimationFrame(frame);
			return;
		}
		element.textContent = text;
		element.removeAttribute('aria-label');
		element.style.minHeight = '';
		running.delete(element);
	};
	requestAnimationFrame(frame);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				observer.unobserve(entry.target);
				decode(entry.target as HTMLElement, 900);
			}
		},
		{ threshold: 0.6 },
	);
	for (const element of document.querySelectorAll<HTMLElement>(ON_VIEW)) observer.observe(element);
	for (const element of document.querySelectorAll<HTMLElement>(ON_HOVER)) {
		element.addEventListener('pointerenter', () => decode(element, 420));
		element.addEventListener('focus', () => decode(element, 420));
	}
}
