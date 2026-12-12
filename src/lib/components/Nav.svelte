<script lang="ts">
	import Logo from './Logo.svelte';

	let { dark = false }: { dark?: boolean } = $props();
</script>

<header class="nav" class:dark aria-label="Primary">
	<a class="home" href="/selling" aria-label="Home"><Logo size={20} /></a>
	<button class="lang" type="button" aria-label="Language: English">
		<svg viewBox="0 0 20 20" aria-hidden="true">
			<circle cx="10" cy="10" r="7.5" />
			<path d="M2.5 10h15M10 2.5c2.2 2.3 2.2 12.7 0 15M10 2.5c-2.2 2.3-2.2 12.7 0 15" />
		</svg>
		EN
	</button>
</header>

<style>
	.nav {
		position: fixed;
		z-index: 50;
		top: 12px;
		left: 50%;
		translate: -50% 0;
		width: min(1200px, calc(100vw - 24px));
		height: 52px;
		padding: 0 8px 0 20px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-radius: 999px;
		color: var(--ink-strong);
		background: rgba(255, 255, 255, 0.72);
		backdrop-filter: saturate(180%) blur(20px);
		-webkit-backdrop-filter: saturate(180%) blur(20px);
		box-shadow:
			0 0 0 1px rgba(0, 0, 0, 0.04),
			0 8px 24px rgba(0, 0, 0, 0.04);
		transition:
			background-color 0.4s,
			color 0.4s,
			box-shadow 0.4s;
	}
	.nav.dark {
		color: #fff;
		background: rgba(40, 46, 56, 0.62);
		box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06);
	}
	.home {
		color: inherit;
		text-decoration: none;
	}
	.lang {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 36px;
		padding: 0 14px;
		border: 1px solid currentColor;
		border-color: color-mix(in srgb, currentColor 18%, transparent);
		border-radius: 999px;
		background: none;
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
</style>
