<script lang="ts">
	/**
	 * Hand-written accent word. The original draws an SVG path with stroke-dash and then
	 * idles between three hand-drawn frames; here the word is SVG text: its outline draws
	 * itself, the fill fades in, then it gently wobbles.
	 */
	let { text, label, delay = 1.3 }: { text: string; label: string; delay?: number } = $props();
</script>

<em class="accent" aria-label={label} style:--d="{delay}s">
	<svg viewBox="0 0 150 90" aria-hidden="true">
		<text x="75" y="64" text-anchor="middle" pathLength="1">{text}</text>
	</svg>
</em>

<style>
	.accent {
		display: inline-block;
		width: 1.75em;
		height: 1.15em;
		font-style: normal;
		color: var(--ink);
	}
	svg {
		width: 100%;
		height: 100%;
		overflow: visible;
		animation: wobble 2.4s steps(3) calc(var(--d) + 1.4s) infinite;
	}
	text {
		font-family: var(--font-family-script);
		font-size: 76px;
		font-weight: 400;
		fill: currentColor;
		fill-opacity: 0;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-dasharray: 600;
		stroke-dashoffset: 600;
		animation:
			stroke-in 1.1s cubic-bezier(0.65, 0, 0.35, 1) var(--d) forwards,
			fill-in 0.5s ease-out calc(var(--d) + 0.8s) forwards;
	}
	@keyframes stroke-in {
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes fill-in {
		to {
			fill-opacity: 1;
		}
	}
	/* Three "hand-drawn" frames, like a looping sketch. */
	@keyframes wobble {
		0% {
			transform: rotate(-1.5deg) translateY(0);
		}
		33% {
			transform: rotate(1deg) translateY(-1px);
		}
		66% {
			transform: rotate(-0.5deg) translateY(1px);
		}
	}
</style>
