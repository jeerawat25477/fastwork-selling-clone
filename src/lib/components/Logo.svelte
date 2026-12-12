<script lang="ts">
	import { BRAND } from '#lib/brand.ts';

	let { size = 20, wordmark = true }: { size?: number; wordmark?: boolean } = $props();
</script>

<!-- Apple-style mark: one continuous ring plus a "spark", drawn like an SF Symbol. -->
<span class="logo" style:--s="{size}px">
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="11" cy="13" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2" />
		<circle cx="17.6" cy="6.4" r="2.6" fill="currentColor" />
	</svg>
	{#if wordmark}<span class="word">{BRAND}</span>{/if}
</span>

<style>
	.logo {
		display: inline-flex;
		align-items: center;
		gap: calc(var(--s) * 0.3);
		color: inherit;
	}
	svg {
		width: var(--s);
		height: var(--s);
	}
	.word {
		font-family: var(--font-family-display);
		font-size: calc(var(--s) * 0.9);
		font-weight: 600;
		letter-spacing: -0.02em;
	}
</style>
