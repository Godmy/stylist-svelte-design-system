<script lang="ts">
	import ColorSign from '$stylist/color/component/atom/color-sign/index.svelte';
	import createColorSignScoreState from '$stylist/color/component/molecule/color-sign-score/state.svelte';
	import { COLOR_FERMATA_PATH } from '$stylist/color/const/value/color-fermata-path';
	import { COLOR_MELODY_MESSAGE } from '$stylist/color/const/record/color-melody-message';
	import { COLOR_SIGN_SCORE_MESSAGE } from '$stylist/color/const/record/color-sign-score-message';
	import type { RecipeColorSignScore } from '$stylist/color/interface/recipe/color-sign-score';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { notes, voices, metre, active, class: className, ...rest }: RecipeColorSignScore = $props();

	const t = useMessage(COLOR_SIGN_SCORE_MESSAGE);
	const word = useMessage(COLOR_MELODY_MESSAGE);
	const state = createColorSignScoreState(() => ({ notes, voices, metre, active }));
</script>

<div class="c-color-sign-score">
	<svg
		viewBox="0 0 {state.width} {state.height}"
		width={state.width}
		height={state.height}
		{...rest}
		class={className}
		role="img"
		aria-label={t('label', { notes: state.names(word) })}
	>
		{#each state.octaves as octave (octave.number)}
			<line x1="0" x2={state.width} y1={octave.y} y2={octave.y} />
			<text x="4" y={octave.y - 30}>{octave.number}</text>
		{/each}
		{#if metre}
			<text class="c-color-sign-score__metre" x="26" y={state.height / 2 - 9}>{metre.count}</text>
			<text class="c-color-sign-score__metre" x="26" y={state.height / 2 + 9}>{metre.unit}</text>
		{/if}
		{#if state.active}
			<rect
				class="c-color-sign-score__active"
				x={state.active.x - 5}
				y="0"
				width={state.active.width}
				height={state.height}
			/>
		{/if}
		{#each state.columns as column, index (index)}
			{#if column.fermata}
				<path
					class="c-color-sign-score__fermata"
					d={COLOR_FERMATA_PATH}
					transform="translate({column.x + 9} {column.fermata})"
				/>
			{/if}
			{#if column.heads.length}
				{#if column.value.stem}
					<line x1={column.edge} x2={column.edge} y1={column.tip} y2={column.root} />
				{/if}
				{#each { length: column.value.flags }, flag (flag)}
					<path
						d="M{column.edge} {column.tip + flag * 6 * column.turn}q1 {5 * column.turn} 6 {8 *
							column.turn}"
					/>
				{/each}
				{#if column.tremolo}
					{#each { length: 3 }, stroke (stroke)}
						<path
							class="c-color-sign-score__tremolo"
							d="M{(column.value.stem ? column.edge : column.x + 9) - 5} {column.tip +
								(8 + stroke * 5) * column.turn}l10 -4"
						/>
					{/each}
				{/if}
				{#each { length: column.value.dots }, dot (dot)}
					<circle cx={column.x + 22 + dot * 4} cy={column.bottom + 5} r="1.5" />
				{/each}
				{#each column.heads as head, order (order)}
					<ColorSign
						step={head.step}
						filled={!column.value.hollow}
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
			{:else if column.rest}
				<path
					d="M{column.x + 5} {column.rest - 12}l7 8l-6 6l7 8q-9 -2 -5 6"
					class="c-color-sign-score__rest"
				/>
			{/if}
		{/each}
		{#each state.bars as x (x)}
			<line class="c-color-sign-score__bar" x1={x} x2={x} y1="4" y2={state.height - 18} />
		{/each}
		{#each state.slurs as slur, index (index)}
			<path
				d="M{slur.start} {slur.y}Q{(slur.start + slur.end) / 2} {slur.y + 12} {slur.end} {slur.y}"
			/>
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

	.c-color-sign-score .c-color-sign-score__bar {
		stroke-width: 2;
	}

	.c-color-sign-score circle {
		fill: currentColor;
	}

	.c-color-sign-score .c-color-sign-score__rest {
		stroke-width: 2.5;
	}

	.c-color-sign-score .c-color-sign-score__tremolo {
		stroke-width: 2.5;
	}

	.c-color-sign-score .c-color-sign-score__fermata {
		fill: currentColor;
		stroke: none;
	}

	.c-color-sign-score text {
		fill: currentColor;
		font-size: 11px;
		dominant-baseline: central;
	}

	.c-color-sign-score .c-color-sign-score__metre {
		font-size: 18px;
		font-weight: 700;
		text-anchor: middle;
	}

	.c-color-sign-score .c-color-sign-score__lyric {
		text-anchor: middle;
	}

	.c-color-sign-score__active {
		fill: currentColor;
		opacity: 0.15;
	}
</style>
