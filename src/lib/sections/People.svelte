<script lang="ts">
	import { scrollProgress } from '#lib/actions/scroll.ts';
	import { showcase, img } from '#lib/data/profiles.ts';
	import Avatar from '#lib/components/Avatar.svelte';

	const crowd = ['Ann Lee', 'Bo Chen', 'Chai Ruang', 'Dao Mai', 'Eko Putra', 'Fah Sai', 'Gun Wit'];
	const preview = showcase[showcase.length - 1];
</script>

<!-- "People still need people": headline, a crowd of avatars, then a profile preview rises and grows
     until it fills the screen and hands over to the profile showcase. -->
<section id="people" class="future" use:scrollProgress>
	<div class="sticky">
		<header class="head">
			<div class="crowd" aria-hidden="true">
				{#each crowd as name, i (name)}
					<span class="pop" style:--i={i}><Avatar {name} size={44} ring={3} /></span>
				{/each}
			</div>
			<h2 id="future-heading">People still need people</h2>
			<p>
				Clients don’t just buy outputs. They buy expertise, experience, taste, and trust.<br />
				That’s why your portfolio matters more than ever.
			</p>
		</header>

		<div class="preview" aria-hidden="true">
			<div class="preview-cover">
				<img src={img('code', 1400, 800)} alt="" />
				<div class="preview-type">
					<small>{preview.name}</small>
					<strong>Web Developer <em>+</em></strong>
					<span>{preview.bio}</span>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.future {
		--p: 0;
		position: relative;
		height: 260vh;
		background: #fff;
	}
	.sticky {
		position: sticky;
		top: 0;
		height: 100svh;
		overflow: clip;
	}
	.head {
		position: absolute;
		inset: 18vh 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
		padding: 0 24px;
		text-align: center;
		/* Headline lifts and fades as the preview takes over. */
		opacity: calc(1 - max(0, var(--p) - 0.45) * 3);
		translate: 0 calc(var(--p) * -60px);
	}
	h2 {
		margin: 0;
		color: var(--ink);
		font-family: var(--font-family-display);
		font-size: clamp(32px, 3.6vw, 52px);
		font-weight: 500;
		letter-spacing: -0.025em;
		line-height: 1.15;
	}
	.head p {
		margin: 0;
		color: var(--ink);
		font-size: 16px;
		line-height: 24px;
	}
	.crowd {
		display: flex;
		margin-bottom: 8px;
	}
	.pop {
		margin-left: -10px;
		/* Each avatar pops in as the scroll reaches it. */
		scale: clamp(0, calc((var(--p) * 14 - var(--i) * 0.5)), 1);
		transition: scale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	.preview {
		position: absolute;
		left: 50%;
		top: 50%;
		width: min(1200px, 94vw);
		aspect-ratio: 16 / 9;
		max-height: 86svh;
		/* Rises from below the fold, then grows to fill the frame. */
		translate: -50% calc(-50% + (1 - min(1, var(--p) * 1.6)) * 70vh);
		scale: calc(0.62 + min(1, max(0, var(--p) - 0.3) * 1.6) * 0.38);
		border-radius: calc(28px - min(1, var(--p)) * 8px);
		overflow: hidden;
		background: #0d0b1a;
		box-shadow: 0 30px 80px rgba(16, 12, 40, 0.25);
	}
	.preview-cover {
		position: relative;
		height: 100%;
	}
	.preview-cover img {
		position: absolute;
		inset: 0 0 0 40%;
		width: 60%;
		height: 100%;
		object-fit: cover;
		opacity: 0.7;
		mask-image: linear-gradient(90deg, transparent, #000 40%);
	}
	.preview-type {
		position: absolute;
		left: 6%;
		top: 18%;
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-width: 46%;
		color: #fff;
	}
	.preview-type small {
		font-size: 18px;
		font-weight: 600;
	}
	.preview-type strong {
		font-family: var(--font-family-display);
		font-size: clamp(32px, 5vw, 72px);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1;
		background: linear-gradient(90deg, #fff, #c4b5fd 60%, #7c3aed);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.preview-type em {
		font-style: normal;
	}
	.preview-type span {
		color: rgba(255, 255, 255, 0.7);
		font-size: 15px;
		line-height: 1.5;
	}

	@media (width <= 600px) {
		.preview {
			aspect-ratio: 4 / 5;
		}
		.preview-type {
			max-width: 88%;
		}
	}
</style>
