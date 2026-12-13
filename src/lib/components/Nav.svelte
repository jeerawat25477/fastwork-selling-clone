<script lang="ts">
	import Logo from './Logo.svelte';
	import { BRAND } from '#lib/brand.ts';
	import { img } from '#lib/data/profiles.ts';

	let {
		dark = false,
		earn = false,
		expanded = false,
		morphing = false
	}: { dark?: boolean; earn?: boolean; expanded?: boolean; morphing?: boolean } = $props();

	// Backdrop of the closing panel: columns of work that drift up and down.
	const columns = [
		{ offset: '-30%', items: [['post1', 360], ['cafe', 212], ['graphic', 349], ['kitchen', 167], ['work-a', 212]] },
		{ offset: '-33%', items: [['post2', 360], ['portfolio1', 360], ['post4', 360], ['architect', 224]] },
		{ offset: '-19%', items: [['cat', 295], ['post3', 527], ['work-c', 394], ['service-cafe', 360]] },
		{ offset: '-33%', items: [['engineer', 360], ['post5', 443], ['work-e', 221], ['portfolio2', 525]] },
		{ offset: '-24%', items: [['studio2', 300], ['plant', 420], ['desk2', 260], ['poster2', 380]] }
	] as const;
</script>

<!-- The nav pill. At the end of the page it grows (--morph 0→1, set on <html>) into a full-screen
     dark panel: the same trick as the original, where the header itself becomes the closing scene. -->
<header class="nav" class:dark={dark || morphing} class:morphing class:expanded aria-label="Primary">
	<div class="bar">
		<a class="home" href="/selling" aria-label="{BRAND} home"><Logo size={20} /></a>
		<div class="actions">
			<button class="lang" type="button" aria-label="Language: English">
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<circle cx="10" cy="10" r="7.5" />
					<path d="M2.5 10h15M10 2.5c2.2 2.3 2.2 12.7 0 15M10 2.5c-2.2 2.3-2.2 12.7 0 15" />
				</svg>
				EN
			</button>
			<button class="earn" class:show={earn} type="button" tabindex={earn && !morphing ? 0 : -1}>Get started</button>
		</div>
	</div>

	<div class="panel" aria-hidden={!expanded} inert={!expanded}>
		<div class="backdrop" aria-hidden="true">
			{#each columns as col, c (c)}
				<div class="col" style:--col-offset={col.offset}>
					<div class="track">
						{#each col.items as [seed, h] (seed)}
							<img src={img(seed, 360, h)} alt="" style:height="{h}px" loading="lazy" />
						{/each}
					</div>
				</div>
			{/each}
		</div>
		<div class="veil"></div>

		<div class="center">
			<p class="title">The future of work is coming.<br />Make sure it knows who you are.</p>
			<div class="ctas">
				<button class="cta" type="button">
					<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.5a4.5 4.5 0 0 0-4.5 4.5v3l-1.5 2.5h12L14.5 11V8A4.5 4.5 0 0 0 10 3.5Z" /><path d="M8.5 16a1.6 1.6 0 0 0 3 0" /></svg>
					Get started
				</button>
				<a class="ghost" href="#profile-showcase">View inspiring profiles</a>
			</div>
		</div>

		<footer class="foot">
			<p>A learning clone · Bangkok</p>
			<div class="foot-end">
				<span>© 2026 {BRAND}. All rights reserved.</span>
				<span class="grad" aria-hidden="true"></span>
				<a href="#start-selling-heading">Privacy Policy</a>
			</div>
		</footer>
	</div>
</header>

<style>
	.nav {
		--m: var(--morph, 0);
		--pill-w: min(984px, calc(100vw - 48px));
		--pill-h: 64px;
		--panel-w: min(1398px, calc(100vw - 40px));
		--panel-h: min(820px, calc(100svh - 40px));
		position: fixed;
		z-index: 50;
		left: 50%;
		top: calc(16px + 4px * var(--m));
		translate: -50% 0;
		width: calc(var(--pill-w) + (var(--panel-w) - var(--pill-w)) * var(--m));
		height: calc(var(--pill-h) + (var(--panel-h) - var(--pill-h)) * var(--m));
		border-radius: calc(32px - 12px * var(--m));
		overflow: hidden;
		color: var(--ink-strong);
		background: color-mix(
			in srgb,
			rgba(255, 255, 255, 0.55) calc((1 - var(--m)) * 100%),
			var(--dark) calc(var(--m) * 100%)
		);
		backdrop-filter: saturate(180%) blur(calc(20px * (1 - var(--m))));
		-webkit-backdrop-filter: saturate(180%) blur(calc(20px * (1 - var(--m))));
		box-shadow: 0 0 0 1px rgba(0, 0, 0, calc(0.05 * (1 - var(--m))));
		will-change: width, height, border-radius;
		transition:
			background-color 0.6s,
			color 0.4s;
	}
	.nav.dark {
		color: #fff;
	}
	.nav.dark:not(.morphing) {
		background: rgba(40, 46, 56, 0.62);
		box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06);
	}
	.nav.morphing {
		transition: none;
	}

	.bar {
		position: absolute;
		inset: 0 0 auto;
		z-index: 3;
		height: var(--pill-h);
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 8px 8px 8px 24px;
	}
	.home {
		color: inherit;
		text-decoration: none;
	}
	/* While morphing the logo slides from the left edge to the centre. */
	.morphing .home {
		position: absolute;
		left: calc(24px + (50% - 24px) * var(--m));
		translate: calc(-50% * var(--m)) 0;
	}
	.actions {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-left: auto;
	}
	.lang {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 36px;
		padding: 0 14px;
		border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
		border-radius: 999px;
		background: color-mix(in srgb, currentColor 6%, transparent);
		color: inherit;
		font-size: 13px;
		font-weight: 600;
		cursor: pointer;
	}
	.lang svg {
		width: 16px;
		height: 16px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.4;
	}
	/* "Get started" unfolds from zero width once the hero is behind us, and fades out as the nav morphs. */
	.earn {
		--out: clamp(0, calc(var(--m) / 0.2), 1);
		--layout: 0;
		height: 48px;
		max-width: calc(var(--layout) * 11rem);
		padding: 0 calc(var(--layout) * 24px);
		overflow: hidden;
		white-space: nowrap;
		border: 0;
		border-radius: 999px;
		background: var(--dark);
		color: #fff;
		font-size: 16px;
		font-weight: 500;
		cursor: pointer;
		opacity: calc(var(--layout));
		filter: blur(calc(var(--out) * 10px));
		mask: linear-gradient(90deg, #000 0 46%, transparent 58%) 100% 0 / 300% 100%;
		transition:
			max-width 0.68s cubic-bezier(0.33, 0, 0.2, 1),
			padding 0.68s cubic-bezier(0.33, 0, 0.2, 1),
			opacity 0.32s 0.12s;
	}
	.earn.show {
		--layout: calc(1 - var(--out));
		animation: earn-unmask 0.9s cubic-bezier(0.33, 0, 0.2, 1) forwards;
	}
	.dark .earn {
		background: #fff;
		color: var(--dark);
	}
	@keyframes earn-unmask {
		to {
			mask-position: 0 0;
		}
	}

	/* ---------- closing panel ---------- */
	.panel {
		--in: clamp(0, calc((var(--m) - 0.08) / 0.72), 1);
		position: absolute;
		inset: 0;
		z-index: 1;
		color: #fff;
		opacity: var(--in);
		filter: blur(calc((1 - var(--in)) * 12px));
		transform: scale(calc(0.96 + 0.04 * var(--m)));
		pointer-events: none;
	}
	.expanded .panel {
		pointer-events: auto;
	}
	.backdrop {
		position: absolute;
		inset: 0 -3%;
		display: flex;
		gap: 12px;
		opacity: 0.4;
		overflow: hidden;
	}
	.col {
		flex: 1 1 0;
		min-width: 0;
		transform: translateY(var(--col-offset));
	}
	.track {
		display: flex;
		flex-direction: column;
		gap: 12px;
		animation: col-up 16s ease-in-out infinite alternate;
	}
	.col:nth-child(2n) .track {
		animation-name: col-down;
	}
	.track img {
		width: 100%;
		object-fit: cover;
		border-radius: 12px;
		background: #2a313c;
	}
	@keyframes col-up {
		from {
			transform: translateY(56px);
		}
		to {
			transform: translateY(-56px);
		}
	}
	@keyframes col-down {
		from {
			transform: translateY(-56px);
		}
		to {
			transform: translateY(56px);
		}
	}
	.veil {
		position: absolute;
		inset: 0;
		background: radial-gradient(123% 74%, var(--dark) 44.7%, rgba(19, 25, 34, 0) 100%);
	}
	.center {
		position: absolute;
		top: 50%;
		left: 50%;
		z-index: 1;
		width: 100%;
		padding: 0 clamp(20px, 6vw, 88px);
		translate: -50% -50%;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 48px;
		text-align: center;
	}
	.title {
		width: min(941px, 100%);
		margin: 0;
		font-family: var(--font-family-display);
		font-size: clamp(30px, 3.4vw, 48px);
		font-weight: 400;
		letter-spacing: -0.01em;
		line-height: 1.15;
		text-wrap: balance;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 12px;
	}
	.cta,
	.ghost {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 48px;
		padding: 0 24px;
		border-radius: 999px;
		font-size: 16px;
		font-weight: 500;
		text-decoration: none;
		cursor: pointer;
	}
	.cta {
		border: 0;
		background: rgb(239, 242, 247);
		color: var(--ink);
	}
	.cta:hover {
		background: rgb(248, 250, 253);
	}
	.cta svg {
		width: 20px;
		height: 20px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
		stroke-linejoin: round;
	}
	.ghost {
		color: #fff;
		background: rgba(84, 84, 84, 0.2);
	}
	.ghost:hover {
		background: rgba(84, 84, 84, 0.4);
	}
	.foot {
		position: absolute;
		inset: auto 0 0;
		z-index: 2;
		height: 68px;
		padding: 24px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: linear-gradient(rgba(19, 25, 34, 0), var(--dark) 55%);
		font-size: 14px;
	}
	.foot p {
		margin: 0;
		white-space: nowrap;
	}
	.foot-end {
		display: flex;
		align-items: center;
		gap: 16px;
	}
	.foot a {
		color: #fff;
		text-decoration: none;
	}
	.grad {
		width: 24px;
		height: 1px;
		background: linear-gradient(90deg, rgb(132, 181, 255), rgb(5, 105, 255) 30%, rgb(174, 142, 255) 75%, rgb(255, 204, 165));
	}

	@media (width <= 720px) {
		.nav {
			--pill-w: calc(100vw - 24px);
			--pill-h: 56px;
			--panel-w: calc(100vw - 16px);
			--panel-h: calc(100svh - 24px);
			top: calc(12px + 0px * var(--m));
		}
		.bar {
			padding-left: 18px;
		}
		.foot {
			justify-content: center;
		}
		.foot p {
			display: none;
		}
	}
</style>
