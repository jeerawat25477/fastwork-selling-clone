<script lang="ts">
	import type { ShowcaseProfile } from '#lib/data/profiles.ts';
	import { img } from '#lib/data/profiles.ts';
	import Avatar from './Avatar.svelte';

	let { profile }: { profile: ShowcaseProfile } = $props();
	const tabs = ['Portfolio', 'Services', 'Reviews', 'About'];
</script>

<div class="profile">
	<div class="cover">
		{#if profile.cover.kind === 'photo'}
			<img src={img(profile.cover.seed, 1200, 500)} alt="" />
		{:else}
			<!-- Typographic cover: the word repeats and fades, like a poster. -->
			<div class="type-cover" style:--from={profile.cover.from} style:--to={profile.cover.to}>
				{#each [0.18, 0.32, 0.5, 1] as o, i (i)}
					<div class="type-row" style:opacity={o}>
						{#each profile.cover.words as w (w)}<span>{w}</span>{/each}
					</div>
				{/each}
			</div>
		{/if}
	</div>

	<div class="head">
		<Avatar name={profile.name} size={72} ring={4} />
		<h3>{profile.name}</h3>
		<div class="meta">{profile.handle} <span>•</span> {profile.followers}</div>
		<p class="bio">{profile.bio}</p>
		<div class="loc">
			<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14s5-4.4 5-8A5 5 0 0 0 3 6c0 3.6 5 8 5 8Z" /><circle cx="8" cy="6" r="1.6" /></svg>
			{profile.location}
		</div>
	</div>

	<dl class="stats">
		<div><dt>Earned</dt><dd>{profile.stats.earned}</dd></div>
		<div><dt>Orders</dt><dd>{profile.stats.orders}</dd></div>
		<div><dt>Rehires</dt><dd>{profile.stats.rehires}</dd></div>
		<div><dt>Ratings</dt><dd>{profile.stats.rating}</dd></div>
	</dl>

	<nav class="tabs" aria-label="Profile sections">
		{#each tabs as t, i (t)}<span class:active={i === 0}>{t}</span>{/each}
	</nav>

	<div class="grid">
		{#each profile.work as seed (seed)}
			<img src={img(seed, 500, 380)} alt="" loading="lazy" />
		{/each}
	</div>
</div>

<style>
	.profile {
		height: 100%;
		background: #fff;
		color: var(--ink-strong);
		overflow: hidden;
	}
	.cover {
		height: 34%;
		min-height: 160px;
		background: #ddd;
		overflow: hidden;
	}
	.cover img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.type-cover {
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		background: linear-gradient(180deg, var(--from), var(--to));
		overflow: hidden;
	}
	.type-row {
		display: flex;
		gap: 0.25em;
		margin-top: -0.18em;
		color: color-mix(in srgb, var(--from) 40%, #fff);
		font-family: var(--font-family-display);
		font-size: clamp(28px, 4.4vw, 64px);
		font-weight: 900;
		letter-spacing: -0.04em;
		line-height: 1;
		white-space: nowrap;
		mix-blend-mode: screen;
	}
	.type-row:last-child {
		color: #fff;
	}
	.head {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 0 28px;
		margin-top: -36px;
	}
	h3 {
		margin: 8px 0 0;
		font-size: 22px;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.meta,
	.loc {
		color: var(--ink-muted);
		font-size: 13px;
	}
	.meta span {
		margin: 0 4px;
	}
	.bio {
		margin: 6px 0 0;
		max-width: 60ch;
		font-size: 15px;
		line-height: 1.45;
	}
	.loc {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.loc svg {
		width: 14px;
		height: 14px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.3;
	}
	.stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		margin: 18px 28px 0;
		padding: 14px 0;
		border: 1px solid var(--line);
		border-radius: 14px;
	}
	.stats div {
		display: flex;
		flex-direction: column-reverse;
		align-items: center;
		gap: 2px;
	}
	.stats dd {
		margin: 0;
		font-size: 17px;
		font-weight: 600;
	}
	.stats dt {
		color: var(--ink-muted);
		font-size: 12px;
	}
	.tabs {
		display: flex;
		gap: 24px;
		margin: 18px 28px 0;
		border-bottom: 1px solid var(--line);
		font-size: 14px;
		color: var(--ink-muted);
	}
	.tabs span {
		padding: 10px 0;
	}
	.tabs .active {
		color: var(--ink-strong);
		font-weight: 600;
		box-shadow: inset 0 -2px 0 var(--ink-strong);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 12px;
		padding: 16px 28px;
	}
	.grid img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		border-radius: 12px;
		background: #eee;
	}
</style>
