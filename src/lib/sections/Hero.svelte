<script lang="ts">
	import { onMount } from 'svelte';
	import { orbitCards, img } from '#lib/data/profiles.ts';
	import { scrollProgress } from '#lib/actions/scroll.ts';
	import Avatar from '#lib/components/Avatar.svelte';
	import ScriptAccent from '#lib/components/ScriptAccent.svelte';

	let fit = $state(1);

	onMount(() => {
		const resize = () => (fit = Math.min(1, window.innerWidth / 1512));
		resize();
		window.addEventListener('resize', resize);
		return () => window.removeEventListener('resize', resize);
	});

	function scrollDown() {
		document.getElementById('people')?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<section class="hero-track" use:scrollProgress>
	<div class="hero">
		<div class="orbit" aria-label="Featured portfolio cards">
			<div class="stage" style:--fit={fit}>
				<div class="stage-3d">
					{#each orbitCards as c, i (c.name)}
						<article
							class="card"
							class:float={c.float}
							style:left="{c.left}%"
							style:top="{c.top}%"
							style:width="{c.w}px"
							style:height="{c.h}px"
							style:--rot="{c.rot}deg"
							style:--start-rot="{c.startRot}deg"
							style:--enter-x="{c.enterX}px"
							style:--enter-y="{c.enterY}px"
							style:--ring-scale={c.ringScale}
							style:--delay="{c.delay}ms"
							style:--scatter-x={c.scatterX}
							style:--scatter-y={c.scatterY}
							style:--u="calc({c.w}px / 302)"
						>
							<div class="cover">
								<img src={img(c.seed, 480, 600)} alt="" loading={i < 6 ? 'eager' : 'lazy'} />
							</div>
							<div class="body">
								<div class="avatar-row"><Avatar name={c.name} size={c.w * 0.2} ring={2} /></div>
								<div class="info">
									<span class="name">{c.name}</span>
									<span class="role">{c.role}</span>
								</div>
							</div>
						</article>
					{/each}
				</div>
			</div>
		</div>

		<header class="copy">
			<div class="copy-main">
				<h1 id="start-selling-heading">
					<span>Show the world</span>
					<span class="title">what <ScriptAccent text="คุณ" label="you" /> can do</span>
				</h1>
				<p>In the age of AI, your portfolio proves why clients need you.</p>
			</div>
			<div class="cta-stack">
				<div class="cta">
					<button type="button">
						<span class="cta-band" aria-hidden="true">
							<span class="comet"><span class="glow"></span><span class="core"></span></span>
						</span>
						<span class="face">Get started</span>
					</button>
				</div>
				<a class="cta-secondary" href="#profile-showcase">View inspiring profiles</a>
			</div>
		</header>

		<button class="scroll-cue" type="button" onclick={scrollDown}>
			<span class="float-y">
				<span class="label">Scroll down</span>
				<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M5.5 12l4.5 4.5 4.5-4.5" /><path d="M5.5 18l4.5 4.5 4.5-4.5" /></svg>
			</span>
		</button>
	</div>
</section>

<style>
	.hero-track {
		--p: 0;
		position: relative;
		height: 200vh;
		background: #fff;
	}
	.hero {
		/* 0 at rest → 1 once the user scrolls about half a screen. */
		--exit: min(1, calc(var(--p) * 1.8));
		position: sticky;
		top: 0;
		z-index: 2;
		height: 100svh;
		min-height: 680px;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: clip;
	}

	/* ---------- orbit of portfolio cards ---------- */
	.orbit {
		position: absolute;
		inset: 0;
		z-index: 4;
		pointer-events: none;
	}
	.stage {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 1512px;
		height: 779px;
		transform: translate(-50%, -50%) scale(var(--fit));
	}
	.stage-3d {
		position: absolute;
		inset: 0;
		transform-style: preserve-3d;
		perspective: 1200px;
		perspective-origin: 22% 40%;
	}
	.card {
		position: absolute;
		overflow: hidden;
		pointer-events: auto;
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 12px;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
		transform-origin: 50% 50%;
		/* While --entered goes 0→1 the card travels from a small spinning ring in the centre to its spot. */
		rotate: calc(var(--start-rot) + (var(--rot) - var(--start-rot)) * var(--entered));
		translate: calc((1 - var(--entered)) * var(--enter-x) + var(--exit) * var(--scatter-x))
			calc((1 - var(--entered)) * var(--enter-y) + var(--exit) * var(--scatter-y));
		scale: calc(var(--ring-scale) + (1 - var(--ring-scale)) * var(--entered));
		opacity: calc(1 - var(--exit) * 0.35);
		display: flex;
		flex-direction: column;
		will-change: translate, rotate, scale;
		animation:
			ring-appear 0.12s ease-out backwards,
			card-from-ring 1.7s var(--ease-spring) var(--delay) both;
		transition: box-shadow 0.3s;
	}
	.card:hover {
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14);
	}
	.card.float {
		animation:
			ring-appear 0.12s ease-out backwards,
			card-from-ring 1.7s var(--ease-spring) var(--delay) both,
			card-float 6s ease-in-out 2s infinite;
	}
	.cover {
		/* Full-bleed cover inside the ring; shrinks to make room for the profile strip. */
		flex: 0 0 calc(100% - 24.7% * var(--entered));
		margin-bottom: calc(-13.2% * var(--entered));
		background: linear-gradient(135deg, #e9e6e1, #cfd6de);
		overflow: hidden;
	}
	.cover img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.body {
		position: relative;
		z-index: 1;
		flex: 0 0 calc(35% * var(--entered));
		min-height: 0;
		opacity: var(--entered);
		transform: translateY(calc((1 - var(--entered)) * 10px));
		display: grid;
		grid-template-rows: 46fr 54fr;
		overflow: hidden;
	}
	.avatar-row {
		display: flex;
		align-items: flex-end;
		padding: 0 4%;
	}
	.info {
		display: flex;
		flex-direction: column;
		gap: calc(var(--u) * 4);
		padding: 0 calc(var(--u) * 12);
		min-width: 0;
	}
	.name,
	.role {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		font-weight: 500;
	}
	.name {
		color: var(--ink-strong);
		font-size: calc(var(--u) * 16);
		line-height: calc(var(--u) * 24);
	}
	.role {
		color: var(--ink-muted);
		font-size: calc(var(--u) * 12);
		line-height: calc(var(--u) * 18);
	}

	@keyframes ring-appear {
		from {
			opacity: 0;
		}
	}
	@keyframes card-from-ring {
		0%,
		68% {
			--entered: 0;
		}
		100% {
			--entered: 1;
		}
	}
	@keyframes card-float {
		50% {
			transform: translateY(-10px);
		}
	}

	/* ---------- copy ---------- */
	.copy {
		position: relative;
		z-index: 3;
		width: min(92vw, 900px);
		padding: 0 24px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 40px;
		text-align: center;
		opacity: calc(var(--copy-in) * (1 - var(--exit)));
		filter: blur(calc((1 - var(--copy-in)) * 16px + var(--exit) * 18px));
		transform: translateY(calc((1 - var(--copy-in)) * 12px + var(--exit) * -10px));
		animation: copy-in 0.7s var(--ease-out) 1.14s both;
	}
	.copy-main {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 24px;
	}
	h1 {
		margin: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		color: var(--ink);
		font-family: var(--font-family-display);
		font-size: clamp(40px, 4.5vw, 64px);
		font-weight: 500;
		letter-spacing: -0.025em;
		line-height: 1.15;
	}
	.title {
		display: flex;
		align-items: flex-start;
		justify-content: center;
		gap: clamp(14px, 1.6vw, 24px);
		white-space: nowrap;
	}
	.copy p {
		margin: 0;
		max-width: 42rem;
		font-size: 16px;
		line-height: 24px;
	}
	.cta-stack {
		display: grid;
		grid-auto-flow: column;
		align-items: center;
		gap: 8px 12px;
	}
	.cta {
		position: relative;
		display: inline-flex;
		border-radius: 999px;
		transition: transform 0.6s cubic-bezier(0.44, 0, 0.56, 1);
	}
	.cta:hover {
		transform: scale(1.04);
	}
	.cta:active {
		transform: scale(1.01);
	}
	.cta button {
		position: relative;
		display: inline-flex;
		height: 48px;
		padding: 1px;
		border: 0;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.2);
		cursor: pointer;
	}
	/* A gradient "comet" orbits the pill border; hovering fills the whole ring. */
	.cta-band {
		position: absolute;
		inset: 0;
		padding: 1px;
		border-radius: inherit;
		overflow: hidden;
		pointer-events: none;
	}
	.comet {
		--cta-fill: 0.2;
		position: absolute;
		top: 50%;
		left: 50%;
		width: 200px;
		aspect-ratio: 1;
		margin: -100px 0 0 -100px;
		transition: --cta-fill 0.45s cubic-bezier(0.33, 1, 0.68, 1);
		animation: cta-orbit 3.333s linear infinite;
	}
	.cta:hover .comet {
		--cta-fill: 1;
	}
	.glow,
	.core {
		position: absolute;
		inset: 0;
		background: var(--accent-gradient);
		mask-image: conic-gradient(
			#000 0deg,
			#000 calc(var(--cta-fill) * var(--cta-fill) * 360deg),
			transparent calc(var(--cta-fill) * 360deg)
		);
	}
	.glow {
		filter: blur(13px);
	}
	.core {
		opacity: 0.45;
	}
	.face {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		padding: 11px 24px;
		border-radius: 999px;
		background: var(--dark);
		color: #fff;
		font-size: 16px;
		font-weight: 500;
		line-height: 24px;
		white-space: nowrap;
	}
	.cta-secondary {
		display: inline-flex;
		align-items: center;
		height: 48px;
		padding: 0 24px;
		border: 1px solid rgb(212, 212, 212);
		border-radius: 999px;
		color: var(--dark);
		font-size: 16px;
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
		transition: border-color 0.2s;
	}
	.cta-secondary:hover {
		border-color: rgb(163, 163, 163);
	}
	@keyframes cta-orbit {
		to {
			rotate: -360deg;
		}
	}
	@keyframes copy-in {
		from {
			--copy-in: 0;
		}
		to {
			--copy-in: 1;
		}
	}

	/* ---------- scroll cue ---------- */
	.scroll-cue {
		position: absolute;
		left: 50%;
		bottom: 16px;
		z-index: 3;
		padding: 0;
		border: 0;
		background: none;
		color: var(--ink);
		cursor: pointer;
		opacity: calc(var(--copy-in) * (1 - var(--exit)));
		transform: translate(-50%, calc((1 - var(--copy-in)) * 12px));
		animation: copy-in 0.7s var(--ease-out) 1.14s both;
	}
	.float-y {
		display: flex;
		flex-direction: column;
		align-items: center;
		animation: scroll-float 2.2s ease-in-out infinite;
	}
	.label {
		color: var(--ink-muted);
		font-size: 14px;
		font-weight: 500;
	}
	.scroll-cue svg {
		width: 20px;
		height: 28px;
		fill: none;
		stroke: var(--ink-muted);
		stroke-width: 1.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	@keyframes scroll-float {
		50% {
			transform: translateY(-8px);
		}
	}

	/* ---------- phones: no orbit, copy only ---------- */
	@media (width <= 600px) {
		.orbit {
			display: none;
		}
		.cta-stack {
			grid-auto-flow: row;
		}
		.cta-secondary {
			order: -1;
		}
		h1 {
			font-size: 40px;
			letter-spacing: -1.6px;
		}
		.copy {
			animation-delay: 0.2s;
		}
	}
</style>
