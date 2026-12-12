<script lang="ts">
	import { tints } from '#lib/data/profiles.ts';

	let { name, size = 40, ring = 0 }: { name: string; size?: number; ring?: number } = $props();

	const initials = $derived(
		name
			.split(/\s+/)
			.map((w) => w[0])
			.join('')
			.slice(0, 2)
			.toUpperCase()
	);
	const tint = $derived(tints[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % tints.length]);
</script>

<span class="avatar" style:--size="{size}px" style:--ring="{ring}px" style:--tint={tint} aria-hidden="true">
	{initials}
</span>

<style>
	.avatar {
		display: inline-grid;
		place-items: center;
		flex-shrink: 0;
		width: var(--size);
		height: var(--size);
		border-radius: 50%;
		border: var(--ring) solid #fff;
		background: linear-gradient(160deg, color-mix(in srgb, var(--tint) 70%, #fff), var(--tint));
		color: #fff;
		font-family: var(--font-family-display);
		font-size: calc(var(--size) * 0.38);
		font-weight: 600;
		letter-spacing: -0.02em;
	}
</style>
