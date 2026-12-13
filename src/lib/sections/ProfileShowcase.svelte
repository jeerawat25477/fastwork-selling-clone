<script lang="ts">
	import { fullBleed } from '#lib/actions/panel.ts';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { showcasePhase, scrollForIndex, SETTLE_SCREENS, START_SCALE } from '#lib/actions/showcase.ts';
	import { showcase } from '#lib/data/profiles.ts';
	import ProfileCard from '#lib/components/ProfileCard.svelte';
	import Avatar from '#lib/components/Avatar.svelte';

	const N = showcase.length;
	let track: HTMLElement;
	let frame: HTMLElement;
	let active = $state(0);
	let inView = $state(false);
	let settle = $state(0); // 0 = big & centred, 1 = in its slot at the top-right
	let centerX = $state(0); // px to shift the scaled card so it sits in the middle of the screen
	let wide = $state(true); // the settle animation only runs on wide screens, like the original

	const railIn = $derived(!wide || settle > 0.97);
	const scale = $derived(wide ? 1 + (START_SCALE - 1) * (1 - settle) : 1);
	const shiftX = $derived(wide ? centerX * (1 - settle) : 0);

	function measure() {
		wide = window.matchMedia('(width > 860px)').matches;
		if (!frame) return;
		// Layout box (offset* ignore transforms). Scaling from the top-right corner pushes the card
		// left; shift it so its centre lands on the screen centre.
		const left = frame.offsetLeft + (frame.offsetParent as HTMLElement).getBoundingClientRect().left;
		const right = left + frame.offsetWidth;
		centerX = window.innerWidth / 2 - (right - (frame.offsetWidth * START_SCALE) / 2);
	}

	function update() {
		if (!track) return;
		const r = track.getBoundingClientRect();
		const phase = showcasePhase(r.top, r.height, window.innerHeight);
		settle = phase.settle;
		inView = r.top <= 1 && r.bottom >= window.innerHeight - 1;
		active = Math.min(N - 1, Math.floor(phase.pick * N));
		// Like the original, the URL follows the active profile while the showcase is on screen.
		const hash = `#profile-showcase-${showcase[active].slug}`;
		if (inView && location.hash !== hash) history.replaceState(history.state, '', hash);
	}

	function scrollToIndex(i: number, behavior: ScrollBehavior = 'smooth') {
		const top = track.getBoundingClientRect().top + window.scrollY;
		window.scrollTo({ top: top + scrollForIndex(i, N, track.offsetHeight, window.innerHeight), behavior });
	}

	function select(e: MouseEvent, i: number) {
		e.preventDefault();
		scrollToIndex(i);
	}

	// Deep links like #profile-showcase-video-editor: SvelteKit first scrolls to the panel element,
	// so jump to that profile's slice of the track only after its navigation has finished.
	afterNavigate(() => {
		const slug = location.hash.replace('#profile-showcase-', '');
		const i = showcase.findIndex((p) => p.slug === slug);
		if (i >= 0) requestAnimationFrame(() => scrollToIndex(i, 'instant'));
	});

	onMount(() => {
		let raf = 0;
		const onScroll = () => (raf ||= requestAnimationFrame(() => ((raf = 0), update())));
		const onResize = () => (measure(), update());
		measure();
		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onResize);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onResize);
		};
	});
</script>

<section id="profile-showcase" class="showcase" use:fullBleed={{ enter: false }} style:--n={N} style:--settle-screens={SETTLE_SCREENS} bind:this={track}>
	<div class="sticky">
		<div class="tabs" class:rail-in={railIn} role="tablist" aria-label="Freelancer types">
			{#each showcase as p, i (p.slug)}
				<a
					id="profile-showcase-{p.slug}-tab"
					href="#profile-showcase-{p.slug}"
					role="tab"
					aria-controls="profile-showcase-panel-{p.slug}"
					style:--tab-i={i}
					aria-selected={i === active}
					class:is-active={i === active}
					tabindex={railIn ? 0 : -1}
					onclick={(e) => select(e, i)}>{p.tab}</a
				>
			{/each}
		</div>

		<div class="stage">
		<div
			class="frame"
			bind:this={frame}
			style:transform="translate3d({shiftX.toFixed(2)}px, 0, 0) scale({scale.toFixed(4)})"
		>
			{#each showcase as p, i (p.slug)}
				<div
					id="profile-showcase-panel-{p.slug}"
					class="panel"
					class:is-active={i === active}
					role="tabpanel"
					aria-labelledby="profile-showcase-{p.slug}-tab"
					inert={i !== active}
				>
					<ProfileCard profile={p} />
				</div>
			{/each}
		</div>

		<!-- Sits under the card, at the very end of it, rather than over it. -->
		<aside class="feed" class:show={inView && railIn} aria-label="Community">
			<span class="faces">
				{#each ['Ann Lee', 'Bo Chen', 'Chai Ruang'] as n (n)}<Avatar name={n} size={28} ring={2} />{/each}
			</span>
			<span class="count">3,788 people showcasing their work</span>
			<button type="button">Get started</button>
		</aside>
		</div>
	</div>
</section>

<style>
	.showcase {
		position: relative;
		/* Settle part + one slice per profile + the sticky screen itself. */
		height: calc((var(--settle-screens) * 100 + var(--n) * 55 + 100) * 1svh);
		background: #fff;
		/* Above the pain scene, which pins underneath its last screen. */
		z-index: 3;
	}
	.sticky {
		position: sticky;
		top: 0;
		height: 100svh;
		display: flex;
		align-items: flex-start;
		gap: 32px;
		padding: 96px 56px 0;
		overflow: clip;
	}
	.tabs {
		flex: 0 0 264px;
		align-self: center;
		display: flex;
		flex-direction: column;
		gap: 8px;
		visibility: hidden;
		pointer-events: none;
	}
	.tabs.rail-in {
		visibility: visible;
		pointer-events: auto;
	}
	.tabs a {
		width: fit-content;
		min-height: 48px;
		color: var(--ink-muted);
		font-family: var(--font-family-display);
		font-size: 24px;
		font-weight: 400;
		line-height: 48px;
		text-decoration: none;
		white-space: nowrap;
		/* Hidden until the card has settled, then each tab slides in 70ms after the last. */
		opacity: 0;
		transform: translateX(-18px);
		transition:
			color 0.28s cubic-bezier(0.22, 1, 0.36, 1),
			font-size 0.28s cubic-bezier(0.22, 1, 0.36, 1),
			opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1),
			transform 0.52s cubic-bezier(0.22, 1, 0.36, 1);
	}
	.rail-in a {
		opacity: 1;
		transform: none;
		transition-delay: 0s, 0s, calc(var(--tab-i) * 70ms), calc(var(--tab-i) * 70ms);
	}
	.tabs a:hover {
		color: var(--ink);
	}
	.tabs a.is-active {
		color: var(--ink);
		font-size: 32px;
		font-weight: 500;
	}
	/* Light-grey shell with an 8px rim, scaled from its top-right corner while it settles. */
	/* Card column: the frame, then the community pill under it. */
	.stage {
		flex: 1 1 auto;
		min-width: 0;
		max-width: 1105px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
	}
	.frame {
		position: relative;
		align-self: stretch;
		height: clamp(540px, calc(100svh - 186px), 760px);
		padding: 8px;
		border-radius: 28px;
		background: rgb(245, 246, 247);
		transform-origin: 100% 0;
		will-change: transform;
		transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
	}
	.panel {
		position: absolute;
		inset: 8px;
		border-radius: 22px;
		overflow: hidden;
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.45s var(--ease-out),
			visibility 0s 0.45s;
	}
	.panel.is-active {
		opacity: 1;
		visibility: visible;
		transition: opacity 0.45s var(--ease-out);
		animation: profile-fade 0.6s var(--ease-out);
	}
	@keyframes profile-fade {
		from {
			translate: 0 16px;
			filter: blur(6px);
		}
	}

	.feed {
		position: relative;
		z-index: 2;
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 8px 8px 8px 12px;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.82);
		backdrop-filter: blur(16px);
		box-shadow:
			0 0 0 1px rgba(0, 0, 0, 0.05),
			0 10px 30px rgba(0, 0, 0, 0.1);
		font-size: 14px;
		translate: 0 24px;
		opacity: 0;
		transition:
			translate 0.6s var(--ease-out),
			opacity 0.4s;
	}
	.feed.show {
		translate: 0 0;
		opacity: 1;
	}
	/* Wide layout: centre the pill on the page, not on the card column (which
	   sits right of the tab rail). Placed just under the frame:
	   sticky padding-top + frame height + gap. */
	@media (width > 860px) {
		.feed {
			position: absolute;
			left: 50%;
			top: calc(96px + clamp(540px, calc(100svh - 186px), 760px) + 16px);
			translate: -50% 24px;
		}
		.feed.show {
			translate: -50% 0;
		}
	}
	.faces {
		display: flex;
	}
	.faces :global(.avatar + .avatar) {
		margin-left: -8px;
	}
	.count {
		white-space: nowrap;
	}
	.feed button {
		height: 36px;
		padding: 0 16px;
		border: 0;
		border-radius: 999px;
		background: var(--dark);
		color: #fff;
		font-size: 14px;
		font-weight: 500;
		white-space: nowrap;
		cursor: pointer;
	}

	/* Narrow screens: no settle animation; tabs become a row of pills. */
	@media (width <= 860px) {
		.sticky {
			flex-direction: column;
			align-items: stretch;
			gap: 16px;
			/* The community pill now sits in the card column, so no extra room below. */
			padding: 84px 16px 16px;
		}
		.tabs {
			flex: 0 0 auto;
			align-self: stretch;
			flex-direction: row;
			overflow-x: auto;
			scrollbar-width: none;
		}
		.tabs a,
		.tabs a.is-active {
			min-height: 36px;
			padding: 0 16px;
			border-radius: 999px;
			background: rgb(239, 242, 247);
			font-size: 14px;
			font-weight: 500;
			line-height: 36px;
		}
		.tabs a.is-active {
			background: var(--dark);
			color: #fff;
		}
		.stage {
			flex: 1 1 auto;
			min-height: 0;
			max-width: none;
			gap: 12px;
		}
		.frame {
			flex: 1 1 auto;
			height: auto;
			transform: none !important;
		}
		.count {
			font-size: 12px;
		}
		.feed {
			max-width: 100%;
			gap: 8px;
		}
	}
	@media (width <= 420px) {
		/* Too narrow for faces + count + button on one line. */
		.feed .faces {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.frame {
			transform: none !important;
		}
	}
</style>
