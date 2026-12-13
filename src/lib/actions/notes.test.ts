import { describe, expect, it } from 'vitest';
import { CLEAR_AT, REVEAL_END, canSpawn, dragTo, makeExtra, revealedCount } from './notes.ts';

describe('revealedCount', () => {
	it('shows nothing before the track starts and everything by REVEAL_END', () => {
		expect(revealedCount(0, 5)).toBe(0);
		expect(revealedCount(0.01, 5)).toBe(1);
		expect(revealedCount(REVEAL_END, 5)).toBe(5);
		expect(revealedCount(1, 5)).toBe(5);
	});
});

describe('canSpawn', () => {
	it('spawns only between full reveal and the clear point', () => {
		expect(canSpawn(0.1, 5)).toBe(false);
		expect(canSpawn(REVEAL_END, 5)).toBe(true);
		expect(canSpawn(CLEAR_AT, 5)).toBe(false);
	});
});

describe('makeExtra', () => {
	it('cycles text and colour and keeps the note on the board', () => {
		const a = makeExtra(0, 9, ['A', 'B'], ['#1', '#2', '#3'], () => 1);
		const b = makeExtra(3, 10, ['A', 'B'], ['#1', '#2', '#3'], () => 0);
		expect(a).toMatchObject({ id: 'extra-0', text: 'A', color: '#1', x: 74, y: 60, r: 5, z: 9 });
		expect(b).toMatchObject({ id: 'extra-3', text: 'B', color: '#1', x: 4, y: 10, r: -5, z: 10 });
	});
});

describe('dragTo', () => {
	it('converts px deltas into board % and clamps at the edges', () => {
		const board = { width: 1000, height: 500 };
		expect(dragTo({ x: 10, y: 10 }, 100, 50, board)).toEqual({ x: 20, y: 20 });
		expect(dragTo({ x: 10, y: 10 }, -5000, 5000, board)).toEqual({ x: -8, y: 90 });
	});
});
