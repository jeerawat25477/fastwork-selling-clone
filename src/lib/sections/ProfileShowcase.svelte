<script lang="ts">
	import { onMount } from 'svelte';
	import { scrollProgress } from '#lib/actions/scroll.ts';
	import { showcase } from '#lib/data/profiles.ts';
	import ProfileCard from '#lib/components/ProfileCard.svelte';
	import Avatar from '#lib/components/Avatar.svelte';

	const N = showcase.length;
	let track: HTMLElement;
	let active = $state(0);
	let inView = $state(false);

	const indexFor = (p: number) => Math.min(N - 1, Math.floor(p * N));

	function onProgress(p: number) {
		if (!track) return;
		const r = track.getBoundingClientRect();
		inView = r.top <= 1 && r.bottom >= window.innerHeight - 1;
		const next = indexFor(p);
		if (next !== active) {
			active = next;
			// Like the original, the URL follows the active profile.
			if (inView) history.replaceState(history.state, '', `#profile-showcase-${showcase[next].slug}`);
		}
	}

	/** Scroll so profile i sits in the middle of its slice of the track. */
	function scrollToIndex(i: number, behavior: ScrollBehavior = 'smooth') {
		const top = track.getBoundingClientRect().top + window.scrollY;
		const range = track.offsetHeight - window.innerHeight;
		window.scrollTo({ top: top + ((i + 0.5) / N) * range, behavior });
	}

	function select(e: MouseEvent, i: number) {
		e.preventDefault();
		scrollToIndex(i);
	}

	onMount(() => {
		const slug = location.hash.replace('#profile-showcase-', '');
		const i = showcase.findIndex((p) => p.slug === slug);
		if (i >= 0) requestAnimationFrame(() => scrollToIndex(i, 'instant'));
	});
</script>

<section
	id="profile-showcase"
	class="showcase"
	style:--n={N}
	bind:this={track}
	use:scrollProgress={{ onProgress }}
>
	<div class="sticky">
		<div class="tabs" role="tablist" aria-label="Freelancer types">
			{#each showcase as p, i (p.slug)}
				<a
					id="profile-showcase-{p.slug}-tab"
					href="#profile-showcase-{p.slug}"
					role="tab"
					aria-selected={i === active}
					class:is-active={i === active}
					onclick={(e) => select(e, i)}>{p.tab}</a
				>
			{/each}
		</div>

		<div class="frame">
			{#each showcase as p, i (p.slug)}
				<div
					id="profile-showcase-{p.slug}"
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

		<aside class="feed" class:show={inView} aria-label="Community">
			<span class="faces">
				{#each ['Ann Lee', 'Bo Chen', 'Chai Ruang'] as n (n)}<Avatar name={n} size={28} ring={2} />{/each}
			</span>
			<span class="count">3,788 people showcasing their work</span>
			<button type="button">Get started</button>
		</aside>
	</div>
</section>

<style>
	.showcase {
		--p: 0;
		position: relative;
		/* One screen per profile plus the sticky screen itself. */
		height: calc((var(--n) * 55 + 100) * 1svh);
		background: #fff;
	}
	.sticky {
		position: sticky;
		top: 0;
		height: 100svh;
		display: grid;
		grid-template-columns: minmax(220px, 30%) 1fr;
		align-items: center;
		gap: 4vw;
		padding: 80px 0 0 6vw;
		overflow: clip;
	}
	.tabs {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.tabs a {
		width: fit-content;
		color: rgb(110, 115, 122);
		font-family: var(--font-family-display);
		font-size: clamp(17px, 1.6vw, 22px);
		font-weight: 400;
		text-decoration: none;
		transform-origin: left center;
		transition:
			color 0.35s,
			scale 0.45s var(--ease-out),
			font-weight 0.35s;
	}
	.tabs a:hover {
		color: var(--ink);
	}
	.tabs a.is-active {
		color: var(--ink-strong);
		font-weight: 500;
		scale: 1.3;
	}
	.frame {
		position: relative;
		height: min(78svh, 820px);
		margin-right: -12vw; /* the card bleeds off the right edge, like the original */
		border-radius: 28px 0 0 28px;
		border: 1px solid var(--line);
		box-shadow: 0 30px 80px rgba(0, 0, 0, 0.08);
		overflow: hidden;
		background: #fff;
	}
	.panel {
		position: absolute;
		inset: 0;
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
		position: absolute;
		left: 50%;
		bottom: 24px;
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
		translate: -50% 140%;
		opacity: 0;
		transition:
			translate 0.6s var(--ease-out),
			opacity 0.4s;
	}
	.feed.show {
		translate: -50% 0;
		opacity: 1;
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
		cursor: pointer;
	}

	@media (width <= 760px) {
		.sticky {
			grid-template-columns: 1fr;
			grid-template-rows: auto 1fr;
			align-items: start;
			gap: 16px;
			padding: 84px 16px 90px;
		}
		.tabs {
			flex-direction: row;
			gap: 16px;
			overflow-x: auto;
			scrollbar-width: none;
		}
		.tabs a {
			white-space: nowrap;
			font-size: 15px;
		}
		.tabs a.is-active {
			scale: 1;
		}
		.frame {
			height: 100%;
			margin-right: 0;
			border-radius: 20px;
		}
		.count {
			font-size: 12px;
		}
	}
</style>
