import { describe, it, expect } from 'vitest';
import { progress } from './scroll';

describe('progress', () => {
	const vh = 500;
	it('is 0 when the section top is at the viewport top', () => {
		expect(progress({ top: 0, height: 1000 }, vh)).toBe(0);
	});
	it('is 1 when the section bottom reaches the viewport bottom', () => {
		expect(progress({ top: -500, height: 1000 }, vh)).toBe(1);
	});
	it('is 0.5 halfway through', () => {
		expect(progress({ top: -250, height: 1000 }, vh)).toBe(0.5);
	});
	it('clamps to 1 past the end and 0 before the start', () => {
		expect(progress({ top: -9999, height: 1000 }, vh)).toBe(1);
		expect(progress({ top: 400, height: 1000 }, vh)).toBe(0);
	});
	it('returns 0 when the section is not taller than the viewport', () => {
		expect(progress({ top: -10, height: 400 }, vh)).toBe(0);
	});
});
