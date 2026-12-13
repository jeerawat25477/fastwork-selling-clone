/**
 * Sticky-note board logic for the "Freelancing is hard enough..." scene.
 *
 * Measured on the original: the base notes stick on as the scene scrolls in,
 * then a new note lands every ~3 s while the scene is pinned. Once the reader
 * scrolls on toward the next section the extra notes are cleared and only the base
 * notes stay. Every note can be dragged around.
 */

/**
 * Share of the track over which the base notes stick on, one by one. The first
 * half of the track is the showcase scrolling away to uncover the scene, so
 * the notes land while it is being uncovered.
 */
export const REVEAL_END = 0.3;
/** Past this share of the track the extra notes are cleared. */
export const CLEAR_AT = 0.75;
/** One new note every SPAWN_MS while the scene is pinned. */
export const SPAWN_MS = 3000;
/** Oldest extras are dropped past this many, so the DOM stays small. */
export const MAX_EXTRA = 24;

export type Note = { id: string; text: string; color: string; x: number; y: number; r: number; z: number };

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);

/** How many base notes have stuck on at track progress p. */
export function revealedCount(p: number, n: number): number {
	if (p <= 0) return 0;
	return Math.min(n, Math.floor((p / REVEAL_END) * n) + 1);
}

/** New notes land only after every base note is on and before the clear point. */
export function canSpawn(p: number, n: number): boolean {
	return revealedCount(p, n) >= n && p < CLEAR_AT;
}

/** A new extra note: text and colour cycle, position and tilt are random. */
export function makeExtra(
	seq: number,
	z: number,
	texts: readonly string[],
	colors: readonly string[],
	rand: () => number = Math.random
): Note {
	return {
		id: `extra-${seq}`,
		text: texts[seq % texts.length],
		color: colors[seq % colors.length],
		x: Math.round(4 + rand() * 70),
		y: Math.round(10 + rand() * 50),
		r: Math.round(rand() * 10 - 5),
		z
	};
}

/**
 * Where a dragged note lands, in % of the board. Drag deltas are in px; the
 * note may hang off the board edge a little but never leave it.
 */
export function dragTo(
	from: { x: number; y: number },
	dx: number,
	dy: number,
	board: { width: number; height: number }
): { x: number; y: number } {
	return {
		x: clamp(from.x + (dx / Math.max(1, board.width)) * 100, -8, 92),
		y: clamp(from.y + (dy / Math.max(1, board.height)) * 100, -25, 90)
	};
}
