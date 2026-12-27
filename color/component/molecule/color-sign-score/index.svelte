<script lang="ts">
	import ColorSign from '$stylist/color/component/atom/color-sign/index.svelte';
	import createColorSignScoreState from '$stylist/color/component/molecule/color-sign-score/state.svelte';
	import { COLOR_SIGN_SCORE_MESSAGE } from '$stylist/color/const/record/color-sign-score-message';
	import type { RecipeColorSignScore } from '$stylist/color/interface/recipe/color-sign-score';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { notes, active, class: className, ...rest }: RecipeColorSignScore = $props();

	const t = useMessage(COLOR_SIGN_SCORE_MESSAGE);
	const state = createColorSignScoreState(() => ({ notes }));
</script>

<div class="c-color-sign-score">
	<svg
		viewBox="0 0 {state.width} {state.height}"
		width={state.width}
		height={state.height}
		{...rest}
		class={className}
		role="img"
		aria-label={t('label', { notes: state.names(t('rest')) })}
	>
		{#each state.octaves as octave (octave.number)}
			<line x1="0" x2={state.width} y1={octave.y} y2={octave.y} />
			<text x="4" y={octave.y - 30}>{octave.number}</text>
		{/each}
		{#each state.columns as column, index (index)}
			{#if index === active}
				<rect
					class="c-color-sign-score__active"
					x={column.x - 5}
					y="0"
					width={column.width}
					height={state.height}
				/>
			{/if}
			{#if column.heads.length}
				<line x1={column.x + 18} x2={column.x + 18} y1={column.top - 22} y2={column.bottom} />
				{#if column.short}
					<path d="M{column.x + 18} {column.top - 22}q2 8 8 12" />
				{/if}
				{#each column.heads as head, order (order)}
					<ColorSign
						step={head.step}
						filled={!column.long}
						decorative
						x={column.x}
						y={head.y - 9}
						width="18"
						height="18"
					/>
				{/each}
				<text class="c-color-sign-score__lyric" x={column.x + 9} y={state.height - 6}
					>{column.lyric}</text
				>
			{:else}
				<path
					d="M{column.x + 5} {state.height / 2 - 12}l7 8l-6 6l7 8q-9 -2 -5 6"
					class="c-color-sign-score__rest"
				/>
			{/if}
		{/each}
	</svg>
</div>

<style>
	.c-color-sign-score {
		overflow-x: auto;
		color: var(--color-text-primary);
	}

	.c-color-sign-score svg {
		display: block;
	}

	.c-color-sign-score line,
	.c-color-sign-score path {
		fill: none;
		stroke: currentColor;
	}

	.c-color-sign-score .c-color-sign-score__rest {
		stroke-width: 2.5;
	}

	.c-color-sign-score text {
		fill: currentColor;
		font-size: 11px;
		dominant-baseline: central;
	}

	.c-color-sign-score .c-color-sign-score__lyric {
		text-anchor: middle;
	}

	.c-color-sign-score__active {
		fill: currentColor;
		opacity: 0.15;
	}
</style>
