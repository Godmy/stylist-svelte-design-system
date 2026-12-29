<script lang="ts">
	import createColorSpiralState from '$stylist/color/component/molecule/color-spiral/state.svelte';
	import { COLOR_FERMATA_PATH } from '$stylist/color/const/value/color-fermata-path';
	import { COLOR_MELODY_MESSAGE } from '$stylist/color/const/record/color-melody-message';
	import { COLOR_SPIRAL_MESSAGE } from '$stylist/color/const/record/color-spiral-message';
	import type { RecipeColorSpiral } from '$stylist/color/interface/recipe/color-spiral';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		notes,
		voices,
		metre,
		active,
		system,
		class: className,
		...rest
	}: RecipeColorSpiral = $props();

	const t = useMessage(COLOR_SPIRAL_MESSAGE);
	const word = useMessage(COLOR_MELODY_MESSAGE);
	const state = createColorSpiralState(() => ({ notes, voices, metre, active, system }));
</script>

<svg
	viewBox="{-state.size} {-state.size} {state.size * 2} {state.size * 2}"
	{...rest}
	class={['c-color-spiral', className]}
	role="img"
	aria-label={t('label', { notes: state.names(word) })}
>
	<polyline class="c-color-spiral__path" points={state.path} />
	{#if metre}
		<text class="c-color-spiral__metre" y="-7">{metre.count}</text>
		<text class="c-color-spiral__metre" y="7">{metre.unit}</text>
	{/if}
	{#each state.bars as bar, index (index)}
		<line {...bar} class="c-color-spiral__bar" />
	{/each}
	{#each state.slurs as points, index (index)}
		<polyline class="c-color-spiral__slur" {points} />
	{/each}
	{#each state.beads as bead, index (index)}
		{#if bead.active}
			<circle cx={bead.x} cy={bead.y} r={bead.radius + 3} class="c-color-spiral__active" />
		{/if}
		<!-- The lowest tone is outside, the highest is in the centre. -->
		{#each bead.colors as { hex, stripe }, order (order)}
			{@const radius = bead.radius * (1 - order / bead.colors.length)}
			<circle cx={bead.x} cy={bead.y} r={radius} fill={hex} />
			{#if stripe}
				<circle
					cx={bead.x}
					cy={bead.y}
					r={radius - 1}
					fill="none"
					stroke={stripe}
					stroke-width="2"
					stroke-dasharray="2 2"
				/>
			{/if}
		{/each}
		{#if bead.fermata}
			<path
				class="c-color-spiral__fermata"
				d={COLOR_FERMATA_PATH}
				transform="translate({bead.x} {bead.y - bead.radius - 1}) scale(0.8)"
			/>
		{/if}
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

	.c-color-spiral__bar {
		stroke: #231f20;
		stroke-width: 2;
	}

	.c-color-spiral__slur {
		fill: none;
		stroke: #231f20;
		stroke-width: 6;
	}

	.c-color-spiral__fermata {
		fill: #231f20;
	}

	.c-color-spiral__metre {
		fill: var(--color-text-primary);
		font-size: 14px;
		font-weight: 700;
		text-anchor: middle;
		dominant-baseline: central;
	}

	.c-color-spiral__active {
		fill: #231f20;
	}
</style>
