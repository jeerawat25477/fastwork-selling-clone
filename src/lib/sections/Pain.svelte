<script lang="ts">
	import { scrollProgress } from '#lib/actions/scroll.ts';
	import {
		CLEAR_AT,
		MAX_EXTRA,
		SPAWN_MS,
		canSpawn,
		dragTo,
		makeExtra,
		revealedCount,
		type Note
	} from '#lib/actions/notes.ts';
	import { noteColors, painExtras, painNotes } from '#lib/data/profiles.ts';

	const base = $state<Note[]>(painNotes.map((n, i) => ({ ...n, id: `base-${i}`, z: i + 1 })));
	let extras = $state<Note[]>([]);
	let p = $state(0);
	let topZ = base.length;
	let seq = 0;
	let dragging = $state<string | null>(null);

	const revealed = $derived(revealedCount(p, base.length));
	const spawning = $derived(canSpawn(p, base.length));

	const onProgress = (v: number) => {
		p = v;
		if (v >= CLEAR_AT && extras.length) extras = [];
	};

	// A new note lands every few seconds while the scene is pinned.
	$effect(() => {
		if (!spawning) return;
		const id = setInterval(() => {
			const next = makeExtra(seq++, ++topZ, painExtras, noteColors);
			extras = [...extras, next].slice(-MAX_EXTRA);
		}, SPAWN_MS);
		return () => clearInterval(id);
	});

	function startDrag(e: PointerEvent, note: Note) {
		if (e.button !== 0) return;
		const el = e.currentTarget as HTMLElement;
		const board = el.closest('.board')!.getBoundingClientRect();
		const from = { x: note.x, y: note.y };
		const sx = e.clientX;
		const sy = e.clientY;
		note.z = ++topZ;
		dragging = note.id;
		el.setPointerCapture(e.pointerId);
		const move = (ev: PointerEvent) => Object.assign(note, dragTo(from, ev.clientX - sx, ev.clientY - sy, board));
		const end = () => {
			dragging = null;
			el.removeEventListener('pointermove', move);
			el.removeEventListener('pointerup', end);
			el.removeEventListener('pointercancel', end);
		};
		el.addEventListener('pointermove', move);
		el.addEventListener('pointerup', end);
		el.addEventListener('pointercancel', end);
	}

	/** Fades the note inside an extra's wrapper (the wrapper itself has no box). */
	function fadeNote(node: HTMLElement) {
		const note = node.firstElementChild as HTMLElement;
		return { duration: 220, tick: (t: number) => (note.style.opacity = String(t)) };
	}

	function nudge(e: KeyboardEvent, note: Note) {
		const step = e.shiftKey ? 60 : 20;
		const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
		if (!d) return;
		e.preventDefault();
		const board = (e.currentTarget as HTMLElement).closest('.board')!.getBoundingClientRect();
		note.z = ++topZ;
		Object.assign(note, dragTo(note, d[0], d[1], board));
	}
</script>

{#snippet sticky(note: Note, on: boolean)}
	<div
		role="button"
		tabindex={on ? 0 : -1}
		aria-label="Drag note: {note.text}"
		class="note"
		class:is-stuck={on}
		class:dragging={dragging === note.id}
		style:left="{note.x}%"
		style:top="{note.y}%"
		style:z-index={note.z}
		style:--r="{note.r}deg"
		style:--c={note.color}
		onpointerdown={(e) => startDrag(e, note)}
		onkeydown={(e) => nudge(e, note)}
	>
		<p>{note.text}</p>
	</div>
{/snippet}

<section class="pain" data-theme="dark" use:scrollProgress={{ onProgress }}>
	<div class="sticky">
		<header>
			<h2 id="pain-heading">Freelancing is hard enough...</h2>
			<p>Let us handle the problem for you</p>
		</header>
		<div class="board">
			{#each base as note, i (note.id)}
				{@render sticky(note, i < revealed)}
			{/each}
			{#each extras as note (note.id)}
				<div class="extra" out:fadeNote>
					{@render sticky(note, true)}
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.pain {
		--p: 0;
		position: relative;
		z-index: 1;
		/* Pins under the showcase's last screen, which then scrolls away to
		   uncover it (as on the original: margin-top -100vh, 3 screens tall). */
		margin-top: -100svh;
		height: 300svh;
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
		pointer-events: none;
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
	}
	/* The wrapper only exists so Svelte can fade an extra note out. */
	.extra {
		display: contents;
	}
	.note {
		position: absolute;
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
		pointer-events: none;
		cursor: grab;
		touch-action: none;
		user-select: none;
		/* The peeled corner. */
		clip-path: polygon(0 0, 100% 0, 100% 88%, 88% 100%, 0 100%);
		transition:
			opacity 0.2s,
			scale 0.2s,
			filter 0.2s;
	}
	.note p {
		margin: 0;
	}
	.note.is-stuck {
		opacity: 1;
		scale: 1;
		pointer-events: auto;
		animation: pain-note-stick 0.55s cubic-bezier(0.3, 1.4, 0.5, 1);
	}
	.note.is-stuck.dragging {
		cursor: grabbing;
		scale: 1.05;
		filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.35));
	}
	.note:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 4px;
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
			width: 140px;
		}
	}
</style>
