import { describe, expect, it } from 'vitest';
import { panelShrink, shrinkScale } from './panel.ts';

const vh = 800;

describe('panelShrink', () => {
	it('is an inset card while below the fold and full-bleed once its top hits the viewport top', () => {
		expect(panelShrink(vh, vh * 3, vh)).toEqual({ s: 1, from: 'top' });
		expect(panelShrink(0.28 * vh, vh * 3, vh).s).toBeCloseTo(0.5);
		expect(panelShrink(0.08 * vh, vh * 3, vh).s).toBe(0);
		expect(panelShrink(0, vh * 3, vh)).toEqual({ s: 0, from: 'top' });
		expect(panelShrink(-vh, vh * 2, vh)).toEqual({ s: 0, from: 'top' });
	});

	it('shrinks toward its bottom edge as it scrolls away', () => {
		const half = panelShrink(-2 * vh, 0.55 * vh, vh);
		expect(half.from).toBe('bottom');
		expect(half.s).toBeCloseTo(0.5);
		expect(panelShrink(-3 * vh, 0, vh)).toEqual({ s: 1, from: 'bottom' });
	});
});

describe('panelShrink without enter', () => {
	it('stays full-bleed on the way in and still shrinks on the way out', () => {
		expect(panelShrink(vh, vh * 3, vh, { enter: false }).s).toBe(0);
		expect(panelShrink(-3 * vh, 0, vh, { enter: false })).toEqual({ s: 1, from: 'bottom' });
	});
});

describe('shrinkScale', () => {
	it('matches the original 0.9167 on a 1008px viewport', () => {
		expect(shrinkScale(1, 1008)).toBeCloseTo(0.9167, 4);
		expect(shrinkScale(0, 1008)).toBe(1);
	});
});
