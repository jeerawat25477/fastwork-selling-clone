<script lang="ts">
	import { onMount } from 'svelte';
	import { BRAND } from '#lib/brand.ts';
	import Nav from '#lib/components/Nav.svelte';
	import Hero from '#lib/sections/Hero.svelte';
	import People from '#lib/sections/People.svelte';
	import ProfileShowcase from '#lib/sections/ProfileShowcase.svelte';
	import Pain from '#lib/sections/Pain.svelte';
	import Commission from '#lib/sections/Commission.svelte';
	import Platform from '#lib/sections/Platform.svelte';
	import AppBand from '#lib/sections/AppBand.svelte';
	import { endMorph } from '#lib/actions/morph.ts';

	let navDark = $state(false);
	let navEarn = $state(false);
	let morph = $state(0);

	// The nav turns dark while a [data-theme="dark"] section sits under it.
	onMount(() => {
		let frame = 0;
		const check = () => {
			frame = 0;
			const y = 40;
			navEarn = window.scrollY > window.innerHeight * 0.6;
			// Sections overlap (the pain scene pins under the showcase), so ask what is
			// actually painted under the nav rather than which boxes span y.
			const under = document
				.elementsFromPoint(window.innerWidth / 2, y)
				.find((el) => !el.closest('header.nav'));
			navDark = !!under?.closest('[data-theme="dark"]');
		};
		const onScroll = () => (frame ||= requestAnimationFrame(check));
		check();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<svelte:head>
	<title>{BRAND} · Show the world what you can do</title>
	<meta name="description" content="In the age of AI, your portfolio proves why clients need you." />
</svelte:head>

<Nav dark={navDark} earn={navEarn} morphing={morph > 0.001} expanded={morph > 0.99} />
<main use:endMorph={(m) => (morph = m)}>
	<Hero />
	<People />
	<ProfileShowcase />
	<Pain />
	<Commission />
	<Platform />
	<AppBand />
</main>
