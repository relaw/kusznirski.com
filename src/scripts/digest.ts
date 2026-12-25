const SLIDE_MS = 800;

document.querySelectorAll<HTMLElement>('[data-digest]').forEach((digest) => {
	const track = digest.querySelector('ol')!;
	const slides = [...track.children] as HTMLElement[];
	const count = digest.querySelector<HTMLElement>('[data-count]')!;
	const buttons = [...digest.querySelectorAll<HTMLButtonElement>('[data-step]')];
	const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
	const position = (index: number) => slides[index].offsetLeft - slides[0].offsetLeft;
	const room = () => track.scrollWidth - track.clientWidth;
	let current = 0;
	let steppedAt = -SLIDE_MS;

	const show = (index: number) => {
		current = Math.max(0, Math.min(slides.length - 1, index));
		count.textContent = `${current + 1}/${slides.length}`;
		buttons[0].disabled = current === 0;
		buttons[1].disabled = current === slides.length - 1;
		slides.forEach((slide, i) => slide.classList.toggle('current', i === current));
	};
	const go = (index: number) => {
		steppedAt = performance.now();
		show(index);
		track.scrollTo({ left: position(current), behavior });
	};

	let settled = 0;
	const settle = () => {
		clearTimeout(settled);
		settled = window.setTimeout(() => {
			// The last slides share the final scroll position, so arriving there keeps the chosen one.
			if (Math.abs(Math.min(position(current), room()) - track.scrollLeft) < 2) return;
			const nearest = slides.map((_, i) => Math.abs(position(i) - track.scrollLeft));
			show(track.scrollLeft >= room() - 2 ? slides.length - 1 : nearest.indexOf(Math.min(...nearest)));
		}, Math.max(90, steppedAt + SLIDE_MS - performance.now()));
	};
	track.addEventListener('scroll', settle, { passive: true });
	track.addEventListener('keydown', (event) => {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
		event.preventDefault();
		go(current + (event.key === 'ArrowRight' ? 1 : -1));
	});
	buttons.forEach((button) => button.addEventListener('click', () => go(current + Number(button.dataset.step))));

	digest.querySelector<HTMLElement>('.digest-nav')!.hidden = false;
	digest.classList.add('live');
	show(0);
});
