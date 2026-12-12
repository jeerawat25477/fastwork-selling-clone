<script lang="ts">
	import { scrollProgress } from '#lib/actions/scroll.ts';
	import { painNotes } from '#lib/data/profiles.ts';

	let stuck = $state(0);
	const onProgress = (p: number) => (stuck = Math.min(painNotes.length, Math.floor(p * (painNotes.length + 1.5))));
</script>

<section class="pain" data-theme="dark" use:scrollProgress={{ onProgress }}>
	<div class="sticky">
		<header>
			<h2 id="pain-heading">Freelancing is hard enough...</h2>
			<p>Let us handle the problem for you</p>
		</header>
		<ul class="board">
			{#each painNotes as n, i (n.text)}
				<li
					class="note"
					class:is-stuck={i < stuck}
					style:--x="{n.x}%"
					style:--y="{n.y}%"
					style:--r="{n.r}deg"
					style:--c={n.color}
				>
					{n.text}
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.pain {
		--p: 0;
		position: relative;
		height: 260vh;
		background: var(--dark);
		color: #fff;
	}
	.sticky {
		position: sticky;
		top: 0;
		height: 100svh;
		overflow: clip;
	}
	header {
		position: absolute;
		inset: 12svh 0 auto;
		text-align: center;
		padding: 0 24px;
	}
	h2 {
		margin: 0;
		font-family: var(--font-family-display);
		font-size: clamp(32px, 4vw, 56px);
		font-weight: 500;
		letter-spacing: -0.025em;
	}
	header p {
		margin: 12px 0 0;
		color: rgba(255, 255, 255, 0.72);
		font-size: 16px;
	}
	.board {
		position: absolute;
		inset: 26svh 6vw 4svh;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.note {
		position: absolute;
		left: var(--x);
		top: var(--y);
		width: clamp(150px, 17vw, 230px);
		aspect-ratio: 1;
		padding: 18px;
		background: var(--c);
		color: #2b2b2b;
		font-family: 'Marker Felt', 'Chalkboard SE', 'Comic Sans MS', var(--font-family-script);
		font-size: clamp(14px, 1.4vw, 19px);
		line-height: 1.3;
		box-shadow:
			0 1px 1px rgba(0, 0, 0, 0.15),
			0 18px 30px rgba(0, 0, 0, 0.35);
		rotate: var(--r);
		translate: -10% -10%;
		opacity: 0;
		scale: 1.6;
		/* The peeled corner. */
		clip-path: polygon(0 0, 100% 0, 100% 88%, 88% 100%, 0 100%);
		transition:
			opacity 0.2s,
			scale 0.2s;
	}
	.note.is-stuck {
		opacity: 1;
		scale: 1;
		animation: pain-note-stick 0.55s cubic-bezier(0.3, 1.4, 0.5, 1);
	}
	@keyframes pain-note-stick {
		0% {
			opacity: 0;
			scale: 1.6;
			rotate: calc(var(--r) * -3);
		}
		60% {
			opacity: 1;
			scale: 0.96;
		}
		100% {
			scale: 1;
			rotate: var(--r);
		}
	}

	@media (width <= 600px) {
		.board {
			inset: 30svh 4vw 4svh;
		}
		.note {
			left: calc(var(--x) * 0.7);
			width: 140px;
		}
	}
</style>
