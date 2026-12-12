/**
 * Scroll helpers. The original page drives almost everything with CSS; JS only
 * tells CSS how far a sticky "track" has been scrolled (--p, 0..1) and whether
 * a block has entered the viewport (.is-visible).
 */

/** How far a tall track has scrolled past the viewport top, clamped to 0..1. */
export function progress(rect: { top: number; height: number }, viewportH: number): number {
	const range = rect.height - viewportH;
	if (range <= 0) return 0;
	const p = -rect.top / range;
	return p <= 0 ? 0 : p > 1 ? 1 : p;
}

type ProgressOptions = { onProgress?: (p: number) => void };

/** Svelte action: writes `--p` on the node while it scrolls. */
export function scrollProgress(node: HTMLElement, opts: ProgressOptions = {}) {
	let frame = 0;
	let last = -1;
	const update = () => {
		frame = 0;
		const p = progress(node.getBoundingClientRect(), window.innerHeight);
		if (p === last) return;
		last = p;
		node.style.setProperty('--p', p.toFixed(4));
		opts.onProgress?.(p);
	};
	const schedule = () => {
		if (!frame) frame = requestAnimationFrame(update);
	};
	update();
	window.addEventListener('scroll', schedule, { passive: true });
	window.addEventListener('resize', schedule);
	return {
		update(next: ProgressOptions) {
			opts = next;
		},
		destroy() {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
		}
	};
}

/** Svelte action: adds `is-visible` once the node enters the viewport. */
export function reveal(node: HTMLElement, threshold = 0.2) {
	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					node.classList.add('is-visible');
					io.disconnect();
				}
			}
		},
		{ threshold }
	);
	io.observe(node);
	return { destroy: () => io.disconnect() };
}
