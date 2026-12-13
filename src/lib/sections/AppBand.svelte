<script lang="ts">
	import { reveal } from '#lib/actions/scroll.ts';
	import { BRAND_DOMAIN } from '#lib/brand.ts';
	import Logo from '#lib/components/Logo.svelte';

	// Decorative pseudo-QR: a deterministic 21x21 pattern with the three finder squares.
	const N = 21;
	const finder = (x: number, y: number) => {
		for (const [fx, fy] of [[0, 0], [N - 7, 0], [0, N - 7]]) {
			const dx = x - fx, dy = y - fy;
			if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) {
				return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
			}
		}
		return null;
	};
	const cells: [number, number][] = [];
	for (let y = 0; y < N; y++)
		for (let x = 0; x < N; x++) {
			const f = finder(x, y);
			if (f ?? ((x * 7 + y * 13 + x * y) % 5 < 2)) cells.push([x, y]);
		}
</script>

<section class="app-band" use:reveal>
	<h2 id="app-band-heading">
		<span>Possibilities in your pocket</span>
		<strong
			>Get the <span class="underlined"
				>{BRAND_DOMAIN} app<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"
					><path d="M3 13 C 60 5, 150 3, 220 8 S 285 15, 297 7" pathLength="1" /></svg
				></span
			></strong
		>
	</h2>

	<div class="cards">
		<div class="app-card">
			<div class="app-head">
				<span class="icon"><Logo size={40} wordmark={false} /></span>
				<div><b>{BRAND_DOMAIN}</b><small>Portfolio &amp; Jobs</small></div>
			</div>
			<dl>
				<div><dt>Price</dt><dd>Free</dd></div>
				<div><dt>Available on</dt><dd>iOS &amp; Android</dd></div>
				<div><dt>Category</dt><dd>Business</dd></div>
			</dl>
		</div>

		<div class="qr-card">
			<svg viewBox="-1 -1 {N + 2} {N + 2}" aria-label="QR code (placeholder)" role="img">
				{#each cells as [x, y] (x * N + y)}<rect {x} {y} width="1" height="1" />{/each}
			</svg>
			<small>Scan to download</small>
			<div class="stores">
				<a href="#app-band-heading" class="store"><span>Download on</span><b>iOS</b></a>
				<a href="#app-band-heading" class="store"><span>Get it on</span><b>Android</b></a>
			</div>
		</div>
	</div>
</section>


<style>
	.app-band {
		/* Blurs away while the nav grows into the closing panel. */
		--fade: clamp(0, calc(1 - var(--morph, 0) / 0.5), 1);
		min-height: 100svh;
		padding: 20svh 24px 16svh;
		opacity: var(--fade);
		filter: blur(calc((1 - var(--fade)) * 12px));
		background: #f5f5f7;
		text-align: center;
	}
	h2 {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin: 0 0 56px;
		font-family: var(--font-family-display);
		font-weight: 500;
		letter-spacing: -0.025em;
	}
	h2 > span {
		color: var(--ink-muted);
		font-size: clamp(20px, 2vw, 28px);
	}
	h2 strong {
		color: var(--ink-strong);
		font-size: clamp(32px, 4vw, 56px);
		font-weight: 600;
	}
	.cards {
		display: flex;
		justify-content: center;
		align-items: stretch;
		gap: 16px;
		flex-wrap: wrap;
		opacity: 0;
		translate: 0 40px;
		transition:
			opacity 0.9s var(--ease-out),
			translate 0.9s var(--ease-out);
	}
	.app-band:global(.is-visible) > .cards {
		opacity: 1;
		translate: 0 0;
	}
	.app-card,
	.qr-card {
		padding: 28px;
		border-radius: 28px;
		background: #fff;
		box-shadow: 0 20px 50px rgba(0, 0, 0, 0.06);
		text-align: left;
	}
	.app-card {
		width: min(520px, 100%);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 28px;
	}
	.app-head {
		display: flex;
		align-items: center;
		gap: 16px;
		font-size: 22px;
	}
	.app-head small {
		display: block;
		color: var(--ink-muted);
		font-size: 14px;
	}
	.icon {
		display: grid;
		place-items: center;
		width: 72px;
		height: 72px;
		border-radius: 18px;
		color: #fff;
		background: linear-gradient(145deg, #2b313b, #0b0f15);
		box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
	}
	:global(.is-visible) .icon {
		animation: jiggle 0.9s ease-in-out 0.9s 2;
	}
	@keyframes jiggle {
		25% {
			rotate: -6deg;
		}
		75% {
			rotate: 6deg;
		}
	}
	dl {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		margin: 0;
		padding-top: 18px;
		border-top: 1px solid var(--line);
	}
	dt {
		color: var(--ink-muted);
		font-size: 12px;
	}
	dd {
		margin: 2px 0 0;
		font-size: 14px;
		font-weight: 600;
	}
	.qr-card {
		width: 240px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
	}
	.qr-card svg {
		width: 150px;
		fill: var(--ink-strong);
	}
	.qr-card small {
		color: var(--ink-muted);
	}
	.stores {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 100%;
	}
	.store {
		display: flex;
		flex-direction: column;
		padding: 6px 14px;
		border-radius: 10px;
		background: #000;
		color: #fff;
		text-decoration: none;
		line-height: 1.1;
	}
	.store span {
		font-size: 10px;
	}
	.store b {
		font-size: 16px;
	}
	.underlined {
		position: relative;
		white-space: nowrap;
	}
	.underlined svg {
		position: absolute;
		left: 0;
		bottom: -12px;
		width: 100%;
		height: 14px;
		overflow: visible;
	}
	.underlined path {
		fill: none;
		stroke: currentColor;
		stroke-width: 3.5;
		stroke-linecap: round;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
	}
	.app-band:global(.is-visible) .underlined path {
		animation: draw 0.9s cubic-bezier(0.65, 0, 0.35, 1) 0.3s forwards;
	}
	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}
</style>
