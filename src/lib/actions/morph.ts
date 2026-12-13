/**
 * End-of-page "morph": once the page is at the bottom, extra scrolling grows the
 * nav pill into a full-screen closing panel. Measured on the original: about five
 * wheel notches open it; scrolling up closes it about twice as fast.
 */

/** Wheel pixels needed to fully open the panel. */
export const OPEN_PX = 600;
/** Wheel pixels needed to fully close it. */
export const CLOSE_PX = 240;

const clamp01 = (n: number) => (n <= 0 ? 0 : n >= 1 ? 1 : n);

/**
 * Apply one wheel/touch delta. `consume` says whether the event belongs to the
 * morph (and should not scroll the page).
 */
export function stepMorph(
	morph: number,
	deltaY: number,
	atBottom: boolean
): { morph: number; consume: boolean } {
	if (deltaY > 0) {
		if (!atBottom) return { morph, consume: false };
		return { morph: clamp01(morph + deltaY / OPEN_PX), consume: true };
	}
	if (deltaY < 0 && morph > 0) {
		return { morph: clamp01(morph + deltaY / CLOSE_PX), consume: true };
	}
	return { morph, consume: false };
}

/**
 * Svelte action for the window/page: listens to wheel + touch and keeps `--morph`
 * on <html> eased toward the target, so any component can read it from CSS.
 */
export function endMorph(node: HTMLElement, onChange?: (m: number) => void) {
	const root = document.documentElement;
	let target = 0;
	let current = 0;
	let frame = 0;
	let touchY: number | null = null;

	const atBottom = () =>
		window.scrollY + window.innerHeight >= root.scrollHeight - 2;

	const tick = () => {
		current += (target - current) * 0.22;
		if (Math.abs(target - current) < 0.001) current = target;
		root.style.setProperty('--morph', current.toFixed(4));
		onChange?.(current);
		frame = current === target ? 0 : requestAnimationFrame(tick);
	};
	const apply = (deltaY: number, e: Event) => {
		const step = stepMorph(target, deltaY, atBottom());
		if (!step.consume) return;
		if (e.cancelable) e.preventDefault();
		target = step.morph;
		if (!frame) frame = requestAnimationFrame(tick);
	};

	const onWheel = (e: WheelEvent) => apply(e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY, e);
	const onTouchStart = (e: TouchEvent) => (touchY = e.touches[0].clientY);
	const onTouchMove = (e: TouchEvent) => {
		if (touchY === null) return;
		const y = e.touches[0].clientY;
		apply((touchY - y) * 2, e);
		touchY = y;
	};
	const onKey = (e: KeyboardEvent) => {
		if (e.key === 'Escape' && target > 0) {
			target = 0;
			if (!frame) frame = requestAnimationFrame(tick);
		}
	};

	window.addEventListener('wheel', onWheel, { passive: false });
	window.addEventListener('touchstart', onTouchStart, { passive: true });
	window.addEventListener('touchmove', onTouchMove, { passive: false });
	window.addEventListener('keydown', onKey);

	return {
		destroy() {
			cancelAnimationFrame(frame);
			window.removeEventListener('wheel', onWheel);
			window.removeEventListener('touchstart', onTouchStart);
			window.removeEventListener('touchmove', onTouchMove);
			window.removeEventListener('keydown', onKey);
			root.style.removeProperty('--morph');
			void node;
		}
	};
}
