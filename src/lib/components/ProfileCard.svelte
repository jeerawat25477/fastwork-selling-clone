<script lang="ts">
	import type { ShowcaseProfile } from '#lib/data/profiles.ts';
	import { img } from '#lib/data/profiles.ts';
	import { profileDetails } from '#lib/data/details.ts';
	import Avatar from './Avatar.svelte';

	let { profile }: { profile: ShowcaseProfile } = $props();
	const tabs = ['Portfolio', 'Services', 'Reviews', 'About'] as const;
	let tab = $state<(typeof tabs)[number]>('Portfolio');
	const d = $derived(profileDetails(profile.slug, parseFloat(profile.stats.rating.replace('★', '')), profile.work));
	const id = (t: string) => `${profile.slug}-${t.toLowerCase()}`;

	/** Left/Right arrows move between the tabs, as in a WAI-ARIA tab list. */
	function onTabKey(e: KeyboardEvent, i: number) {
		const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
		if (!step) return;
		e.preventDefault();
		tab = tabs[(i + step + tabs.length) % tabs.length];
		document.getElementById(`${id(tab)}-tab`)?.focus();
	}
</script>

<div class="profile">
<div class="layout">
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

	<div class="tabs" role="tablist" aria-label="Profile sections">
		{#each tabs as t, i (t)}
			<button
				type="button"
				role="tab"
				id="{id(t)}-tab"
				aria-selected={tab === t}
				aria-controls="{id(t)}-body"
				tabindex={tab === t ? 0 : -1}
				class:active={tab === t}
				onclick={() => (tab = t)}
				onkeydown={(e) => onTabKey(e, i)}>{t}</button
			>
		{/each}
	</div>

	{#key tab}
		<div class="body" role="tabpanel" id="{id(tab)}-body" aria-labelledby="{id(tab)}-tab">
			{#if tab === 'Portfolio'}
				<div class="grid">
					{#each profile.work as seed (seed)}
						<img src={img(seed, 500, 380)} alt="" loading="lazy" />
					{/each}
				</div>
			{:else if tab === 'Services'}
				<div class="services">
					{#each d.services as s (s.title)}
						<article class="service">
							<img src={img(s.seed, 400, 300)} alt="" loading="lazy" />
							<h4>{s.title}</h4>
							<p class="price">
								<b>{s.price}</b>{#if s.unit}<span> / {s.unit}</span>{/if}
								<span class="dim">· Sold {s.sold}</span>
							</p>
							<p class="dim">★ {s.rating.toFixed(1)} ({s.reviews})</p>
						</article>
					{/each}
				</div>
			{:else if tab === 'Reviews'}
				<div class="reviews">
					<div class="score">
						<p class="big">{d.rating.score.toFixed(1)}<span>/5</span></p>
						<p>{d.rating.label}</p>
						<p class="stars" aria-hidden="true">★★★★★</p>
					</div>
					<dl class="parts">
						{#each d.rating.parts as [label, v] (label)}
							<div><dt>{label}</dt><dd>{v.toFixed(1)}</dd></div>
						{/each}
					</dl>
					<ul class="quotes">
						{#each d.reviews as r (r.text)}
							<li>
								<p class="stars" aria-label="{r.stars} stars">{'★'.repeat(r.stars)}</p>
								<blockquote>“{r.text}”</blockquote>
								<p class="dim"><Avatar name={r.who} size={20} /> {r.who} · {r.service}</p>
							</li>
						{/each}
					</ul>
				</div>
			{:else}
				<div class="about">
					<h4>Work experience</h4>
					{#each d.roles as r (r.title)}
						<div class="role">
							<Avatar name={r.org} size={36} />
							<div>
								<p>
									<b>{r.title} · {r.org}</b>
									{#if r.current}<span class="chip">Current</span>{/if}
								</p>
								<p class="dim">{r.period}</p>
								<p class="dim">{r.note}</p>
							</div>
						</div>
					{/each}
					<h4>Education</h4>
					<div class="role">
						<Avatar name={d.education.school} size={36} />
						<p><b>{d.education.school}</b> · {d.education.course}</p>
					</div>
					<h4>Skills</h4>
					<ul class="skills">
						{#each d.skills as k (k)}<li>{k}</li>{/each}
					</ul>
				</div>
			{/if}
		</div>
	{/key}
</div>
</div>

<style>
	.profile {
		height: 100%;
		background: #fff;
		color: var(--ink-strong);
		overflow: hidden;
		container-type: inline-size;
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
	.tabs button {
		padding: 10px 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
		transition: color 0.2s;
	}
	.tabs button:hover {
		color: var(--ink-strong);
	}
	.tabs button:focus-visible {
		outline: 2px solid var(--ink-strong);
		outline-offset: 2px;
		border-radius: 4px;
	}
	.tabs .active {
		color: var(--ink-strong);
		font-weight: 600;
		box-shadow: inset 0 -2px 0 var(--ink-strong);
	}
	.body {
		padding: 16px 28px;
		animation: tab-in 0.35s var(--ease-out);
	}
	@keyframes tab-in {
		from {
			opacity: 0;
			translate: 0 8px;
		}
	}
	.dim {
		color: var(--ink-muted);
		font-size: 12px;
	}
	h4 {
		margin: 0;
		font-size: 15px;
		font-weight: 600;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 12px;
	}
	.services {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(180px, 100%), 1fr));
		gap: 16px;
	}
	.service img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		border-radius: 12px;
		background: #eee;
	}
	.service h4 {
		margin-top: 8px;
		font-size: 14px;
		font-weight: 500;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.service p {
		margin: 4px 0 0;
	}
	.price {
		font-size: 13px;
	}
	.reviews {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 16px 32px;
	}
	.score p {
		margin: 0;
		font-size: 13px;
	}
	.score .big {
		font-size: 40px;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.1;
	}
	.big span {
		color: var(--ink-muted);
		font-size: 14px;
	}
	.stars {
		color: #f5b301;
		letter-spacing: 2px;
	}
	.parts {
		margin: 0;
		display: grid;
		gap: 8px;
		align-content: start;
	}
	.parts div {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		font-size: 13px;
	}
	.parts dt {
		color: var(--ink-muted);
	}
	.parts dd {
		margin: 0;
		font-weight: 600;
	}
	.quotes {
		grid-column: 1 / -1;
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 12px;
	}
	.quotes li {
		padding: 14px;
		border-radius: 14px;
		background: rgb(245, 246, 247);
	}
	.quotes p,
	.quotes blockquote {
		margin: 0;
	}
	.quotes blockquote {
		margin: 6px 0 8px;
		font-size: 14px;
		line-height: 1.45;
	}
	.quotes .dim {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.about {
		display: grid;
		gap: 12px;
	}
	.about h4:not(:first-child) {
		margin-top: 8px;
	}
	.role {
		display: flex;
		gap: 12px;
		align-items: flex-start;
	}
	.role p {
		margin: 0 0 2px;
		font-size: 14px;
	}
	.chip {
		margin-left: 6px;
		padding: 2px 8px;
		border-radius: 999px;
		background: rgb(234, 246, 236);
		color: rgb(22, 128, 61);
		font-size: 11px;
		font-weight: 500;
	}
	.skills {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.skills li {
		padding: 6px 12px;
		border: 1px solid var(--line);
		border-radius: 999px;
		font-size: 13px;
	}
	.grid img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		border-radius: 12px;
		background: #eee;
	}

	/* Wide card (as on the original): name and stats on the left, the cover as
	   a banner on the right, so the tab content gets most of the height. */
	@container (width > 720px) {
		.layout > :global(*) {
			min-width: 0;
		}
		.layout {
			height: 100%;
			display: grid;
			grid-template-columns: 1fr 46%;
			grid-template-areas:
				'head cover'
				'stats cover'
				'tabs tabs'
				'body body';
			grid-template-rows: auto auto auto 1fr;
			column-gap: 24px;
			padding-top: 24px;
		}
		.cover {
			grid-area: cover;
			align-self: start;
			height: auto;
			min-height: 0;
			aspect-ratio: 16 / 8;
			margin-right: 24px;
			border-radius: 16px;
		}
		.type-row {
			font-size: 3.2cqw;
		}
		.grid {
			grid-template-columns: repeat(4, 1fr);
		}
		.head {
			grid-area: head;
			margin-top: 0;
		}
		.stats {
			grid-area: stats;
			margin-right: 0;
			align-self: end;
		}
		.tabs {
			grid-area: tabs;
		}
		.body {
			grid-area: body;
		}
	}

	/* Narrow card (phones): a short cover and a tighter header, so the tab
	   content below still gets room inside the fixed-height frame. */
	@container (width <= 520px) {
		.cover {
			height: 96px;
			min-height: 0;
		}
		.type-row {
			font-size: 26px;
		}
		.head {
			gap: 2px;
			padding: 0 16px;
			margin-top: -28px;
		}
		/* Beats the avatar's inline --size (an !important declaration wins). */
		.head :global(.avatar) {
			--size: 52px !important;
		}
		h3 {
			margin-top: 4px;
			font-size: 18px;
		}
		.bio {
			margin-top: 2px;
			font-size: 13px;
			display: -webkit-box;
			-webkit-line-clamp: 2;
			line-clamp: 2;
			-webkit-box-orient: vertical;
			overflow: hidden;
		}
		.loc {
			display: none;
		}
		.stats {
			margin: 10px 16px 0;
			padding: 8px 0;
		}
		.stats dd {
			font-size: 15px;
		}
		.tabs {
			gap: 18px;
			margin: 8px 16px 0;
		}
		.body {
			padding: 12px 16px;
		}
		.services {
			/* minmax(0, …): nowrap titles must not widen the columns. */
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 10px;
		}
		.reviews {
			grid-template-columns: 1fr;
			gap: 10px;
		}
		.score {
			display: flex;
			align-items: baseline;
			gap: 8px;
		}
		.score .big {
			font-size: 28px;
		}
	}
</style>
