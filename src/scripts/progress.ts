const bar = document.querySelector<HTMLElement>('[data-progress]');

if (bar) {
	const measure = () => {
		const probe = document.createElement('span');
		probe.textContent = '0'.repeat(20);
		probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre';
		bar.prepend(probe);
		const width = probe.getBoundingClientRect().width / 20;
		probe.remove();
		return width || 6;
	};
	let cell = measure();
	const filled = document.createElement('span');
	const rest = document.createTextNode('');
	bar.append(filled, rest);
	let last = -1;
	let queued = false;

	const draw = () => {
		queued = false;
		const room = document.documentElement.scrollHeight - innerHeight;
		const cols = Math.floor(bar.clientWidth / cell);
		if (room < innerHeight * 0.5 || cols < 1) {
			filled.textContent = rest.data = '';
			last = -1;
			return;
		}
		const done = Math.round(Math.min(1, Math.max(0, scrollY / room)) * cols);
		if (done * 10000 + cols === last) return;
		last = done * 10000 + cols;
		filled.textContent = '='.repeat(done);
		rest.data = '-'.repeat(cols - done);
	};
	const queue = () => {
		if (!queued) {
			queued = true;
			requestAnimationFrame(draw);
		}
	};
	addEventListener('scroll', queue, { passive: true });
	new ResizeObserver(() => {
		cell = measure();
		queue();
	}).observe(document.documentElement);
	draw();
}
