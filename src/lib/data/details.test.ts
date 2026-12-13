import { describe, expect, it } from 'vitest';
import { profileDetails } from './details.ts';
import { showcase } from './profiles.ts';

describe('profileDetails', () => {
	it('has tab content for every showcase profile', () => {
		for (const p of showcase) {
			const d = profileDetails(p.slug, 4.8, p.work);
			expect(d.services).toHaveLength(3);
			expect(d.reviews.length).toBeGreaterThan(0);
			expect(d.roles.length).toBeGreaterThan(0);
			expect(d.skills.length).toBeGreaterThan(0);
		}
	});

	it('formats prices in baht and keeps ratings within 4–5', () => {
		const d = profileDetails('web-developer', 4.9, ['a', 'b']);
		expect(d.services[0].price).toBe('฿15,000');
		expect(d.services[2].seed).toBe('a');
		for (const s of d.services) expect(s.rating).toBeGreaterThanOrEqual(4);
		for (const [, v] of d.rating.parts) expect(v).toBeLessThanOrEqual(5);
		expect(d.rating.label).toBe('Excellent');
	});

	it('fails loudly for an unknown profile', () => {
		expect(() => profileDetails('nobody', 4, [])).toThrow(/nobody/);
	});
});
