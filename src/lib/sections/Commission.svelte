<script lang="ts">
	import { reveal } from '#lib/actions/scroll.ts';
	import Avatar from '#lib/components/Avatar.svelte';
	import { fullBleed } from '#lib/actions/panel.ts';
</script>

<section class="commission">
	<div class="panel" use:fullBleed>
		<header class="head" use:reveal>
			<h2 id="commission-heading">
				<span class="muted">Other platforms keep taking a cut.</span>
				<span class="keep">
					We let you keep more.
					<svg class="underline" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
						<path d="M4 16 C 80 6, 180 4, 260 10 S 370 18, 396 8" pathLength="1" />
					</svg>
				</span>
			</h2>
		</header>

		<div class="row" use:reveal>
			<div class="visual own" aria-hidden="true">
				<div class="client">
					<span class="faces"><Avatar name="Kai Moon" size={28} ring={2} /><Avatar name="Rin Sato" size={28} ring={2} /><Avatar name="Pim Lee" size={28} ring={2} /></span>
					Your client
				</div>
				<svg class="arrow" viewBox="0 0 160 110"><path d="M10 6 C 0 70, 60 100, 150 96" pathLength="1" /><path d="M138 86 L150 96 L136 104" pathLength="1" /></svg>
				<span class="zero">0%</span>
			</div>
			<div class="text">
				<h3>Bring your own clients,<br /><strong>you keep <em class="sweep">100%!</em></strong></h3>
				<p>
					Invite them through your profile link and use us to get the job done. 0% connect fee,
					forever! (aka 0% commission). Payment fee may apply.
				</p>
				<a href="#commission-heading">Why bring clients to us? <span aria-hidden="true">›</span></a>
			</div>
		</div>

		<div class="row" use:reveal>
			<div class="visual fee" aria-hidden="true">
				<div class="fee-card">
					<div class="fee-top"><span>Connect fee</span><span class="pct">18%</span></div>
					<div class="fee-who"><Avatar name="John Park" size={32} /> <span>Earned from <b>John</b></span></div>
					<div class="fee-amount"><b>$0</b> USD <span>/100</span></div>
					<div class="meter"><i></i></div>
				</div>
			</div>
			<div class="text">
				<h3>A client from us?<br /><strong>A small connect fee, then 0%.</strong></h3>
				<p>
					When we introduce you to a client, we take an 18% connect fee on what they pay you, up to
					$100. Once you hit the cap, you keep 100% of every transaction. Payment fee may apply.
				</p>
			</div>
		</div>
	</div>
</section>

<style>
	.commission {
		position: relative;
		margin-top: -40svh; /* panel slides up over the end of the dark Pain scene */
		padding: 0 0 12svh;
		background: linear-gradient(transparent 40svh, var(--dark) 40svh);
		z-index: 3;
	}
	/* Full-bleed box; the fullBleed action scales it into an inset card. */
	.panel {
		padding: 96px max(clamp(20px, 6vw, 96px), calc((100% - 1100px) / 2)) 120px;
		border-radius: 32px;
		will-change: transform;
		background: #fff;
		color: var(--ink-strong);
		box-shadow: 0 -30px 80px rgba(0, 0, 0, 0.35);
	}
	.head {
		text-align: center;
	}
	h2 {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		margin: 0;
		font-family: var(--font-family-display);
		font-size: clamp(30px, 3.8vw, 52px);
		font-weight: 500;
		letter-spacing: -0.025em;
		line-height: 1.15;
	}
	.muted {
		color: rgb(150, 154, 160);
	}
	.keep {
		position: relative;
		font-weight: 600;
	}
	.underline {
		position: absolute;
		left: -2%;
		bottom: -14px;
		width: 104%;
		height: 18px;
		overflow: visible;
	}
	.underline path {
		fill: none;
		stroke: var(--ink-strong);
		stroke-width: 4;
		stroke-linecap: round;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
	}
	:global(.is-visible) .underline path {
		animation: draw 0.9s cubic-bezier(0.65, 0, 0.35, 1) 0.3s forwards;
	}
	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}

	.row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		gap: clamp(24px, 6vw, 96px);
		margin-top: 110px;
		opacity: 0;
		translate: 0 40px;
		transition:
			opacity 0.8s var(--ease-out),
			translate 0.8s var(--ease-out);
	}
	.row:global(.is-visible) {
		opacity: 1;
		translate: 0 0;
	}
	.text h3 {
		margin: 0 0 16px;
		font-family: var(--font-family-display);
		font-size: clamp(24px, 2.6vw, 36px);
		font-weight: 500;
		letter-spacing: -0.02em;
		line-height: 1.2;
	}
	.text strong {
		font-weight: 600;
	}
	.text em {
		font-style: normal;
	}
	/* Gradient sweeps across the word once, then settles. */
	.sweep {
		background: linear-gradient(90deg, var(--ink-strong) 0 33%, rgb(36, 131, 255) 45%, rgb(255, 102, 244) 60%, rgb(254, 123, 2) 75%, rgb(36, 131, 255) 100%)
			100% 0 / 300% 100%;
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	:global(.is-visible) .sweep {
		animation: accent-sweep 1.8s var(--ease-out) 0.4s both;
	}
	@keyframes accent-sweep {
		from {
			background-position: 0% 0;
		}
		to {
			background-position: 100% 0;
		}
	}
	.text p {
		margin: 0 0 16px;
		color: rgb(90, 96, 105);
		font-size: 16px;
		line-height: 1.55;
	}
	.text a {
		color: var(--ink-strong);
		font-size: 15px;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.visual {
		position: relative;
		min-height: 260px;
	}
	.client {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 14px;
	}
	.faces {
		display: flex;
	}
	.faces :global(.avatar + .avatar) {
		margin-left: -8px;
	}
	.arrow {
		position: absolute;
		left: 14%;
		top: 40px;
		width: 46%;
		overflow: visible;
	}
	.arrow path {
		fill: none;
		stroke: var(--ink-strong);
		stroke-width: 2.4;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
	}
	:global(.is-visible) .arrow path {
		animation: draw 0.9s var(--ease-out) 0.3s forwards;
	}
	:global(.is-visible) .arrow path + path {
		animation-delay: 1.1s;
		animation-duration: 0.3s;
	}
	.zero {
		position: absolute;
		left: 62%;
		top: 80px;
		font-family: var(--font-family-display);
		font-size: clamp(64px, 8vw, 120px);
		font-weight: 300;
		letter-spacing: -0.04em;
		color: var(--focus);
		opacity: 0;
		scale: 0.6;
	}
	:global(.is-visible) .zero {
		animation: pop 0.6s cubic-bezier(0.3, 1.5, 0.5, 1) 1.2s forwards;
	}
	@keyframes pop {
		to {
			opacity: 1;
			scale: 1;
		}
	}

	.fee {
		display: grid;
		place-items: center;
	}
	.fee-card {
		width: min(360px, 100%);
		padding: 22px;
		border: 1px solid var(--line);
		border-radius: 20px;
		box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
		display: flex;
		flex-direction: column;
		gap: 14px;
		font-size: 14px;
	}
	.fee-top {
		display: flex;
		justify-content: space-between;
		color: var(--ink-muted);
	}
	.pct {
		color: var(--ink-strong);
		font-weight: 600;
	}
	.fee-who {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.fee-amount b {
		font-size: 28px;
	}
	.fee-amount span {
		color: var(--ink-muted);
	}
	.meter {
		height: 8px;
		border-radius: 99px;
		background: #eef0f3;
		overflow: hidden;
	}
	.meter i {
		display: block;
		height: 100%;
		width: 0;
		border-radius: inherit;
		background: var(--accent-gradient);
	}
	:global(.is-visible) .meter i {
		animation: fill 2.4s var(--ease-out) 0.5s forwards;
	}
	@keyframes fill {
		to {
			width: 100%;
		}
	}

	@media (width <= 760px) {
		.row {
			grid-template-columns: 1fr;
			margin-top: 72px;
		}
		.panel {
			padding: 64px 20px 80px;
		}
	}
</style>
