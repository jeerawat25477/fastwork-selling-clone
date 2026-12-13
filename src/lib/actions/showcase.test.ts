import { describe, it, expect } from 'vitest';
import { showcasePhase, scrollForIndex, SETTLE_SCREENS } from './showcase';

const vh = 1000;
const settlePx = SETTLE_SCREENS * vh;
const height = vh + settlePx + 6 * 500; // sticky screen + settle + 6 profiles

describe('showcasePhase', () => {
	it('starts big and centred before the track is reached', () => {
		expect(showcasePhase(300, height, vh)).toEqual({ settle: 0, pick: 0 });
	});
	it('settles over the first part of the track', () => {
		expect(showcasePhase(-settlePx / 2, height, vh).settle).toBeCloseTo(0.5);
		expect(showcasePhase(-settlePx / 2, height, vh).pick).toBe(0);
	});
	it('only starts picking profiles once settled', () => {
		const p = showcasePhase(-(settlePx + 1500), height, vh);
		expect(p.settle).toBe(1);
		expect(p.pick).toBeCloseTo(0.5);
	});
	it('clamps at the end of the track', () => {
		expect(showcasePhase(-99999, height, vh)).toEqual({ settle: 1, pick: 1 });
	});
});

describe('scrollForIndex', () => {
	it('lands in the middle of a profile slice, after the settle part', () => {
		const s = scrollForIndex(0, 6, height, vh);
		expect(s).toBeCloseTo(settlePx + 250);
		expect(Math.floor(showcasePhase(-s, height, vh).pick * 6)).toBe(0);
		expect(Math.floor(showcasePhase(-scrollForIndex(4, 6, height, vh), height, vh).pick * 6)).toBe(4);
	});
});
