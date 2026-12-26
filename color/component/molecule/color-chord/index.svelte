<script lang="ts">
	import { COLOR_CHORD_MESSAGE } from '$stylist/color/const/record/color-chord-message';
	import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
	import { resolveChordTones } from '$stylist/color/function/resolve/chord-tones';
	import type { RecipeColorChord } from '$stylist/color/interface/recipe/color-chord';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		root,
		mode = 'major',
		inversion = 0,
		class: className,
		...rest
	}: RecipeColorChord = $props();

	const t = useMessage(COLOR_CHORD_MESSAGE);
	const tones = $derived(resolveChordTones({ step: root, octave: 4 }, mode, inversion));
</script>

<svg
	viewBox="0 0 100 100"
	{...rest}
	class={['c-color-chord', className]}
	role="img"
	aria-label={t(mode, {
		note: COLOR_SCALE[root].note ?? '',
		tones: tones.map((tone) => COLOR_SCALE[tone.step].note).join(', ')
	})}
>
	{#if mode === 'major'}
		<!-- From the bass outside to the top note in the centre; the third is the circle. -->
		{#each tones as tone, index (tone.member)}
			{@const size = [96, 66, 38][index]}
			{#if tone.member === 1}
				<circle cx="50" cy="50" r={size / 2} fill={COLOR_SCALE[tone.step].hex} />
			{:else}
				<rect
					x={50 - size / 2}
					y={50 - size / 2}
					width={size}
					height={size}
					fill={COLOR_SCALE[tone.step].hex}
				/>
			{/if}
		{/each}
	{:else}
		<!-- From the bass at the bottom to the top note above. -->
		<rect width="100" height="100" fill="#231f20" />
		<circle cx="50" cy="50" r="46" fill={COLOR_SCALE[tones[2].step].hex} />
		<ellipse cx="50" cy="62" rx="40" ry="34" fill={COLOR_SCALE[tones[1].step].hex} />
		<ellipse cx="50" cy="76" rx="32" ry="20" fill={COLOR_SCALE[tones[0].step].hex} />
	{/if}
</svg>

<style>
	.c-color-chord {
		display: block;
		width: 8rem;
		height: auto;
	}
</style>
