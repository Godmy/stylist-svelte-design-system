<script lang="ts">
	import createChromaticityDiagramState from '$stylist/color/component/molecule/chromaticity-diagram/state.svelte';
	import { CHROMATICITY_DIAGRAM_MESSAGE } from '$stylist/color/const/record/chromaticity-diagram-message';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import type { RecipeChromaticityDiagram } from '$stylist/color/interface/recipe/chromaticity-diagram';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		selected = $bindable('blue'),
		class: className,
		...rest
	}: RecipeChromaticityDiagram = $props();

	const t = useMessage(CHROMATICITY_DIAGRAM_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
	const state = createChromaticityDiagramState(() => ({ selected }));
</script>

<div {...rest} class={['c-chromaticity-diagram', className]}>
	<svg
		viewBox="-34 -10 380 420"
		role="group"
		aria-label={t('label', { first: name(state.selected), second: name(state.complement) })}
	>
		{#each state.ticks as tick (tick.value)}
			<line x1="0" x2="320" y1={tick.y} y2={tick.y} class="c-chromaticity-diagram__grid" />
			<text x="-6" y={tick.y} text-anchor="end">{tick.value.toFixed(1)}</text>
			{#if tick.x <= 320}<text x={tick.x} y="396" text-anchor="middle">{tick.value.toFixed(1)}</text
				>{/if}
		{/each}
		<path d={state.locus} class="c-chromaticity-diagram__locus" />
		<path d={state.screen} class="c-chromaticity-diagram__screen" />
		{#each state.marks as mark (mark.wavelength)}
			<text x={mark.x} y={mark.y} text-anchor={mark.anchor}>{mark.wavelength}</text>
		{/each}
		<path d={state.line} class="c-chromaticity-diagram__line" />
		<circle cx={state.white.x} cy={state.white.y} r="6" fill="#ffffff" stroke="#231f20" />
		{#each state.points as point (point.step)}
			<circle
				cx={point.x}
				cy={point.y}
				r={point.step === state.selected || point.step === state.complement ? 11 : 8}
				fill={point.hex}
				class="c-chromaticity-diagram__point"
				role="button"
				tabindex="0"
				aria-label={name(point.step)}
				aria-pressed={point.step === state.selected}
				onclick={() => (selected = point.step)}
				onkeydown={(event) => {
					if (event.key !== 'Enter' && event.key !== ' ') return;
					event.preventDefault();
					selected = point.step;
				}}
			/>
		{/each}
	</svg>
	<p>{t('choose')}</p>
</div>

<style>
	.c-chromaticity-diagram {
		width: 100%;
		max-width: 28rem;
		color: var(--color-text-primary);
	}

	.c-chromaticity-diagram > svg {
		display: block;
	}

	.c-chromaticity-diagram text {
		fill: currentColor;
		font-size: 10px;
		dominant-baseline: central;
	}

	.c-chromaticity-diagram__grid {
		stroke: var(--color-border-primary);
		stroke-width: 0.5;
	}

	.c-chromaticity-diagram__locus,
	.c-chromaticity-diagram__screen,
	.c-chromaticity-diagram__line {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
	}

	.c-chromaticity-diagram__screen {
		stroke-width: 1;
		stroke-dasharray: 4 3;
	}

	.c-chromaticity-diagram__point {
		stroke: #231f20;
		cursor: pointer;
		outline: none;
	}

	.c-chromaticity-diagram__point:focus-visible {
		stroke: var(--color-border-focus, #2563eb);
		stroke-width: 4;
	}

	.c-chromaticity-diagram p {
		margin: 0.5rem 0 0;
		color: var(--color-text-secondary);
		font-size: 0.875rem;
	}
</style>
