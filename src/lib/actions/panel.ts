/**
 * The white commission panel: inset with rounded corners while it slides in
 * over the dark scene, full-bleed once its top reaches the viewport top, and
 * inset again as its bottom leaves (measured on the original: scale 0.9167 on
 * a 1008px viewport, i.e. 42px a side, radius 32px).
 */

/** Side inset (px) and corner radius (px) at full shrink. */
export const PANEL_INSET = 42;
export const PANEL_RADIUS = 32;

const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

/**
 * How shrunk the panel is (1 = inset card, 0 = full-bleed) given the layout
 * top/bottom of the panel in viewport px, and which edge it shrinks toward.
 */
export function panelShrink(
	top: number,
	bottom: number,
	vh: number,
	{ enter: grows = true } = {}
): { s: number; from: 'top' | 'bottom' } {
	// Grows over 40% of a screen and is full-bleed just before its top
	// reaches the viewport top; shrinks over 30% of a screen on the way out.
	const enter = grows ? clamp01((top - 0.08 * vh) / (0.4 * vh)) : 0;
	const exit = clamp01((0.7 * vh - bottom) / (0.3 * vh));
	return exit > enter ? { s: exit, from: 'bottom' } : { s: enter, from: 'top' };
}

/** Uniform scale that leaves `inset` px on each side of a `width` px panel. */
export function shrinkScale(s: number, width: number, inset = PANEL_INSET): number {
	return 1 - (s * 2 * inset) / Math.max(1, width);
}

type FullBleedOptions = { enter?: boolean };

/**
 * Svelte action: scales the node into an inset, rounded card while it enters
 * (unless `enter: false`) and as it leaves, full-bleed in between.
 */
export function fullBleed(node: HTMLElement, opts: FullBleedOptions = {}) {
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	let from: 'top' | 'bottom' = 'top';
	let frame = 0;
	const update = () => {
		frame = 0;
		// The edge the node scales toward never moves, so the layout box can be
		// read back from it even while the node is scaled.
		const r = node.getBoundingClientRect();
		const top = from === 'top' ? r.top : r.bottom - node.offsetHeight;
		const next = still.matches
			? { s: 0, from }
			: panelShrink(top, top + node.offsetHeight, innerHeight, opts);
		from = next.from;
		node.style.transform = next.s ? `scale(${shrinkScale(next.s, node.offsetWidth)})` : '';
		node.style.transformOrigin = `50% ${from === 'top' ? '0' : '100%'}`;
		node.style.borderRadius = `${next.s * PANEL_RADIUS}px`;
	};
	const schedule = () => {
		if (!frame) frame = requestAnimationFrame(update);
	};
	update();
	addEventListener('scroll', schedule, { passive: true });
	addEventListener('resize', schedule);
	return {
		update(next: FullBleedOptions) {
			opts = next;
			schedule();
		},
		destroy() {
			cancelAnimationFrame(frame);
			removeEventListener('scroll', schedule);
			removeEventListener('resize', schedule);
		}
	};
}
