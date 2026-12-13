/**
 * Profile showcase scroll phases, measured on the original:
 * 1. settle — the card starts scaled up (1.22x) and centred, then shrinks into its
 *    slot at the top-right over about 1.2 screens of scrolling;
 * 2. pick   — the rest of the track switches between profiles.
 */

/** Screens of scrolling spent shrinking the card into place. */
export const SETTLE_SCREENS = 1.2;
/** Starting scale of the card, from the original's --profile-scale. */
export const START_SCALE = 1.22;

const clamp01 = (n: number) => (n <= 0 ? 0 : n >= 1 ? 1 : n);

/** `top` is the track's getBoundingClientRect().top. */
export function showcasePhase(top: number, height: number, vh: number) {
	const scrolled = -top;
	const settlePx = SETTLE_SCREENS * vh;
	const pickPx = Math.max(1, height - vh - settlePx);
	return {
		settle: clamp01(scrolled / settlePx),
		pick: clamp01((scrolled - settlePx) / pickPx)
	};
}

/** Pixels past the track top at which profile `i` (of `n`) is centred in its slice. */
export function scrollForIndex(i: number, n: number, height: number, vh: number) {
	const settlePx = SETTLE_SCREENS * vh;
	return settlePx + ((i + 0.5) / n) * Math.max(1, height - vh - settlePx);
}
