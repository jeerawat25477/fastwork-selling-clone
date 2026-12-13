<script lang="ts">
	import { reveal } from '#lib/actions/scroll.ts';
	import Avatar from '#lib/components/Avatar.svelte';

	const crowd = ['Ann Lee', 'Bo Chen', 'Chai Ruang', 'Dao Mai'];
</script>

<!-- "People still need people". Only the headline lives here: the big card right below it is the
     profile showcase itself (scaled up and centred), which then sticks and shrinks to the right. -->
<section id="people" class="future" use:reveal={0.4}>
	<h2 id="future-heading">
		People still need pe<span class="crowd" aria-hidden="true"
			>{#each crowd as name, i (name)}<span class="pop" style:--i={i}
					><Avatar {name} size={40} ring={2} /></span
				>{/each}</span
		>ple
	</h2>
	<p>
		Clients don’t just buy outputs. They buy expertise, experience, taste, and trust.<br />
		That’s why your portfolio matters more than ever.
	</p>
</section>

<style>
	.future {
		position: relative;
		z-index: 1;
		padding: 22svh 24px 48px;
		background: #fff;
		text-align: center;
	}
	h2 {
		margin: 0 0 16px;
		color: var(--ink);
		font-family: var(--font-family-display);
		font-size: clamp(32px, 3.6vw, 52px);
		font-weight: 500;
		letter-spacing: -0.025em;
		line-height: 1.15;
	}
	/* Avatars squeeze into the word "pe…ple", growing from zero width one after another. */
	.crowd {
		display: inline-flex;
		vertical-align: -0.12em;
		padding: 0 0.08em;
	}
	.pop {
		display: inline-flex;
		width: 0;
		scale: 0;
		transition:
			width 0.5s cubic-bezier(0.34, 1.3, 0.64, 1),
			scale 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
		transition-delay: calc(0.3s + var(--i) * 0.09s);
	}
	.future:global(.is-visible) .pop {
		width: 30px;
		scale: 1;
	}
	p {
		margin: 0;
		color: var(--ink);
		font-size: 16px;
		line-height: 24px;
		opacity: 0;
		translate: 0 12px;
		transition:
			opacity 0.7s var(--ease-out) 0.2s,
			translate 0.7s var(--ease-out) 0.2s;
	}
	.future:global(.is-visible) p {
		opacity: 1;
		translate: 0 0;
	}
	@media (width <= 600px) {
		.future {
			padding-top: 16svh;
		}
		.future:global(.is-visible) .pop {
			width: 22px;
		}
	}
</style>
