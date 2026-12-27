<script lang="ts">
	import createColorChordState from '$stylist/color/component/molecule/color-chord/state.svelte';
	import { COLOR_CHORD_MESSAGE } from '$stylist/color/const/record/color-chord-message';
	import type { RecipeColorChord } from '$stylist/color/interface/recipe/color-chord';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		root,
		mode = 'major',
		inversion = 0,
		view = 'nested',
		decorative = false,
		class: className,
		...rest
	}: RecipeColorChord = $props();

	const t = useMessage(COLOR_CHORD_MESSAGE);
	const state = createColorChordState(() => ({ root, mode, inversion }));
</script>

<svg
	viewBox="-50 -50 100 100"
	{...rest}
	class={['c-color-chord', className]}
	role={decorative ? undefined : 'img'}
	aria-hidden={decorative ? 'true' : undefined}
	aria-label={decorative
		? undefined
		: t(mode, { note: state.name, tones: state.tones.map((tone) => tone.name).join(', ') })}
>
	<!-- Major chords stand on white, minor ones on black. -->
	<circle r="49.5" fill={mode === 'major' ? '#ffffff' : '#231f20'} stroke="#231f20" />
	{#if view === 'nested'}
		<!-- From the bass outside to the top note in the centre; the shape shows the accidental. -->
		{#each state.tones as tone, index (tone.member)}
			<path d={state.shape(tone.accidental, index)} fill={tone.hex} />
		{/each}
	{:else}
		<!-- From the bass at the bottom to the top note above. -->
		<circle r="44" fill={state.tones[2].hex} />
		<ellipse cy="12" rx="38" ry="32" fill={state.tones[1].hex} />
		<ellipse cy="26" rx="30" ry="18" fill={state.tones[0].hex} />
	{/if}
</svg>

<style>
	.c-color-chord {
		display: block;
		width: 8rem;
		height: auto;
	}
</style>
