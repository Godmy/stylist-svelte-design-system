<script lang="ts">
	import createColorSpiralState from '$stylist/color/component/molecule/color-spiral/state.svelte';
	import { COLOR_SPIRAL_MESSAGE } from '$stylist/color/const/record/color-spiral-message';
	import type { RecipeColorSpiral } from '$stylist/color/interface/recipe/color-spiral';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { notes, active, system, class: className, ...rest }: RecipeColorSpiral = $props();

	const t = useMessage(COLOR_SPIRAL_MESSAGE);
	const state = createColorSpiralState(() => ({ notes, system }));
</script>

<svg
	viewBox="{-state.size} {-state.size} {state.size * 2} {state.size * 2}"
	{...rest}
	class={['c-color-spiral', className]}
	role="img"
	aria-label={t('label', { notes: state.names(t('rest')) })}
>
	<polyline class="c-color-spiral__path" points={state.path} />
	{#each state.beads as bead, index (index)}
		{#if index === active}
			<circle cx={bead.x} cy={bead.y} r={bead.radius + 3} class="c-color-spiral__active" />
		{/if}
		<!-- The lowest tone is outside, the highest is in the centre. -->
		{#each bead.colors as hex, order (order)}
			<circle
				cx={bead.x}
				cy={bead.y}
				r={bead.radius * (1 - order / bead.colors.length)}
				fill={hex}
			/>
		{/each}
	{/each}
</svg>

<style>
	.c-color-spiral {
		display: block;
		width: 100%;
		max-width: 26rem;
	}

	.c-color-spiral__path {
		fill: none;
		stroke: #f6ecd2;
		stroke-width: 28;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.c-color-spiral__active {
		fill: #231f20;
	}
</style>
