<script lang="ts">
	import { reveal } from '#lib/actions/scroll.ts';
	import { img } from '#lib/data/profiles.ts';
	import Avatar from '#lib/components/Avatar.svelte';

	const reviews = [
		{ quote: 'The profile sold me. Delivery matched every review.', who: 'Hannah Kim' },
		{ quote: 'Fast replies, strong craft, and proof I could verify.', who: 'Elena Rossi' },
		{ quote: 'Clear brief, polished delivery. I’d hire them again.', who: 'Maya Chen' },
		{ quote: 'Honest reviews plus real samples. No guessing.', who: 'Linh Tran' }
	];
	const services = [
		{ title: 'Homepage refresh', desc: 'A clearer hero, offer, and proof for the first screen.', rating: '4.9 (54)', price: 'from $15,000', seed: 'homepage' },
		{ title: 'Landing page build', desc: 'One focused, fast, mobile-first campaign page.', rating: '4.8 (37)', price: 'from $11,000', seed: 'landing' }
	];
	const orders = [
		{ who: 'Northline Studio', what: 'Landing page design + build · 20 Jul 2026', amount: '$34,000', pay: 'Held', status: 'New' },
		{ who: 'Elena Rossi', what: 'Logo & brand identity · 21 Jul 2026', amount: '$18,000', pay: 'Paid', status: 'In progress' },
		{ who: 'Maya Chen', what: 'Social media design pack · 18 Jul 2026', amount: '$9,500', pay: 'Unpaid', status: 'New' },
		{ who: 'Harbor Coffee Co.', what: 'Logo & brand identity · 12 Jul 2026', amount: '$18,000', pay: 'Paid', status: 'Delivered' }
	];
</script>

<section id="platform" class="platform" data-theme="dark">
	<p id="built-heading" class="mission" use:reveal>One platform for everything you need</p>

	<!-- 1. Portfolio + reviews -->
	<article class="feature" use:reveal>
		<div class="visual v-portfolio" aria-hidden="true">
			<div class="mini-profile">
				<Avatar name="Bold Studio" size={44} />
				<div>
					<b>boldstudio</b>
					<small>@boldstudio · 5 followers</small>
					<small>Interior designer crafting meaningful spaces</small>
				</div>
			</div>
			<div class="works">
				{#each ['room', 'chair', 'lamp'] as s, i (s)}
					<figure><img src={img(s, 300, 220)} alt="" loading="lazy" /><figcaption>{['฿6,500', '฿8,900', '฿6,500'][i]}</figcaption></figure>
				{/each}
			</div>
			<div class="marquee">
				<div class="marquee-track">
					{#each [...reviews, ...reviews] as r, i (i)}
						<blockquote>
							<span class="stars">★ 5.0</span>
							<p>“{r.quote}”</p>
							<cite>{r.who}</cite>
						</blockquote>
					{/each}
				</div>
			</div>
		</div>
		<h3 class="copy"><b>Document</b> your portfolio and reviews</h3>
	</article>

	<!-- 2. Discovery -->
	<article class="feature flip" use:reveal>
		<div class="visual v-search" aria-hidden="true">
			<div class="search">
				<svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="6" /><path d="m14 14 4 4" /></svg>
				<span class="typing">What do you need help with?</span>
			</div>
			{#each services as s, i (s.title)}
				<div class="service" style:--i={i}>
					<img src={img(s.seed, 200, 140)} alt="" loading="lazy" />
					<div>
						<b>{s.title}</b>
						<small>{s.desc}</small>
						<span><span class="star">★</span> {s.rating} · <b>{s.price}</b></span>
					</div>
				</div>
			{/each}
		</div>
		<h3 class="copy">Get discovered.<br /><span class="grad">Earn</span> more</h3>
	</article>

	<!-- 3. Payments -->
	<article class="feature" use:reveal>
		<div class="visual v-secure" aria-hidden="true">
			<div class="rings"><i></i><i></i><i></i></div>
			<span class="party left"><Avatar name="Sam Ortiz" size={56} ring={3} /></span>
			<svg class="wire" viewBox="0 0 400 20" preserveAspectRatio="none">
				<defs>
					<linearGradient id="secure-network-dash-left"><stop offset="0" stop-color="#7aa8ff" stop-opacity="0" /><stop offset="1" stop-color="#2483ff" /></linearGradient>
				</defs>
				<path d="M0 10 H400" />
			</svg>
			<div class="shield">
				<svg viewBox="0 0 64 72"><path d="M32 3 6 13v19c0 17 11 30 26 37 15-7 26-20 26-37V13Z" /></svg>
				<span class="lock">✓</span>
			</div>
			<span class="party right"><Avatar name="Aya Kato" size={56} ring={3} /></span>
			<div class="flags">🇰🇷 🇹🇭 🇯🇵 🇮🇩 🇬🇧</div>
		</div>
		<h3 class="copy"><b>Secure payment</b> worldwide</h3>
	</article>

	<!-- 4. Orders -->
	<article class="feature flip" use:reveal>
		<div class="visual v-orders" aria-hidden="true">
			{#each orders as o, i (o.who)}
				<div class="order" style:--i={i}>
					<Avatar name={o.who} size={36} />
					<div class="o-main"><b>{o.who}</b><small>{o.what}</small></div>
					<div class="o-side">
						<b>{o.amount}</b>
						<span class="chip {o.pay.toLowerCase()}">{o.pay}</span>
						<span class="chip status">{o.status}</span>
					</div>
				</div>
			{/each}
		</div>
		<h3 class="copy">Keep every order<br /><span class="grad sweep">Organized</span></h3>
	</article>
</section>

<style>
	.platform {
		position: relative;
		padding: 18svh clamp(16px, 5vw, 80px) 20svh;
		background: var(--dark);
		color: #fff;
	}
	.mission {
		margin: 0 0 14svh;
		text-align: center;
		font-family: var(--font-family-display);
		font-size: clamp(22px, 2.4vw, 32px);
		font-weight: 500;
		opacity: 0;
		translate: 0 20px;
		transition:
			opacity 0.8s var(--ease-out),
			translate 0.8s var(--ease-out);
	}
	.mission:global(.is-visible) {
		opacity: 1;
		translate: 0 0;
	}
	.feature {
		max-width: 1200px;
		margin: 0 auto 16svh;
		display: grid;
		grid-template-columns: 1.1fr 1fr;
		align-items: center;
		gap: clamp(24px, 6vw, 96px);
	}
	.feature > * {
		min-width: 0;
	}
	.feature.flip .visual {
		order: 2;
	}
	.copy {
		margin: 0;
		font-family: var(--font-family-display);
		font-size: clamp(30px, 3.6vw, 52px);
		font-weight: 400;
		letter-spacing: -0.025em;
		line-height: 1.12;
		opacity: 0;
		translate: 0 30px;
		transition:
			opacity 0.9s var(--ease-out) 0.15s,
			translate 0.9s var(--ease-out) 0.15s;
	}
	.copy b {
		font-weight: 600;
	}
	.feature:global(.is-visible) > .copy {
		opacity: 1;
		translate: 0 0;
	}
	.grad {
		font-weight: 600;
		background: var(--accent-gradient);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.sweep {
		background-size: 300% 100%;
		animation: hue-sweep 4s linear infinite;
	}
	@keyframes hue-sweep {
		to {
			background-position: 300% 0;
		}
	}

	.visual {
		position: relative;
		aspect-ratio: 5 / 4;
		padding: 28px;
		border-radius: 28px;
		overflow: hidden;
		color: var(--ink-strong);
		background: linear-gradient(145deg, #fdf7e8, #e9f1fb 55%, #e7e9f7);
		/* Each card "shrinks in" from a larger, softer state, like the original's shrink track. */
		scale: 1.08;
		opacity: 0;
		filter: blur(8px);
		transition:
			scale 1s var(--ease-out),
			opacity 0.8s var(--ease-out),
			filter 0.8s var(--ease-out);
	}
	.feature:global(.is-visible) > .visual {
		scale: 1;
		opacity: 1;
		filter: none;
	}
	small {
		display: block;
		color: var(--ink-muted);
		font-size: 12px;
	}

	/* 1. portfolio */
	.mini-profile {
		display: flex;
		gap: 12px;
		align-items: center;
		font-size: 14px;
	}
	.works {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 10px;
		margin: 18px 0;
	}
	.works figure {
		margin: 0;
		font-size: 12px;
		font-weight: 600;
	}
	.works img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		border-radius: 10px;
		margin-bottom: 4px;
		background: #ddd;
	}
	.marquee {
		margin: 0 -28px;
		mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
		overflow: hidden;
	}
	.marquee-track {
		display: flex;
		gap: 12px;
		width: max-content;
		animation: marquee 22s linear infinite;
	}
	.marquee blockquote {
		width: 220px;
		margin: 0;
		padding: 14px;
		border-radius: 14px;
		background: #fff;
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
		font-size: 13px;
	}
	.marquee p {
		margin: 6px 0;
		line-height: 1.4;
	}
	.marquee cite {
		color: var(--ink-muted);
		font-style: normal;
		font-size: 12px;
	}
	.stars {
		color: #f5a524;
		font-weight: 600;
	}
	@keyframes marquee {
		to {
			translate: calc(-50% - 6px) 0;
		}
	}

	/* 2. search */
	.search {
		display: flex;
		align-items: center;
		gap: 10px;
		height: 52px;
		padding: 0 18px;
		margin-bottom: 18px;
		border-radius: 999px;
		background: #fff;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
		font-size: 15px;
	}
	.search svg {
		width: 18px;
		fill: none;
		stroke: var(--ink-muted);
		stroke-width: 1.8;
	}
	.typing {
		max-width: 100%;
		overflow: hidden;
		white-space: nowrap;
		width: 0;
		border-right: 2px solid var(--ink-strong);
		color: var(--ink-muted);
	}
	:global(.is-visible) .typing {
		animation:
			type 1.6s steps(27) 0.6s forwards,
			typing-caret 0.8s step-end infinite;
	}
	@keyframes type {
		to {
			width: 27ch;
		}
	}
	@keyframes typing-caret {
		50% {
			border-color: transparent;
		}
	}
	.service {
		display: flex;
		gap: 14px;
		padding: 12px;
		margin-bottom: 12px;
		border-radius: 16px;
		background: #fff;
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
		font-size: 14px;
		opacity: 0;
		translate: 0 24px;
	}
	.service img {
		width: 96px;
		height: 72px;
		object-fit: cover;
		border-radius: 10px;
		background: #ddd;
	}
	.service small {
		margin: 2px 0 6px;
	}
	.star {
		color: #f5a524;
	}
	:global(.is-visible) .service {
		animation: rise 0.7s var(--ease-out) calc(2.3s + var(--i) * 0.15s) forwards;
	}
	@keyframes rise {
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	/* 3. secure */
	.v-secure {
		display: grid;
		place-items: center;
		background: radial-gradient(circle at 50% 45%, #fff, #dfe9f9 70%);
	}
	.rings {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
	}
	.rings i {
		position: absolute;
		width: 40%;
		aspect-ratio: 1;
		border: 1px solid rgba(36, 131, 255, 0.18);
		border-radius: 50%;
		animation: ripple 3.6s ease-out infinite;
	}
	.rings i:nth-child(2) {
		animation-delay: 1.2s;
	}
	.rings i:nth-child(3) {
		animation-delay: 2.4s;
	}
	@keyframes ripple {
		from {
			scale: 0.8;
			opacity: 1;
		}
		to {
			scale: 2.4;
			opacity: 0;
		}
	}
	.wire {
		position: absolute;
		left: 18%;
		right: 18%;
		width: 64%;
		height: 20px;
		top: calc(45% - 10px);
	}
	.wire path {
		stroke: url(#secure-network-dash-left);
		stroke-width: 2;
		stroke-dasharray: 6 8;
		animation: dash 1s linear infinite;
	}
	@keyframes dash {
		to {
			stroke-dashoffset: -14;
		}
	}
	.party {
		position: absolute;
		top: calc(45% - 28px);
	}
	.party.left {
		left: 8%;
	}
	.party.right {
		right: 8%;
	}
	.shield {
		position: relative;
		top: -5%;
		width: 26%;
		display: grid;
		place-items: center;
	}
	.shield svg {
		width: 100%;
		filter: drop-shadow(0 16px 30px rgba(36, 131, 255, 0.35));
	}
	.shield path {
		fill: url(#secure-network-dash-left);
		stroke: #fff;
		stroke-width: 3;
	}
	.lock {
		position: absolute;
		color: #fff;
		font-size: 30px;
		font-weight: 700;
	}
	.flags {
		position: absolute;
		bottom: 9%;
		font-size: 22px;
		letter-spacing: 4px;
	}

	/* 4. orders */
	.v-orders {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 10px;
		background: linear-gradient(145deg, #f7e9ff, #fde7ef 50%, #e8f3ff);
	}
	.order {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 12px 14px;
		border-radius: 16px;
		background: #fff;
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
		font-size: 14px;
		opacity: 0;
		translate: 0 24px;
	}
	:global(.is-visible) .order {
		animation: rise 0.6s var(--ease-out) calc(0.5s + var(--i) * 0.12s) forwards;
	}
	.o-main {
		flex: 1;
		min-width: 0;
	}
	.o-main small {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.o-side {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.chip {
		padding: 3px 8px;
		border-radius: 999px;
		font-size: 11px;
		font-weight: 600;
		background: #eef0f3;
		color: var(--ink);
	}
	.chip.paid {
		background: #e3f8e9;
		color: #1a7f37;
	}
	.chip.held {
		background: #e8f1ff;
		color: #0a5bd3;
	}
	.chip.unpaid {
		background: #fff1e0;
		color: #b45309;
	}

	@media (width <= 760px) {
		.feature {
			grid-template-columns: 1fr;
		}
		.feature.flip .visual {
			order: 0;
		}
		.visual {
			aspect-ratio: auto;
			min-height: 340px;
			padding: 20px;
		}
		.o-side .chip.status {
			display: none;
		}
	}
</style>
