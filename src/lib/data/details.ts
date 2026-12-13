/**
 * Content behind the Services / Reviews / About tabs of the showcase cards.
 * All made-up: placeholder titles, prices and quotes, no real people.
 */

export type Service = { title: string; price: string; unit?: string; sold: number; rating: number; reviews: number; seed: string };
export type Review = { who: string; service: string; text: string; stars: number };
export type Role = { title: string; org: string; period: string; current: boolean; note: string };
export type ProfileDetails = {
	services: Service[];
	rating: { score: number; label: string; parts: [string, number][] };
	reviews: Review[];
	roles: Role[];
	education: { school: string; course: string };
	skills: string[];
};

type Seed = {
	services: [string, number, string?][]; // title, price in THB, optional unit
	skills: string[];
	roles: [string, string, string][]; // title, org, start year
	school: [string, string];
	praise: string[];
};

const seeds: Record<string, Seed> = {
	'sound-composer': {
		services: [
			['Custom short film & commercial score', 25000],
			['Feature film / series original score', 120000],
			['Original soundtrack & ambient music', 18000]
		],
		skills: ['Film scoring', 'Orchestration', 'Sound design', 'Mixing'],
		roles: [
			['Film composer & sound designer', 'Freelance', '2014'],
			['Ambient music producer', 'Personal artist project', '2018']
		],
		school: ['Example School of Music', 'Film Scoring'],
		praise: ['Gave our film the emotional lift it needed.', 'Fast revisions and a score that fits every scene.']
	},
	photographer: {
		services: [
			['Commercial & product photography', 35000],
			['Fashion & lookbook shoot', 45000],
			['Event & social media coverage', 18000, 'day']
		],
		skills: ['Commercial photography', 'Retouching', 'Lighting', 'Art direction'],
		roles: [
			['Founder & lead photographer', 'Own studio', '2016'],
			['Freelance photographer', 'Self-employed', '2012']
		],
		school: ['Example Arts College', 'Photography'],
		praise: ['Every shot was usable, the lighting was perfect.', 'Easy to brief and quick to deliver.']
	},
	'video-editor': {
		services: [
			['Music video & commercial editing', 22000],
			['Cinematic AI-assisted video', 30000],
			['Short-form social cut-downs', 6000, 'set']
		],
		skills: ['Editing', 'Color grading', 'Motion graphics', 'AI video'],
		roles: [
			['Video editor & colorist', 'Freelance', '2017'],
			['Post-production lead', 'Example Studio', '2021']
		],
		school: ['Example Film Institute', 'Post-production'],
		praise: ['The cut felt alive, great sense of rhythm.', 'Turned around three versions in a day.']
	},
	'graphic-designer': {
		services: [
			['Brand identity & logo system', 40000],
			['Packaging design', 28000],
			['Social media design kit', 9000, 'month']
		],
		skills: ['Branding', 'Typography', 'Packaging', 'Illustration'],
		roles: [
			['Creative director', 'Own studio', '2019'],
			['Graphic designer', 'Example Agency', '2015']
		],
		school: ['Example University', 'Communication Design'],
		praise: ['Our new identity finally looks like us.', 'Thoughtful, precise and on time.']
	},
	'ai-automation': {
		services: [
			['Custom AI agent for your workflow', 50000],
			['Chatbot for customer support', 25000],
			['Automation audit & setup', 12000]
		],
		skills: ['AI agents', 'Automation', 'Python', 'Integrations'],
		roles: [
			['AI automation engineer', 'Freelance', '2022'],
			['Software engineer', 'Example Tech', '2018']
		],
		school: ['Example Institute of Technology', 'Computer Engineering'],
		praise: ['Saved our team hours every week.', 'Explained everything clearly, no jargon.']
	},
	'web-developer': {
		services: [
			['One-page website', 15000],
			['E-commerce website', 60000],
			['Web app / full-stack project', 120000]
		],
		skills: ['Web development', 'Full-stack', 'UI design', 'SEO'],
		roles: [
			['Founder & lead developer', 'Own team', '2016'],
			['Front-end developer', 'Example Agency', '2013']
		],
		school: ['Example University', 'Computer Science'],
		praise: ['The site is fast and our sales went up.', 'Great communication from start to launch.']
	}
};

const reviewers = ['Kanya P.', 'Somchai R.', 'Aiko T.', 'Minh N.', 'Dara S.'];
const parts = ['Response speed', 'Service quality', 'Skill and expertise', 'Value for money'];

const baht = (n: number) => `฿${n.toLocaleString('en-US')}`;

/** Builds the tab content for a profile. `score` is the card's ★ rating. */
export function profileDetails(slug: string, score: number, work: readonly string[]): ProfileDetails {
	const s = seeds[slug];
	if (!s) throw new Error(`No details for profile "${slug}"`);
	const services = s.services.map(([title, price, unit], i) => ({
		title,
		price: baht(price),
		unit,
		sold: 12 + ((i * 17) % 40),
		rating: Math.max(4, Math.round((score - i * 0.1) * 10) / 10),
		reviews: 8 + ((i * 13) % 30),
		seed: work[i % work.length]
	}));
	return {
		services,
		rating: {
			score,
			label: score >= 4.8 ? 'Excellent' : score >= 4.5 ? 'Very good' : 'Good',
			parts: parts.map((p, i) => [p, Math.min(5, Math.round((score + (i % 2 ? 0.1 : -0.1)) * 10) / 10)])
		},
		reviews: s.praise.map((text, i) => ({
			who: reviewers[(i + slug.length) % reviewers.length],
			service: services[i % services.length].title,
			text,
			stars: 5 - (i % 2)
		})),
		roles: s.roles.map(([title, org, start], i) => ({
			title,
			org,
			period: `${start} – Present`,
			current: true,
			note: i === 0 ? `Works with clients across Thailand and Asia.` : `Ongoing alongside client work.`
		})),
		education: { school: s.school[0], course: s.school[1] },
		skills: s.skills
	};
}
