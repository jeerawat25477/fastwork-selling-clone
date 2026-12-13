import { describe, it, expect } from 'vitest';
import { stepMorph, OPEN_PX, CLOSE_PX } from './morph';

describe('stepMorph', () => {
	it('does nothing while the page can still scroll down', () => {
		expect(stepMorph(0, 120, false)).toEqual({ morph: 0, consume: false });
	});
	it('opens gradually when scrolling down at the bottom', () => {
		expect(stepMorph(0, OPEN_PX / 2, true)).toEqual({ morph: 0.5, consume: true });
	});
	it('never goes past 1', () => {
		expect(stepMorph(0.9, OPEN_PX, true)).toEqual({ morph: 1, consume: true });
	});
	it('closes faster than it opens when scrolling up', () => {
		expect(stepMorph(1, -CLOSE_PX / 2, true)).toEqual({ morph: 0.5, consume: true });
		expect(CLOSE_PX).toBeLessThan(OPEN_PX);
	});
	it('never goes below 0', () => {
		expect(stepMorph(0.1, -CLOSE_PX, true)).toEqual({ morph: 0, consume: true });
	});
	it('lets the page scroll up normally once closed', () => {
		expect(stepMorph(0, -100, true)).toEqual({ morph: 0, consume: false });
	});
});
