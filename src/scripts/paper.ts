const MARGIN = '(min-width: 64rem)';
const INLINE_HOSTS = '.prose > p, .prose > ul > li, .prose > ol > li, .prose > blockquote > p';

function sidenotes(paper: HTMLElement) {
	const refs = paper.querySelectorAll<HTMLAnchorElement>('a[data-footnote-ref]');
	const margin = matchMedia(MARGIN);
	refs.forEach((ref, index) => {
		const id = decodeURIComponent(ref.hash.slice(1));
		const source = document.getElementById(id);
		if (!source) return;

		const note = document.createElement('span');
		note.className = 'sidenote';
		note.setAttribute('role', 'note');
		note.id = `sn-${index + 1}`;
		const number = document.createElement('span');
		number.className = 'no';
		number.textContent = ref.textContent ?? String(index + 1);
		note.append(number);
		for (const block of source.children) {
			const para = document.createElement('span');
			para.className = 'para';
			for (const child of block.childNodes) para.append(child.cloneNode(true));
			para.querySelectorAll('[data-footnote-backref]').forEach((link) => link.remove());
			note.append(para);
		}

		const sup = ref.parentElement?.tagName === 'SUP' ? ref.parentElement : ref;
		const host = ref.closest(INLINE_HOSTS);
		if (host) sup.after(note);
		else ref.closest('.prose > *')?.before(note);

		ref.setAttribute('aria-controls', note.id);
		ref.addEventListener('click', (event) => {
			event.preventDefault();
			if (margin.matches) {
				note.classList.add('flash');
				setTimeout(() => note.classList.remove('flash'), 900);
			} else {
				ref.setAttribute('aria-expanded', String(note.classList.toggle('open')));
			}
		});
	});
	if (refs.length) paper.classList.add('has-sidenotes');
}

function anchors(paper: HTMLElement) {
	paper.querySelectorAll<HTMLHeadingElement>('.prose > h2[id], .prose > h3[id]').forEach((heading) => {
		const link = document.createElement('a');
		link.className = 'anchor';
		link.href = `#${heading.id}`;
		link.textContent = '#';
		link.setAttribute('aria-hidden', 'true');
		link.tabIndex = -1;
		heading.append(link);
	});
}

function contents(paper: HTMLElement) {
	const links = new Map(
		[...paper.querySelectorAll<HTMLAnchorElement>('.toc a')].map((link) => [decodeURIComponent(link.hash.slice(1)), link]),
	);
	const headings = [...links.keys()].map((id) => document.getElementById(id)).filter((el) => el !== null);
	if (!headings.length) return;
	const mark = () => {
		const line = innerHeight * 0.3;
		let current = headings[0];
		for (const heading of headings) if (heading.getBoundingClientRect().top <= line) current = heading;
		if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = headings[headings.length - 1];
		links.forEach((link, id) => link.setAttribute('aria-current', String(id === current.id)));
	};
	addEventListener('scroll', mark, { passive: true });
	mark();
}

function copy(paper: HTMLElement) {
	const button = paper.querySelector<HTMLButtonElement>('.cite button');
	const text = paper.querySelector('.cite pre')?.textContent;
	if (!button || !text || !navigator.clipboard) return;
	button.hidden = false;
	button.addEventListener('click', async () => {
		await navigator.clipboard.writeText(text);
		button.textContent = button.dataset.copied ?? '';
		setTimeout(() => (button.textContent = button.dataset.copy ?? ''), 1600);
	});
}

const paper = document.querySelector<HTMLElement>('.paper');
if (paper) {
	sidenotes(paper);
	anchors(paper);
	contents(paper);
	copy(paper);
}
