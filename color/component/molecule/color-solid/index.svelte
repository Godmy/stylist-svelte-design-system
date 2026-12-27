<script lang="ts">
	import createColorSolidState from '$stylist/color/component/molecule/color-solid/state.svelte';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { COLOR_SOLID_MESSAGE } from '$stylist/color/const/record/color-solid-message';
	import type { RecipeColorSolid } from '$stylist/color/interface/recipe/color-solid';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { selected = 'blue', class: className, ...rest }: RecipeColorSolid = $props();

	const t = useMessage(COLOR_SOLID_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
	const state = createColorSolidState(() => ({ selected }));
</script>

<svg
	viewBox="-190 -20 380 230"
	{...rest}
	class={['c-color-solid', className]}
	role="img"
	aria-label={t('label', { first: name(state.complement), second: name(selected) })}
>
	{#each state.cells as cell (cell.key)}
		<rect x={cell.x} y={cell.y} width="19" height="17" fill={cell.hex} />
	{/each}
	<text x="-186" y="-8">{t('lightness')} ↑</text>
	<text x="186" y="200" text-anchor="end">{t('saturation')} →</text>
</svg>

<style>
	.c-color-solid {
		display: block;
		width: 100%;
		max-width: 30rem;
		color: var(--color-text-primary);
	}

	.c-color-solid text {
		fill: currentColor;
		font-size: 12px;
	}
</style>
