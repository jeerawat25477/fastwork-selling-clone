// Made-up people and placeholder images. Nothing here is copied from the original's real freelancers.

export const img = (seed: string, w: number, h: number) =>
	`https://picsum.photos/seed/${seed}/${w}/${h}`;

/** Monogram avatar colours, Apple Contacts style. */
export const tints = ['#ff9f0a', '#30b0c7', '#bf5af2', '#ff375f', '#32d74b', '#0a84ff', '#ffd60a', '#64d2ff'];

export type OrbitCard = {
	name: string;
	role: string;
	seed: string;
	// Layout measured from the original at a 1512 x 779 stage.
	left: number; // %
	top: number; // %
	w: number;
	h: number;
	rot: number; // final rotation, deg
	startRot: number; // rotation inside the intro ring, deg
	enterX: number; // px offset from final spot while in the ring
	enterY: number;
	ringScale: number;
	delay: number; // ms
	scatterX: string; // where it flies on scroll-out
	scatterY: string;
	float?: boolean;
};

export const orbitCards: OrbitCard[] = [
	{ name: 'Nara Wongsa', role: 'Sound composer · Bangkok', seed: 'vinyl', left: -1.79, top: 9.19, w: 195, h: 243, rot: 3.05, startRot: 36, enterX: 831, enterY: -4, ringScale: 0.39, delay: 36, scatterX: '-48vw', scatterY: '-22vh' },
	{ name: 'buttermilk', role: 'Packaging designer · Bangkok', seed: 'package', left: 76.4, top: -8.47, w: 193, h: 240, rot: 4, startRot: -252, enterX: -260, enterY: 412, ringScale: 0.39, delay: 8, scatterX: '48vw', scatterY: '-22vh' },
	{ name: 'LEOFRAME', role: 'AI video editor · Bangkok', seed: 'cinema', left: 8.47, top: -6.93, w: 193, h: 240, rot: 4, startRot: 72, enterX: 767, enterY: 247, ringScale: 0.39, delay: 8, scatterX: '-48vw', scatterY: '-22vh' },
	{ name: 'Sekar Ayu', role: 'Artist · Jakarta', seed: 'sketch', left: 13.04, top: 27.18, w: 203, h: 252, rot: -2, startRot: 0, enterX: 457, enterY: -196, ringScale: 0.37, delay: 64, scatterX: '-48vw', scatterY: '10vh' },
	{ name: 'Tawan Sirichai', role: 'Web designer · Bangkok', seed: 'island', left: -0.72, top: 44.49, w: 238, h: 297, rot: 4, startRot: -36, enterX: 502, enterY: -306, ringScale: 0.32, delay: 92, scatterX: '-48vw', scatterY: '10vh', float: true },
	{ name: 'Mali Chan', role: 'Photographer · Chiang Mai', seed: 'portrait', left: 5.34, top: 67.47, w: 258, h: 322, rot: 3.05, startRot: -72, enterX: 310, enterY: -374, ringScale: 0.29, delay: 120, scatterX: '-48vw', scatterY: '32vh' },
	{ name: 'Kenji Mori', role: 'Illustrator · Tokyo', seed: 'ink', left: 76.35, top: 77.82, w: 214, h: 266, rot: 3.81, startRot: -108, enterX: -741, enterY: -273, ringScale: 0.36, delay: 120, scatterX: '48vw', scatterY: '32vh' },
	{ name: 'Ryo Tanaka', role: 'Interior designer · Osaka', seed: 'interior', left: 86.32, top: 6.42, w: 193, h: 240, rot: 4, startRot: -216, enterX: -500, enterY: 420, ringScale: 0.39, delay: 36, scatterX: '48vw', scatterY: '-22vh' },
	{ name: 'PLOY STUDIO', role: 'Graphic designer · Bangkok', seed: 'poster', left: 89.08, top: 65.15, w: 190, h: 235, rot: -4, startRot: -144, enterX: -832, enterY: -35, ringScale: 0.4, delay: 92, scatterX: '48vw', scatterY: '32vh' },
	{ name: 'Linh Pham', role: 'Wedding photographer · Hanoi', seed: 'wedding', left: 84.19, top: 34.02, w: 230, h: 287, rot: -5.18, startRot: -180, enterX: -632, enterY: 229, ringScale: 0.33, delay: 64, scatterX: '48vw', scatterY: '-8vh', float: true }
];

export type ShowcaseProfile = {
	slug: string;
	tab: string;
	name: string;
	handle: string;
	followers: string;
	bio: string;
	location: string;
	stats: { earned: string; orders: string; rehires: string; rating: string };
	cover: { kind: 'type'; words: string[]; from: string; to: string } | { kind: 'photo'; seed: string };
	work: string[]; // portfolio image seeds
};

export const showcase: ShowcaseProfile[] = [
	{
		slug: 'sound-composer',
		tab: 'Sound Composer',
		name: 'Nara Wongsa',
		handle: '@nara_sound',
		followers: '142K followers',
		bio: 'Film composer with six score awards, scoring features, series and documentaries across Thailand and Asia.',
		location: 'Bangkok, Thailand',
		stats: { earned: '฿5M+', orders: '104', rehires: '45', rating: '★4.8' },
		cover: { kind: 'type', words: ['MUSIC', 'COMPOSER'], from: '#e11d1d', to: '#3b0a6b' },
		work: ['studio', 'piano', 'concert', 'mixer']
	},
	{
		slug: 'photographer',
		tab: 'Photographer',
		name: 'Mali Chan',
		handle: '@mali.frames',
		followers: '18K followers',
		bio: 'Creative / Social media / Production house / Website / KOL / Event',
		location: 'Bangkok, Thailand',
		stats: { earned: '฿4.2M', orders: '96', rehires: '28', rating: '★4.9' },
		cover: { kind: 'photo', seed: 'motorbike' },
		work: ['street', 'fashion', 'portrait2', 'city']
	},
	{
		slug: 'video-editor',
		tab: 'Video Editor',
		name: 'LEOFRAME',
		handle: '@leoframe',
		followers: '56K followers',
		bio: 'AI-assisted edits for brands and creators. Shorts, ads and music videos with fast turnaround.',
		location: 'Bangkok, Thailand',
		stats: { earned: '฿2.8M', orders: '212', rehires: '77', rating: '★4.9' },
		cover: { kind: 'type', words: ['EDIT', 'CUT', 'PLAY'], from: '#0a84ff', to: '#1c1c1e' },
		work: ['film', 'camera', 'neon', 'stage']
	},
	{
		slug: 'graphic-designer',
		tab: 'Graphic Designer',
		name: 'PLOY STUDIO',
		handle: '@ploystudio',
		followers: '31K followers',
		bio: 'Brand identity, packaging and posters with a love for bold type and bright colour.',
		location: 'Bangkok, Thailand',
		stats: { earned: '฿3.1M', orders: '150', rehires: '52', rating: '★5.0' },
		cover: { kind: 'type', words: ['BOLD', 'TYPE'], from: '#ff9f0a', to: '#ff375f' },
		work: ['poster', 'brand', 'package', 'print']
	},
	{
		slug: 'ai-automation',
		tab: 'AI Automation',
		name: 'Krit Anan',
		handle: '@krit.ai',
		followers: '99 followers',
		bio: 'AI agents that get work done.',
		location: 'Bangkok, Thailand',
		stats: { earned: '฿25M', orders: '100', rehires: '10', rating: '★4.7' },
		cover: { kind: 'type', words: ['AGENTS', 'AT WORK'], from: '#32d74b', to: '#0b3d2e' },
		work: ['circuit', 'robot', 'server', 'desk']
	},
	{
		slug: 'web-developer',
		tab: 'Web Developer',
		name: 'Bigzweb',
		handle: '@bigzweb',
		followers: '12K followers',
		bio: 'Website · Application · Full-Stack · AI Development · All-In-One Team',
		location: 'Bangkok, Thailand',
		stats: { earned: '฿30M+', orders: '104', rehires: '45', rating: '★4.9' },
		cover: { kind: 'type', words: ['WEB', 'DEVELOPER +'], from: '#7c3aed', to: '#0f172a' },
		work: ['laptop', 'code', 'workspace', 'skincare']
	}
];

export const painNotes = [
	{ text: 'I use 3 different messengers to talk with different clients.', color: '#a8e6a1', x: 8, y: 30, r: -4 },
	{ text: 'The client still hasn’t paid...', color: '#c9b6ff', x: 38, y: 34, r: 3 },
	{ text: 'Where should I keep my paperwork?', color: '#ffb4a8', x: 68, y: 26, r: -2 },
	{ text: 'How do I build a portfolio website?', color: '#9fe3e0', x: 52, y: 58, r: 5 },
	{ text: 'I don’t have any reviews to build credibility...', color: '#ffe08a', x: 22, y: 62, r: -5 }
];

/** Notes that keep landing while the reader lingers on the scene. */
export const painExtras = [
	'Tax season is coming again...',
	'How to find my next order?',
	'What’s even left after the commission fee?',
	'I hate platform commission...',
	'How do clients pay me?',
	'Another revision request...',
	'Is this client even real?',
	'Where do I send my invoice?'
];

export const noteColors = ['#ffb4a8', '#e6e6e6', '#9fe3e0', '#c9b6ff', '#ffe08a', '#a8e6a1', '#a8c8ff'];
